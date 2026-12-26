import { getContrastRatio, getWcagLevel } from "@/lib/accessibility";
import {
  findClosestColorName,
  findNamedColorByHex,
  findNamedColorBySlug,
  getClosestNamedColors,
  getPopularHexSamples,
  getPopularNamedColorSlugs,
  namedColors,
  normalizeHexColor,
  type NamedColor,
} from "@/lib/color-names";
import { getContrastText, hexToHsl, hslToHex, isValidHex } from "@/lib/color-utils";

import { isRedirectedColorMeaning } from "@/lib/seo/color-redirects";
import { cssColorSlugs, isColorMeaningIndexable, isColorPageIndexable, tailwindColorSlugs, type ContentEntry } from "@/lib/seo/content";
import { colorFamily } from "@/lib/palette-library";

type ColorDescriptor = {
  slug: string;
  mode: "name" | "hex";
  hex: string;
  displayName: string;
  canonicalSlug: string;
  hueFamily: string;
  hueLabel: string;
  psychology: string;
  branding: string;
  useCases: string[];
};

const familyTraits: Record<string, { psychology: string; branding: string }> = {
  red: { psychology: "urgency, appetite, and intensity", branding: "retail, promotions, food, sports, and performance campaigns" },
  orange: { psychology: "action, energy, and friendly momentum", branding: "DTC, onboarding, hospitality, education, and creator brands" },
  yellow: { psychology: "optimism, visibility, and youthful attention", branding: "alerts, highlights, education, and playful consumer brands" },
  green: { psychology: "growth, wellness, and positive progress", branding: "fintech, healthcare, climate, sustainability, and wellness brands" },
  teal: { psychology: "clarity, balance, and calm confidence", branding: "healthcare, SaaS, product design, and modern B2B brands" },
  blue: { psychology: "trust, stability, and product clarity", branding: "SaaS, fintech, healthcare, logistics, and enterprise software" },
  purple: { psychology: "creativity, premium value, and innovation", branding: "AI products, beauty, creator tools, and premium tech brands" },
  pink: { psychology: "warmth, expression, and lifestyle energy", branding: "beauty, fashion, creator, and lifestyle brands" },
  brown: { psychology: "warmth, reliability, and earthiness", branding: "food, coffee, outdoor, sustainability, and artisan brands" },
  neutral: { psychology: "balance, restraint, and readability", branding: "luxury, editorial, enterprise, and interface support systems" },
};

// Related pages per hue family: two industry pages whose palettes lead with that color (or a brand
// page), a gradient on /gradients and one guide.
type PageLink = { title: string; href: string };

const industry = (title: string, slug: string): PageLink => ({ title, href: `/best-colors-for/${slug}` });
const conversionGuide: PageLink = { title: "What colors increase conversions?", href: "/guides/conversion-color-strategy" };
const aiGuide: PageLink = { title: "AI website color palettes", href: "/guides/ai-website-color-strategy" };
const darkModeGuide: PageLink = { title: "Dark mode color palettes", href: "/guides/dark-mode-color-guide" };
const brandMistakesGuide: PageLink = { title: "Common brand color mistakes", href: "/guides/brand-color-palette-mistakes" };

const familyPairs: Record<string, { pages: [PageLink, PageLink]; gradient: string; guide: PageLink }> = {
  red: {
    pages: [industry("Restaurant color palettes", "restaurant-websites"), industry("Fitness and gym color palettes", "fitness-websites")],
    gradient: "sunset-burst",
    guide: conversionGuide,
  },
  orange: {
    pages: [industry("Moving company color palettes", "moving-company-websites"), industry("Construction color palettes", "construction-websites")],
    gradient: "apricot-launch",
    guide: conversionGuide,
  },
  yellow: {
    pages: [industry("Construction color palettes", "construction-websites"), industry("Education color palettes", "education-websites")],
    gradient: "apricot-launch",
    guide: conversionGuide,
  },
  green: {
    pages: [industry("Yoga and wellness color palettes", "yoga-and-wellness-studio-websites"), industry("Pet website color palettes", "pet-websites")],
    gradient: "mint-horizon",
    guide: brandMistakesGuide,
  },
  teal: {
    pages: [industry("Healthcare color palettes", "healthcare-websites"), industry("Travel color palettes", "travel-websites")],
    gradient: "forest-canopy",
    guide: aiGuide,
  },
  blue: {
    pages: [industry("SaaS color palettes", "saas-websites"), industry("Corporate color palettes", "corporate-websites")],
    gradient: "ocean-depth",
    guide: aiGuide,
  },
  purple: {
    pages: [{ title: "Stripe brand colors", href: "/brand-colors/stripe" }, industry("Fintech color palettes", "fintech-brands")],
    gradient: "violet-aurora",
    guide: aiGuide,
  },
  pink: {
    pages: [industry("Beauty salon color palettes", "beauty-salon-websites"), industry("Wedding color palettes", "wedding-websites")],
    gradient: "rose-gold-bloom",
    guide: brandMistakesGuide,
  },
  brown: {
    pages: [industry("Coffee shop color palettes", "coffee-shop-websites"), industry("Photography color palettes", "photography-websites")],
    gradient: "sunset-burst",
    guide: brandMistakesGuide,
  },
  neutral: {
    pages: [industry("Luxury color palettes", "luxury-brand-websites"), industry("Portfolio color palettes", "portfolio-websites")],
    gradient: "midnight-metal",
    guide: darkModeGuide,
  },
};

function titleCase(value: string) {
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function hueMeta(hex: string) {
  const { h, s, l } = hexToHsl(hex);
  // colorFamily() also looks at lightness and saturation, so pink isn't filed under red and
  // brown isn't filed under orange the way they are by hue alone.
  const family = colorFamily(hex);
  const isNeutral = family === "black" || family === "gray" || family === "white";
  // Tinted neutrals (alice blue, ivory, slate gray) keep the name of their tint.
  const label = s < 10 ? "neutral" : isNeutral ? colorFamily(hslToHex(h, 100, 50)) : family;

  return { h, s, l, family: label, label: titleCase(label), ...familyTraits[isNeutral ? "neutral" : family] };
}

function buildColorDescriptorFromNamedColor(color: NamedColor): ColorDescriptor {
  const meta = hueMeta(color.hex);
  return {
    slug: color.slug,
    mode: "name",
    hex: color.hex,
    displayName: color.name,
    canonicalSlug: color.slug,
    hueFamily: meta.family,
    hueLabel: meta.label,
    psychology: meta.psychology,
    branding: meta.branding,
    useCases: [
      `${meta.label}-led website sections`,
      `${meta.label}-driven product UI`,
      `${meta.label} brand palettes`,
      `${meta.label} gradients and accessibility checks`,
    ],
  };
}

function buildColorDescriptorFromHex(hex: string): ColorDescriptor {
  const meta = hueMeta(hex);
  const named = findNamedColorByHex(hex);
  const colorName = named?.name ?? findClosestColorName(hex);
  const canonicalSlug = named?.slug ?? hex.slice(1).toLowerCase();

  return {
    slug: hex.slice(1).toLowerCase(),
    mode: "hex",
    hex,
    displayName: colorName,
    canonicalSlug,
    hueFamily: meta.family,
    hueLabel: meta.label,
    psychology: meta.psychology,
    branding: meta.branding,
    useCases: [
      `${meta.label} landing page accents`,
      `${meta.label} buttons and calls to action`,
      `${meta.label} gradients`,
      `${meta.label} accessibility validation`,
    ],
  };
}

export function getProgrammaticColorDescriptor(slug: string): ColorDescriptor | null {
  const named = findNamedColorBySlug(slug);
  if (named) {
    return buildColorDescriptorFromNamedColor(named);
  }

  const normalizedHex = normalizeHexColor(slug);
  if (normalizedHex && isValidHex(normalizedHex)) {
    return buildColorDescriptorFromHex(normalizedHex);
  }

  return null;
}

function buildColorRelatedLinks(descriptor: ColorDescriptor) {
  const familyPair = familyPairs[descriptor.hueFamily] ?? familyPairs.neutral;
  const baseColorSlug = descriptor.mode === "hex" ? descriptor.canonicalSlug : descriptor.slug;
  const display = descriptor.displayName;
  // The neutral pages live under "black" in both the CSS and the Tailwind sections.
  const guideSlug = descriptor.hueFamily === "neutral" ? "black" : descriptor.hueFamily;

  // Every color page points into its family's shades page and palette-library tag
  // (both cover the same 12 families that colorFamily() returns).
  const family = colorFamily(descriptor.hex);
  const familyName = family.charAt(0).toUpperCase() + family.slice(1);

  return [
    { title: `Shades of ${familyName}`, href: `/shades-of-${family}`, label: "Related shades" },
    { title: `${familyName} color palettes`, href: `/color-palettes/${family}`, label: "Related palette library" },
    ...(isRedirectedColorMeaning(baseColorSlug)
      ? []
      : [{ title: `${display} color meaning`, href: `/color-meanings/${baseColorSlug}`, label: "Related color meaning" }]),
    ...familyPair.pages.map((link) => ({ ...link, label: "Related industry palettes" })),
    { title: `${titleCase(familyPair.gradient)} gradient`, href: `/gradients#${familyPair.gradient}`, label: "Related gradient" },
    { title: `${descriptor.hueLabel} accessibility guide`, href: "/accessibility/color-contrast", label: "Related accessibility guide" },
    // Tailwind has no brown scale, and only a few families have a /css-colors page - skip the rest.
    ...(tailwindColorSlugs.includes(guideSlug)
      ? [{ title: `${descriptor.hueLabel} Tailwind guide`, href: `/tailwind/${guideSlug}`, label: "Related Tailwind page" }]
      : []),
    ...(cssColorSlugs.includes(guideSlug)
      ? [{ title: `${descriptor.hueLabel} CSS guide`, href: `/css-colors/${guideSlug}`, label: "Related CSS page" }]
      : []),
    { ...familyPair.guide, label: "Related article" },
  ];
}

function describeSaturation(s: number) {
  if (s < 15) return "nearly gray with very little saturation";
  if (s < 40) return "muted and low-saturation";
  if (s < 70) return "moderately saturated";
  return "highly saturated and vivid";
}

function describeLightness(l: number) {
  if (l < 20) return "very dark, close to black";
  if (l < 40) return "dark";
  if (l < 60) return "mid-toned";
  if (l < 80) return "light";
  return "very light, close to white";
}

function buildColorFaq(descriptor: ColorDescriptor, contrastRatio: number, wcagLevel: string) {
  return [
    {
      question: `What does ${descriptor.displayName.toLowerCase()} communicate in branding?`,
      answer: `${descriptor.displayName} usually communicates ${descriptor.psychology}. It tends to work best for ${descriptor.branding} when the palette also preserves contrast, hierarchy, and semantic clarity.`,
    },
    {
      question: `Is ${descriptor.hex.toLowerCase()} accessible on white?`,
      answer: `${descriptor.hex.toLowerCase()} reaches a contrast ratio of ${contrastRatio}:1 against white, which scores ${wcagLevel} for normal text under WCAG. Teams should still test buttons, links, and gradient contexts before standardizing it.`,
    },
  ];
}

export function buildProgrammaticColorEntry(slug: string): ContentEntry | null {
  const descriptor = getProgrammaticColorDescriptor(slug);
  if (!descriptor) {
    return null;
  }

  const contrastOnWhite = getContrastRatio(descriptor.hex, "#FFFFFF");
  const wcagLevel = getWcagLevel(contrastOnWhite);
  const { h, s, l } = hexToHsl(descriptor.hex);
  const textColor = getContrastText(descriptor.hex);

  // Compute RGB for richer meta
  const rVal = parseInt(descriptor.hex.slice(1, 3), 16);
  const gVal = parseInt(descriptor.hex.slice(3, 5), 16);
  const bVal = parseInt(descriptor.hex.slice(5, 7), 16);
  const rgbStr = `rgb(${rVal}, ${gVal}, ${bVal})`;
  const hslStr = `hsl(${h}, ${s}%, ${l}%)`;

  const displayHex = descriptor.hex.toUpperCase();
  const colorLabel = descriptor.mode === "hex" ? displayHex : descriptor.displayName;
  const titlePrefix = descriptor.mode === "hex" ? `${descriptor.hex.toLowerCase()} Color` : `${descriptor.displayName} Color`;

  const toneDescription = `${describeSaturation(s)} and ${describeLightness(l)}`;
  const complementaryHex = hslToHex((h + 180) % 360, s, l).toUpperCase();
  const nearestColors = getClosestNamedColors(descriptor.hex, 3);
  const familyPhrase = `${/^[AEIOU]/.test(descriptor.hueLabel) ? "an" : "a"} ${descriptor.hueLabel.toLowerCase()}-family color`;

  return {
    slug,
    title: `${colorLabel} Color – Hex ${displayHex}, RGB, HSL, Shades & Palettes`,
    description: `${descriptor.displayName} is ${familyPhrase} (${displayHex}). Get the hex code, RGB (${rgbStr}), HSL (${hslStr}), shades, tints, complementary palettes, and design ideas for ${descriptor.displayName.toLowerCase()}.`,
    answer: `${descriptor.displayName} is ${familyPhrase} that communicates ${descriptor.psychology}. It is widely used in ${descriptor.branding}. Hex: ${displayHex}, RGB: ${rgbStr}, HSL: ${hslStr}.`,
    intent: "informational",
    keywords: [
      `${descriptor.displayName.toLowerCase()} color`,
      `what is ${descriptor.displayName.toLowerCase()} color`,
      `${descriptor.displayName.toLowerCase()} hex code`,
      `${descriptor.hex.toLowerCase()} color`,
      `${descriptor.displayName.toLowerCase()} rgb`,
      `${descriptor.displayName.toLowerCase()} hsl`,
      `${descriptor.hueLabel.toLowerCase()} color palette`,
      `${descriptor.displayName.toLowerCase()} shades`,
      `${descriptor.displayName.toLowerCase()} color meaning`,
    ],
    sections: [
      {
        title: "What this color is used for",
        body: `${titlePrefix} sits in the ${descriptor.hueLabel.toLowerCase()} family and reads as ${descriptor.psychology}. That's why it shows up most often in ${descriptor.branding}.`,
      },
      {
        title: "Best use cases",
        body: `${descriptor.displayName} works well for ${descriptor.useCases.join(", ")}. It's usually strongest when it's given one clear job - a primary brand color, an accent, or a support color - rather than reused for everything on the page.`,
      },
      {
        title: "Things to check before using it",
        body: `Test contrast before shipping text or buttons in this color, and avoid reusing the exact same shade for branding, alerts, and UI status all at once - that makes it harder for users to tell them apart.`,
      },
      {
        title: "Saturation, lightness & similar shades",
        body: `At ${s}% saturation and ${l}% lightness, ${descriptor.displayName.toLowerCase()} reads as ${toneDescription}. Its complementary color is ${complementaryHex} - useful for accent pairings. The closest named colors are ${nearestColors.map((c) => `${c.name} (${c.hex})`).join(", ")}, so compare swatches side by side before locking in the exact shade.`,
      },
    ],
    faq: buildColorFaq(descriptor, contrastOnWhite, wcagLevel),
    examples: [
      {
        title: `${descriptor.displayName} landing page`,
        body: `Use ${descriptor.hex.toLowerCase()} in hero accents, CTA emphasis, and illustration highlights while keeping surface neutrals calmer for readability.`,
      },
      {
        title: `${descriptor.displayName} product UI`,
        body: `Use ${descriptor.displayName.toLowerCase()} for one primary action or category signal, then pair it with status colors and tested neutral surfaces.`,
      },
    ],
    comparisonRows: [
      {
        label: descriptor.displayName,
        bestFor: descriptor.branding,
        strengths: descriptor.psychology,
        watchouts: `Contrast against white is ${contrastOnWhite}:1, so validate text, buttons, and tinted surfaces before scaling.`,
      },
      {
        label: `${descriptor.hueLabel} alternatives`,
        bestFor: `${descriptor.hueLabel} palette exploration`,
        strengths: `More flexibility across palettes and gradients`,
        watchouts: `Can lose brand consistency if the shade family becomes too broad.`,
      },
    ],
    relatedLinks: buildColorRelatedLinks(descriptor),
    quickFacts: [
      { label: "Hex", value: descriptor.hex.toLowerCase() },
      { label: "Closest named color", value: descriptor.displayName },
      { label: "Hue family", value: descriptor.hueLabel },
      { label: "HSL", value: `${h} ${s}% ${l}%` },
      { label: "Complementary color", value: complementaryHex },
      { label: "Text contrast", value: `${contrastOnWhite}:1 on white • ${wcagLevel} • prefers ${textColor} text on the swatch` },
    ],
    keyTakeaways: [
      `${descriptor.displayName} usually signals ${descriptor.psychology}.`,
      `It fits best for ${descriptor.branding}.`,
      `Its contrast against white is ${contrastOnWhite}:1, so accessibility should be validated before production use.`,
    ],
  };
}

// Returns the named-color slug a hex-code slug duplicates (e.g. "000000" -> "black"),
// or null if the slug isn't a redundant hex form of an already-named color.
export function getHexDuplicateCanonicalSlug(slug: string): string | null {
  const descriptor = getProgrammaticColorDescriptor(slug);
  if (!descriptor || descriptor.mode !== "hex") {
    return null;
  }
  return descriptor.canonicalSlug !== descriptor.slug ? descriptor.canonicalSlug : null;
}

export function getProgrammaticColorStaticParams() {
  // All named colors now have authored /color-meanings content (see colorMeaningOverrides
  // in content.ts), so every one of them is worth pre-rendering at build time rather than
  // capping at a "popular" subset and leaving the rest to render on first request.
  const nameParams = getPopularNamedColorSlugs(namedColors.length).map((slug) => ({ slug }));
  const hexParams = getPopularHexSamples(24).map((slug) => ({ slug }));
  return [...nameParams, ...hexParams];
}

export function getProgrammaticColorSitemapPaths(limit = namedColors.length) {
  // Only indexable pages go in the sitemap: /colors/<name> for colors past the generated
  // template (isColorPageIndexable) and /color-meanings/<name> for the hand-written meanings.
  // The rest render for visitors but are noindexed until they're rewritten.
  const namedPaths = namedColors.slice(0, limit).flatMap((color) => [
    ...(isColorPageIndexable(color.slug) ? [`/colors/${color.slug}`] : []),
    ...(isColorMeaningIndexable(color.slug) ? [`/color-meanings/${color.slug}`] : []),
  ]);

  // Hex-code slugs that just re-spell an already-named color (e.g. "000000" for
  // "black") canonicalize to the named page, so they're excluded from the sitemap too.
  return namedPaths;
}
