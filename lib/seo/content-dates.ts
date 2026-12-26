import { colorPalettesPath, getLibraryTags } from "@/lib/palette-library";
import { converterSlugList } from "@/lib/seo/converter-specs";
import { getShadeFamilies, shadesPath } from "@/lib/shades-data";

// The date of each page's last significant content change (YYYY-MM-DD). It feeds the sitemap
// <lastmod>, the Article schema's dateModified and the "Updated" line on the page, so the three
// always agree. Only real dates: a lastmod of "now" on every request tells Google every URL
// changed constantly, which makes it ignore lastmod for the whole site. Add a page here whenever
// its content changes substantially; blog posts use their own `updated` date.
export const contentUpdatedOn: Record<string, string> = {
  // Pages that had no date until Dec 2026. Dates come from git: the day the page's text, data or
  // links last changed, leaving out spacing, accessibility and prefetch work. On 2026-10-17 every
  // page got its current layout, links and structured data, and the converters went live.
  // Pages git can't date are left out on purpose: the template /colors and /tailwind pages,
  // /generator and /explore. Older guides are left out too.
  ...Object.fromEntries(
    // /hex-to-rgba: full 0-100% hex opacity table added 2026-12-18.
    converterSlugList.map((slug) => [`/${slug}`, slug === "hex-to-rgba" ? "2026-12-18" : "2026-10-17"]),
  ),
  ...Object.fromEntries(getShadeFamilies().map((family) => [shadesPath(family.slug), "2026-10-17"])),
  // Camel's hex code corrected.
  "/shades-of-brown": "2026-11-18",
  ...Object.fromEntries(
    [
      "/shades", "/color-palettes", "/palettes", "/color-palette-generator", "/color-palette-from-image", "/random-color-generator",
      "/color-name-finder", "/about",
      ...[
        "gradient", "animation", "contrast-fixer", "design-tokens", "image-colors", "image-recolor", "palette-visualizer",
        "color-harmony", "colorblind-simulator", "tailwind-scale", "color-psychology-explorer", "collage", "playground",
      ].map((tool) => `/tools/${tool}`),
    ].map((path) => [path, "2026-10-17"]),
  ),
  ...Object.fromEntries(["/color-wheel", "/color-mixing-chart", "/pastel-colors", "/tools/color-mixer"].map((path) => [path, "2026-10-21"])),
  "/color-picker": "2026-10-24",
  "/tools/contrast": "2026-10-24",
  // Color-blind check added to every pair.
  ...Object.fromEntries(["blue-and-green", "blue-and-black", "blue-and-red"].map((slug) => [`/color-combinations/${slug}`, "2026-11-27"])),
  "/colors": "2026-12-09",
  "/color-codes": "2026-12-09",
  "/tools": "2026-12-09",
  "/contact": "2026-12-10",
  "/privacy": "2026-12-10",
  // Palette sheet image and embed code added to every tag page.
  ...Object.fromEntries(getLibraryTags().map((tag) => [colorPalettesPath(tag.slug), "2026-12-11"])),
  // FAQ answers now in the page HTML; hub intros and quick answers rewritten.
  ...Object.fromEntries(
    [
      "/", "/color-converter", "/brand-colors", "/color-meanings", "/comparisons", "/css-colors", "/accessibility", "/web-design",
      "/marketing-colors", "/guides", "/explainers", "/best-colors-for", "/faqs", "/developer", "/color-psychology", "/color-combinations",
    ].map((path) => [path, "2026-12-14"]),
  ),
  // v4 hex codes and the four new families, with v3 as an option.
  "/tailwind-colors": "2026-12-14",
  "/best-colors-for/healthcare-websites": "2026-10-23",
  "/best-colors-for/education-websites": "2026-10-23",
  "/best-colors-for/fitness-websites": "2026-10-23",
  "/best-colors-for/coffee-shop-websites": "2026-10-23",
  "/best-colors-for/restaurant-websites": "2026-10-23",
  "/best-colors-for/real-estate-websites": "2026-10-23",
  "/best-colors-for/law-firm-websites": "2026-10-23",
  ...Object.fromEntries(
    ["gold", "silver", "lavender", "turquoise", "navy", "maroon", "indigo", "violet", "magenta", "coral", "beige", "olive"].map((slug) => [`/color-meanings/${slug}`, "2026-10-29"]),
  ),
  "/colors/azure": "2026-10-29",
  "/colors/light-yellow": "2026-10-29",
  "/colors/cyan": "2026-10-29",
  "/best-colors-for/luxury-brand-websites": "2026-10-29",
  "/best-colors-for/corporate-websites": "2026-10-29",
  "/best-colors-for/portfolio-websites": "2026-10-29",
  "/colors/tan": "2026-11-01",
  "/colors/forest-green": "2026-11-01",
  "/colors/crimson": "2026-11-01",
  "/colors/alice-blue": "2026-11-01",
  "/colors/lime": "2026-11-01",
  "/colors/light-gray": "2026-11-01",
  "/colors/gold": "2026-11-14",
  "/colors/silver": "2026-11-14",
  "/colors/lavender": "2026-11-14",
  "/colors/turquoise": "2026-11-14",
  "/colors/navy": "2026-11-14",
  "/colors/maroon": "2026-11-14",
  "/colors/indigo": "2026-11-14",
  "/colors/violet": "2026-12-21",
  "/colors/magenta": "2026-11-14",
  "/colors/coral": "2026-11-14",
  "/colors/beige": "2026-11-14",
  "/colors/olive": "2026-11-14",
  ...Object.fromEntries(
    [
      "green-and-purple", "blue-and-orange", "red-and-purple", "red-and-orange", "purple-and-gold",
      "purple-and-black", "green-and-black", "green-and-red", "black-and-gold", "purple-and-orange",
      "red-and-black", "black-and-orange", "blue-and-purple", "green-and-orange",
    ].map((slug) => [`/color-combinations/${slug}`, "2026-11-14"]),
  ),
  "/color-meanings/white": "2026-11-16",
  "/color-meanings/black": "2026-11-16",
  "/color-meanings/yellow": "2026-11-16",
  "/colors/yellow": "2026-11-17",
  "/colors/red": "2026-11-17",
  "/colors/white": "2026-11-17",
  "/colors/blue": "2026-11-17",
  ...Object.fromEntries(
    ["blue", "azure", "teal", "red", "green", "brown", "gray", "orange", "purple", "pink"].map((slug) => [`/color-meanings/${slug}`, "2026-11-17"]),
  ),
  ...Object.fromEntries(
    ["camel", "hot-pink", "bisque", "wheat", "teal", "ivory", "saddle-brown", "dodger-blue", "linen"].map((slug) => [`/colors/${slug}`, "2026-11-18"]),
  ),
  "/best-colors-for/ecommerce-conversions": "2026-11-20",
  "/best-colors-for/finance-websites": "2026-11-23",
  "/guides/ai-website-color-strategy": "2026-11-23",
  "/guides/dark-mode-color-guide": "2026-11-24",
  "/best-colors-for/saas-websites": "2026-11-25",
  "/best-colors-for/travel-websites": "2026-11-25",
  "/best-colors-for/automotive-websites": "2026-11-25",
  "/best-colors-for/pet-websites": "2026-11-25",
  "/best-colors-for/beauty-salon-websites": "2026-11-25",
  "/best-colors-for/photography-websites": "2026-11-25",
  "/best-colors-for/wedding-websites": "2026-11-25",
  "/best-colors-for/yoga-and-wellness-studio-websites": "2026-11-25",
  "/best-colors-for/construction-websites": "2026-11-25",
  "/best-colors-for/moving-company-websites": "2026-11-25",
  "/best-colors-for/daycare-websites": "2026-11-25",
  "/best-colors-for/insurance-websites": "2026-11-25",
  "/best-colors-for/nonprofit-websites": "2026-11-25",
  "/best-colors-for/fintech-brands": "2026-11-25",
  // URL and no-extension wording, extension FAQ (2026-12-18).
  "/tools/website-color-extractor": "2026-12-18",
  // Make it white / black / one color (2026-12-18); overrides the 2026-10-17 tools list above.
  "/tools/image-recolor": "2026-12-18",
  "/tools/text-to-color-palette": "2026-12-09",
  // Per-color CSS keyword lists and contrast added (2026-12-09).
  ...Object.fromEntries(["blue", "green", "purple", "orange", "black"].map((slug) => [`/css-colors/${slug}`, "2026-12-09"])),
  // Cut-off answers restored in full; pink, brown and purple described as their own family.
  ...Object.fromEntries(
    [
      "/comparisons/hueflow-vs-coolors", "/explainers/why-gym-brands-go-black-and-orange", "/explainers/why-blue-and-orange-works",
      ...["healthcare", "restaurant", "real-estate", "fitness", "education", "law-firm", "dental", "coffee-shop"].map((name) => `/best-colors-for/${name}-websites`),
      "/colors/pink", "/colors/brown", "/colors/purple", "/css-colors/purple",
    ].map((path) => [path, "2026-12-14"]),
  ),
  // All nine gradients moved onto the hub with their code and text checks.
  "/gradients": "2026-12-14",
  // Short pages rewritten with computed contrast tables and cited sources.
  ...Object.fromEntries(
    ["/brand-colors/stripe", "/faqs/trust-colors", "/faqs/cta-colors", "/accessibility/color-contrast", "/accessibility/accessible-success-states"].map((path) => [path, "2026-12-14"]),
  ),
  // "What do X and Y mean" sections on six pairs, and blue-and-black rewritten by hand
  // (2026-12-19). Overrides the 2026-11-14 and 2026-11-27 dates above.
  ...Object.fromEntries(
    ["green-and-purple", "purple-and-gold", "black-and-gold", "green-and-red", "purple-and-black", "black-and-orange", "blue-and-black"].map(
      (slug) => [`/color-combinations/${slug}`, "2026-12-19"],
    ),
  ),
  // The worked example and sample rows now convert back from the rounded HSL or CMYK value, as
  // the converter does: cmyk(87%, 64%, 0%, 15%) is #1C4ED9, not #1D4ED8 (2026-12-19).
  ...Object.fromEntries(["/cmyk-to-hex", "/cmyk-to-rgb", "/hsl-to-hex", "/hsl-to-rgb"].map((path) => [path, "2026-12-19"])),
  // "100% cyan / magenta / yellow in hex and RGB" tables, hex-code FAQ on gold, blue and lime, the
  // healthcare retitle with a logo section, and a print-values table on /cmyk-to-hex (2026-12-19).
  ...Object.fromEntries(
    [...["cyan", "magenta", "yellow", "gold", "blue", "lime"].map((slug) => `/colors/${slug}`), "/best-colors-for/healthcare-websites"].map(
      (path) => [path, "2026-12-19"],
    ),
  ),
  // Education, fitness and coffee shop retitled with logo, app and menu-board sections; a logo
  // section on yoga; pastel yellow and cream on light yellow (2026-12-19). Title-only changes
  // (blue-and-orange, the three paint posts) keep their dates.
  ...Object.fromEntries(
    [...["education", "fitness", "coffee-shop", "yoga-and-wellness-studio"].map((name) => `/best-colors-for/${name}-websites`), "/colors/light-yellow"].map(
      (path) => [path, "2026-12-19"],
    ),
  ),
  // Quick facts and the sky-blue answer now use the page's own first palette (2026-12-25).
  "/best-colors-for/dental-websites": "2026-12-25",
  // Two palettes from the 2027 Colors of the Year, and the first FAQ rewritten for 2027.
  "/trends": "2026-12-26",
};

/** The page's last real content update, or undefined when we don't know one. */
export function getContentUpdatedOn(path: string): string | undefined {
  return contentUpdatedOn[path];
}
