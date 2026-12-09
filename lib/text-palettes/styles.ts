// Styles and color roles for the text-to-palette tool.

export const MAX_PROMPT_LENGTH = 200;

export const PALETTE_STYLES = [
  {
    id: "minimal",
    label: "Minimal",
    hint: "Airy, calm, one quiet accent",
    brief: "Mostly white or near-white space, soft neutral grays and one restrained brand color. Calm and quiet, never loud.",
  },
  {
    id: "luxury",
    label: "Luxury",
    hint: "Rich darks, metallic accents",
    brief: "High-end and exclusive: deep, rich darks (or warm ivory) with gold, bronze or champagne-like accents. Sparing, confident color.",
  },
  {
    id: "modern",
    label: "Modern",
    hint: "Crisp contrast, one vivid pop",
    brief: "Clean, current digital look: crisp light or dark neutrals, strong contrast and one vivid, saturated brand color.",
  },
  {
    id: "corporate",
    label: "Corporate",
    hint: "Trustworthy, clear, steady",
    brief: "Trustworthy and professional: navy, slate or steady blues and greens, conservative accents and a clear hierarchy.",
  },
  {
    id: "playful",
    label: "Playful",
    hint: "Bright, friendly, energetic",
    brief: "Friendly and energetic: bright, saturated colors with warmth and fun, while text stays easy to read.",
  },
  {
    id: "elegant",
    label: "Elegant",
    hint: "Soft, refined, muted tones",
    brief: "Refined and graceful: soft, muted tones such as cream, taupe, dusty rose, sage or deep plum. Timeless, never flashy.",
  },
] as const;

export type PaletteStyle = (typeof PALETTE_STYLES)[number]["id"];

export const PALETTE_STYLE_IDS = PALETTE_STYLES.map((s) => s.id) as PaletteStyle[];

export function isPaletteStyle(value: unknown): value is PaletteStyle {
  return typeof value === "string" && (PALETTE_STYLE_IDS as string[]).includes(value);
}

export const PALETTE_ROLES = ["background", "surface", "text", "primary", "accent"] as const;

export type PaletteRole = (typeof PALETTE_ROLES)[number];

export const ROLE_INFO: Record<PaletteRole, { label: string; use: string }> = {
  background: { label: "Background", use: "Main page background" },
  surface: { label: "Surface", use: "Cards and alternate sections" },
  text: { label: "Text", use: "Headings and body text" },
  primary: { label: "Primary", use: "Buttons, links and brand" },
  accent: { label: "Accent", use: "Badges and highlights" },
};

export type TextPaletteColor = { role: PaletteRole; hex: string; name: string };

export type TextPalette = {
  style: PaletteStyle;
  name: string;
  description: string;
  /** Always the five roles, in PALETTE_ROLES order. */
  colors: TextPaletteColor[];
};

/** Collapses whitespace and trims, so the same words always give the same palettes. */
export function cleanPrompt(value: string) {
  return value.replace(/\s+/g, " ").trim().slice(0, MAX_PROMPT_LENGTH);
}
