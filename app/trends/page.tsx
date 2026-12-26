import type { Metadata } from "next";

import { StructuredData } from "@/components/seo/structured-data";
import { TrendsPage } from "@/components/trends-page";
import { colorPalettesPath, getLibraryTags, getPalettesForTag } from "@/lib/palette-library";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/site-config";
import { buildShareTags } from "@/lib/seo/share-tags";

const title = "Trending Color Palettes & Color Schemes";
const description =
  "Explore curated trending color palettes and color schemes for SaaS, ecommerce, mobile apps and branding projects. Copy hex codes or open any palette in the generator.";

export const metadata: Metadata = {
  title,
  alternates: { canonical: "/trends" },
  description,
  ...buildShareTags({ title, description, path: "/trends" }),
};

// Shown on the page and emitted as FAQ structured data, so the two always match.
const FAQ = [
  { question: "What are the trending color palettes right now?", answer: "For 2027, Pantone picked Aqua Splash, a light blue-green, and most paint brands went for muted greens, blues and earthy browns. Soft futurism, warm neutrals and nostalgic pastels carry over from 2026. This page has palettes for both years, plus fresh ones by category." },
  { question: "How often do the trending palettes change?", answer: "The 2027 and 2026 palettes stay fixed. The SaaS, e-commerce, mobile and branding palettes are regenerated daily, and you can shuffle for a fresh set at any time." },
  { question: "Can I use these palettes in my own projects?", answer: "Yes. Copy the HEX codes, or open any palette in the HueFlow generator to tweak it, check contrast and export it as CSS, Tailwind, JSON and more." },
  { question: "How do I pick a trending palette for my brand?", answer: "Start with the category closest to your product, then keep the balance of neutrals and accents but swap in a hue that fits your brand personality. Always check text contrast." },
];

const EXPLORE = ["pastel", "neon", "earthy", "vintage", "dark", "minimal", "blue", "pink", "purple", "green", "autumn", "summer"];

export default function Page() {
  const url = `${siteConfig.domain}/trends`;
  const tags = getLibraryTags();
  const explore = EXPLORE.map((slug) => tags.find((t) => t.slug === slug))
    .filter((t): t is (typeof tags)[number] => Boolean(t))
    .map((t) => {
      const ps = getPalettesForTag(t.slug);
      return { name: t.name, href: colorPalettesPath(t.slug), count: ps.length, strip: ps[0]?.colors ?? [t.hex] };
    });

  return (
    <>
      <StructuredData data={buildWebPageSchema({ title: "Trending Color Palettes", description: "Curated trending color palettes for SaaS, E-commerce, Mobile, and Branding.", url })} />
      <StructuredData data={buildFaqSchema(FAQ)} />
      <StructuredData data={buildBreadcrumbSchema([{ name: "Home", item: siteConfig.domain }, { name: "Trends", item: url }])} />
      <TrendsPage faq={FAQ} explore={explore} />
    </>
  );
}
