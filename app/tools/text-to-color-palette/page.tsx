import { TextPaletteGenerator } from "@/components/text-palette-generator";
import { StructuredData } from "@/components/seo/structured-data";
import { buildPageMetadata } from "@/lib/seo/page-utils";
import { buildBreadcrumbSchema, buildFaqSchema, buildHowToSchema, buildWebApplicationSchema, buildWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/site-config";
import { toolPageContent } from "@/lib/seo/tool-pages";

const page = toolPageContent["text-to-color-palette"];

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
          name: "HueFlow Text to Color Palette Generator",
          description: page.description,
          url,
          featureList: [
            "Color palettes from a short description of a brand or website",
            "Six styles: minimal, luxury, modern, corporate, playful and elegant",
            "Background, surface, text, primary and accent roles",
            "WCAG-checked text contrast",
            "Copy HEX codes or CSS variables",
          ],
        })}
      />
      <StructuredData data={buildHowToSchema({ title: `How to use the ${page.title}`, description: page.description, steps: page.howToSteps })} />
      <StructuredData data={buildFaqSchema(page.faq)} />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", item: siteConfig.domain },
          { name: "Tools", item: `${siteConfig.domain}/tools` },
          { name: "Text to Color Palette", item: url },
        ])}
      />
      <TextPaletteGenerator />
    </>
  );
}
