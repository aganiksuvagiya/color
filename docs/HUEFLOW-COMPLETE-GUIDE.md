# HueFlow: complete project guide

**Written:** 2026-11-29. **Purpose:** one file with everything about the HueFlow project (the product, the code, hosting, the owner's rules, SEO history, open work and how to move to a new laptop or a new Claude account), so nothing depends on old chat history.

Other docs, for deeper detail:
- `docs/GROWTH-PLAN.md`: the dated log of every change, deploy and Search Console finding.
- `docs/HANDOFF.md`: shorter handoff summary and the 2026-11-29 SEO audit.
- `docs/COMPETITOR-RESEARCH-2026-11.md`: why the site has few users, competitor comparison.
- `docs/LAUNCH-KIT.md`: launch plan and fact sheets.
- `docs/claude-memory/`: copies of the Claude memory notes.

---

## 0. Gujarati ma saransh (owner mate)

- **Site:** hueflow.site, free color palette generator ane color tools. Code GitHub par `aganiksuvagiya/color` ma chhe. Live site hamesha `develop` branch mathi deploy thay chhe.
- **Rules:** Claude tamari "ha" vagar commit, push ke deploy nahi kare. Kaam `week-N` branch par thay chhe ane athvadiya ne ante tame kaho tyare commit/push/deploy thay chhe. `feature/video` kyarey merge nahi karvanu.
- **Secret files** (`.env.local`, `.dev.vars`) git ma nathi. Nava laptop par AirDrop thi lai javani (section 17).
- **Navo Claude:** pehla aa file vanchavo. Te pachhi `docs/GROWTH-PLAN.md` ni chhelli notes.
- **Tamare karvanu:** launch posts (Product Hunt, Reddit, HN) jate lakho, About page mate naam/bio/social links aapo, Search Console ma index check karo, Pantone 2027 announce thay tyare Claude ne kaho.
- **Sauthi moti vaat:** site technical rite barabar chhe. Users ochha hovanu karan backlinks ane launch nathi thayu te chhe, code nahi.

---

## 1. Project overview

| | |
|---|---|
| Product | HueFlow: free color palette generator and color toolkit for designers, developers and marketers |
| Live URL | https://hueflow.site (apex domain; `www` redirects to it) |
| Audience | United States first (English, US spelling) |
| Repo | GitHub `aganiksuvagiya/color` (HTTPS remote) |
| Production branch | `develop` |
| Domain registered | 2026-06-24 |
| Public contact email | `suvagiyaaganik@gmail.com` (the only email allowed on the site) |
| Admin | `/admin`, allowed only for the hard-coded `ADMIN_EMAIL` in the code |

**What the site offers**
- **Palette generator** (`/generator`): space to shuffle, lock colors, undo, image upload, mood prompts, UI preview, accessibility (WCAG) and color-blind panels, export (CSS, Tailwind, JSON, PNG and more). Full-screen app.
- **Tools** (`/tools/*`, 16 tools): contrast checker, contrast fixer, gradient generator, image color extractor, image recolor (SVG), palette visualizer, color harmony, color mixer, color-blind simulator, Tailwind scale generator, design tokens, color animation, brand color analyzer (screenshots a website with headless Chromium), color psychology explorer, collage maker, playground.
- **Standalone tool pages:** color picker, color converter, 15 converter pages (`/hex-to-rgb`, `/rgb-to-hex`, `/hex-to-rgba`, HSL, CMYK, OKLCH...), random color generator, color name finder, color wheel, color mixing chart, pastel colors.
- **Reference and content pages** (314 URLs in the sitemap on 2026-11-29): `/colors` (51), `/best-colors-for` industry pages (28), `/color-meanings` (26 indexable), `/color-palettes` library tags (26), `/color-combinations` (18), `/guides` (15), converters (15), `/tailwind` (14), `/shades-of-*` (12), `/blog` (11), `/gradients` (10), `/palettes` (9), `/brand-colors` (7), `/css-colors` (6), plus developer, explainers, psychology, comparisons, FAQs, accessibility, resources, legal pages.
- **Accounts:** Google sign-in; saved palettes, points, streaks, daily challenge, referrals, community gallery, profile page.
- **Blog posts:** color-of-the-year-2027 (19-pick roundup, Pantone switch ready), thanksgiving-color-palette, hanukkah-colors, winter-color-palette, palettes-on-a-real-website, colors-that-go-with-navy-blue, and four paint pick pages (sherwin-williams-celery, benjamin-moore-webster-green, behr-grounded, valspar-cottage-door).

---

## 2. The owner's rules (always follow)

| # | Rule | Why |
|---|---|---|
| 1 | **Never `git commit` without asking.** Show the change, wait for "commit karo". | The owner wants full control of git history. |
| 2 | **Never deploy without an explicit ask** for that change. | There is no staging. Every deploy goes straight to production. |
| 3 | **Deploy only from a clean, pushed `develop`.** | One deploy branch means what's live is always the tip of `develop`. |
| 4 | **Weekly branches:** growth work goes on `week-N` cut from `develop`, uncommitted during the week; commit and push when the owner says (usually with deploy). The owner's latest instruction wins over this habit. | Each week is reviewed and shipped as one unit. |
| 5 | **Never merge, rebase, cherry-pick, PR or deploy `feature/video`.** | It only holds video projects (`videos/`). |
| 6 | **Only one `next dev` server.** Check port 3000 first. | Two dev servers sharing `.next` corrupt it (auth 404 overlay). Fix: stop, delete `.next`, start one. |
| 7 | **Content must read as human-written**: vary structure, no stock AI phrases ("That's why", tidy triplets, repeated closing lines), original data on every page (computed contrast, real hex pairs, palettes), never invent experience, cite sources for facts. | Template-looking pages were demoted in Oct 2026. |
| 8 | **No AI-written text for Hacker News or awesome-tailwindcss.** Give the owner a fact sheet; they write. Reddit drafts are fine. | Those communities ban generated text. |
| 9 | **Search Console is the owner's account.** Request indexing only after the owner says yes; run "Test live URL" first. | It's their account and quota. |
| 10 | **Swatch strips** use the palettes-page hover: `group/swatch relative flex-1 transition-[flex] duration-300 hover:flex-[3]` plus a dark pill `rounded-full bg-black/55 px-2.5 py-1 font-mono text-[9px] text-white` showing the HEX, then "✓ Copied". Never a dark overlay or `scale-y`. | The owner corrected other attempts. |
| 11 | **Stay on the Cloudflare Workers free plan.** Don't push the paid plan. | Owner decision (2026-10-24). |
| 12 | **Public email is `suvagiyaaganik@gmail.com` only**; never the owner's personal login email. | Owner request. |

---

## 3. Working with the owner

- Writes Gujarati in Latin letters ("ha kr", "deploy karo", "aa saru nthi lagtu"). Reply the same way: short, plain, no jargon.
- Often sends a screenshot and says what's wrong. Fix exactly that; ask before big redesigns. They prefer moderate, clean improvements over radical rewrites, and they discard versions they don't like.
- Ends work with a clear question ("commit karu?", "deploy karu?").
- **Design system** (the "new design", copied from `/palettes`):
  - White pages (`bg-white text-[#1c1712]`), full-width sections (`w-full px-6 sm:px-8 lg:px-12`), sections separated by `border-t border-black/[0.06]`.
  - Header block: breadcrumb, bold H1 (`text-[2.6rem] sm:text-[3.5rem] font-bold tracking-[-0.035em]`), stacked color dots, a bold first sentence.
  - Orange eyebrows `#c2410c`, dark pill buttons `#1c1712` (hover orange), cards `rounded-2xl ring-1 ring-black/[0.07]`.
  - Sticky toolbars at `lg:top-[86px]` with a white backdrop.
  - Visible FAQ accordion (first item open, round +/× toggle) and the same FAQ as JSON-LD.
  - The owner dislikes heavy borders, big empty dashed boxes, gray bands across content, cream backgrounds and framer-motion fade-ins on content. They like full-width layouts (they asked for full-width FAQ and cards).

---

## 4. Tech stack

| Layer | What |
|---|---|
| Framework | Next.js **16.4.6**, App Router, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Build | **webpack** (`next build --webpack`). Turbopack's file tracing drops puppeteer `bidi` files that `app/api/brand-colors` needs. |
| Hosting | Cloudflare Workers (free plan) via OpenNext `@opennextjs/cloudflare` 1.20.13, wrangler 4.152 |
| Auth | NextAuth v5 (beta.32) + Google OAuth, Supabase adapter |
| Database | Supabase (service-role client on the server) |
| Analytics | GA4 `G-5KWENXMSVQ`, Cloudflare Web Analytics |
| Ads | Google AdSense `ca-pub-1726872213486410` (auto ads; script in `app/layout.tsx`, `public/ads.txt`). Adsterra approved, units inactive. |
| Middleware | `middleware.ts` (kept as middleware; `proxy.ts` would be Node-only, experimental on OpenNext) |

### Supabase tables used by the code
`users`, `palettes`, `user_points`, `point_history`, `saved_gradients`, `daily_challenge`, `daily_challenge_tries`. Gradients made in the gradient tool also live in browser localStorage.

### API routes (`app/api/*`)
`auth/[...nextauth]`, `palettes`, `palettes/public`, `points`, `points/award`, `points/history`, `referral/claim`, `daily-challenge`, `gradients`, `saved-gradients`, `colors`, `brand-colors` (headless Chromium screenshot), `animation-presets`, and admin routes `admin/users`, `admin/palettes`, `admin/user-points`, `admin/daily-challenge`.

---

## 5. Hosting and infrastructure (Cloudflare)

- **Worker name:** `hueflow`, custom domain `hueflow.site`.
- **Free plan limits:** 10 ms CPU per request, 100K requests a day (error 1027 above that, resets at midnight UTC), 200K observability events a day.
- **Bindings** (`wrangler.jsonc`): `ASSETS`, `WORKER_SELF_REFERENCE`, `IMAGES`, `SLUG_RATE_LIMITER` (120 requests / 60 s per IP on slug routes), `NEXT_INC_CACHE_KV` (old, unused; removal pending).
- **Cache** (`open-next.config.ts`): prerendered pages are served from Workers static assets, read-only (set/delete are no-ops, no KV writes). `enableCacheInterception: true` answers prerendered pages from the small routing layer before the ~10 MB server bundle loads. This fixed "Worker exceeded CPU time limit" 5xx errors. It must be turned off if Partial Prerendering is ever enabled.
- **Request budget:** every `<Link>` has `prefetch={false}` (a homepage visit used to cost 57 Worker requests; now 3 to 4). Add it to every new link.
- **Rate limiter:** live it's approximate (Cloudflare counts per location, eventually consistent); in local preview it's exact. Not a bug.
- **HTTPS/HSTS:** HTTP to HTTPS is a Cloudflare setting (a `next.config` redirect looped). HSTS header is set.
- **robots.txt:** Cloudflare prepends its own managed block (AI training bots disallowed, `ai-train=no`) to the app's `app/robots.ts`, which allows AI bots. Open decision for the owner (section 15).
- **Production secrets** live in Cloudflare (`wrangler secret`): `AUTH_SECRET`, `AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.
- **IndexNow:** key file `public/ae005b44b3f7999141df5b8a7137d684.txt` (public by design). Run `npm run indexnow -- <paths>` after a deploy.

---

## 6. Code map

```
app/                         routes (App Router)
  page.tsx                   homepage (components/hueflow-homepage.tsx)
  generator/                 palette generator app (components/generator/*)
  convert/[pair]/            converter pages, served at /hex-to-rgb etc. by a rewrite
  shades/[color]/            served at /shades-of-<color> by a rewrite
  color-palettes/[tag]/      palette library tags
  blog/[slug]/               blog posts
  sitemap*.xml/route.ts      sitemap index + 8 sitemaps
  robots.ts, llms.txt/, llms-full.txt/, opengraph-image.tsx, apple-icon.tsx
lib/seo/                     almost all SEO content and config
  content.ts                 base content collections and hubs
  programmatic.ts            generated color/brand pages
  tool-pages.ts              tool page copy, FAQs
  guide-pages.ts             color mixing chart, color wheel, pastel colors text
  color-pages-rich.ts        hand-written /colors rewrites
  color-meanings-rich.ts     hand-written meaning rewrites
  color-combinations-rich.ts hand-written combination rewrites
  industry-palettes.ts       /best-colors-for palettes (previewed, WCAG-checked)
  content-dates.ts           "Updated" dates + sitemap lastmod (one map)
  color-redirects.ts         308 redirects read by next.config.ts
  converter-specs.ts         converter pairs (also read by next.config.ts)
  schema.ts                  JSON-LD builders with stable @ids
  page-utils.tsx             metadata builder, hub SEO titles (hubSeo)
  sitemaps.ts, site-config.ts (socialProfiles for sameAs: still empty)
lib/blog/                    posts.ts (metadata, FAQs, sources), color-of-the-year-2027.ts
lib/colorblind.ts            Machado 2009 model, deltaE helpers
components/seo/              shared page templates (content, hub, shades, converter,
                             tool sections, page-ui helpers, OG frames, palette sheets)
components/blog/             blog layout, blocks, post bodies
scripts/indexnow.mjs         IndexNow submit script
docs/                        guides and logs (this file)
```

---

## 7. Commands and checks

```bash
npm run dev                  # next dev --webpack on :3000 (one server only)
npx tsc --noEmit             # type check
npx eslint <files>           # lint; quote paths containing [ ] and use xargs in zsh
npm run preview              # OpenNext build + local Workers preview (fills the cache)
npm run deploy               # OpenNext build + deploy = PRODUCTION
npm run indexnow -- /path    # after deploy
npx wrangler deployments list
npx wrangler whoami
```

**Before saying a change is done:** `tsc` and `eslint` clean, check in the browser (desktop 1440 and mobile 375, no horizontal overflow), test the interactions.

**Deploy checklist** (only when the owner asks):
1. Work branch committed and pushed, fast-forwarded into `develop`, `develop` pushed, `git status` clean.
2. Stop the dev server. `npm install` if `package-lock.json` changed.
3. `npx opennextjs-cloudflare build`, then `npx opennextjs-cloudflare deploy`. Note the worker version ID.
4. Live check: status 200, `x-opennext-cache: HIT`, title, canonical, robots. For a few seconds after a deploy the old version can still answer; re-check before calling it broken.
5. IndexNow for changed URLs. Ask before Search Console "Request indexing" (about 11 a day, counted per US Pacific day).
6. Write the live note (commit, worker ID, checks) in `docs/GROWTH-PLAN.md`.

**Rollback:** `npx wrangler deployments list`, then `npx wrangler rollback <version-id>`, only with the owner's OK.

---

## 8. Git and branches (2026-11-29)

- `develop`: production. `90e54e0` (docs on top of the live code `5f56c0a`).
- `week-4`: current work branch; one docs commit ahead of `develop` (`5bcea0c`), pushed.
- `week-1`, `week-2`, `week-3`, `feature/new-feature`, `feature/top3-pages`, `feature/blog-posts`, `feature/industry-palettes`, `upgrade/next-16`: all merged into `develop`.
- `feature/video`: video projects, never merge. `main`: old, not used for deploys. `theme/light-premium-homepage`: where the site was deployed from before 2026-10-06.
- Commit messages end with a `Co-Authored-By` line for Claude when Claude makes the commit.

---

## 9. Live state (2026-11-29)

- Live worker `5e42b30d` (code from `5f56c0a`, color-blind check on combination pages).
- 314 sitemap URLs, all 200 from cache; audit details in `docs/HANDOFF.md` section 9.
- Search Console: August 2026 peak 228 clicks / 14.9K impressions a month. Drop on Oct 19, 2026. Late Oct to late Nov about 13 to 20 clicks a month, almost all the brand query "hueflow" (position 2 to 3; a Coolmath game and an itch.io app share the name). Daily impressions rose from about 8 to 28 after the Nov 14 rewrites. About 245 indexed / 314 not indexed (Nov 16); all rewritten pages have had "Request indexing".
- GA4 Oct 30 to Nov 26: 157 sessions; 11 from chatgpt.com (best engagement); none yet from Reddit, HN or Product Hunt.
- One external link in Search Console (Nov 27).

---

## 10. SEO and growth history

| When | What happened |
|---|---|
| Aug 2026 | Best month: `/best-colors-for/*` industry pages at positions 5 to 8 brought most non-brand clicks. |
| Aug 31 | `dynamicParams=true` on color routes let crawlers enumerate hex URLs; impressions fell to 3.93K in September. Arbitrary hex slugs now 404 in middleware. |
| Oct 6 to 17 | Growth plan phases 1 to 4: shades pages, palette library, color codes chart, sitemaps and navigation. Whole-site redesign to the white "new design". SEO/AEO/GEO push: brand entity schema, keyword titles, 14 converter pages, random color generator, color name finder, llms.txt and llms-full.txt. |
| Oct 19 | Sharp drop (about 240 to 10 impressions a day): site-quality demotion after many look-alike template pages and a heavier bundle. |
| Oct 21 to 23 | Color mixing chart, color wheel, pastel colors pages; blog started; Next.js 16 upgrade; share images; industry palette pages. |
| Oct 24 | Weeks 1 to 2 live: real dates, schema cleanup, Christmas palettes, merged duplicate tools (308s), 127 template meaning pages noindexed, HSTS. |
| Nov 1 | 5xx fix (cache interception); 104 template `/colors` pages noindexed, 47 kept; meaning twins redirect to `/colors`. |
| Nov 14 to 18 | Rich rewrites: color pages, meanings, combinations; holiday blog posts; 2027 color roundup; Next 16.4.6. |
| Nov 19 | Accessibility pass (axe contrast failures 335 to 6). Pause on new pages until about Dec 3; focus on launch and links. |
| Nov 20 to 27 | Ecommerce, finance, AI and dark-mode guides rewritten; all 14 old-format industry pages rewritten; homepage links to the best palette pages; request cap fix (prefetch off); Pantone 2027 prep; trust fixes (visible dates, cross-links, palette sheet images, share images); color-blind check on combination pages. |

**What works:** `/best-colors-for/*` industry pages with previewed, WCAG-checked palettes (the only format with non-brand clicks), rich rewrites with original data, answer-first content, visible FAQ + FAQPage schema.

**What hurt:** many look-alike template pages, crawlable infinite hex URLs, the server bundle's CPU cost on the free plan.

**SEO building blocks in place:** stable `@id` Organization/WebSite/SoftwareApplication schema, BreadcrumbList on almost every page, FAQPage, Article with real dates, visible "Updated" dates, sitemap lastmod, canonical on every page, noindex on template pages, 308s for merged pages, llms.txt and llms-full.txt, IndexNow, share images for most pages.

---

## 11. Content rules (for every new or rewritten page)

1. Answer the real search question in the first sentence.
2. Original data only HueFlow can give: contrast ratios computed from the actual hex pairs, palettes previewed on a page, color-blind (Machado 2009) checks, counts from the site's own data.
3. Vary structure between pages (sections, FAQ count, order, length).
4. No invented experience or fake stats; cite sources for facts (with links).
5. Prefer rewriting an existing URL over adding a new look-alike page.
6. Pause rule: until about Dec 3, 2026 only fixes to existing pages (Pantone 2027 is the exception).

---

## 12. Launch and promotion

- The owner posts everything; never post for them. Plan in `docs/LAUNCH-KIT.md`: Product Hunt (planned Tue Dec 1, 12:01 am PT), Show HN (owner writes it), Reddit (r/SideProject, r/webdev, r/web_design; drafts fine), Showoff Saturday, then Uneed, AlternativeTo, TOOOLS.design.
- Unique angle for launch: color-blind preview of a full website, role-based WCAG checks, palettes previewed on real UI.

---

## 13. Open items and calendar

| When | What | Who |
|---|---|---|
| Dec 1 | Product Hunt launch | Owner posts |
| Dec 1 to 3 | Search Console: check indexing of rewritten pages | Owner + Claude |
| About Dec 3 | Pantone 2027 reveal: fill `PANTONE_2027` in `lib/blog/color-of-the-year-2027.ts`, check, deploy on OK, IndexNow, request indexing (steps in `docs/GROWTH-PLAN.md`, "Pantone 2027 prep") | Claude, owner approves |
| Anytime | About page with a real person author + `socialProfiles` (`sameAs`) | Owner sends name, bio, profile links |
| Anytime | Adsterra 300x250 (plan in `docs/GROWTH-PLAN.md`, "Ads") | Owner sends ad code |
| Anytime | robots.txt: keep Cloudflare's managed AI block (and drop training bots from `app/robots.ts`) or turn it off | Owner decides in Cloudflare |
| After the pause | More industry pages (fashion, tech, gaming first), base-hue batch 3, remaining combination templates | Claude |
| SEO audit fixes | Shorten 28 long titles, hub titles via `buildHubMetadata`, share images on 6 pages, description lengths, `/color-palette-generator` orphan, `/community` in sitemap, `www` redirect chain (details in `docs/HANDOFF.md` section 9) | Claude, on OK |
| Pending | `/generator` and header redesign decisions; remove unused KV binding; check signed-in `/profile` | Owner decides |

---

## 14. Gotchas

- Workers populate `process.env` per request: create Supabase and NextAuth clients lazily, not at import time. NextAuth needs `trustHost: true`.
- Google OAuth `invalid_client`: recreate the OAuth client (copy-pasted secrets got corrupted before).
- Plain `wrangler dev` doesn't fill the cache (everything MISS); use `npm run preview`.
- `www.hueflow.site` used to produce 5xx in crawl stats; HTTP→HTTPS must be a Cloudflare toggle.
- SSR HTML may contain `<!-- -->` between text parts (e.g. `4<!-- --> Ready-to-Use`); match it in checks.
- Python `subprocess` text mode turns `\r\n` into `\n`.
- Search Console: deep links accept filters (`&page=!<exact url>`, `&page=*<contains>`, `&query=~<regex>`); the inspection dialog's Dismiss button moves; "Something went wrong" on Test live URL usually passes on a second try; request quota is about 11 a day per Pacific day.
- Right after a deploy, some requests can still hit the old version for a few seconds.
- The PageSpeed Insights API is often out of quota; use pagespeed.web.dev in the browser.

---

## 15. Decisions waiting on the owner

1. robots.txt: Cloudflare managed AI block vs the app's AI allow list.
2. `/generator` redesign scope and the header.
3. `/color-palette-generator` vs `/generator` (link or redirect).
4. About page author details and social profiles.
5. Adsterra ad code; AdSense auto-ads settings.

---

## 16. Accounts and services (no secrets here)

- **GitHub:** `aganiksuvagiya/color`.
- **Cloudflare:** Workers (`hueflow`), DNS, SSL, AI Crawl Control/robots, Web Analytics. Check with `npx wrangler whoami`.
- **Google:** Search Console (owner's account), GA4 `G-5KWENXMSVQ`, AdSense `ca-pub-1726872213486410`, Google Cloud OAuth client for sign-in.
- **Supabase:** project holding the tables in section 4.
- **Bing Webmaster / IndexNow:** IndexNow key file in `public/`.
- **Adsterra:** site approved, 3 inactive units (160x300, 300x250, native).

---

## 17. Moving to a new laptop

### Files to AirDrop (not in git, on purpose)

| File | Location on the current laptop | What it is |
|---|---|---|
| `.env.local` | `/Users/user/Documents/Aganik_pro/color/.env.local` | Local secrets: `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` |
| `.dev.vars` | `/Users/user/Documents/Aganik_pro/color/.dev.vars` | Variables for local Workers preview (`NEXTJS_ENV`) |
| `.env.local.example` | `/Users/user/Documents/Aganik_pro/color/.env.local.example` | Ignored by git and holds real-looking values; treat as secret |
| `videos/` (72 MB, optional) | `/Users/user/Documents/Aganik_pro/color/videos/` | HyperFrames video projects |
| Claude memory (optional) | `/Users/user/.claude/projects/-Users-user-Documents-Aganik-pro-color/memory/` | Claude's notes; a copy is in `docs/claude-memory/` |

In Finder, press **Cmd + Shift + .** to show hidden dot-files, then right-click → Share → AirDrop. Never send the secret files by email, chat or git.

### Setup

```bash
git clone https://github.com/aganiksuvagiya/color.git
cd color
git checkout develop
npm install
npx wrangler login
```

Then put `.env.local` and `.dev.vars` into the `color` folder, run `npm run dev`, and confirm `npx wrangler whoami` shows the HueFlow Cloudflare account before any deploy. Sign in to GitHub for `git push`, and to Search Console / GA4 in the browser. Production secrets are already in Cloudflare; nothing to copy for them.

---

## 18. Starting a new Claude session or account

Open the `color` folder and send:

> Pehla `docs/HUEFLOW-COMPLETE-GUIDE.md` ane `docs/GROWTH-PLAN.md` ni chhelli notes vanchi le. Rules follow kar: maari "ha" vagar commit, push ke deploy nahi. Gujarati (Latin letters) ma jawab aap.

If the new session forgets the rules, ask it to copy `docs/claude-memory/*` into its memory folder.
