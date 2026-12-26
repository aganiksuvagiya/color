import { richColorCombinations } from "./color-combinations-rich";
import { cssColorSlugs, cssKeywordsFor } from "./content";

// Covers for hub cards whose title names a color. Without one the card gets a color made from
// the letters of its title, so "CSS Blue Color Guide" had a green cover.

// Tailwind v3 hex codes for 900, 700, 500, 300 and 100. Black has no scale, so it goes with the grays.
const tailwindCovers: Record<string, string[]> = {
  blue: ["#1E3A8A", "#1D4ED8", "#3B82F6", "#93C5FD", "#DBEAFE"],
  green: ["#14532D", "#15803D", "#22C55E", "#86EFAC", "#DCFCE7"],
  purple: ["#581C87", "#7E22CE", "#A855F7", "#D8B4FE", "#F3E8FF"],
  orange: ["#7C2D12", "#C2410C", "#F97316", "#FDBA74", "#FFEDD5"],
  black: ["#000000", "#111827", "#374151", "#6B7280", "#D1D5DB"],
  red: ["#7F1D1D", "#B91C1C", "#EF4444", "#FCA5A5", "#FEE2E2"],
  yellow: ["#713F12", "#A16207", "#EAB308", "#FDE047", "#FEF9C3"],
  gray: ["#111827", "#374151", "#6B7280", "#D1D5DB", "#F3F4F6"],
  slate: ["#0F172A", "#334155", "#64748B", "#CBD5E1", "#F1F5F9"],
  indigo: ["#312E81", "#4338CA", "#6366F1", "#A5B4FC", "#E0E7FF"],
  sky: ["#0C4A6E", "#0369A1", "#0EA5E9", "#7DD3FC", "#E0F2FE"],
  pink: ["#831843", "#BE185D", "#EC4899", "#F9A8D4", "#FCE7F3"],
  teal: ["#134E4A", "#0F766E", "#14B8A6", "#5EEAD4", "#CCFBF1"],
};

/** Five of the CSS keywords listed on a /css-colors page, spread from dark to light. */
function cssCover(color: string): string[] {
  const hexes = cssKeywordsFor(color).map((keyword) => keyword.hex);
  return [0, 1, 2, 3, 4].map((i) => hexes[Math.round((i * (hexes.length - 1)) / 4)]);
}

const prefixed = (prefix: string, covers: Record<string, string[]>) =>
  Object.entries(covers).map(([slug, colors]) => [`${prefix}/${slug}`, colors] as const);

const covers = new Map<string, string[]>([
  ...prefixed("/tailwind", tailwindCovers),
  ...cssColorSlugs.map((color) => [`/css-colors/${color}`, cssCover(color)] as const),
  // The strip at the top of the page itself, plus the three pairs that don't have one.
  ...Object.entries(richColorCombinations).map(([slug, entry]) => [`/color-combinations/${slug}`, entry.paletteColors] as const),
  ["/color-combinations/blue-and-green", ["#000080", "#4169E1", "#1E90FF", "#228B22", "#2E8B57", "#8FBC8F"]],
  ["/color-combinations/blue-and-black", ["#000000", "#696969", "#000080", "#4169E1", "#1E90FF", "#87CEEB"]],
  ["/color-combinations/blue-and-red", ["#000080", "#4169E1", "#1E90FF", "#8B0000", "#DC143C", "#FF0000"]],
  // Single pages that name a color.
  ["/explainers/why-blue-builds-trust", tailwindCovers.blue],
  ["/explainers/why-blue-and-orange-works", richColorCombinations["blue-and-orange"].paletteColors],
  ["/explainers/why-gym-brands-go-black-and-orange", richColorCombinations["black-and-orange"].paletteColors],
  ["/faqs/trust-colors", tailwindCovers.blue],
  ["/accessibility/accessible-success-states", tailwindCovers.green],
  ["/color-psychology/warm-vs-cool-colors", ["#B91C1C", "#F97316", "#EAB308", "#22C55E", "#3B82F6", "#7E22CE"]],
]);

export function getHubCover(href: string): string[] | undefined {
  return covers.get(href);
}
