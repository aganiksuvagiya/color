---
name: feedback_hover_pattern
description: Color scale/swatch hover pattern — must match palettes page exactly (flex expand + dark pill)
metadata: 
  node_type: memory
  type: feedback
  modified: 2026-08-22T20:04:13.590Z
---

On color scale strips (like the 9-step scale in color-mixer), the hover effect must match the palettes page (`palettes-hub-page.tsx`) exactly:

- **Width expansion**: `group/swatch relative flex-1 transition-[flex] duration-300 hover:flex-[3]` on the cell div
- **Dark pill badge at bottom**: `rounded-full bg-black/55 px-2.5 py-1 font-mono text-[9px] text-white opacity-0 transition-opacity duration-200 group-hover/swatch:opacity-100`
- **Content**: shows `hex.toUpperCase()` normally, `"✓ Copied"` after click
- **No dark overlay**, no scale-y, no separate button overlay

**Why:** User explicitly corrected multiple wrong attempts (dark overlay, scale-y-110, flex width via state) and confirmed the palettes page pattern as the standard.

**How to apply:** Any time a color swatch strip is built (scale, palette preview, gradient steps), use this exact pattern from `palettes-hub-page.tsx` line 166–177.
