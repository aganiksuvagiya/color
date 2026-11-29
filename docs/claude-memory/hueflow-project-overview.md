---
name: hueflow-project-overview
description: "HueFlow (color/palette site) deployment setup, admin panel, and Cloudflare/Supabase gotchas discovered while debugging live login"
metadata: 
  node_type: memory
  type: project
  modified: 2026-08-14T20:05:23.325Z
---

HueFlow (`hueflow.site`) is a Next.js 15 App Router site deployed to Cloudflare Workers via OpenNext (`npx opennextjs-cloudflare build` then `npx wrangler deploy` — plain `wrangler deploy` reuses cached `.open-next` output if you skip the opennextjs-cloudflare build step, silently deploying stale code). Auth is NextAuth v5 + Google OAuth + Supabase (service-role client) for user/palette/points storage. There is no staging environment — deploy always means production. See [[feedback_no_auto_deploy]].

**Why the gotchas below matter:** several were the root cause of a multi-day live-login outage (2026-08-14/15), each masked by the next until logs (`wrangler tail`) were checked.

- On Cloudflare Workers via OpenNext, `process.env` secrets are populated per-request, but module-top-level code (e.g. `createClient(...)` or `NextAuth({...})` called directly at import time in `lib/auth.ts`) can evaluate before that happens. Fix applied: wrap such clients in lazy getters/Proxies so they only construct on first actual use inside a request handler.
- NextAuth v5 requires `trustHost: true` explicitly for any self-hosted deploy (Vercel auto-trusts, Cloudflare does not) — omitting it throws `UntrustedHost`, shown to users as a generic `error=Configuration` 500.
- `@supabase/postgrest-js`'s typed query builder returns `never` for `.select("specific_column")` (though `.select("*")` is fine) when no `Database` generic is passed to `createClient`. This blocks `next build`'s type-check. Fix: append `.overrideTypes<T, { merge: false }>()` to narrow selects, or `as never` on `.insert()`/`.upsert()` payloads.
- Admin dashboard lives at `/admin` ([app/admin/page.tsx](app/admin/page.tsx) + [components/admin-dashboard.tsx](components/admin-dashboard.tsx)), gated by a hardcoded `ADMIN_EMAIL = "suvagiyaaganik@gmail.com"` check against the session — non-matching users get redirected to `/`. Shows users/palettes/points/point_history with pagination (20/page) and per-user drill-down. Gradients are NOT included — they're stored only in browser localStorage ([lib/storage.ts](lib/storage.ts)), never synced to Supabase, so there's no server-side data for them.
- Google OAuth client ID/secret occasionally got corrupted by copy-paste mistakes when setting `wrangler secret put` values (once literally pasted a shell command as the client ID). If Google returns `invalid_client`/`OAuth client was not found` despite the ID looking right in Console, recreating the OAuth client fresh (Console → Clients → Create client) resolved it reliably — this was NOT a code or publishing-status issue.
