---
name: feedback_one_dev_server
description: Never start a second next dev server (preview_start) while the user already runs one on port 3000; both share .next and corrupt it
metadata:
  node_type: memory
  type: feedback
  modified: 2026-10-16T21:34:49.043Z
---

The user usually has their own `npm run dev` running on port 3000 in this repo. `preview_start` with the `hueflow-dev` config sees port 3000 taken and starts a second `next dev` on 3001 in the same folder.

**Why:** two dev servers share one `.next` folder. On 2026-10-17 this corrupted the cache (`invalid distance code`, `rename ... .pack.gz_ ENOENT`, `__webpack_modules__[moduleId] is not a function`) and made `/api/auth/session` return an HTML 404 now and then. The user saw it as a Next.js error overlay: `ClientFetchError: Unexpected token '<' ... authjs.dev#autherror`. It is not an app bug, and I first called it unrelated when it was my own doing.

**How to apply:**
- Before `preview_start`, check `lsof -nP -iTCP:3000 -sTCP:LISTEN`. If the user's server is on 3000, open the browser pane at `http://localhost:3000` with `preview_start {url}` instead of starting another server.
- If I did start a second server, stop it when done (`preview_stop`).
- If the overlay shows up, the fix is: stop the dev server, delete `.next`, start one server again.
