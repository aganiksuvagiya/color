---
name: deploy-from-develop
description: HueFlow production deploys must come only from the develop branch (rule set 2026-10-06)
metadata:
  node_type: memory
  type: project
  modified: 2026-10-06T17:13:35.739Z
---

The user said (2026-10-06): "hve thi develop j deploy krvani", meaning from now on only `develop` gets deployed. `develop` was created on 2026-10-06 from `theme/light-premium-homepage` at 5f9311a, the code that was live then. It is pushed and tracks `origin/develop`.

**Why:** deploys used to come from whichever branch was checked out, so nothing recorded which code was live. With one deploy branch, what's live is always the tip of `develop`.

**How to apply:**
- Run `npm run deploy` (build plus deploy) only while `develop` is checked out, it is clean (`git status` empty) and it is up to date with `origin/develop`.
- If another branch is checked out, stop and say so. Never deploy from `feature/video` ([[feature-video-never-merge]]) or any other branch.
- Site work gets merged into `develop` before it deploys.
- Still never deploy without an explicit ask ([[feedback_no_auto_deploy]]). Deploys go straight to production, with no staging ([[hueflow-project-overview]]).
