import type { Metadata } from "next";
import { TailwindColors } from "@/components/tailwind-colors";
import { StructuredData } from "@/components/seo/structured-data";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/site-config";
import { toolPageContent } from "@/lib/seo/tool-pages";
import { buildShareTags } from "@/lib/seo/share-tags";

export const metadata: Metadata = {
  title: "Tailwind CSS Colors: v4 and v3 Hex Codes & Class Names",
  description:
    "All 26 Tailwind CSS v4 color families with hex, OKLCH and class names, including mauve, olive, mist and taupe. Switch to v3 for the older hex codes.",
  keywords: [
    "tailwind colors",
    "tailwind css colors",
    "tailwind color palette",
    "tailwind color codes",
    "tailwind css color list",
    "tailwind hex codes",
    "tailwind v4 colors hex",
    "tailwind v3 colors hex",
    "tailwind color classes",
    "tailwind blue",
    "tailwind gray",
    "tailwind green",
  ],
  alternates: { canonical: `${siteConfig.domain}/tailwind-colors` },
  ...buildShareTags({
    title: "Tailwind CSS Colors: v4 and v3 Hex Codes & Class Names",
    description:
      "All 26 Tailwind CSS v4 color families with hex, OKLCH and class names. Switch to v3 for the older hex codes.",
    path: "/tailwind-colors",
  }),
};

const url = `${siteConfig.domain}/tailwind-colors`;

// The FAQ that TailwindColors shows on the page (via ToolPageSections); /tools/tailwind 308s here.
const faq = toolPageContent.tailwind.faq;

export default function TailwindColorsPage() {
  return (
    <>
      <StructuredData
        data={buildWebPageSchema({
          title: "Tailwind CSS Colors: v4 and v3 Hex Codes & Class Names",
          description:
            "All 26 Tailwind CSS v4 color families with hex, OKLCH and class names, plus the v3 hex codes.",
          url,
        })}
      />
      <StructuredData data={buildFaqSchema(faq)} />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", item: siteConfig.domain },
          { name: "Tools", item: `${siteConfig.domain}/tools` },
          { name: "Tailwind Colors", item: url },
        ])}
      />
      <TailwindColors />
    </>
  );
}
