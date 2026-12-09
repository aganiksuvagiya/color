import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { NextRequest } from "next/server";

import { getClientIp, isRateLimited } from "@/lib/rate-limit";
import { isPublicHttpUrl, normalizeSiteUrl } from "@/lib/site-colors/url";

// Fetches one public web page or stylesheet for the website color extractor and passes
// its bytes straight through as plain text. All parsing and color analysis happens in
// the visitor's browser: the Workers free plan allows 10 ms of CPU per request, and a
// pass-through stream costs almost none of it.

export const dynamic = "force-dynamic";

const KINDS = { html: 2_000_000, css: 1_500_000 } as const;
type Kind = keyof typeof KINDS;

const TIMEOUT_MS = 9_000;
const MAX_REDIRECTS = 5;
const USER_AGENT = "Mozilla/5.0 (compatible; HueFlowColorExtractor/1.0; +https://hueflow.site/tools/website-color-extractor)";
const ACCEPT: Record<Kind, string> = {
  html: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
  css: "text/css,*/*;q=0.1",
};

type RateLimiter = { limit: (options: { key: string }) => Promise<{ success: boolean }> };

function fail(status: number, error: string, extra: Record<string, unknown> = {}) {
  return Response.json(
    { error, ...extra },
    { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}

async function isOverLimit(ip: string) {
  // One analysis is a page plus up to ~15 stylesheets. The in-memory check is per isolate;
  // the binding (shared with the slug routes, separate key) covers the rest of the edge.
  if (isRateLimited(`site-source:${ip}`, 90, 60_000)) return true;
  try {
    const { env } = getCloudflareContext();
    const limiter = (env as Record<string, unknown>).SLUG_RATE_LIMITER as RateLimiter | undefined;
    if (limiter) return !(await limiter.limit({ key: `site-source:${ip}` })).success;
  } catch {
    // No Cloudflare context (plain `next dev`): the in-memory check is enough.
  }
  return false;
}

/** Passes at most `max` bytes through, then ends the stream (a cut-off page still parses). */
function limitBytes(body: ReadableStream<Uint8Array>, max: number) {
  let seen = 0;
  return body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        const room = max - seen;
        seen += chunk.byteLength;
        controller.enqueue(chunk.byteLength > room ? chunk.subarray(0, room) : chunk);
        if (seen >= max) controller.terminate();
      },
    }),
  );
}

function charsetOf(contentType: string) {
  const match = /charset=["']?([\w-]+)/i.exec(contentType);
  return match ? match[1].toLowerCase() : "utf-8";
}

export async function GET(request: NextRequest) {
  // Browsers send Sec-Fetch-Site on every fetch: refuse other websites' pages using this.
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return fail(403, "Not allowed.");

  const kindParam = request.nextUrl.searchParams.get("kind") ?? "html";
  if (kindParam !== "html" && kindParam !== "css") return fail(400, "Unknown kind.");
  const kind: Kind = kindParam;

  const target = normalizeSiteUrl(request.nextUrl.searchParams.get("url") ?? "");
  if (!target) return fail(400, "Enter a public website address, like stripe.com.");

  if (await isOverLimit(getClientIp(request))) {
    return fail(429, "Too many requests. Wait a minute and try again.");
  }

  const signal = AbortSignal.timeout(TIMEOUT_MS);
  const headers = { "User-Agent": USER_AGENT, Accept: ACCEPT[kind], "Accept-Language": "en-US,en;q=0.9" };

  let current = target;
  let upstream: Response;
  try {
    // Redirects are followed by hand so every hop gets the same public-URL check.
    for (let hop = 0; ; hop++) {
      upstream = await fetch(current, { headers, redirect: "manual", signal });
      const location = upstream.headers.get("location");
      if (upstream.status < 300 || upstream.status >= 400 || !location) break;
      await upstream.body?.cancel();
      if (hop >= MAX_REDIRECTS) return fail(502, "The site redirects too many times.");
      const next = new URL(location, current);
      if (!isPublicHttpUrl(next)) return fail(400, "The site redirects to an address that can't be checked.");
      current = next;
    }
  } catch (error) {
    const timedOut = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
    return fail(504, timedOut ? "The site took too long to answer." : "Couldn't reach that site. Check the address and try again.");
  }

  if (!upstream.ok) {
    await upstream.body?.cancel();
    const challenged = upstream.headers.get("cf-mitigated") === "challenge";
    const blocked = challenged || upstream.status === 401 || upstream.status === 403 || upstream.status === 429;
    return fail(
      502,
      blocked
        ? "This site blocks automated visits (bot protection), so its colors can't be read."
        : `The site answered with an error (HTTP ${upstream.status}).`,
      { upstreamStatus: upstream.status, blocked },
    );
  }

  const contentType = (upstream.headers.get("content-type") ?? "").toLowerCase();
  const acceptable = kind === "html" ? !contentType || /html|xml/.test(contentType) : !/^(image|video|audio|font)\//.test(contentType);
  if (!acceptable || !upstream.body) {
    await upstream.body?.cancel();
    return fail(415, kind === "html" ? "That address isn't a web page." : "That stylesheet couldn't be read.");
  }

  return new Response(limitBytes(upstream.body, KINDS[kind]), {
    status: 200,
    headers: {
      "Content-Type": `text/plain; charset=${charsetOf(contentType)}`,
      "Cache-Control": "private, max-age=600",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
      "X-Final-Url": current.href,
    },
  });
}
