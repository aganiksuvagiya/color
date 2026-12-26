import { getContrastRatio, suggestAccessibleColor } from "@/lib/accessibility";
import { hexToHsl, hslToHex } from "@/lib/color-utils";

import { PALETTE_ROLES, type TextPalette, type TextPaletteColor, type PaletteRole } from "./styles";

/** "#abc", "ABC" or "#AABBCC" → "#AABBCC"; anything else → null. */
export function normalizeHex(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(raw)) return `#${raw.split("").map((c) => c + c).join("")}`.toUpperCase();
  if (/^[0-9a-f]{6}$/i.test(raw)) return `#${raw}`.toUpperCase();
  return null;
}

function nudgeLightness(hex: string, delta: number) {
  const { h, s, l } = hexToHsl(hex);
  const next = l + delta > 100 || l + delta < 0 ? l - delta : l + delta;
  return hslToHex(h, s, Math.max(0, Math.min(100, next))).toUpperCase();
}

/**
 * Makes a palette safe to use as given: text readable on the background (7:1 where the
 * hue allows, never under 4.5:1) and on the surface (4.5:1), and a surface that differs
 * from the background.
 */
export function finishPalette(palette: TextPalette): TextPalette {
  const byRole = new Map(palette.colors.map((c) => [c.role, { ...c }]));
  const get = (role: PaletteRole) => byRole.get(role)!;

  const background = get("background");
  const surface = get("surface");
  const text = get("text");

  if (surface.hex === background.hex) surface.hex = nudgeLightness(background.hex, hexToHsl(background.hex).l > 50 ? -4 : 5);

  if (getContrastRatio(text.hex, background.hex) < 7) {
    const stronger = suggestAccessibleColor(text.hex, background.hex, 7).toUpperCase();
    text.hex = getContrastRatio(stronger, background.hex) >= 7 ? stronger : suggestAccessibleColor(text.hex, background.hex, 4.5).toUpperCase();
  }
  if (getContrastRatio(text.hex, surface.hex) < 4.5) {
    const onSurface = suggestAccessibleColor(text.hex, surface.hex, 4.5).toUpperCase();
    if (getContrastRatio(onSurface, background.hex) >= 4.5) text.hex = onSurface;
  }

  return { ...palette, colors: PALETTE_ROLES.map((role) => get(role)) };
}

/** The most readable label color for a filled button: white, the page background or the text color. */
export function buttonLabelColor(palette: TextPalette, fill: string) {
  const candidates = ["#FFFFFF", colorOf(palette, "background"), colorOf(palette, "text"), "#111111"];
  return candidates.reduce((best, hex) => (getContrastRatio(hex, fill) > getContrastRatio(best, fill) ? hex : best));
}

export function colorOf(palette: TextPalette, role: PaletteRole): string {
  return palette.colors.find((c) => c.role === role)?.hex ?? "#000000";
}

export function paletteColor(role: PaletteRole, hex: string, name: string): TextPaletteColor {
  return { role, hex, name };
}
