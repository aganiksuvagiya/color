---
name: feedback_no_auto_commit
description: Never commit to git without explicit user permission — always ask first
metadata: 
  node_type: memory
  type: feedback
  modified: 2026-08-10T19:11:28.697Z
---

Never run `git commit` on your own. Always ask the user before committing.

**Why:** User explicitly said "tare hathe kayrey commit na krvu" — they want full control over what goes into git history.

**How to apply:** After making code changes, stop and tell the user what was changed. Let them decide when and whether to commit. Never commit "to be helpful" after a fix.
