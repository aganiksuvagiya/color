import { NextResponse, type NextRequest } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

import { findNamedColorByHex, findNamedColorBySlug, normalizeHexColor } from "@/lib/color-names";
import { isRedirectedColorMeaning } from "@/lib/seo/color-redirects";

const HEX_COLOR_ROUTE = /^\/(colors|color-meanings)\/([^/]+)\/?$/;

// CSS names for colors this site files under another name: aqua is the same #00FFFF as cyan, and
// fuchsia the same #FF00FF as magenta. Search Console listed /colors/aqua and /colors/fuchsia as
// 404s (2026-12-19).
const COLOR_NAME_ALIASES: Record<string, string> = { aqua: "cyan", fuchsia: "magenta" };

/** The named color a slug stands for under another name: aqua, fuchsia, or a "grey" spelling. */
function findNamedColorByAlias(slug: string) {
  const alias = COLOR_NAME_ALIASES[slug] ?? (slug.includes("grey") ? slug.replace(/grey/g, "gray") : undefined);
  return alias ? findNamedColorBySlug(alias) : undefined;
}

/** A slug's hex code, also from the three-digit shorthand (fff is #FFFFFF, f00 is #FF0000). */
function hexFromSlug(slug: string): string | null {
  const short = /^#?([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(slug);
  return normalizeHexColor(short ? short.slice(1).map((c) => c + c).join("") : slug);
}

// Arbitrary hex slugs (e.g. /color-meanings/1372f6) 404 in page-utils, but Next
// still does a full render to produce that 404, and crawlers enumerate these by
// the thousand. Answer them here instead, before any render work. Named colors
// and hex codes that duplicate a named color (which canonicalize) still pass through.
function isArbitraryHexSlug(pathname: string) {
  const match = HEX_COLOR_ROUTE.exec(pathname);
  if (!match) return false;

  let slug: string;
  try {
    slug = decodeURIComponent(match[2]).toLowerCase();
  } catch {
    return false;
  }
  if (findNamedColorBySlug(slug)) return false;

  const hex = hexFromSlug(slug);
  return hex !== null && !findNamedColorByHex(hex);
}

// A hex slug that spells a named color (/colors/ffd700 is gold) used to render a full page
// with a canonical to /colors/gold. Google kept crawling about 30 of them and filed them under
// "Crawled - currently not indexed" (SEO audit 2026-12-14), so send them to the named page
// instead. The target is the page the canonical pointed at: a meaning page that itself
// redirects (redirectedColorMeanings) goes straight to /colors/<name>, so there is no chain.
// The same goes for another name of a color (/colors/aqua is cyan, /colors/grey is gray) and
// for three-digit hex (/colors/fff is white).
function hexDuplicateTarget(pathname: string): string | null {
  const match = HEX_COLOR_ROUTE.exec(pathname);
  if (!match) return null;

  let slug: string;
  try {
    slug = decodeURIComponent(match[2]).toLowerCase();
  } catch {
    return null;
  }
  if (findNamedColorBySlug(slug)) return null;

  const hex = hexFromSlug(slug);
  const named = findNamedColorByAlias(slug) ?? (hex ? findNamedColorByHex(hex) : undefined);
  if (!named) return null;

  if (match[1] === "color-meanings" && !isRedirectedColorMeaning(named.slug)) {
    return `/color-meanings/${named.slug}`;
  }
  return `/colors/${named.slug}`;
}

// These routes render on-demand for any slug not prerendered at build time
// (dynamicParams = true), and those renders are never cached (the incremental
// cache is read-only static assets), so a crawler enumerating many distinct
// slugs burns the per-request CPU budget. Rate limit per client IP before any
// of that work happens.
export const config = {
  matcher: [
    "/colors/:slug",
    "/color-meanings/:slug",
    "/color-psychology/:slug",
    "/comparisons/:slug",
    "/best-colors-for/:slug",
    "/css-colors/:slug",
    "/brand-colors/:slug",
    "/tailwind/:slug",
    "/faqs/:slug",
    "/guides/:slug",
    "/explainers/:slug",
    "/accessibility/:slug",
    "/color-combinations/:slug",
    "/developer/:slug",
  ],
};

export default async function middleware(request: NextRequest) {
  const duplicateTarget = hexDuplicateTarget(request.nextUrl.pathname);
  if (duplicateTarget) {
    const url = request.nextUrl.clone();
    url.pathname = duplicateTarget;
    url.search = "";
    return NextResponse.redirect(url, 308);
  }

  if (isArbitraryHexSlug(request.nextUrl.pathname)) {
    return new NextResponse("Not found", {
      status: 404,
      headers: {
        "Cache-Control": "public, max-age=86400",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  const { env } = getCloudflareContext();
  const rateLimiter = (env as Record<string, unknown>).SLUG_RATE_LIMITER as
    | { limit: (options: { key: string }) => Promise<{ success: boolean }> }
    | undefined;

  if (!rateLimiter) {
    return NextResponse.next();
  }

  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  const { success } = await rateLimiter.limit({ key: ip });

  if (!success) {
    return new NextResponse("Too many requests, please slow down.", {
      status: 429,
      headers: { "Retry-After": "60" },
    });
  }

  return NextResponse.next();
}
