# HueFlow handoff (read this first)

Written 2026-11-29 so a new Claude account, session or developer can pick up the project without the old chat history. It summarizes everything; the long, dated details live in:

- `docs/GROWTH-PLAN.md`: the running log of every SEO/design change, deploy and Search Console finding (1,000+ lines, newest notes near each section).
- `docs/COMPETITOR-RESEARCH-2026-11.md`: why the site gets few users, competitor comparison (2026-11-27).
- `docs/LAUNCH-KIT.md`: launch plan and fact sheets for Product Hunt, Show HN, Reddit.
- `docs/claude-memory/`: copies of the Claude memory notes (rules and lessons) as of 2026-11-29. A new Claude profile does not inherit memory, so re-read or re-import these.

---

## 1. Project and owner

- **HueFlow** (`hueflow.site`): free color palette generator and color toolkit (generator, picker, converter, contrast checker, gradients, color wheel, color mixing chart, palette library, color pages, guides, blog). Target audience: US.
- **Repo:** GitHub `aganiksuvagiya/color`. Production branch: `develop` (see rules).
- **Owner:** writes in Gujarati in Latin letters ("ha kr", "deploy karo"). Reply the same way, short and plain. They often send screenshots of the page and say what to change.
- **Public contact email on the site:** `suvagiyaaganik@gmail.com` only. Never put the owner's personal login email on the site.
- **Admin page:** `/admin` (hard-coded `ADMIN_EMAIL` check in the code).

## 2. Rules the owner set (always follow)

1. **Never commit without asking.** Make changes, show them, wait for "commit karo".
2. **Never deploy without an explicit ask** for that change. There is no staging: every deploy is production.
3. **Deploy only from a clean, pushed `develop`.** Work branches are merged (fast-forward) into `develop` first.
4. **Weekly branches:** growth work goes on `week-N` branches cut from `develop`, left uncommitted during the week; commit and push when the owner says (often "commit + push + deploy"). The owner's latest instruction wins over this habit.
5. **Never merge `feature/video`** (video projects only).
6. **One dev server only.** Two `next dev` servers in the same folder corrupt `.next`. Check port 3000 before starting one.
7. **Content must read as human-written.** Vary page structure, no stock AI phrasing, put original data on every page (computed contrast, palettes, real hex pairs), never invent experiences, cite sources for facts.
8. **No AI-written text for Hacker News or awesome-tailwindcss** (their rules ban it). Give the owner a fact sheet; they write the post. Reddit drafts are fine.
9. **Search Console is the owner's account:** only request indexing after the owner says yes, and run "Test live URL" first.
10. **Swatch strips** use the palettes-page hover pattern: `hover:flex-[3]` widening plus a dark pill `bg-black/55` with the hex; never a dark overlay or `scale-y`.
11. **Free Cloudflare plan stays** (owner decision). Don't push the paid plan.

## 3. Tech stack and hosting

- **Next.js 16.4.6** (App Router, React 19, Tailwind 4), built with **webpack** (`next build --webpack`; Turbopack's tracing breaks the puppeteer files used by `app/api/brand-colors`).
- **Auth:** NextAuth v5 beta + Google OAuth + Supabase (users, palettes, points). Gradients are only in browser localStorage.
- **Hosting:** Cloudflare Workers **free plan** (10 ms CPU per request, 100K requests/day) via OpenNext (`@opennextjs/cloudflare` 1.20.13, wrangler 4.152).
- **Cache:** `open-next.config.ts` serves prerendered pages from Workers static assets (read-only; no KV writes) and `enableCacheInterception: true` answers prerendered pages before the big server bundle loads. Must be turned off if Partial Prerendering is ever enabled.
- **Request budget:** `prefetch={false}` on every `<Link>` (a homepage visit used 57 Worker requests before, 3 to 4 now). New links need it too.
- **Rate limiter:** `middleware.ts` (kept as middleware, not `proxy.ts`) limits slug routes with `SLUG_RATE_LIMITER` (120/60 s). Live it is approximate by Cloudflare's design.
- **wrangler.jsonc** still has the old `NEXT_INC_CACHE_KV` binding (unused, removal pending).
- **Analytics and ads:** GA4 `G-5KWENXMSVQ`, Cloudflare Web Analytics, Google AdSense `ca-pub-1726872213486410` (script in `app/layout.tsx`, `public/ads.txt`). Adsterra: site approved, 3 units inactive, waiting for the owner's ad code (only the 300x250 is planned).
- **IndexNow:** `npm run indexnow -- <paths>` or `-- --sitemap` after a deploy (key file is `public/ae005b44b3f7999141df5b8a7137d684.txt`, public by design).

## 4. Commands

```bash
npm run dev                 # next dev --webpack on :3000 (only one at a time)
npx tsc --noEmit            # type check
npx eslint <files>          # lint (quote paths with [ ] in them; use xargs in zsh)
npm run deploy              # opennextjs-cloudflare build + deploy (production!)
npm run indexnow -- /path   # tell Bing/Yandex a page changed, after deploying
```

**Deploy checklist** (only when the owner asks):
1. Work branch committed and pushed, fast-forwarded into `develop`, `develop` pushed, `git status` clean.
2. Stop the dev server. Run `npm install` if `package-lock.json` changed.
3. `npx opennextjs-cloudflare build`, then `npx opennextjs-cloudflare deploy`. Note the worker version ID.
4. Check live pages (status 200, `x-opennext-cache: HIT`, title, canonical, robots). Right after a deploy the old worker can answer for a few seconds; re-check before calling something broken.
5. IndexNow for changed URLs. Ask the owner before Search Console "Request indexing" (about 11 requests a day, counted per US Pacific day).
6. Write the live note (commit, worker ID, checks) in `docs/GROWTH-PLAN.md`.

**Rollback:** `npx wrangler deployments list` shows versions; `npx wrangler rollback <version-id>` (ask the owner first).

## 5. Code map

- `app/`: routes. Notable: `app/convert/[pair]` (served at `/hex-to-rgb` etc. by a rewrite), `app/shades/[color]` (served at `/shades-of-<color>`), `app/blog/[slug]`, `app/color-palettes/[tag]`, sitemaps in `app/sitemap-*.xml/route.ts`, `app/robots.ts`, `app/llms.txt`, `app/llms-full.txt`.
- `lib/seo/`: almost all SEO content and config.
  - `content.ts` (base content collections and hubs), `programmatic.ts`, `tool-pages.ts` (tool page copy and FAQs), `guide-pages.ts`.
  - Rich, hand-written rewrites: `color-pages-rich.ts`, `color-meanings-rich.ts`, `color-combinations-rich.ts`, `industry-palettes.ts`.
  - `content-dates.ts` (visible "Updated" dates and sitemap lastmod from one map), `color-redirects.ts` (308s read by `next.config.ts`), `converter-specs.ts` (converter pairs, also read by `next.config.ts`).
  - `schema.ts` (JSON-LD builders with stable `@id`s), `page-utils.tsx`, `sitemaps.ts`, `site-config.ts` (`socialProfiles` for `sameAs` is still empty).
- `lib/blog/`: `posts.ts` (blog metadata, FAQs, sources) and `color-of-the-year-2027.ts` (data for the 2027 roundup; filling `PANTONE_2027` turns on `/blog/pantone-color-of-the-year-2027`).
- `components/seo/`: shared page templates (content page, hub, shades, palettes landing, converter, tool sections, `page-ui.tsx` helpers, OG frames, palette sheet images).
- `components/blog/`: blog layout, blocks and post bodies.
- `lib/colorblind.ts`: Machado 2009 color-blindness model, shared ΔE helpers.

## 6. Gotchas learned the hard way

- On Workers, `process.env` secrets exist per request: create Supabase/NextAuth clients lazily, not at import time. NextAuth needs `trustHost: true`.
- Google OAuth `invalid_client`: recreate the OAuth client; copy-pasted secrets got corrupted before.
- HTTPS redirect must be a Cloudflare setting; a `next.config` redirect looped.
- Plain `wrangler dev` does not fill the cache (every page MISS); test with `npx opennextjs-cloudflare preview`.
- In SSR HTML some text renders with `<!-- -->` between parts (e.g. `4<!-- --> Ready-to-Use`); match that in live checks.
- Python `subprocess` in text mode turns `\r\n` into `\n`; split curl headers on that.
- Search Console UI: deep links take filters (`&page=!<exact url>`, `&page=*<contains>`, `&query=~<regex>`); the inspection dialog's Dismiss button moves, find it each time.
- Pages added in bulk with the same template got demoted in Oct 2026; rewrite in place with unique data instead of adding look-alike pages.

## 7. State on 2026-11-29

- **Live:** worker `5e42b30d`, built from `5f56c0a` ("Color-blind check on color combination pages"). `develop` = `origin/develop` = `90e54e0`, which only adds docs on top (this handoff, the SEO audit, `docs/claude-memory/`, new-laptop setup).
- **Branches:** `develop` (production), `week-4` (current work branch). On 2026-11-29 `week-4` was fast-forwarded to `90e54e0`, then got one docs commit (the live notes in `docs/GROWTH-PLAN.md` and this state update) and was pushed. So `week-4` is one docs commit ahead of `develop` and can fast-forward into it; nothing is left uncommitted. Older `week-1..3`, `feature/*`, `upgrade/next-16` (all merged). `main` is old and not used for deploys.
- **Sitemap:** 314 URLs, all return 200 and serve from cache (`HIT`), checked 2026-11-29.
- **Traffic (Search Console):** August 2026 peak 228 clicks / 14.9K impressions a month (mostly `/best-colors-for/*` at positions 5 to 8). Drop on Oct 19, 2026 (site-quality demotion after many template pages, plus noindexing of meaning pages). Late Oct to late Nov: about 13 to 20 clicks a month, almost all the brand query "hueflow". Daily impressions rose from about 8 to 28 after the Nov 14 rewrites. GA4 Oct 30 to Nov 26: 157 sessions, 11 from chatgpt.com.
- **Why few users (research 2026-11-27):** no launch/distribution yet, only 1 external link (new domain, registered 2026-06-24), the Oct 19 drop, head terms owned by big brands, a shared name ("Hueflow" games/apps rank for the brand), few trust signals (no person author).
- **Indexing:** all rewritten pages have had "Request indexing" (Nov 17 to Nov 27); recheck Dec 1 to 3.

## 8. Open items and next steps

- **Pantone 2027** (reveal expected around Dec 3, 2026): fill `PANTONE_2027` in `lib/blog/color-of-the-year-2027.ts`, check, ask the owner, deploy, IndexNow, request indexing. Steps are in `docs/GROWTH-PLAN.md` ("Pantone 2027 prep").
- **Pause on new pages until about Dec 3** (owner decision 2026-11-19): fixes to existing pages only; focus on launch and links.
- **Launch:** the owner posts on Product Hunt (planned Dec 1), Show HN, Reddit, Showoff Saturday, then directories (Uneed, AlternativeTo, TOOOLS.design). Never post for them.
- **Trust:** About page with a real person author, and `socialProfiles` (`sameAs`) in `lib/seo/site-config.ts`. Both wait on the owner's name, bio and profile links.
- **After the pause:** more `/best-colors-for/*` industry pages (the only format with non-brand clicks): fashion, tech, gaming first; base-hue batch 3; remaining `/color-combinations` templates.
- **Ads:** Adsterra 300x250 when the owner sends the ad code (plan in `docs/GROWTH-PLAN.md`, "Ads").
- **Robots.txt (found 2026-11-29):** Cloudflare's managed robots.txt is prepended to ours. It disallows AI training bots (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended...) while our own rules allow them, so the file sends mixed signals. AI search bots (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot) are allowed either way. The owner should pick one: keep Cloudflare's managed block (Cloudflare dashboard, AI Crawl Control / robots.txt setting) and drop the training bots from `app/robots.ts`, or turn Cloudflare's off.
- **Small:** `http://www.hueflow.site/` takes two redirects (to `https://www`, then to the apex); remove the unused KV binding; check the signed-in `/profile` view.

## 9. SEO audit of the live site (2026-11-29)

Crawled all 314 sitemap URLs on hueflow.site (one request at a time), plus the 191 internal links that point outside the sitemap.

**Healthy:** every sitemap URL returns 200 from cache (`HIT`), no redirects or noindex inside the sitemap, every canonical points to the page itself, no duplicate titles or descriptions, exactly one H1 per page, all JSON-LD parses (FAQPage on 295 pages, BreadcrumbList 306, Article 194), no broken internal links, no images without alt, HTTPS + HSTS + security headers, 404s for unknown pages and arbitrary hex slugs, `/tools/picker` and `/convert/*` 308 correctly.

**To fix (in order of value):**
1. **28 titles over 70 characters** (up to 95, e.g. `/brand-colors/healthcare`, `/explainers/why-blue-and-orange-works`, several `/best-colors-for/*`). Google cuts them around 60 and may rewrite them. Shorten to about 55 to 60 before " | HueFlow".
2. **Generic hub titles:** `/faqs` ("FAQs"), `/guides`, `/explainers`, `/comparisons`, `/resources` set their own short `metadata.title`, so the keyword titles in `hubSeo` (`lib/seo/page-utils.tsx`) are never used. Switch those pages to `buildHubMetadata`.
3. **6 pages without a share image** (`og:image`): `/generator`, `/color-picker`, `/color-palette-generator`, `/color-palette-from-image`, `/color-converter`, `/tailwind-colors`. Their own `openGraph` object replaces the default; add `images`.
4. **Descriptions:** about 10 are 185 to 208 characters (e.g. `/tailwind`, `/color-wheel`, `/about`, some `/colors/*`), and about 10 are under 90 (`/css-colors/*`, `/faqs/cta-colors`, `/comparisons`). Aim for 140 to 160.
5. **`/color-palette-generator` is an orphan:** no other page links to it, and it competes with `/generator` for the same phrase. Decide: link it, or 308 it to `/generator` (part of the pending generator decision).
6. **`/community` is indexable but missing from the sitemap.** Add it, or noindex it if it stays thin.
7. **Internal links to noindex pages:** `/color-meanings` lists 124 noindexed meaning pages (190 such links in total). Not an error (they are `noindex,follow`), but it spends crawl budget on pages that can't rank.
8. **Thin hubs:** `/explore` (~200 words), `/resources`, `/accessibility`, `/comparisons`, `/faqs`, `/web-design`, `/css-colors`, `/marketing-colors` (~220 to 270 words). A short, specific intro on each would help. `/generator` has 13 words of text (it's the app; `/color-palette-generator` carries the content).
9. **Heavy HTML:** `/colors` is 381 KB, several industry pages 200 to 250 KB. Fine for now, watch Core Web Vitals.
10. **robots.txt** sends mixed signals (Cloudflare's managed block disallows AI training bots that our own rules allow). Owner decision, see section 8.
11. **Redirect chain:** `http://www.hueflow.site/` goes to `https://www` and then to the apex (two hops). A single Cloudflare redirect rule from `www` to the apex would fix it.

**Not measured:** page speed. The PageSpeed API quota was used up and a local Lighthouse run was not allowed. Run https://pagespeed.web.dev for `/`, `/generator` and one blog post, or check Core Web Vitals in Search Console.

**Off-page (the real bottleneck):** only one external link was found in Search Console (Nov 27). Launch posts and directory listings matter more than any fix above.

## 10. Moving to a new laptop

Everything in the code and docs is on GitHub (`develop`, plus every work branch; all local branches were checked on 2026-11-29 and their commits are in `develop`). What is **not** in git, on purpose:

- **Secrets:** `.env.local` and `.dev.vars` (Google OAuth, NextAuth secret, Supabase service-role key). Never commit them. Copy them to the new laptop through a password manager or an encrypted USB, not through git, email or chat. Production uses Cloudflare secrets (`wrangler secret put ...`), which stay in the Cloudflare account. `.env.local.example` is also ignored, and it holds real-looking values, so treat it as a secret too.
- **`videos/`** (about 72 MB, the HyperFrames video projects, ignored here and versioned only on `feature/video`). Copy the folder if you need the renders.
- **`.claude/settings.local.json`** (local Claude permissions) and `.claude/worktrees/` (temporary).

Setup on the new laptop:

```bash
git clone https://github.com/aganiksuvagiya/color.git
cd color
git checkout develop
npm install
npx wrangler login
```

Then copy `.env.local` and `.dev.vars` into the project folder, run `npm run dev`, and check `npx wrangler whoami` shows the HueFlow Cloudflare account before any deploy. Sign in to GitHub (for `git push`) and to Search Console / GA4 in the browser.

## 11. How to start in a new session

1. Read this file, then the newest notes in `docs/GROWTH-PLAN.md`.
2. `git fetch && git status`; confirm which branch the owner wants (usually a fresh `week-N` from `develop`).
3. Don't commit, push or deploy until the owner says so. Reply in Gujarati (Latin letters).
