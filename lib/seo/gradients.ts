import { getContrastRatio } from "@/lib/accessibility";

// The nine named gradients on /gradients. They used to have a short page each; those now redirect
// to the hub (see merged-pages.ts), which shows every gradient with its code. `slug` is the anchor
// on the page (/gradients#ocean-depth).
export type NamedGradient = {
  slug: string;
  name: string;
  colors: string[];
  description: string;
};

export const namedGradients: NamedGradient[] = [
  {
    slug: "ocean-depth",
    name: "Ocean Depth",
    colors: ["#0C2E6E", "#1351B4", "#1E8FD8", "#38C4E8", "#A8E6F0"],
    description: "Navy through sky blue to pale aqua. Put the headline on the navy side of a hero and let the aqua run out behind a product screenshot.",
  },
  {
    slug: "deep-space-blue",
    name: "Deep Space Blue",
    colors: ["#0A1628", "#0F2A5C", "#1D4ED8", "#3B82F6", "#93C5FD"],
    description: "Near-black navy that turns into bright blue. The first half is dark enough for white text of any size, so it suits a text-left hero.",
  },
  {
    slug: "violet-aurora",
    name: "Violet Aurora",
    colors: ["#2E1065", "#4C1D95", "#7C3AED", "#A855F7", "#DDD6FE"],
    description: "Deep violet to lavender, for AI and design tools. White text holds through the #7C3AED stop in the middle.",
  },
  {
    slug: "rose-gold-bloom",
    name: "Rose Gold Bloom",
    colors: ["#9D174D", "#BE185D", "#EC4899", "#F9A8D4", "#B45309"],
    description: "Raspberry, pink and blush with an amber end. It gets light and then dark again, so use it as a band or a frame and keep text off it.",
  },
  {
    slug: "sunset-burst",
    name: "Sunset Burst",
    colors: ["#C2410C", "#EA580C", "#F97316", "#FB923C", "#FED7AA"],
    description: "Burnt orange fading to peach, for sale banners and launch pages. Dark text works almost everywhere on it; white only fits at the dark end.",
  },
  {
    slug: "apricot-launch",
    name: "Apricot Launch",
    colors: ["#FFEDD5", "#FED7AA", "#FB923C", "#F97316", "#EA580C"],
    description: "Pale peach to strong orange. The only one of the nine that takes small dark text from edge to edge, which makes it the easiest to use.",
  },
  {
    slug: "mint-horizon",
    name: "Mint Horizon",
    colors: ["#064E3B", "#059669", "#34D399", "#6EE7B7", "#A7F3D0"],
    description: "Dark green to pale mint. Most of its width is light, so set dark text on the mint side and treat the green as an edge.",
  },
  {
    slug: "forest-canopy",
    name: "Forest Canopy",
    colors: ["#14532D", "#166534", "#16A34A", "#059669", "#0D9488"],
    description: "Forest green to teal with no pale stop. A large white headline stays at 3:1 or better across the whole width, but small white text only passes on the left.",
  },
  {
    slug: "midnight-metal",
    name: "Midnight Metal",
    colors: ["#111111", "#1C1C1C", "#2D2D2D", "#6B7280", "#9CA3AF"],
    description: "Black to steel gray. White text is safe for three quarters of the width, which is more room than any other gradient here gives it.",
  },
];

/** Text colors each gradient is checked with. */
export const gradientTextColors = [
  { label: "White text", hex: "#FFFFFF" },
  { label: "Dark text #111111", hex: "#111111" },
] as const;

export function gradientCss(colors: string[]) {
  return `linear-gradient(to right, ${colors.join(", ")})`;
}

/** The same gradient as a Tailwind class with an arbitrary value (spaces become underscores). */
export function gradientTailwindClass(colors: string[]) {
  return `bg-[linear-gradient(to_right,${colors.join(",")})]`;
}

const toHex = (channels: number[]) => `#${channels.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;
const toRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** The color at `t` (0 to 1) along evenly spaced stops, mixed in sRGB the way a plain CSS gradient is. */
function colorAt(colors: string[], t: number) {
  const pos = t * (colors.length - 1);
  const i = Math.min(Math.floor(pos), colors.length - 2);
  const [a, b] = [toRgb(colors[i]), toRgb(colors[i + 1])];
  return toHex(a.map((channel, k) => channel + (b[k] - channel) * (pos - i)));
}

/** Percent ranges of the gradient's width where `text` reaches `target` contrast, e.g. [[0, 41]]. */
export function passingRanges(colors: string[], text: string, target = 4.5): [number, number][] {
  const ranges: [number, number][] = [];
  for (let p = 0; p <= 100; p++) {
    if (getContrastRatio(text, colorAt(colors, p / 100)) < target) continue;
    const last = ranges[ranges.length - 1];
    if (last && last[1] === p - 1) last[1] = p;
    else ranges.push([p, p]);
  }
  return ranges;
}
