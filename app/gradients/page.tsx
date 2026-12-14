import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { GradientsLanding } from "@/components/seo/gradients-landing";
import { StructuredData } from "@/components/seo/structured-data";
import { getHubByPath } from "@/lib/seo/content";
import { gradientCss, gradientTailwindClass, gradientTextColors, namedGradients, passingRanges } from "@/lib/seo/gradients";
import { buildHubMetadata } from "@/lib/seo/page-utils";
import { buildBreadcrumbSchema, buildCollectionPageSchema, buildFaqSchema, buildSpeakableSchema, buildWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/site-config";

export const metadata: Metadata = buildHubMetadata("/gradients");
export const revalidate = false;

// Shown on the page and emitted as FAQ structured data, so the two always match.
const FAQ = [
  { question: "How do I use one of these gradients?", answer: "Copy the CSS line and paste it into the rule for your element, for example .hero { background: linear-gradient(to right, #0C2E6E, #A8E6F0); }. With Tailwind, copy the class and add it to the element's class list. A gradient counts as a background image, so it works in background or background-image but not in background-color." },
  { question: "What is a CSS gradient?", answer: "A CSS gradient is a smooth blend between two or more colors that the browser draws itself, with no image file. The three functions are linear-gradient(), radial-gradient() and conic-gradient()." },
  { question: "What is the difference between linear and radial gradients?", answer: "A linear gradient changes color along a straight line. A radial gradient spreads outward from a center point. A conic gradient turns around a center point, like a color wheel." },
  { question: "Should text on a gradient be white or dark?", answer: "Check the text against the lightest and the darkest color it covers, not only the one in the middle. Most gradients with a dark end and a light end can't hold a single text color across the full width, so keep the text at one end or put it on a solid panel." },
  { question: "Can I make my own gradient?", answer: "Yes. HueFlow's gradient generator lets you set the colors, the stops, the type and the angle, then copy the CSS or Tailwind code. It's free and needs no account." },
];

const formatRanges = (ranges: [number, number][]) =>
  ranges.length === 0 ? "nowhere" : ranges.length === 1 && ranges[0][0] === 0 && ranges[0][1] === 100 ? "everywhere" : ranges.map(([from, to]) => `${from}–${to}%`).join(" and ");

export default function GradientsPage() {
  const hub = getHubByPath("/gradients");
  if (!hub) notFound();

  const url = `${siteConfig.domain}${hub.path}`;
  const cards = namedGradients.map((g) => ({
    slug: g.slug,
    name: g.name,
    description: g.description,
    css: gradientCss(g.colors),
    tailwind: gradientTailwindClass(g.colors),
    textChecks: gradientTextColors.map((t) => ({ label: t.label, where: formatRanges(passingRanges(g.colors, t.hex)) })),
  }));

  return (
    <>
      <StructuredData data={buildWebPageSchema({ title: hub.title, description: hub.description, url })} />
      <StructuredData data={buildCollectionPageSchema({ title: hub.title, description: hub.description, url, items: hub.featuredLinks.map((l) => ({ title: l.title, href: l.href })) })} />
      <StructuredData data={buildFaqSchema(FAQ)} />
      <StructuredData data={buildSpeakableSchema(["h1", "h2", ".hub-description", ".hub-answer"])} />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", item: siteConfig.domain },
          { name: hub.title, item: url },
        ])}
      />
      <GradientsLanding description={hub.description} cards={cards} faq={FAQ} />
    </>
  );
}
