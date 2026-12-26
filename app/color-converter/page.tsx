import type { Metadata } from "next";
import { ColorConverter } from "@/components/color-converter";
import { StructuredData } from "@/components/seo/structured-data";
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/site-config";
import { buildShareTags } from "@/lib/seo/share-tags";

export const metadata: Metadata = {
  title: "Color Converter: HEX, RGB, HSL, CMYK & OKLCH Online",
  description:
    "Free online color converter: convert HEX to RGB, RGB to HEX, HSL, CMYK and OKLCH with a live preview and one-click copy. Instant results, no signup.",
  keywords: [
    "color converter",
    "hex to rgb",
    "rgb to hex",
    "hex to hsl",
    "hsl to hex",
    "rgb to hsl",
    "color code converter",
    "hex color converter",
    "online color converter",
    "hex to rgb converter",
    "rgb to hex converter",
    "color format converter",
    "hex to cmyk",
    "rgb to cmyk",
    "hex to oklch",
    "oklch converter",
  ],
  alternates: { canonical: `${siteConfig.domain}/color-converter` },
  ...buildShareTags({
    title: "Color Converter - HEX to RGB, RGB to HEX, HSL Converter",
    description:
      "Free online color converter. Convert HEX to RGB, RGB to HEX, HEX to HSL instantly.",
    path: "/color-converter",
  }),
};

const url = `${siteConfig.domain}/color-converter`;

// Shown on the page and sent as FAQ structured data, both from this list.
const faq = [
  {
    question: "How do I convert HEX to RGB?",
    answer:
      "Enter a HEX code in the converter above. #3B82F6, for example, gives rgb(59, 130, 246). Click Copy to take the result.",
  },
  {
    question: "How do I convert RGB to HEX?",
    answer:
      "Open the RGB → HEX tab and enter the R, G and B values, each from 0 to 255. For example, 59, 130 and 246 give #3B82F6.",
  },
  {
    question: "What is HSL color format?",
    answer:
      "HSL describes a color by hue (0 to 360 degrees on the color wheel), saturation (0 to 100%) and lightness (0 to 100%). To make a color lighter or darker you change one number, which is harder to do in HEX or RGB.",
  },
  {
    question: "Which color format should I use in CSS?",
    answer:
      "HEX is fine for most colors. Use rgb() with an alpha value when you need transparency, and HSL when you want to change the lightness in code. All modern browsers support all three.",
  },
];

export default function ColorConverterPage() {
  return (
    <>
      <StructuredData
        data={buildWebPageSchema({
          title: "Color Converter - HEX to RGB, RGB to HEX, HSL Converter",
          description: "Free online color converter. Convert HEX to RGB, RGB to HEX, HEX to HSL instantly.",
          url,
        })}
      />
      <StructuredData data={buildFaqSchema(faq)} />
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", item: siteConfig.domain },
          { name: "Color Converter", item: url },
        ])}
      />
      <ColorConverter faq={faq} />
    </>
  );
}
