import { getContrastRatio } from "@/lib/accessibility";
import type { PaletteRoles } from "@/lib/seo/content";
import { siteConfig } from "@/lib/seo/site-config";

export type AiTheme = {
  name: string;
  roles: PaletteRoles;
  /** The text color to use on each filled surface. */
  on: { primary: string; secondary: string; accent: string };
  /** What the site is for, with its article: "a dental practice". */
  business?: string;
  /** Path of the page the palette is on, so the AI and the reader can find it again. */
  pagePath: string;
};

/** Whichever of white, the palette's text color or its background reads best on a colored surface. */
export function labelColor(surface: string, roles: PaletteRoles) {
  return ["#FFFFFF", roles.text, roles.background].reduce((best, candidate) =>
    getContrastRatio(surface, candidate) > getContrastRatio(surface, best) ? candidate : best,
  );
}

/** Quiet enough to fill whole cards and sections: near the page background and not a vivid hue (#FFE600). */
function isSoft(hex: string, background: string) {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return getContrastRatio(hex, background) < 1.4 && Math.max(...channels) - Math.min(...channels) < 150;
}

/**
 * The prompt people paste into an AI website builder. Tested on Claude: with every color given a
 * job and "use only these", the page came back with exactly the palette's colors. Two things it
 * needs to be told: the text color for each filled surface, and which colors are too strong for
 * large areas (told "cards and sections", it painted a whole page bright sky blue).
 */
export function buildAiThemePrompt({ name, roles, on, business = "a business", pagePath }: AiTheme, businessName = "") {
  const brand = businessName.trim().replace(/\s+/g, " ");
  const site = brand ? `${brand}, ${business}` : business.replace(/^an? /, "my ");

  const jobFor = (hex: string) =>
    isSoft(hex, roles.background) ? "card and section backgrounds" : "small areas only: icons, badges, thin lines, one highlighted card";

  const hasCardColor = [roles.secondary, roles.accent].some((hex) => isSoft(hex, roles.background));

  const variables: [string, string, string][] = [
    ["primary", roles.primary, "buttons and links"],
    ["on-primary", on.primary, "text on primary"],
    ["secondary", roles.secondary, jobFor(roles.secondary)],
    ["on-secondary", on.secondary, "text on secondary"],
    ["accent", roles.accent, jobFor(roles.accent)],
    ["on-accent", on.accent, "text on accent"],
    ["background", roles.background, "page background"],
    ["text", roles.text, "headings and body text"],
  ];

  // Below 4.5:1 a color fails WCAG AA as normal text on the page background.
  const notForText = [...new Set([roles.secondary, roles.accent])].filter(
    (hex) => hex !== roles.background && getContrastRatio(hex, roles.background) < 4.5,
  );

  return [
    `Build a website for ${site}.`,
    "",
    `Use this color theme: "${name}" from HueFlow (${siteConfig.domain}${pagePath}).`,
    "",
    ":root {",
    ...variables.map(([variable, hex, job]) => `  --${variable}: ${hex.toUpperCase()}; /* ${job} */`),
    "}",
    "",
    "Color rules:",
    "- Use only these colors. No other hues and no gradients.",
    "- Let the background color cover most of the page, and keep primary for buttons and links so they stand out.",
    `- Repeated cards use ${hasCardColor ? "the card background color, or " : ""}the page background with a thin border. Never fill a row of cards or a whole section with a small-area color.`,
    "- On a filled area, use its matching \"on\" color for the text.",
    ...(notForText.length > 0
      ? [`- Never use ${notForText.map((hex) => hex.toUpperCase()).join(" or ")} for text on the page background. The contrast is too low to read.`]
      : []),
    "- For borders and muted text, use the text color with some transparency.",
    "- If the project uses Tailwind or shadcn/ui, set its theme colors to these values instead of the defaults.",
  ].join("\n");
}

/**
 * Lovable's documented "Build with URL" link. It opens with the prompt filled in and unsent.
 * https://docs.lovable.dev/integrations/build-with-url
 */
export function lovableHref(prompt: string) {
  return `https://lovable.dev/#prompt=${encodeURIComponent(prompt)}`;
}
