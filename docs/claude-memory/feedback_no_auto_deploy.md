---
name: feedback-no-auto-deploy
description: "Don't run wrangler deploy / npm run deploy after code changes unless the user explicitly asks for that deploy"
metadata: 
  node_type: memory
  type: feedback
  modified: 2026-08-14T20:05:01.408Z
---

Never deploy (wrangler deploy / npm run deploy / opennextjs-cloudflare deploy) after making code changes unless the user explicitly says to deploy that specific change. Make and leave changes local/uncommitted-to-live until asked.

**Why:** User said "na aem na kr hu push krvanu kv tyare j krvu nkr thodik vare ne thodik vare deploy thase" — they don't want frequent/automatic deploys to the live site (hueflow.site) after every small change, since there's no staging environment (see [[hueflow-project-overview]]) and every deploy goes straight to production.

**How to apply:** After editing code in this project, stop at "changes are ready" — don't follow up with a build+deploy unless the user's message explicitly asks to deploy/push live. This is opposite of [[feedback_no_auto_commit]] in spirit (same caution, different action) — both git commits and deploys require explicit per-instance permission, not standing authorization from a prior deploy.
