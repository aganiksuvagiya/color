---
name: workers-free-plan-cpu
description: "HueFlow stays on the Cloudflare Workers FREE plan (10 ms CPU/request); \"Worker exceeded CPU time limit\" caused the 5xx; fix is OpenNext cache interception"
metadata:
  node_type: memory
  type: project
  modified: 2026-11-23T10:00:32.239Z
---

The owner decided on 2026-10-24 to stay on the **Cloudflare Workers free plan** ("mare free vadu j use krvanu che"). Do not push the $5/mo Workers Paid plan again unless they ask. Free means **10 ms CPU per request**, 100K requests/day and 200K Observability events/day.

Evidence (2026-10-24):
- Observability: 204 errors in 7 days, all "Worker exceeded CPU time limit", on `_rsc` prefetches of *static* pages (`/about`, `/blog`, `/shades`).
- Search Console Crawl stats: 6% of Googlebot requests got 5XX (3 months to Oct 21).
- The pages were cache HITs. The CPU went into loading the ~10 MB Next server bundle on cold isolates during traffic bursts.

Fix tested in preview, then **parked** on 2026-10-24 (the owner wants to analyze it before changing anything; the patch is `parked-5xx-cache-interception.patch` in the session notes folder): `enableCacheInterception: true` in `open-next.config.ts`. Prerendered responses come from the small routing layer (`x-opennext-cache: HIT`) without importing `server-functions/default/handler.mjs`. Footer links also got `prefetch={false}` to cut request bursts.

**Update 2026-11-01:**
- **Two traffic drops in Search Console, both after server-side changes:**
  - Aug→Sep: 14.9K→3.93K impressions a month, after commit d13f116 (Aug 31) set dynamicParams=true on the color routes, so every hex URL rendered and crawlers enumerated them.
  - Oct 19: ~240→~10 impressions a day, after the Oct 17 redesign enlarged the bundle.
- **Fix applied:** the owner approved it ("Ha, lagao"), and cache interception went onto branch `week-3`, uncommitted and not deployed.
- **Testing:**
  - Test it with `npx opennextjs-cloudflare preview`. Plain `wrangler dev` (launch.json) doesn't fill the cache, so every page shows MISS there.
  - Results: prerendered pages and _rsc prefetches return HIT; on-demand pages render (MISS); the limiter (now 120/min) still applies to all slug routes, cached ones included.
- **LIVE 2026-11-01:** worker 17df396a (develop 562d8bb, week-3 commit), deployed at the owner's request. Live checks:
  - Prerendered pages and prefetches (including /about, which used to fail) return x-opennext-cache: HIT.
  - Redirects, the hex 404, HSTS, sitemaps and share images are unchanged; client navigation and the generator work.
  - Warm TTFB is about 0.5 s.
- **Next:** after about a week, check Observability for "exceeded CPU" and Search Console Crawl stats for 5xx. Impressions should recover over 2–6 weeks.
- **Checked 2026-11-19:** Crawl stats list no 5XX example after Oct 11 (avg 288 ms). Impressions have not recovered yet (about 10–25 a day). Observability was not checked.

- **Daily request cap, fixed 2026-11-23 (commit e337275, worker 18abb14c):** the 100K requests/day cap (error 1027 above it, reset at midnight UTC) was the launch risk. A homepage visit used 57 Worker requests, mostly viewport `_rsc` prefetches. Now `prefetch={false}` is on every `<Link>`, SessionProvider has `refetchOnWindowFocus={false}`, and the daily-challenge banner fetches once. Live: homepage 4, /generator 3, industry page 3 per visit. That's roughly 25–33K visits a day. The 2 remaining /api/auth/session calls per full load come from next-auth 5.0.0-beta.32's own BroadcastChannel refetch.

**Why:** CPU limits on the free plan are the binding constraint for reliability and for Googlebot crawl health.

**How to apply:**
- Before re-proposing cache interception, bring the owner the error data. It must stay off if Partial Prerendering is ever enabled.
- Avoid adding work to the request path. Prefer prerendering (`generateStaticParams`, static pages) over on-demand renders.
- Watch Observability errors filtered on "exceeded CPU".
- Don't add link-heavy prefetching. New `<Link>` tags need `prefetch={false}` too; Next has no global switch.
- Count Worker requests per visit with the page's resource list (same host, not `/_next/static`, `/cdn-cgi` or file extensions), on the live site or `wrangler dev` with an OpenNext build.

Related: [[slug-rate-limiter-approximate]], [[nextjs-unsupported-build-flag]], [[feedback_weekly_branches]].
