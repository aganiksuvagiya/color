import { ExploreColors } from "@/components/explore-colors";
import { StructuredData } from "@/components/seo/structured-data";
import { buildWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/site-config";
import { buildShareTags } from "@/lib/seo/share-tags";
import type { Metadata } from "next";

const title = "Explore Color Palettes: Endless Color Schemes by Mood";
const description =
  "Browse endless color palettes generated fresh, filtered by mood and category. Copy hex codes or open any color scheme in the free HueFlow generator.";

export const metadata: Metadata = {
  title,
  alternates: { canonical: "/explore" },
  description,
  ...buildShareTags({ title, description, path: "/explore" }),
};

export default function Page() {
  return (
    <>
      <StructuredData data={buildWebPageSchema({ title: "Explore Color Palettes", description: "Endless color palettes generated fresh. Browse by mood and open any palette instantly.", url: `${siteConfig.domain}/explore` })} />
      <ExploreColors />
    </>
  );
}
