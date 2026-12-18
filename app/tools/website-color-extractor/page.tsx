import { StructuredData } from "@/components/seo/structured-data";
import { WebsiteColorExtractor } from "@/components/website-color-extractor";
import { buildPageMetadata } from "@/lib/seo/page-utils";
import { buildBreadcrumbSchema, buildFaqSchema, buildHowToSchema, buildWebApplicationSchema, buildWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/site-config";
import { toolPageContent } from "@/lib/seo/tool-pages";

const page = toolPageContent["website-color-extractor"];

export const metadata = buildPageMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  keywords: page.keywords,
});

export default function Page() {
  const url = `${siteConfig.domain}${page.path}`;

  return (
    <>
      <StructuredData data={buildWebPageSchema({ title: page.title, description: page.description, url })} />
      <StructuredData
        data={buildWebApplicationSchema({
          name: "HueFlow Website Color Extractor",
          description: page.description,
          url,
          featureList: [
            "Complete color palette of any website",
            "Primary, secondary and accent brand colors",
            "Text, button and background colors",
            "WCAG contrast of text and buttons",
            "Export as CSS variables, Tailwind or JSON",
          ],
        })}
      />
      <StructuredData data={buildHowToSchema({ title: "How to extract colors from a website", description: page.description, steps: page.howToSteps })} />
      <StructuredData data={buildFaqSchema(page.faq)} />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", item: siteConfig.domain },
          { name: "Tools", item: `${siteConfig.domain}/tools` },
          { name: "Website Color Extractor", item: url },
        ])}
      />
      <WebsiteColorExtractor />
    </>
  );
}
