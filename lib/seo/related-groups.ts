import { isIndexableColorHref } from "./indexable-colors";

type RelatedLink = { title: string; href: string };

const relatedGroups = [
  { label: "Shades",                     match: "/shades-of-" },
  { label: "Palette library",            match: "/color-palettes/" },
  { label: "Related colors",             match: "/colors/" },
  { label: "Related color meanings",     match: "/color-meanings/" },
  // Without this group, related links to pairing pages were silently dropped from the sidebar.
  { label: "Color combinations",         match: "/color-combinations/" },
  { label: "Related color psychology",   match: "/color-psychology/" },
  // Named gradients are anchors on the /gradients page.
  { label: "Related gradients",          match: "/gradients#" },
  { label: "Accessibility guides",       match: "/accessibility/" },
  { label: "Branding guides",            match: "/brand-colors/" },
  { label: "Tailwind guides",            match: "/tailwind/" },
  { label: "CSS guides",                 match: "/css-colors/" },
  { label: "Developer guides",           match: "/developer/" },
  { label: "Color tools",                match: "/tools/" },
  { label: "Colors by industry",         match: "/best-colors-for/" },
  { label: "Related articles",           match: "/" },
] as const;

const articlePrefixes = ["/guides/", "/explainers/", "/comparisons/", "/faqs/", "/blog"];

/** Related links by kind, without empty groups. Links to noindexed template color pages are left out (2026-12-09). */
export function groupRelatedLinks(links: RelatedLink[]) {
  const shown = links.filter((link) => isIndexableColorHref(link.href));
  return relatedGroups
    .map(({ label, match }) => ({
      label,
      links: shown.filter(({ href }) => (match === "/" ? articlePrefixes.some((prefix) => href.startsWith(prefix)) : href.startsWith(match))),
    }))
    .filter((group) => group.links.length > 0);
}

/** What to do next with a hex code. */
export const hexToolLinks: RelatedLink[] = [
  { title: "Convert HEX to RGB", href: "/hex-to-rgb" },
  { title: "Convert HEX to HSL", href: "/hex-to-hsl" },
  { title: "Convert HEX to CMYK", href: "/hex-to-cmyk" },
  { title: "Convert HEX to OKLCH", href: "/hex-to-oklch" },
  { title: "Check text contrast", href: "/tools/contrast" },
  { title: "Find a color name", href: "/color-name-finder" },
];
