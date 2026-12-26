# Memory Index

- [Contact email preference](contact-email-preference.md) — public site email is suvagiyaaganik@gmail.com, never <owner personal login email, never use on the site>
- [No auto commit](feedback_no_auto_commit.md) — never commit to git without explicit user permission, always ask first
- [No auto deploy](feedback_no_auto_deploy.md) — never run wrangler/npm deploy after code changes unless explicitly asked
- [HueFlow project overview](hueflow-project-overview.md) — OpenNext/Cloudflare deploy setup, admin panel, auth/Supabase gotchas found debugging live login
- [KV quota deploy bypass](kv-quota-deploy-bypass.md) — deploy fails on KV 1000 writes/day limit; use `wrangler deploy --autoconfig=false` after build
- [Static-assets cache](static-assets-cache-plan.md) — live 2026-09-27: incremental cache is read-only static assets, not KV; KV binding removal still pending
- [Hover pattern for color strips](feedback_hover_pattern.md) — palettes page pattern: hover:flex-[3] + dark pill badge (bg-black/55), never dark overlay or scale-y
- [feature/video never merge](feature-video-never-merge.md) — video-only branch; never merge/PR/deploy it; live site came from theme/light-premium-homepage
- [Deploy only from develop](deploy-from-develop.md) — since 2026-10-06 production deploys come only from a clean, up-to-date develop
- [Growth plan in progress](growth-plan-in-progress.md) — worker 44c35a62 (2026-11-25: all 29 industry pages in palette format + homepage guide links); all rewritten pages requested for indexing by Nov 26 (quota ~11/day, Pacific day); recheck Dec 1–3; Pantone 2027 prep live 2026-11-26 as worker 5662aaf3 (on reveal ~Dec 3: fill PANTONE_2027, ask owner, deploy); PH Dec 1 by owner; 2026-11-27 why-no-users research in docs/COMPETITOR-RESEARCH-2026-11.md; page trust fixes (dates, cross-links, palette sheets, share images) live 2026-11-27 as worker b88eee3a; color-blind check on combination pages live 2026-11-27 as worker 5e42b30d; read repo docs/GROWTH-PLAN.md first
- [One dev server only](feedback_one_dev_server.md) — don't start a 2nd `next dev` via preview_start when the user runs one on :3000; shared .next corrupts (auth session 404 overlay)
- [Adsterra ads plan](ads-adsterra-plan.md) — only AdSense in code; Adsterra 300x250 planned, waiting for the ad code
- [Next 16 upgrade live](nextjs-unsupported-build-flag.md) — on Next 16.4.6 since 2026-11-18 (worker 4bb47960); a known-vulnerability SecurityFatalError stops builds, so ask the owner, then patch; webpack builds, middleware.ts kept
- [Slug rate limiter is approximate](slug-rate-limiter-approximate.md) — live limiter overshoots 30/min a lot (eventually consistent); preview is exact; not a bug
- [Weekly branches](feedback_weekly_branches.md) — growth work on week-N branches from develop; stay uncommitted until owner says commit+push at week end
- [Workers free plan CPU](workers-free-plan-cpu.md) — owner stays on free plan (10ms CPU, 100K req/day); 5xx were cold-start CPU; request cap fixed 2026-11-23 (prefetch off on every Link, 3–4 Worker requests/visit)
- [Human-sounding content](feedback_human_content.md) — owner wants content that reads human, not AI; vary page structure, original data, no stock phrasing
- [No AI text on HN etc.](no-ai-text-platforms.md) — HN guidelines + awesome-tailwindcss ban AI-written text; give owner facts only, never draft/polish their post
