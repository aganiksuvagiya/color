import { findClosestColorName } from "@/lib/color-names";
import { hexToHsl, hslToHex } from "@/lib/color-utils";

import { finishPalette, paletteColor } from "./finish";
import type { PaletteStyle, TextPalette } from "./styles";

// HueFlow's palette rules. They read the industry, mood and color words in a description,
// then apply fixed lightness and saturation ranges for each style. Everything runs in the
// browser: no server, no AI model, no cost. The same words always give the same palettes;
// `variation` shifts them for "Generate again".

type Theme = { hue: number; accent: number; sat: number; /** The user named the accent color. */ accentNamed?: boolean };
type Mood = "dark" | "soft" | "bold" | null;

// Color words, matched at the start of a word. The first one named sets the main hue;
// a second one ("navy and gold") sets the accent.
const COLOR_WORDS: Array<[RegExp, { hue: number; sat: number }]> = [
  [/\b(gold|golden|champagne|brass)/, { hue: 42, sat: 60 }],
  [/\b(navy|midnight)/, { hue: 222, sat: 55 }],
  [/\b(teal|turquoise|aqua|cyan)/, { hue: 180, sat: 60 }],
  [/\b(blue|azure|sky|cobalt|sapphire)/, { hue: 212, sat: 65 }],
  [/\b(green|emerald|forest|sage|olive|mint|jade)/, { hue: 145, sat: 45 }],
  [/\b(red|crimson|scarlet|burgundy|wine|maroon|cherry)/, { hue: 355, sat: 65 }],
  [/\b(orange|coral|peach|terracotta|rust|apricot)/, { hue: 18, sat: 70 }],
  [/\b(yellow|lemon|mustard|sunny|sunflower)/, { hue: 48, sat: 85 }],
  [/\b(pink|rose|blush|magenta|fuchsia)/, { hue: 340, sat: 60 }],
  [/\b(purple|violet|lavender|lilac|plum)/, { hue: 272, sat: 50 }],
  [/\b(brown|chocolate|mocha|espresso|beige|tan\b|sand|caramel)/, { hue: 28, sat: 40 }],
  [/\b(black|charcoal|noir|monochrome|gr[ae]y\b|silver)/, { hue: 220, sat: 10 }],
];

// Checked in order; the first match sets the base and accent hues.
const SUBJECTS: Array<[RegExp, Theme]> = [
  [/\b(real estate|realty|propert|homes?\b|housing|architect|interior|mortgage)/, { hue: 205, accent: 40, sat: 45 }],
  [/\b(luxury|premium|jewel|watch|hotel|resort|villa|yacht)/, { hue: 40, accent: 210, sat: 50 }],
  [/\b(bank|financ|fintech|invest|insur|accounting|crypto|payment|wealth|tax\b)/, { hue: 218, accent: 160, sat: 65 }],
  [/\b(law\b|lawyer|legal|attorney|consult)/, { hue: 222, accent: 0, sat: 45 }],
  [/\b(health|medical|clinic|doctor|dental|dentist|pharma|care\b|hospital|therap)/, { hue: 190, accent: 150, sat: 55 }],
  [/\b(yoga|spa\b|wellness|meditat|calm|mindful|retreat)/, { hue: 150, accent: 25, sat: 30 }],
  [/\b(fitness|gym|sport|athlet|running|crossfit)/, { hue: 12, accent: 85, sat: 80 }],
  [/\b(coffee|cafe|café|bakery|chocolate|tea\b|brunch)/, { hue: 26, accent: 150, sat: 45 }],
  [/\b(wine|winery|vineyard|bar\b|cocktail)/, { hue: 345, accent: 42, sat: 50 }],
  [/\b(ice cream|dessert|candy|sweet|cupcake|donut)/, { hue: 335, accent: 165, sat: 70 }],
  [/\b(food|restaurant|pizza|burger|kitchen|recipe|grocer|catering)/, { hue: 8, accent: 45, sat: 75 }],
  [/\b(organic|eco|sustain|nature|garden|farm|plant|outdoor|green energy)/, { hue: 120, accent: 35, sat: 40 }],
  [/\b(solar|energy|electric)/, { hue: 45, accent: 215, sat: 80 }],
  [/\b(construct|builder|roofing|plumb|contractor|renovat|hvac)/, { hue: 28, accent: 215, sat: 75 }],
  [/\b(car\b|cars\b|auto|motor|garage|dealership)/, { hue: 0, accent: 215, sat: 70 }],
  [/\b(logistic|shipping|moving|delivery|transport|freight)/, { hue: 215, accent: 28, sat: 65 }],
  [/\b(beauty|skin|cosmetic|makeup|salon|nail|wedding|bridal|florist|flower)/, { hue: 345, accent: 30, sat: 45 }],
  [/\b(fashion|apparel|cloth|streetwear|boutique)/, { hue: 330, accent: 25, sat: 40 }],
  [/\b(kid|child|toy|school|learn|educat|course|tutor|daycare|coding)/, { hue: 205, accent: 45, sat: 75 }],
  [/\b(game|gaming|esport|cyber|neon)/, { hue: 268, accent: 175, sat: 80 }],
  [/\b(tech|saas|software|startup|ai\b|app\b|apps\b|developer|cloud|data\b)/, { hue: 245, accent: 175, sat: 70 }],
  [/\b(travel|vacation|holiday|rental|beach|ocean|sea\b|surf|tropical|island|tour)/, { hue: 195, accent: 35, sat: 65 }],
  [/\b(church|faith|ministry|spiritual)/, { hue: 265, accent: 42, sat: 40 }],
  [/\b(nonprofit|non-profit|charity|ngo|foundation|volunteer)/, { hue: 150, accent: 200, sat: 50 }],
  [/\b(photo|portfolio|film|camera)/, { hue: 220, accent: 20, sat: 15 }],
  [/\b(music|art\b|arts\b|artist|creative|studio|agency|design)/, { hue: 285, accent: 25, sat: 60 }],
  [/\b(pet|pets|dog|dogs|cat\b|cats\b|vet\b|veterinar)/, { hue: 30, accent: 200, sat: 60 }],
];

function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Small seeded generator (mulberry32) so a description always gives the same palettes. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Color words in the order they appear in the text. */
function namedColors(text: string) {
  return COLOR_WORDS.map(([pattern, color]) => ({ at: text.search(pattern), color }))
    .filter((m) => m.at >= 0)
    .sort((a, b) => a.at - b.at)
    .map((m) => m.color);
}

function themeFor(prompt: string): Theme {
  const text = prompt.toLowerCase();
  const subject = SUBJECTS.find(([pattern]) => pattern.test(text))?.[1];
  const fromHash = hash(text) % 360;
  const base: Theme = subject ?? { hue: fromHash, accent: (fromHash + 150) % 360, sat: 60 };
  const [first, second] = namedColors(text);
  if (!first) return base;
  if (second) return { hue: first.hue, sat: first.sat, accent: second.hue, accentNamed: true };
  return { hue: first.hue, sat: first.sat, accent: base.accent === first.hue ? (first.hue + 150) % 360 : base.accent };
}

function moodFor(prompt: string): Mood {
  const text = prompt.toLowerCase();
  if (/\b(dark|night|moody|noir|black)/.test(text)) return "dark";
  if (/\b(pastel|soft|gentle|calm|muted|subtle)/.test(text)) return "soft";
  if (/\b(bold|bright|vibrant|vivid|colou?rful|energetic|loud|neon)/.test(text)) return "bold";
  return null;
}

const wrap = (h: number) => ((Math.round(h) % 360) + 360) % 360;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(v)));

type Hsl = [h: number, s: number, l: number];

function styleColors(style: PaletteStyle, t: Theme, r: () => number): Record<"background" | "surface" | "text" | "primary" | "accent", Hsl> {
  const j = (n: number) => (r() - 0.5) * 2 * n; // ± jitter
  const h = wrap(t.hue + j(8));
  const a = wrap(t.accent + j(10));
  switch (style) {
    case "minimal":
      return {
        background: [h, clamp(4 + j(3), 0, 10), 99],
        surface: [h, clamp(10 + j(4), 4, 16), 95],
        text: [h, 12, 13],
        primary: [h, clamp(t.sat * 0.6 + j(8), 18, 55), clamp(36 + j(5), 28, 44)],
        accent: [a, clamp(t.sat * 0.45 + j(8), 15, 45), clamp(62 + j(6), 52, 72)],
      };
    case "luxury":
      return {
        background: [h, clamp(22 + j(8), 10, 35), clamp(8 + j(2), 5, 11)],
        surface: [h, clamp(18 + j(6), 8, 30), clamp(14 + j(2), 11, 17)],
        text: [40, 35, 93],
        primary: [wrap(42 + j(6)), clamp(58 + j(8), 45, 70), clamp(55 + j(5), 48, 62)],
        accent: [h, clamp(t.sat * 0.7 + j(8), 25, 60), clamp(42 + j(6), 34, 50)],
      };
    case "modern":
      return {
        background: [h, 10, 99],
        surface: [h, clamp(18 + j(6), 8, 28), 96],
        text: [h, 25, 9],
        primary: [h, clamp(Math.max(t.sat, 70) + j(8), 62, 92), clamp(50 + j(5), 44, 56)],
        accent: [t.accentNamed ? a : wrap(h + 180 + j(25)), clamp(82 + j(8), 70, 95), clamp(58 + j(5), 50, 64)],
      };
    case "corporate": {
      const blueish = t.hue >= 180 && t.hue <= 250;
      const trust = blueish ? h : wrap(214 + j(8));
      return {
        background: [trust, 20, 99],
        surface: [trust, clamp(28 + j(6), 18, 38), 96],
        text: [trust, 35, 14],
        primary: [trust, clamp(62 + j(8), 50, 75), clamp(36 + j(4), 30, 42)],
        accent: [blueish || t.accentNamed ? a : h, clamp(60 + j(8), 45, 75), clamp(44 + j(5), 38, 52)],
      };
    }
    case "playful":
      return {
        background: [wrap(a + 20), clamp(70 + j(10), 55, 90), 97],
        surface: [wrap(a + 20), clamp(70 + j(10), 55, 90), 91],
        text: [h, 45, 18],
        primary: [h, clamp(85 + j(8), 75, 98), clamp(55 + j(5), 48, 60)],
        accent: [t.accentNamed ? a : wrap(h + 140 + j(25)), clamp(88 + j(8), 75, 98), clamp(58 + j(5), 52, 64)],
      };
    case "elegant":
      return {
        background: [wrap(35 + j(8)), clamp(38 + j(8), 25, 50), 96],
        surface: [wrap(30 + j(8)), clamp(30 + j(8), 18, 40), 91],
        text: [h, clamp(18 + j(6), 10, 28), 18],
        primary: [h, clamp(t.sat * 0.45 + j(6), 18, 40), clamp(40 + j(5), 34, 46)],
        accent: [a, clamp(28 + j(8), 18, 40), clamp(68 + j(5), 60, 75)],
      };
  }
}

type Roles = ReturnType<typeof styleColors>;

/** "dark" turns the light styles into dark themes; "soft" and "bold" move saturation. */
function withMood(c: Roles, style: PaletteStyle, mood: Mood): Roles {
  if (mood === "dark" && (style === "minimal" || style === "modern" || style === "corporate")) {
    const [h] = c.background;
    return {
      background: [h, Math.min(c.background[1] + 8, 22), 8],
      surface: [h, Math.min(c.surface[1] + 6, 22), 13],
      text: [h, 12, 93],
      primary: [c.primary[0], c.primary[1], Math.max(c.primary[2], 56)],
      accent: [c.accent[0], c.accent[1], Math.max(c.accent[2], 60)],
    };
  }
  if (mood === "soft" && style !== "luxury") {
    return { ...c, primary: [c.primary[0], c.primary[1] * 0.6, Math.min(c.primary[2] + 8, 70)], accent: [c.accent[0], c.accent[1] * 0.6, Math.min(c.accent[2] + 10, 80)] };
  }
  if (mood === "bold" && style !== "elegant") {
    return { ...c, primary: [c.primary[0], Math.max(c.primary[1], 75), c.primary[2]], accent: [c.accent[0], Math.max(c.accent[1], 80), c.accent[2]] };
  }
  return c;
}

const STYLE_WORDS: Record<PaletteStyle, string[]> = {
  minimal: ["Quiet", "Paper", "Gallery", "Open", "Still"],
  luxury: ["Gilded", "Velvet", "Noir", "Reserve", "Midnight"],
  modern: ["Studio", "Signal", "Clear", "Prime", "Current"],
  corporate: ["Harbor", "Summit", "Ledger", "Anchor", "Steady"],
  playful: ["Sunny", "Pop", "Jelly", "Confetti", "Bounce"],
  elegant: ["Satin", "Porcelain", "Silk", "Dusk", "Linen"],
};

/** Plain words for a color ("deep navy", "soft gold"), for names and descriptions. */
function colorWord(hex: string) {
  const { h, s, l } = hexToHsl(hex);
  if (s < 12 || (s < 20 && (l < 18 || l > 88))) return l < 20 ? "charcoal" : l > 88 ? "white" : l > 60 ? "light gray" : "slate";
  if (l > 88) return h >= 25 && h < 65 ? "cream" : "pale tint";
  let word =
    h < 15 || h >= 345 ? "red"
    : h < 36 ? (l < 42 ? "brown" : s < 55 ? "terracotta" : "orange")
    : h < 65 ? (s < 70 ? "gold" : "yellow")
    : h < 160 ? "green"
    : h < 195 ? "teal"
    : h < 255 ? (l < 30 ? "navy" : "blue")
    : h < 290 ? "purple"
    : "pink";
  if (word === "purple" && l < 30) word = "plum";
  const tone = l < 22 ? "deep " : s < 35 ? "muted " : l > 70 ? "soft " : "";
  return `${tone}${word}`;
}

const NOUNS: Record<string, string[]> = {
  red: ["Ember", "Garnet"], orange: ["Terracotta", "Ember"], terracotta: ["Clay", "Terracotta"], brown: ["Walnut", "Cedar"],
  gold: ["Gilt", "Brass"], yellow: ["Sunlight", "Citrus"], green: ["Grove", "Fern"], teal: ["Lagoon", "Tide"],
  blue: ["Harbor", "Horizon", "Coast"], navy: ["Harbor", "Midnight", "Coast"], purple: ["Iris", "Orchid"], plum: ["Plum", "Velvet"],
  pink: ["Blossom", "Petal"], charcoal: ["Stone", "Slate"], slate: ["Stone", "Slate"], "light gray": ["Mist", "Stone"],
  white: ["Linen", "Mist"], cream: ["Linen", "Ivory"], "pale tint": ["Mist", "Linen"],
};

// Used instead when "dark" in the description turned a light style dark.
const DARK_SENTENCE: Partial<Record<PaletteStyle, string>> = {
  minimal: "Quiet dark neutrals with one restrained {primary} for buttons.",
  modern: "A {background} base with {primary} for buttons and {accent} for highlights.",
  corporate: "Steady {primary} on a {background} base for a trustworthy, clear layout.",
};

const STYLE_SENTENCE: Record<PaletteStyle, string> = {
  minimal: "Airy whites and quiet neutrals with one restrained {primary} for buttons.",
  luxury: "A {background} base with {primary} accents for a high-end feel.",
  modern: "Crisp neutrals with {primary} for buttons and {accent} for highlights.",
  corporate: "Steady {primary} on clean light backgrounds for a trustworthy, clear layout.",
  playful: "{primary} and {accent} on a friendly {background} base, bright but easy to read.",
  elegant: "{background} with {primary} and {accent} for a refined, timeless look.",
};

export function textPalette(prompt: string, style: PaletteStyle, variation = 0): TextPalette {
  const theme = themeFor(prompt);
  const r = seeded(hash(`${prompt.toLowerCase()}|${style}|${variation}`));
  const hsl = withMood(styleColors(style, theme, r), style, moodFor(prompt));
  const hex = (role: keyof typeof hsl) => hslToHex(...hsl[role]).toUpperCase();
  const colors = (["background", "surface", "text", "primary", "accent"] as const).map((role) => {
    const value = hex(role);
    return paletteColor(role, value, findClosestColorName(value));
  });
  const named = Object.fromEntries(colors.map((c) => [c.role, colorWord(c.hex)]));
  const words = STYLE_WORDS[style];
  const word = words[Math.floor(r() * words.length)];
  const nouns = NOUNS[named.primary.replace(/^(deep|muted|soft) /, "")] ?? ["Studio"];
  const fits = nouns.filter((n) => n.slice(0, 3) !== word.slice(0, 3));
  const noun = fits.length ? fits[Math.floor(r() * fits.length)] : "Studio";
  return finishPalette({
    style,
    name: `${word} ${noun}`,
    description: (hexToHsl(colors[0].hex).l < 30 ? (DARK_SENTENCE[style] ?? STYLE_SENTENCE[style]) : STYLE_SENTENCE[style])
      .replace(/\{(\w+)\}/g, (_, role: string) => named[role] ?? role)
      .replace(/^./, (c) => c.toUpperCase()),
    colors,
  });
}
