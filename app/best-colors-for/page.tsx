import type { Metadata } from "next";

import { StructuredData } from "@/components/seo/structured-data";
import { buildPageMetadata, renderHub } from "@/lib/seo/page-utils";
import { buildSpeakableSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Best Colors For Every Industry & Use Case",
  description: "Discover the best colors for your website, brand, or app — expert color guides for SaaS, healthcare, fitness, finance, education, and more.",
  path: "/best-colors-for",
});
export const revalidate = false;

export default function BestColorsForPage() {
  return (
    <>
      <StructuredData data={buildSpeakableSchema(["h1", "h2", ".hub-description", ".hub-answer"])} />
      {renderHub("/best-colors-for")}
    </>
  );
}
