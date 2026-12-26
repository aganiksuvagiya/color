import { notFound } from "next/navigation";
import { cache } from "react";
import type { Metadata } from "next";

import { ColorPageView } from "@/components/seo/color-page";
import { ContentPageView } from "@/components/seo/content-page";
import { HubPageView, type HubDirectory } from "@/components/seo/hub-page";
import { StructuredData } from "@/components/seo/structured-data";
import { VioletPage } from "@/components/seo/violet-page";
import { getContentUpdatedOn } from "@/lib/seo/content-dates";
import { getPairColorBlindCheck } from "@/lib/seo/pair-colorblind";
import { getPaletteSheetSource, paletteSheetMax, paletteSheetPath, type PaletteSheetKind } from "@/lib/seo/palette-sheets";
import { findEntry, findResolvedEntry, getCollection, getColorMeaningOverride, getHubByPath, isColorMeaningAuthored, isColorMeaningIndexable, isColorPageIndexable, resolveContentEntry, type ResolvedContentEntry } from "@/lib/seo/content";
import { richColorPages } from "@/lib/seo/color-pages-rich";
import { richColorCombinations } from "@/lib/seo/color-combinations-rich";
import { getHubCover } from "@/lib/seo/hub-covers";
import { isRedirectedColorMeaning } from "@/lib/seo/color-redirects";
import { buildProgrammaticColorEntry, getHexDuplicateCanonicalSlug, getProgrammaticColorDescriptor } from "@/lib/seo/programmatic";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";
import { indexableRobots, siteConfig } from "@/lib/seo/site-config";
import { namedColors } from "@/lib/color-names";
import { isIndexableColorHref } from "@/lib/seo/indexable-colors";

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  canonicalPath,
  noindex,
  imagePath = "/opengraph-image",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Set when this page's canonical URL should point at a different, primary page (e.g. a hex-code page that duplicates a named color). */
  canonicalPath?: string;
  /** Set for pages that duplicate another page's content closely enough that they shouldn't compete in search results. The page itself still works normally for visitors. */
  noindex?: boolean;
  /** Share image for this page. The explicit image here wins over a segment's own opengraph-image file, so pages with their own image must pass its path. */
  imagePath?: string;
}): Metadata {
  const url = `${siteConfig.domain}${path}`;
  const imageUrl = `${siteConfig.domain}${imagePath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `${siteConfig.domain}${canonicalPath ?? path}`,
    },
    robots: noindex ? { index: false, follow: true } : indexableRobots,
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "article",
      locale: siteConfig.locale,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} - ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

// Hubs only feature hand-authored entries as cards, but /colors and /color-meanings
// have a page for every named color. Without a link from the hub those pages sit in the sitemap with no internal
// links, and Google leaves them as "Discovered - currently not indexed". List the rest
// A-Z so every indexable page is reachable from its hub.
function getHubDirectory(path: string, featuredHrefs: Set<string>): HubDirectory | undefined {
  const byName = <T extends { title: string }>(items: T[]) => items.sort((a, b) => a.title.localeCompare(b.title));

  if (path === "/colors" || path === "/color-meanings") {
    const links = namedColors
      .filter((color) => path === "/colors" || (isColorMeaningAuthored(color.slug) && !isRedirectedColorMeaning(color.slug)))
      .map((color) => ({ title: color.name, href: `${path}/${color.slug}`, hex: color.hex }))
      .filter((link) => !featuredHrefs.has(link.href) && isIndexableColorHref(link.href));
    return {
      heading: path === "/colors" ? "All named colors A-Z" : "All color meanings A-Z",
      links: byName(links),
    };
  }

  return undefined;
}

export function renderHub(path: string) {
  const found = getHubByPath(path);

  if (!found) {
    notFound();
  }
  // Noindexed template color pages stay reachable by URL but get no hub links (2026-12-09).
  const hub = {
    ...found,
    featuredLinks: found.featuredLinks
      .filter((link) => isIndexableColorHref(link.href))
      .map((link) => ({ ...link, cover: getHubCover(link.href) })),
  };

  const url = `${siteConfig.domain}${hub.path}`;
  const directory = getHubDirectory(hub.path, new Set(hub.featuredLinks.map((l) => l.href)));

  return (
    <>
      <StructuredData data={buildWebPageSchema({ title: hub.title, description: hub.description, url })} />
      <StructuredData
        data={buildCollectionPageSchema({
          title: hub.title,
          description: hub.description,
          url,
          items: hub.featuredLinks.map((l) => ({ title: l.title, href: l.href })),
        })}
      />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", item: siteConfig.domain },
          { name: hub.title, item: url },
        ])}
      />
      {hub.faq && <StructuredData data={buildFaqSchema(hub.faq.items)} />}
      <HubPageView hub={hub} directory={directory} />
    </>
  );
}

// Search-facing title and description per hub. The on-page H1 stays the short hub name
// ("Colors", "Color Palettes"); the <title> carries the phrase people actually search for.
const hubSeo: Record<string, { title: string; description: string }> = {
  "/colors": {
    // "Names" here, "codes" on /color-codes: the two pages used to compete for the same searches.
    title: "Color Names: Browse 140+ Named Colors by Family",
    description: "Browse 140+ named colors by color family, with a page for each one: meaning, shades, accessibility notes, Tailwind classes and matching palettes.",
  },
  "/palettes": {
    title: "Color Palettes for Websites, Brands & Apps",
    description: "Curated color palettes for SaaS, fintech, luxury, ecommerce and AI brands. Copy hex codes or open any color palette in the free HueFlow generator.",
  },
  "/gradients": {
    title: "CSS Gradients: Free Gradient Colors & Generator",
    description: "9 named CSS gradients with CSS and Tailwind code to copy, and where white or dark text stays readable on each. Or build your own in the free generator.",
  },
  "/brand-colors": {
    title: "Brand Color Palettes by Industry & Company",
    description: "Brand color palettes for SaaS, fintech, healthcare, ecommerce, luxury and more, with hex codes and contrast checks, plus Stripe's brand colors.",
  },
  "/color-meanings": {
    title: "Color Meanings: What Each Color Symbolizes",
    description: "Color meanings and symbolism: what red, blue, green, yellow, purple and more communicate in branding, marketing and web design.",
  },
  "/color-combinations": {
    title: "Color Combinations That Work Well Together",
    description: "Find color combinations that work: two-color pairings with hex codes, brand examples and when to use each in websites and campaigns.",
  },
  "/accessibility": {
    title: "Accessible Colors: WCAG Contrast Guides",
    description: "Guides to WCAG color contrast, accessible color palettes, status colors and readable UI design. Learn AA vs AAA and how to fix failing contrast.",
  },
  "/web-design": {
    title: "Web Design Colors: Color Schemes for Websites",
    description: "Choose website color schemes for landing pages, SaaS sites, hero sections and navigation, with palettes and UI hierarchy tips.",
  },
  "/marketing-colors": {
    title: "Marketing Colors for Conversions & Trust",
    description: "Marketing color strategy for conversions, trust and urgency across ads, email, landing pages and packaging, with palettes you can copy.",
  },
  "/css-colors": {
    title: "CSS Colors: Variables, Tokens & Theming Guide",
    description: "CSS color guides for custom properties, design tokens, theming and scalable design-system colors, with copy-ready code.",
  },
  // The four below were written for these hubs but never used: the pages set the bare titles
  // "Guides", "Explainers", "Comparisons" and "Resources" (SEO audit 2026-12-14). Rewritten
  // 2026-12-16 to match what each hub lists today.
  "/guides": {
    title: "Website Color Guides: Dark Mode, Mobile, SaaS & More",
    description: "Guides to choosing website and app colors: dark mode, mobile apps, SaaS interfaces, AI products, color-blind users, email and 2026 trends.",
  },
  "/explainers": {
    title: "Color Psychology Explained: Trust, Buying & Pairings",
    description: "Why blue sites don't all feel trustworthy, what research says about color and buying, why gyms use black and orange, and why blue and orange pair well.",
  },
  "/comparisons": {
    title: "Color Comparisons: Blue vs Green, Warm vs Cool & More",
    description: "Blue or green, gradient or solid, warm or cool, HueFlow or Coolors: the options side by side, and when each one makes sense.",
  },
  "/resources": {
    title: "Color Resources: Tools, Code Charts & Developer Guides",
    description: "Color tools, code charts, contrast guides and design token references for designers and developers, all on one page.",
  },
  "/faqs": {
    title: "Color FAQs: Answers to Common Color Questions",
    description: "Short answers on the color people link with trust, button colors that pass WCAG contrast and free palette generators, plus questions about HueFlow itself.",
  },
  "/developer": {
    title: "Developer Color Guides: Design Tokens & CSS Variables",
    description: "Design tokens, CSS custom properties, Figma variables and platform color constants for engineering teams, with copy-ready examples.",
  },
  "/color-psychology": {
    title: "Color Psychology in Marketing & Product Design",
    description: "How color affects perception, trust, urgency and decisions across marketing and product design, with practical examples.",
  },
};

export function buildHubMetadata(path: string): Metadata {
  const hub = getHubByPath(path);

  if (!hub) {
    return buildPageMetadata({
      title: siteConfig.name,
      description: siteConfig.description,
      path: "/",
    });
  }

  const seo = hubSeo[hub.path];

  return buildPageMetadata({
    title: seo?.title ?? hub.title,
    description: seo?.description ?? hub.description,
    path: hub.path,
  });
}

export function buildCollectionMetadata<
  K extends keyof ReturnType<typeof getAllCollections>,
>(key: K, slug: string, pathPrefix: string): Metadata {
  const entry = findCollectionEntry(key, slug);

  if (!entry) {
    return buildPageMetadata({
      title: siteConfig.name,
      description: siteConfig.description,
      path: "/",
    });
  }

  // Hex-code slugs that just re-spell an already-named color (e.g. /colors/000000
  // for "black") shouldn't compete against the named-color page in search - point
  // their canonical at the named page instead of indexing a near-duplicate URL.
  const duplicateOfSlug = key === "colors" || key === "colorMeanings" ? getHexDuplicateCanonicalSlug(slug) : null;

  // Color-meanings pages without hand-written psychology content still fall back to
  // the same generator that powers /colors, so until they're individually authored
  // they'd otherwise duplicate that page - keep them working for visitors, but out
  // of the index.
  const isUnauthoredHexColorPage =
    key === "colors" && !duplicateOfSlug && getProgrammaticColorDescriptor(slug)?.mode === "hex";

  const noindex =
    (key === "colorMeanings" && !duplicateOfSlug && !isColorMeaningIndexable(slug)) ||
    (key === "colors" && !duplicateOfSlug && !isColorPageIndexable(slug)) ||
    isUnauthoredHexColorPage;

  return buildPageMetadata({
    title: entry.title,
    description: entry.description,
    keywords: entry.keywords,
    path: `${pathPrefix}/${entry.slug}`,
    // A hex twin of a meaning page that now redirects points straight at the /colors page instead.
    canonicalPath: duplicateOfSlug
      ? key === "colorMeanings" && isRedirectedColorMeaning(duplicateOfSlug)
        ? `/colors/${duplicateOfSlug}`
        : `${pathPrefix}/${duplicateOfSlug}`
      : undefined,
    noindex,
    // Prerendered share images: industry and combination pages show their palettes, and an
    // indexable color page (and its meaning page) shows the color with its codes.
    imagePath:
      key === "bestColorsFor" || key === "colorCombinations"
        ? `${pathPrefix}/${entry.slug}/opengraph-image`
        : (key === "colors" || key === "colorMeanings") && !noindex && !duplicateOfSlug && isColorPageIndexable(entry.slug)
          ? `/colors/${entry.slug}/opengraph-image`
          : undefined,
  });
}

function getAllCollections() {
  return {
    colors: getCollection("colors"),
    brandColors: getCollection("brandColors"),
    colorMeanings: getCollection("colorMeanings"),
    colorCombinations: getCollection("colorCombinations"),
    accessibility: getCollection("accessibility"),
    tailwind: getCollection("tailwind"),
    cssColors: getCollection("cssColors"),
    guides: getCollection("guides"),
    explainers: getCollection("explainers"),
    comparisons: getCollection("comparisons"),
    bestColorsFor: getCollection("bestColorsFor"),
    faqs: getCollection("faqs"),
    developer: getCollection("developer"),
    colorPsychology: getCollection("colorPsychology"),
  };
}

// generateMetadata and the page component both resolve the same entry for a given
// request - cache() dedupes that work (which includes the expensive programmatic
// color/related-links computation) instead of paying for it twice per request.
const findCollectionEntry = cache(function findCollectionEntry<K extends keyof ReturnType<typeof getAllCollections>>(key: K, slug: string) {
  if (key === "colors" || key === "colorMeanings") {
    // A hex slug that isn't an exact duplicate of a named color (e.g. /colors/425bd7)
    // is arbitrary - there are 16M+ possible values, and rendering+caching one per
    // crawled guess caused real production incidents (Worker CPU limit hits, and
    // Cloudflare KV "failed to set to cache" errors under crawl bursts). Treat these
    // as a real 404 instead of a new page, before paying for any of the descriptor
    // or content-resolution work below. Named colors and exact hex duplicates of a
    // named color (which canonicalize instead of rendering their own page) still work.
    const descriptor = getProgrammaticColorDescriptor(slug);
    if (descriptor?.mode === "hex" && !getHexDuplicateCanonicalSlug(slug)) {
      return undefined;
    }
  }

  if (key === "colors") {
    const programmatic = buildProgrammaticColorEntry(slug);
    if (!programmatic) return undefined;
    // Fully hand-written pages: only the generated codes and links are kept.
    const rich = richColorPages[slug];
    if (rich) {
      return resolveContentEntry({ ...programmatic, ...rich, authoredOnly: true });
    }
    const resolved = findResolvedEntry("colors", slug);
    // Always use programmatic title/description (has hex, RGB, HSL) but keep resolved content sections if they exist
    const override = resolved?.colorPageOverride;
    const merged = resolved
      ? resolveContentEntry({
          ...programmatic,
          sections: (resolved as { sections?: ResolvedContentEntry["sections"] }).sections ?? programmatic.sections,
          ...(override?.title && { title: override.title }),
          ...(override?.description && { description: override.description }),
          ...(override?.answer && { answer: override.answer }),
          ...(override?.faq && { faq: [...override.faq, ...programmatic.faq] }),
        })
      : resolveContentEntry(programmatic);
    return merged;
  }

  if (key === "colorMeanings") {
    // Hand-authored psychology/symbolism content takes priority over the programmatic
    // hex/RGB generator so these pages stay distinct from their /colors counterpart.
    const authored = findResolvedEntry("colorMeanings", slug);
    if (authored) {
      return authored;
    }

    const colorEntry = buildProgrammaticColorEntry(slug);
    if (!colorEntry) return undefined;

    // colorMeaningEntries only maps over the small hand-authored `colors` array (13
    // base hues), so a named color added to colorMeaningOverrides without a matching
    // `colors` entry (e.g. "gold", "steel-blue") won't be found by findResolvedEntry
    // above - check the override map directly so its authored content (and not the
    // generic programmatic title/sections) is what actually renders.
    const override = getColorMeaningOverride(slug);
    if (override) {
      return resolveContentEntry({
        ...colorEntry,
        title: override.title,
        description: override.description,
        answer: override.answer,
        sections: override.sections,
        faq: override.faq,
        keyTakeaways: override.keyTakeaways,
        authoredOnly: override.authoredOnly,
        // The generated list links this page to itself - drop that one.
        relatedLinks: [
          ...(override.relatedLinks ?? []),
          ...colorEntry.relatedLinks.filter((link) => link.href !== `/color-meanings/${slug}`),
        ],
      });
    }

    return resolveContentEntry({
      ...colorEntry,
      title: `${getProgrammaticColorDescriptor(slug)?.displayName ?? slug} Color Meaning`,
    });
  }

  if (key === "colorCombinations") {
    // Hand-written pairs: answer the real search questions and hide the template blocks.
    const rich = richColorCombinations[slug];
    const base = rich ? findEntry("colorCombinations", slug) : undefined;
    if (rich && base) {
      return resolveContentEntry({ ...base, ...rich, authoredOnly: true });
    }
  }

  return findResolvedEntry(key, slug);
});

const titleCase = (slug: string) => slug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
const colorName = (slug: string) => getProgrammaticColorDescriptor(slug)?.displayName ?? titleCase(slug);

// A color's codes page, its meaning page and the pairings that use it should all link to each
// other. The hand-written related links rarely cover all three, and with almost no outside
// links these internal ones are how Google finds and weighs the pages. Only indexable pages
// get a link, so crawls aren't spent on noindexed or redirected URLs.
function colorCrossLinks(key: string, slug: string): { title: string; href: string }[] {
  const colorPage = (s: string) => (isColorPageIndexable(s) ? [{ title: `${colorName(s)} color codes and palettes`, href: `/colors/${s}` }] : []);
  const meaningPage = (s: string) =>
    isColorMeaningIndexable(s) && !isRedirectedColorMeaning(s) ? [{ title: `${colorName(s)} color meaning`, href: `/color-meanings/${s}` }] : [];
  const pairingsWith = (s: string) =>
    getCollection("colorCombinations")
      .filter((combo) => combo.slug.split("-and-").includes(s))
      .map((combo) => ({ title: combo.slug.split("-and-").map(colorName).join(" and "), href: `/color-combinations/${combo.slug}` }));

  if (key === "colors") return [...meaningPage(slug), ...pairingsWith(slug)];
  if (key === "colorMeanings") return [...colorPage(slug), ...pairingsWith(slug)];
  if (key === "colorCombinations") return slug.split("-and-").flatMap((part) => [...colorPage(part), ...meaningPage(part)]);
  return [];
}

function withColorCrossLinks(key: string, entry: ResolvedContentEntry): ResolvedContentEntry {
  const self = { colors: "/colors/", colorMeanings: "/color-meanings/", colorCombinations: "/color-combinations/" }[key];
  if (!self) return entry;
  const known = new Set([...entry.relatedLinks.map((link) => link.href), `${self}${entry.slug}`]);
  const extra = colorCrossLinks(key, entry.slug).filter((link) => !known.has(link.href));
  return extra.length ? { ...entry, relatedLinks: [...entry.relatedLinks, ...extra] } : entry;
}

export function renderCollectionPage<
  K extends keyof ReturnType<typeof getAllCollections>,
>({
  keyName,
  slug,
  hubName,
  hubHref,
  pathPrefix,
  answerLabel,
}: {
  keyName: K;
  slug: string;
  hubName: string;
  hubHref: string;
  pathPrefix: string;
  answerLabel?: string;
}) {
  const entry = findCollectionEntry(keyName, slug);

  if (!entry) {
    notFound();
  }

  return renderEntryPage({
    entry: withColorCrossLinks(keyName, entry),
    hubName,
    hubHref,
    pathPrefix,
    answerLabel,
  });
}

export function renderEntryPage({
  entry,
  hubName,
  hubHref,
  pathPrefix,
  answerLabel,
}: {
  entry: ResolvedContentEntry;
  hubName: string;
  hubHref: string;
  pathPrefix: string;
  answerLabel?: string;
}) {
  const path = `${pathPrefix}/${entry.slug}`;
  const url = `${siteConfig.domain}${path}`;
  const updated = getContentUpdatedOn(path);
  const sheetKind: PaletteSheetKind | undefined =
    pathPrefix === "/best-colors-for" ? "bestColorsFor" : pathPrefix === "/color-combinations" ? "colorCombinations" : undefined;
  const sheet = sheetKind && getPaletteSheetSource(sheetKind, entry.slug);
  const paletteSheet =
    sheetKind && sheet
      ? {
          src: paletteSheetPath(sheetKind, entry.slug),
          alt: `${sheet.title}, with hex codes: ${sheet.palettes.slice(0, paletteSheetMax).map((p) => p.name).join(", ")}`,
          count: Math.min(sheet.palettes.length, paletteSheetMax),
          total: sheet.palettes.length,
          pagePath: path,
          pinDescription: `${sheet.title}${/[.!?]$/.test(sheet.title) ? "" : "."} ${entry.description} Hex codes for every swatch on HueFlow.`,
          downloadName: `hueflow-${entry.slug}-palettes.png`,
        }
      : undefined;
  const colorBlindCheck = pathPrefix === "/color-combinations" ? getPairColorBlindCheck(entry.slug, entry.palettes) : undefined;
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: hubName, href: hubHref },
    { name: entry.title, href: `${pathPrefix}/${entry.slug}` },
  ];

  return (
    <>
      <StructuredData data={buildWebPageSchema({ title: entry.title, description: entry.description, url })} />
      <StructuredData data={buildArticleSchema({ title: entry.title, description: entry.description, url, dateModified: updated })} />
      <StructuredData data={buildFaqSchema(entry.faq)} />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", item: siteConfig.domain },
          { name: hubName, item: `${siteConfig.domain}${hubHref}` },
          { name: entry.title, item: url },
        ])}
      />
      {path === "/colors/violet" ? (
        <VioletPage entry={entry} updated={updated} />
      ) : pathPrefix === "/colors" ? (
        <ColorPageView entry={entry} name={colorName(entry.slug)} updated={updated} />
      ) : (
        <ContentPageView entry={entry} breadcrumbs={breadcrumbs} answerLabel={answerLabel} updated={updated} paletteSheet={paletteSheet} colorBlindCheck={colorBlindCheck} />
      )}
    </>
  );
}

export function staticParamsFor<K extends keyof ReturnType<typeof getAllCollections>>(key: K) {
  return getAllCollections()[key].map((entry) => ({ slug: entry.slug }));
}
