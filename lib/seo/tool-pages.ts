export type ToolPageSeoConfig = {
  slug:
    | "contrast"
    | "gradient"
    | "picker"
    | "tailwind"
    | "design-tokens"
    | "image-colors"
    | "website-color-extractor"
    | "text-to-color-palette"
    | "animation"
    | "contrast-fixer"
    | "image-recolor"
    | "palette-visualizer"
    | "color-harmony"
    | "color-mixer"
    | "colorblind-simulator"
    | "tailwind-scale"
    | "collage"
    | "color-psychology-explorer"
    | "random-color-generator"
    | "color-name-finder";
  path: string;
  title: string;
  description: string;
  keywords: string[];
  answer: string;
  audience: string;
  useCases: string[];
  howToSteps: string[];
  explainerHeading?: string;
  explainer?: Array<{ title: string; body: string }>;
  faq: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ title: string; href: string }>;
};

export const toolPageContent: Record<ToolPageSeoConfig["slug"], ToolPageSeoConfig> = {
  contrast: {
    slug: "contrast",
    path: "/tools/contrast",
    title: "Color Contrast Checker & Analyzer — Free WCAG AA/AAA Tool",
    description:
      "Free color contrast checker and analyzer: enter text and background colors to get the WCAG contrast ratio, AA/AAA pass or fail, and an accessible fix. Checks website readability instantly.",
    keywords: [
      "color contrast checker",
      "contrast checker",
      "color contrast analyzer",
      "colour contrast analyser",
      "color readability checker",
      "color contrast accessibility validator",
      "contrast checker colors",
      "color contrast checker for website",
      "website contrast checker",
      "wcag contrast checker",
      "color contrast ratio checker",
      "accessible text contrast tool",
      "website color accessibility checker",
      "contrast checker free online",
      "aa vs aaa contrast checker",
      "text background contrast checker",
      "wcag 2.1 contrast ratio tool",
    ],
    answer:
      "HueFlow's Color Contrast Checker is a free contrast analyzer and accessibility validator: enter a text color and a background color to get the WCAG contrast ratio (1:1 to 21:1) and an instant AA/AAA pass or fail. WCAG AA needs 4.5:1 for normal text and 3:1 for large text and UI components; AAA needs 7:1. If a pair fails, the checker suggests the closest accessible color.",
    audience: "Designers, developers, and content teams checking that text stays readable for everyone, including people with low vision.",
    useCases: [
      "Check CTA button text before shipping a landing page",
      "Validate dashboard UI text for AA and AAA accessibility",
      "Compare brand colors against white or dark surfaces",
      "Audit an existing website's contrast before a redesign or accessibility review",
    ],
    howToSteps: [
      "Enter or pick a foreground text color.",
      "Enter or pick a background color.",
      "Review the ratio, WCAG level, and preview text blocks.",
      "Adjust colors until the combination passes the target accessibility standard.",
    ],
    explainerHeading: "Understanding website contrast checking",
    explainer: [
      {
        title: "What a contrast ratio means",
        body: "The ratio compares the luminance of two colors, from 1:1 (identical, no contrast) to 21:1 (pure black on white). WCAG sets minimum ratios so text stays readable for users with low vision or color blindness.",
      },
      {
        title: "AA vs AAA",
        body: "AA is the baseline most sites target: 4.5:1 for normal text, 3:1 for large text (18pt+ or 14pt bold). AAA is stricter — 7:1 for normal text — and is often required for government or healthcare sites.",
      },
      {
        title: "Where to check contrast on a website",
        body: "Test body copy, button labels, form placeholders, links, and any text over images or gradients. These are the spots automated site audits and manual accessibility reviews flag most often.",
      },
    ],
    faq: [
      {
        question: "What contrast ratio should normal website text meet?",
        answer:
          "Normal text should usually meet at least 4.5:1 for WCAG AA. Larger text can pass at 3:1, but stronger contrast is safer for readability.",
      },
      {
        question: "Why does color contrast matter?",
        answer:
          "Low-contrast text is hard to read for everyone, and much harder for people with low vision or color vision deficiency, older readers, and anyone on a phone in bright light. The WCAG minimums exist to keep text readable in those everyday conditions.",
      },
      {
        question: "What's the difference between AA and AAA contrast?",
        answer:
          "AA is the standard most websites aim for (4.5:1 normal text, 3:1 large text). AAA is a higher bar (7:1 normal text, 4.5:1 large text) used for sites that need stronger accessibility guarantees, like healthcare or government.",
      },
      {
        question: "Is this contrast checker free to use on a live website?",
        answer:
          "Yes. Enter any two colors from your site's design — no signup, no limit on checks — and get an instant WCAG AA/AAA pass-fail with a one-click accessible fix suggestion.",
      },
      {
        question: "What is a color contrast analyzer?",
        answer:
          "A color contrast analyzer (or colour contrast analyser) measures the luminance difference between a foreground and a background color and reports the WCAG contrast ratio. This tool works as a contrast analyzer, readability checker, and accessibility validator in one: it shows the ratio, the AA/AAA result for normal and large text, and a live text preview.",
      },
      {
        question: "How is the WCAG contrast ratio calculated?",
        answer:
          "Each color's relative luminance (L) is calculated from its linearized RGB values: L = 0.2126 R + 0.7152 G + 0.0722 B. The contrast ratio is (L1 + 0.05) / (L2 + 0.05), where L1 is the lighter color. The result ranges from 1:1 (no contrast) to 21:1 (black on white).",
      },
      {
        question: "Do buttons, icons, and form borders need contrast too?",
        answer:
          "Yes. WCAG 2.1 success criterion 1.4.11 (Non-text Contrast) requires at least 3:1 between UI components — button edges, input borders, focus rings, and meaningful icons — and the colors next to them. Button label text still needs 4.5:1 against the button fill.",
      },
      {
        question: "Can I check the contrast of text on an image or gradient?",
        answer:
          "Check the text color against the lightest and darkest areas behind it - use the color picker to grab those colors from your design. If either fails, add a dark overlay or a solid text background. Contrast on images changes across the image, so the weakest area decides whether the text passes.",
      },
    ],
    relatedLinks: [
      { title: "Accessible success states", href: "/accessibility/accessible-success-states" },
      { title: "Color contrast guide", href: "/accessibility/color-contrast" },
      { title: "Smart contrast fixer", href: "/tools/contrast-fixer" },
      { title: "Blue color page", href: "/colors/blue" },
      { title: "Color blind simulator", href: "/tools/colorblind-simulator" },
      { title: "Best colors for healthcare websites", href: "/best-colors-for/healthcare-websites" },
      { title: "Best colors for finance websites", href: "/best-colors-for/finance-websites" },
    ],
  },
  gradient: {
    slug: "gradient",
    path: "/tools/gradient",
    title: "CSS Gradient Generator — Linear, Radial & Conic (Free)",
    description:
      "Free CSS gradient generator: pick colors, set the angle, preview live, and copy linear-gradient, radial-gradient, or conic-gradient code instantly. No signup.",
    keywords: [
      "css gradient generator",
      "gradient generator",
      "css generator gradient",
      "css gradient code",
      "linear gradient generator",
      "radial gradient generator",
      "conic gradient generator",
      "marketing gradient tool",
      "ui gradient builder",
      "css gradient code generator",
      "gradient color picker",
      "free gradient generator online",
      "gradient generator for buttons",
    ],
    answer:
      "HueFlow's CSS Gradient Generator builds linear, radial, and conic gradients visually and gives you copy-ready CSS such as background: linear-gradient(135deg, #6366F1, #EC4899). Pick your color stops, set the angle or shape, preview live, and paste the code into any stylesheet - no signup needed.",
    audience: "Designers, founders, and frontend teams building polished web interfaces.",
    useCases: [
      "Create hero gradients for SaaS websites",
      "Build background gradients for onboarding flows",
      "Export CSS gradients for product marketing sections",
    ],
    howToSteps: [
      "Choose linear, radial, or conic gradient mode.",
      "Adjust the angle if the gradient uses directional movement.",
      "Add, remove, or randomize color stops.",
      "Preview the output and copy the CSS for production use.",
    ],
    explainerHeading: "CSS gradient syntax explained",
    explainer: [
      {
        title: "linear-gradient()",
        body: "Blends colors along a straight line. background: linear-gradient(90deg, #6366F1, #EC4899); runs left to right; change the angle (0deg = bottom to top, 180deg = top to bottom) to change the direction.",
      },
      {
        title: "radial-gradient()",
        body: "Spreads colors outward from a center point. background: radial-gradient(circle at center, #FDE68A, #F97316); use 'circle' or 'ellipse' and 'at <position>' to control the shape and origin.",
      },
      {
        title: "conic-gradient()",
        body: "Rotates colors around a center point, like a pie chart or color wheel. background: conic-gradient(from 0deg, #22D3EE, #A855F7, #22D3EE); repeat the first color at the end for a seamless loop.",
      },
    ],
    faq: [
      {
        question: "How do I create a gradient in CSS?",
        answer:
          "Use the background property with a gradient function, for example: background: linear-gradient(135deg, #6366F1 0%, #EC4899 100%);. The first value sets the direction and each color can take an optional stop position. This generator writes that code for you - pick colors, adjust the angle, and copy.",
      },
      {
        question: "What is the difference between linear, radial, and conic gradients?",
        answer:
          "A linear gradient blends colors along a straight line at a set angle. A radial gradient spreads colors outward from a center point in a circle or ellipse. A conic gradient sweeps colors around a center point, like the hands of a clock.",
      },
      {
        question: "Can I use CSS gradients as text color?",
        answer:
          "Yes. Set the gradient as the background, then clip it to the text: background: linear-gradient(90deg, #6366F1, #EC4899); -webkit-background-clip: text; background-clip: text; color: transparent;.",
      },
      {
        question: "Do CSS gradients work in all browsers?",
        answer:
          "linear-gradient() and radial-gradient() work in every modern browser without prefixes. conic-gradient() is supported in all current versions of Chrome, Edge, Safari, and Firefox.",
      },
      {
        question: "Are CSS gradients better than gradient images?",
        answer:
          "Usually, yes. CSS gradients are resolution-independent, scale to any screen size without blurring, add no extra HTTP request, and are easy to change later. Use an image only for complex textures or noise effects CSS can't produce.",
      },
      {
        question: "When should a website use gradients instead of flat colors?",
        answer:
          "Gradients work best when a page needs more depth, motion, or visual differentiation. They are especially useful in hero sections, feature callouts, and brand-led marketing pages.",
      },
      {
        question: "Can gradients hurt readability?",
        answer:
          "Yes. Text on gradients still needs contrast checks, especially when using light stops, bright oranges, or multi-color backgrounds.",
      },
    ],
    relatedLinks: [
      { title: "Named CSS gradients", href: "/gradients" },
      { title: "Color animation generator", href: "/tools/animation" },
      { title: "Conversion color strategy", href: "/guides/conversion-color-strategy" },
      { title: "Color mixer", href: "/tools/color-mixer" },
      { title: "AI website color palettes", href: "/guides/ai-website-color-strategy" },
    ],
  },
  picker: {
    slug: "picker",
    path: "/color-picker",
    title: "Color Picker Tool: Eyedropper, HSL Sliders & Recent Colors",
    description:
      "Free online color picker and hue picker — click any color to instantly get HEX, RGB, and HSL values, plus shades, tints, and complementary palettes.",
    keywords: [
      "color picker",
      "hue picker",
      "hex color picker",
      "hsl color picker",
      "rgb color converter",
      "website color picker tool",
      "online color picker free",
      "hex to rgb converter",
      "color shades and tints generator",
      "pick a color online",
      "what is a hex color code",
    ],
    answer:
      "HueFlow's Color Picker helps teams inspect a color, convert it into usable formats, and generate supporting shades or tints for consistent product and brand systems.",
    audience: "Developers, UI designers, and brand teams turning single colors into reusable web-ready systems.",
    useCases: [
      "Create a usable shade scale from one brand color",
      "Convert HEX values into RGB and HSL for implementation",
      "Explore lighter and darker options for buttons, surfaces, and text",
    ],
    howToSteps: [
      "Choose a base color with the visual picker or HEX input.",
      "Review the HEX, RGB, HSL, and nearest color name.",
      "Click any generated shade or tint to continue exploring.",
      "Copy the final value for design tokens, CSS, or Tailwind classes.",
    ],
    explainerHeading: "Understanding Hue, HEX, RGB & HSL",
    explainer: [
      {
        title: "Hue",
        body: "Hue is the base color itself — where it sits on the 0-360° color wheel (0/360 = red, 120 = green, 240 = blue), independent of how light, dark, or saturated it is. A hue picker lets you lock in that underlying color first, then fine-tune saturation and lightness separately.",
      },
      {
        title: "HEX",
        body: "A HEX code (like #2563EB) packs red, green, and blue into six characters, two per channel, from 00 to FF. It's the most common format in CSS, design tools, and brand guidelines because it's compact and unambiguous to copy-paste.",
      },
      {
        title: "RGB",
        body: "RGB (like rgb(37, 99, 235)) writes the same red, green, and blue channels as plain 0-255 numbers instead of hex pairs. It's easier to reason about programmatically and is what most color-mixing and blending math is done in.",
      },
      {
        title: "HSL",
        body: "HSL (like hsl(221, 83%, 53%)) describes a color by hue, saturation, and lightness instead of channel mixing. It's the easiest format for building a shade scale, since you can raise or lower lightness without shifting the underlying hue.",
      },
    ],
    faq: [
      {
        question: "What is a hue picker?",
        answer:
          "A hue picker lets you select a color by its position on the 0-360° color wheel first, then adjust saturation and lightness separately. This picker works as both a full color picker and a hue picker — pick a hue, then fine-tune it with the shade and tint options below.",
      },
      {
        question: "Why use HSL when picking UI colors?",
        answer:
          "HSL makes it easier to adjust lightness and saturation without losing the original hue, which is useful when building scalable color systems.",
      },
      {
        question: "How do shades and tints help design systems?",
        answer:
          "Shades and tints turn one core color into hover states, surfaces, borders, text accents, and semantic variants that feel more consistent across a product.",
      },
      {
        question: "What is the difference between HEX, RGB, and HSL?",
        answer:
          "They describe the same color three different ways. HEX and RGB both encode red/green/blue channel values (as hex pairs or 0-255 numbers); HSL instead uses hue, saturation, and lightness, which is usually easier for humans to adjust by hand.",
      },
      {
        question: "How do I convert HEX to RGB?",
        answer:
          "Split the HEX code into three two-character pairs and convert each from base 16 to base 10 - for example #2563EB becomes rgb(37, 99, 235). This picker does that conversion automatically the moment you enter or select a color.",
      },
      {
        question: "Which format should I use in CSS: HEX, RGB, or HSL?",
        answer:
          "All three work identically in modern CSS. Use HEX for compact static values, RGB when you need to manage transparency with rgba(), and HSL when you're building a shade/tint scale and want to tune lightness directly.",
      },
    ],
    relatedLinks: [
      { title: "Colors hub", href: "/colors" },
      { title: "Tailwind color guide", href: "/tailwind" },
      { title: "CSS colors guide", href: "/css-colors" },
      { title: "Design token generator", href: "/tools/design-tokens" },
      { title: "SVG image recolor", href: "/tools/image-recolor" },
      { title: "Palette visualizer", href: "/tools/palette-visualizer" },
      { title: "Color harmony generator", href: "/tools/color-harmony" },
      { title: "Color mixer", href: "/tools/color-mixer" },
      { title: "AI website color palettes", href: "/guides/ai-website-color-strategy" },
    ],
  },
  tailwind: {
    slug: "tailwind",
    path: "/tailwind-colors",
    title: "Tailwind Colors Explorer: Search & Copy Any Shade",
    description:
      "Search every Tailwind CSS color family, copy HEX values and class names, and map 50-950 shades for product UI, landing pages and design systems.",
    keywords: [
      "tailwind css colors",
      "tailwind color palette",
      "tailwind colors hex",
      "tailwind shade scale",
      "tailwind palette browser",
      "tailwind css color codes",
      "tailwind color names list",
      "tailwind default color palette",
      "tailwind 500 shade hex",
      "tailwind color chart",
      "tailwind hex colors",
      "tailwind v4 colors hex",
      "tailwind v3 colors hex",
      "tailwind oklch colors",
    ],
    answer:
      "Tailwind CSS v4 has 26 color families with 11 shades each, 286 colors in all. Click any shade to copy its hex, OKLCH, RGB, HSL or class name, or switch to v3 for the older hex codes.",
    audience: "Frontend teams and Tailwind users shipping interfaces for startups, SaaS products, and marketing sites.",
    useCases: [
      "Find Tailwind shade values faster during implementation",
      "Compare neutral, blue, green, and accent scales for component work",
      "Copy exact HEX values for brand mapping and audits",
    ],
    howToSteps: [
      "Search for a Tailwind color family.",
      "Scan the full 50 to 950 shade scale.",
      "Hover a swatch to review the exact HEX value.",
      "Click any swatch to copy the color into your workflow.",
    ],
    explainerHeading: "Understanding the Tailwind color system",
    explainer: [
      {
        title: "What is the Tailwind color chart",
        body: "Tailwind CSS v4 ships 26 color families, each with 11 steps from 50 (lightest) to 950 (darkest). Nine of them are grays: slate, gray, zinc, neutral and stone, plus mauve, olive, mist and taupe, which arrived in v4.2 in February 2026. The other 17 run from red through to rose. Tailwind v3 has 22 families, because it doesn't have the four new grays.",
      },
      {
        title: "Why v4 and v3 hex codes differ",
        body: "Tailwind v3 wrote its palette in hex. Version 4 redrew it in OKLCH, so most shades moved a little: blue-500 went from #3B82F6 to oklch(62.3% 0.214 259.815), which is #2B7FFF on an ordinary screen. Only 57 of the 242 shades that both versions share have the same hex. Tailwind doesn't publish hex codes for v4, so the ones here are its OKLCH values converted to sRGB. If your project is still on v3, switch the version above before you copy.",
      },
      {
        title: "Adding your own colors",
        body: "Classes like bg-blue-500 and text-slate-900 work without any setup. To add a color in v4, put a variable such as --color-brand-500: #2563EB inside @theme in your CSS file, and bg-brand-500 starts working. In v3, add it under theme.extend.colors in tailwind.config.js. The Copy CSS button on each family gives you the whole scale as an @theme block.",
      },
      {
        title: "Arbitrary values vs. theme colors",
        body: "Tailwind also supports one-off values like bg-[#2563eb] when you need an exact brand HEX that isn't in the default scale. Reach for a theme color first for consistency; use an arbitrary value only when the design genuinely needs a color outside the scale.",
      },
    ],
    faq: [
      {
        question: "How do teams choose the right Tailwind shade?",
        answer:
          "Most teams reserve lighter shades for backgrounds, mid tones for borders and secondary UI, and darker shades for text or high-emphasis states.",
      },
      {
        question: "Can Tailwind colors be mapped to brand systems?",
        answer:
          "Yes. Many teams start with a Tailwind family close to their brand hue, then customize the final token scale to fit product and marketing needs.",
      },
      {
        question: "What are the HEX values for Tailwind colors?",
        answer:
          "They depend on the version. Blue-500 is #3B82F6 in Tailwind v3 and #2B7FFF in v4, and red-500 is #EF4444 in v3 and #FB2C36 in v4. Every family has 11 shades, from 50 to 950. Pick v4 or v3 above, then search a family to see all its codes.",
      },
      {
        question: "How do I use Tailwind colors outside of a Tailwind project?",
        answer:
          "Copy the HEX value for any shade and paste it into plain CSS, a design tool or another framework. They are ordinary hex colors, so nothing about them needs Tailwind. The OKLCH values work in CSS too, in every current browser.",
      },
      {
        question: "Why does Tailwind's default palette work well as a starting point?",
        answer:
          "Each family is tuned so shades stay perceptually consistent in lightness and saturation across the 50-950 scale, which makes it easier to build accessible UI states without manually testing contrast at every step.",
      },
    ],
    relatedLinks: [
      { title: "Tailwind hub", href: "/tailwind" },
      { title: "Blue in Tailwind", href: "/tailwind/blue" },
      { title: "Color picker", href: "/color-picker" },
      { title: "Design token generator", href: "/tools/design-tokens" },
      { title: "Tailwind color scale generator", href: "/tools/tailwind-scale" },
      { title: "Contrast checker", href: "/tools/contrast" },
    ],
  },
  "design-tokens": {
    slug: "design-tokens",
    path: "/tools/design-tokens",
    title: "Design Token Generator for CSS, Tailwind & Figma",
    description:
      "Free design token generator: export color palettes, type and spacing scales as CSS variables, Tailwind, JSON, Figma tokens, Swift, Kotlin and Flutter.",
    keywords: [
      "design token generator",
      "color token generator",
      "css variables generator",
      "figma tokens color tool",
      "tailwind token export",
      "design system token generator",
      "css custom properties generator",
      "design tokens json export",
      "color tokens for figma",
    ],
    answer:
      "HueFlow's Design Token Generator helps teams convert named color roles into implementation-ready token formats for web, mobile, and design system handoff.",
    audience: "Design system teams and developers standardizing color roles across US product and marketing surfaces.",
    useCases: [
      "Export semantic colors into CSS variables or Tailwind config",
      "Prepare platform-ready token formats for mobile teams",
      "Create a cleaner handoff from brand palette to engineering",
    ],
    howToSteps: [
      "Add color roles such as primary, success, and accent.",
      "Choose the export format that matches the team workflow.",
      "Review the generated code preview.",
      "Copy the output into the design system or codebase.",
    ],
    faq: [
      {
        question: "Why should teams name tokens by role instead of hue?",
        answer:
          "Role-based tokens like primary or success are easier to maintain because the visual meaning stays stable even if the actual hue changes later.",
      },
      {
        question: "What token format is best for web projects?",
        answer:
          "CSS variables and Tailwind exports are usually the fastest starting point for web apps, while JSON and Figma token formats help larger systems stay synchronized.",
      },
    ],
    relatedLinks: [
      { title: "Generator", href: "/generator" },
      { title: "Color picker", href: "/color-picker" },
      { title: "Tailwind colors", href: "/tailwind-colors" },
      { title: "Building a design token system", href: "/guides/conversion-color-strategy" },
    ],
  },
  "image-colors": {
    slug: "image-colors",
    path: "/tools/image-colors",
    title: "Image Color Picker: Extract Colors from Any Image",
    description:
      "Free image color picker: upload a photo, click anywhere for the HEX, RGB and HSL code, and extract dominant colors into a palette. Runs in your browser.",
    keywords: [
      "image color extractor",
      "extract colors from image",
      "photo palette generator",
      "brand palette from image",
      "dominant color extractor",
      "get color palette from photo online",
      "image to color palette free",
      "color picker from image upload",
      "extract hex codes from picture",
    ],
    answer:
      "HueFlow's Image Color Extractor helps teams turn photos, screenshots, and inspiration boards into usable color palettes for websites, brand systems, and UI work.",
    audience: "Brand teams, ecommerce designers, and founders building visual direction from real images.",
    useCases: [
      "Extract a palette from a product photo or brand moodboard",
      "Turn a hero image into supporting website colors",
      "Find dominant tones before creating a design system",
    ],
    howToSteps: [
      "Upload an image file from a product shot, campaign, or mockup.",
      "Choose how many colors to extract from the image.",
      "Review the generated palette and copy each color.",
      "Reuse those colors in branding, gradients, or token exports.",
    ],
    faq: [
      {
        question: "What images work best for color extraction?",
        answer:
          "Images with clear subjects, lighting, and a defined visual mood tend to produce the most useful palettes for branding and interface work.",
      },
      {
        question: "Can extracted palettes be used directly in UI design?",
        answer:
          "They are a strong starting point, but teams should still test contrast, hierarchy, and semantic roles before using them in production interfaces.",
      },
    ],
    relatedLinks: [
      { title: "SVG image recolor", href: "/tools/image-recolor" },
      { title: "Gradient generator", href: "/tools/gradient" },
      { title: "Website color extractor", href: "/tools/website-color-extractor" },
      { title: "Palettes hub", href: "/palettes" },
      { title: "Luxury color palettes", href: "/best-colors-for/luxury-brand-websites" },
      { title: "Best colors for photography websites", href: "/best-colors-for/photography-websites" },
    ],
  },
  "website-color-extractor": {
    slug: "website-color-extractor",
    path: "/tools/website-color-extractor",
    title: "Extract Colors From a Website: Paste a URL, Get HEX Codes",
    description:
      "Paste a website URL to extract its colors: primary and secondary brand colors, text, button and background colors, all with HEX codes. No browser extension, no signup.",
    keywords: [
      "website color extractor",
      "extract colors from website",
      "extract colors from website url",
      "website color extractor without extension",
      "color palette from website",
      "website color picker",
      "find website colors",
      "what colors does a website use",
      "get hex codes from website",
      "website color scheme finder",
      "brand colors from url",
      "brand color analyzer",
      "competitor brand color analysis",
    ],
    answer:
      "Enter a website address and HueFlow's Website Color Extractor reads the page's HTML and CSS, measures which colors fill its backgrounds, text and buttons, and returns the complete palette with the primary and secondary brand colors and every HEX code.",
    audience: "Designers, developers and marketers who want the exact colors of a live site for a redesign, a competitor audit, a pitch or a style guide.",
    useCases: [
      "Find a competitor's primary and secondary brand colors",
      "Copy the exact text, button and background colors of a site you like",
      "Turn a client's current site colors into CSS variables or Tailwind tokens before a redesign",
      "See whether a site's text and button colors pass WCAG contrast",
    ],
    howToSteps: [
      "Type or paste a website URL, like stripe.com, and press Extract colors.",
      "Review the complete palette and the primary, secondary and accent picks, each with the reason it was chosen.",
      "Check the text, button and background colors, with the WCAG contrast of each text and button pair.",
      "Copy any HEX code, or export the colors as CSS variables, Tailwind tokens or JSON.",
    ],
    explainerHeading: "How the website color extractor works",
    explainer: [
      {
        title: "It reads the real page",
        body: "HueFlow fetches the page's HTML and the stylesheets it links, then rebuilds the page in a locked sandbox inside your browser. None of the site's scripts run, and the sandbox can't load anything else from the internet.",
      },
      {
        title: "It measures where each color is used",
        body: "Backgrounds are weighted by how much of the page they cover, text colors by how many characters use them, and buttons by how many share the same style. A color used once in a footer doesn't outrank the main background.",
      },
      {
        title: "It explains the brand picks",
        body: "The primary color is the one with the strongest brand signals: filled buttons, links, the logo, large colored sections, the theme-color tag or a CSS variable named --primary or --brand. Each pick lists the signals behind it.",
      },
      {
        title: "What it can't see",
        body: "Colors inside photos, videos and canvas drawings aren't counted, and content that only appears after JavaScript runs may be missing. Sites behind bot protection can't be read at all.",
      },
    ],
    faq: [
      {
        question: "How do I find out what colors a website uses?",
        answer:
          "Paste the site's URL into the Website Color Extractor. It returns the complete palette with HEX codes, the colors used for text, buttons and backgrounds, and its best pick for the primary and secondary brand colors.",
      },
      {
        question: "Do I need a browser extension to extract colors from a website?",
        answer:
          "No. Everything happens on this page: paste the URL and HueFlow reads the site's HTML and CSS for you, so there is nothing to install. An eyedropper extension tells you the color of one spot you click. This tool lists every color the page uses and where each one is used.",
      },
      {
        question: "How does it decide the primary and secondary colors?",
        answer:
          "It scores every color by brand signals: how many buttons it fills, whether links and the logo use it, how much of the page it covers, the page's theme-color tag and CSS variables named --primary, --secondary or --brand. The highest score becomes primary and the next clearly different color becomes secondary.",
      },
      {
        question: "Why are some colors missing?",
        answer:
          "The extractor reads HTML and CSS without running the site's JavaScript, so colors inside images and videos, and content that scripts draw later, aren't included. Apps that build the whole page with JavaScript give fewer results.",
      },
      {
        question: "Why does it say a site blocks automated visits?",
        answer:
          "Some sites use bot protection, such as Cloudflare challenges, that turns away any visit that isn't a full browser. HueFlow can't read those pages and doesn't try to get around the protection.",
      },
      {
        question: "Is the website color extractor free?",
        answer: "Yes. It's free and needs no account. If one connection sends a lot of requests in a minute, it asks you to wait a moment.",
      },
      {
        question: "Can I use a competitor's colors for my own brand?",
        answer:
          "Colors themselves aren't owned, but copying a competitor's whole palette can confuse customers and blur your brand. Use the results to understand what's common in your category, then build your own palette in the generator.",
      },
    ],
    relatedLinks: [
      { title: "Image color extractor", href: "/tools/image-colors" },
      { title: "Color palette generator", href: "/color-palette-generator" },
      { title: "Contrast checker", href: "/tools/contrast" },
      { title: "Design tokens generator", href: "/tools/design-tokens" },
      { title: "Tailwind scale generator", href: "/tools/tailwind-scale" },
      { title: "Brand colors hub", href: "/brand-colors" },
    ],
  },
  "text-to-color-palette": {
    slug: "text-to-color-palette",
    path: "/tools/text-to-color-palette",
    title: "Text to Color Palette Generator: Palettes From a Description",
    description:
      "Describe your brand or website and get six color palettes (minimal, luxury, modern, corporate, playful, elegant) with background, text and button HEX codes.",
    keywords: [
      "text to color palette",
      "color palette from text",
      "color palette from description",
      "website color palette generator",
      "brand color palette generator",
      "color scheme generator by industry",
      "website color scheme ideas",
      "luxury color palette",
      "real estate website colors",
    ],
    answer:
      "Type a short description of your brand, website or mood, and HueFlow's Text to Color Palette Generator turns the industry, mood and color words in it into one website palette in each of six styles: minimal, luxury, modern, corporate, playful and elegant. Each palette has a background, surface, text, primary and accent color, and every text color is checked for WCAG contrast.",
    audience: "Founders, designers and developers who need a starting color scheme for a new website, landing page or brand and want to compare a few styles before choosing one.",
    useCases: [
      "Get color ideas for a new website from one line, like a premium real estate site or an organic coffee shop",
      "See the same brand in six styles before picking a direction",
      "Hand a developer ready CSS variables for background, text, button and accent colors",
      "Find a starting palette, then fine-tune it in the HueFlow generator",
    ],
    howToSteps: [
      "Describe your brand, website or mood in a few words, for example Premium luxury real estate website.",
      "Keep all six styles selected, or tap a style to leave it out.",
      "Press Generate palettes. Each palette is painted on a small website preview.",
      "Copy the HEX codes or CSS variables, press Generate again for new versions, or open a palette in the generator to edit it.",
    ],
    explainerHeading: "How the text to color palette generator works",
    explainer: [
      {
        title: "It reads the words you type",
        body: "HueFlow looks for the industry (real estate, coffee, fintech, yoga and about 25 more), color words like navy or gold, and mood words like dark, soft or bold. Name two colors, like navy and gold, and the first becomes the main color and the second the accent.",
      },
      {
        title: "Each style has its own rules",
        body: "Minimal keeps to whites and one quiet color, luxury uses deep darks with metallic accents, modern adds one vivid pop, corporate leans on steady blues, playful turns up saturation and elegant softens everything.",
      },
      {
        title: "Every color has a job",
        body: "Each palette fills the five roles a website needs: the page background, a surface for cards and sections, the text color, a primary color for buttons and links, and an accent for badges and highlights.",
      },
      {
        title: "Text is checked for contrast",
        body: "HueFlow measures each text color against its background. Below 7:1 it's darkened or lightened until it passes, and it's never left under the 4.5:1 WCAG AA minimum. Button labels get the most readable color too.",
      },
    ],
    faq: [
      {
        question: "How do I turn a description into a color palette?",
        answer:
          "Type a few words about your brand or website, like Organic coffee shop, and press Generate palettes. You get one palette per style with a clear job for every color and HEX codes to copy.",
      },
      {
        question: "Does it use AI?",
        answer:
          "No. It doesn't send your words to an AI model. It matches them to color choices for each industry, color and mood, then applies fixed rules for each style, so it's instant, free and works the same every time.",
      },
      {
        question: "Which palette styles can I choose?",
        answer: "Minimal, luxury, modern, corporate, playful and elegant. All six are on by default. Tap a style to leave it out.",
      },
      {
        question: "What colors suit a luxury real estate website?",
        answer:
          "Most use a deep navy, charcoal or forest green with gold, bronze or champagne accents and plenty of ivory or white space. Type your exact business into the generator to compare six versions side by side.",
      },
      {
        question: "Are the palettes accessible?",
        answer:
          "The text color in each palette reaches at least 4.5:1 against the background (WCAG AA), and 7:1 (AAA) where the hue allows. Button label colors are chosen for contrast as well. Check your final design with the contrast checker too.",
      },
      {
        question: "Is it free?",
        answer: "Yes. It's free, needs no account and runs in your browser, so nothing you type is sent anywhere.",
      },
    ],
    relatedLinks: [
      { title: "Color palette generator", href: "/color-palette-generator" },
      { title: "Website color extractor", href: "/tools/website-color-extractor" },
      { title: "Contrast checker", href: "/tools/contrast" },
      { title: "Best colors for real estate websites", href: "/best-colors-for/real-estate-websites" },
      { title: "Best colors for luxury brand websites", href: "/best-colors-for/luxury-brand-websites" },
      { title: "Color palettes library", href: "/color-palettes" },
    ],
  },
  animation: {
    slug: "animation",
    path: "/tools/animation",
    title: "CSS Color Animation & Animated Gradient Generator",
    description:
      "Create animated CSS gradients and color transitions with copy-ready keyframes for hero sections, landing pages and interactive UI. Free, no signup.",
    keywords: [
      "color animation generator",
      "css gradient animation generator",
      "animated gradient css",
      "hero background animation",
      "ui color animation tool",
      "animated background generator css",
      "gradient keyframe generator",
      "css color transition generator",
      "moving gradient background css",
    ],
    answer:
      "HueFlow's Color Animation Generator helps teams create animated gradients and color effects that make landing pages, product demos, and premium interfaces feel more alive.",
    audience: "Frontend teams and marketers adding motion to web experiences without hand-writing animation code.",
    useCases: [
      "Animate SaaS hero backgrounds",
      "Create motion-rich sections for launches and campaigns",
      "Prototype branded UI animations before implementation",
    ],
    howToSteps: [
      "Choose a color animation type such as gradient shift or hue rotate.",
      "Pick your colors and timing controls.",
      "Preview the motion directly on the page.",
      "Copy the generated CSS keyframes and element styles.",
    ],
    faq: [
      {
        question: "Where do animated gradients work best?",
        answer:
          "They work best in hero banners, feature sections, wait states, and storytelling surfaces where motion adds energy without hurting readability.",
      },
      {
        question: "What is the main risk with color animation?",
        answer:
          "The biggest risk is distraction. Motion should support hierarchy and still preserve contrast, performance, and a clear CTA focus.",
      },
    ],
    relatedLinks: [
      { title: "Gradient generator", href: "/tools/gradient" },
      { title: "Trending palettes", href: "/trends" },
      { title: "Violet Aurora gradient", href: "/gradients#violet-aurora" },
      { title: "AI website color palettes", href: "/guides/ai-website-color-strategy" },
    ],
  },
  "contrast-fixer": {
    slug: "contrast-fixer",
    path: "/tools/contrast-fixer",
    title: "Contrast Fixer: Make Colors WCAG Accessible",
    description:
      "Automatically fix low-contrast colors to meet WCAG AA or AAA while keeping your brand look. Free accessible color fixer for text, buttons and UI.",
    keywords: [
      "contrast fixer",
      "accessible color fixer",
      "wcag color suggestion tool",
      "fix low contrast colors",
      "brand color accessibility tool",
      "auto fix color contrast",
      "improve contrast without changing brand color",
      "accessible color suggestions tool",
      "wcag aa color fix generator",
    ],
    answer:
      "HueFlow's Smart Contrast Fixer helps teams repair low-contrast color combinations without throwing away the original brand direction or interface feel.",
    audience: "Designers and product teams fixing accessibility issues in live websites, apps, and UI systems.",
    useCases: [
      "Improve text readability without changing brand identity too much",
      "Repair low-contrast button and surface combinations",
      "Move a palette toward AA or AAA compliance faster",
    ],
    howToSteps: [
      "Enter the foreground and background colors you want to test.",
      "Choose the target accessibility level such as AA or AAA.",
      "Review the current ratio and suggested replacement color.",
      "Compare before and after previews, then copy the improved value.",
    ],
    faq: [
      {
        question: "Can accessibility fixes preserve brand feel?",
        answer:
          "Yes. The best approach is usually a measured shift in lightness or saturation rather than replacing the brand color entirely.",
      },
      {
        question: "When should teams target AAA instead of AA?",
        answer:
          "AAA is useful for content-heavy experiences, small text, and high-readability interfaces. AA is the most common baseline for general websites and apps.",
      },
    ],
    relatedLinks: [
      { title: "Contrast checker", href: "/tools/contrast" },
      { title: "Accessibility hub", href: "/accessibility" },
      { title: "Color contrast guide", href: "/accessibility/color-contrast" },
      { title: "Accessible success states", href: "/accessibility/accessible-success-states" },
    ],
  },
  "image-recolor": {
    slug: "image-recolor",
    path: "/tools/image-recolor",
    title: "SVG Color Changer: Recolor SVG Files Online",
    description:
      "Free SVG color changer: upload an SVG icon or logo, swap any of its colors or make it white or black in one click, then download it. Runs in your browser.",
    keywords: [
      "svg color changer",
      "change svg to white",
      "make svg white",
      "change svg to black",
      "recolor svg online",
      "change svg colors",
      "svg icon recolor tool",
      "image recolor tool",
      "edit svg colors online free",
      "svg fill color editor",
      "recolor icon svg",
      "change color of svg file",
    ],
    answer:
      "HueFlow's SVG Color Changer swaps any fill or stroke color inside an SVG icon, logo or illustration, or turns the whole file white, black or any one color, and lets you preview and download the result without editing code by hand.",
    audience: "Designers and developers adapting icons, logos, and illustrations to match a brand palette.",
    useCases: [
      "Match a stock SVG icon set to a brand color palette",
      "Preview how an illustration looks in different brand colors before implementation",
      "Quickly export a recolored SVG without opening a design tool",
    ],
    howToSteps: [
      "Upload an SVG file or try the demo illustration.",
      "To turn the whole file one color, click Make it white or Make it black.",
      "To change single colors, click a color in the list and choose its replacement.",
      "Preview the result and download the updated SVG file or copy its code.",
    ],
    faq: [
      {
        question: "How do I change an SVG to white?",
        answer:
          "Upload the SVG and click Make it white. Every fill, stroke and gradient color becomes #FFFFFF, and shapes with no color set, which SVG draws black by default, get a white fill too. The preview switches to a dark background so you can see the result. Then copy the code or download the file.",
      },
      {
        question: "What does Make it white or black leave alone?",
        answer:
          "Parts set to no fill (fill=\"none\") stay empty, so outline icons keep their shape. Opacity values stay the same, and PNG or JPG pictures embedded inside the SVG keep their own colors.",
      },
      {
        question: "Does this work with raster images like JPG or PNG?",
        answer:
          "No, this tool works with SVG files only. SVGs store colors as separate values that can be swapped directly, while raster photos require much more complex color-region detection.",
      },
      {
        question: "Will recoloring break my SVG file?",
        answer:
          "No. The tool only replaces matching color values inside the file and leaves the underlying shapes, paths, and structure untouched.",
      },
    ],
    relatedLinks: [
      { title: "Image color extractor", href: "/tools/image-colors" },
      { title: "Color picker", href: "/color-picker" },
      { title: "Website color extractor", href: "/tools/website-color-extractor" },
      { title: "Palettes hub", href: "/palettes" },
      { title: "Palette visualizer", href: "/tools/palette-visualizer" },
    ],
  },
  "palette-visualizer": {
    slug: "palette-visualizer",
    path: "/tools/palette-visualizer",
    title: "Palette Visualizer: Preview Colors on a Website",
    description:
      "Apply a color palette to a real website, dashboard, app UI and component layout to see how it looks before you commit. Free palette visualizer.",
    keywords: [
      "palette visualizer",
      "color palette visualizer",
      "preview color palette on website",
      "color palette mockup tool",
      "see palette in ui",
      "website color preview tool",
      "visualize color palette online",
      "color scheme visualizer",
      "test color palette on design",
      "color palette preview tool free",
      "apply color palette to website mockup",
    ],
    answer:
      "HueFlow's Palette Visualizer applies a 5-color palette to a realistic website layout, including navigation, hero, feature cards, and footer, so teams can judge a palette in context instead of guessing from flat swatches.",
    audience: "Designers, founders, and marketers deciding on a color direction before implementation.",
    useCases: [
      "Check whether a generated palette actually works on a real layout, not just as swatches",
      "Compare a primary, accent, and neutral combination in context before handing it to engineering",
      "Spot accessibility or contrast issues on buttons and badges early",
    ],
    howToSteps: [
      "Start from a randomly generated palette or set your own primary, accent, and neutral colors.",
      "Click any swatch to change its color and watch the mockup update instantly.",
      "Review how the palette reads across navigation, buttons, cards, and badges.",
      "Use the randomize button to compare alternative directions quickly.",
    ],
    faq: [
      {
        question: "Why preview a palette on a mockup instead of just swatches?",
        answer:
          "Flat swatches do not show how colors behave next to real text, spacing, and UI states. A mockup reveals problems like low contrast or clashing accents before a team invests in implementation.",
      },
      {
        question: "Can I use my own palette instead of a random one?",
        answer:
          "Yes. Click any color swatch to open a color picker and set the exact hex value for that role.",
      },
    ],
    relatedLinks: [
      { title: "SVG image recolor", href: "/tools/image-recolor" },
      { title: "Color picker", href: "/color-picker" },
      { title: "Palettes hub", href: "/palettes" },
      { title: "Palette generator", href: "/generator" },
    ],
  },
  "color-harmony": {
    slug: "color-harmony",
    path: "/tools/color-harmony",
    title: "Color Scheme Generator from One Base Color",
    description:
      "Generate complementary, analogous, triadic, tetradic, split-complementary and monochromatic color schemes from a single base color. Free, no signup.",
    keywords: [
      "color harmony generator",
      "complementary colors",
      "analogous colors",
      "triadic colors",
      "tetradic colors",
      "split complementary colors",
      "monochromatic colors",
      "color harmony tool",
      "color wheel harmony generator",
    ],
    answer:
      "HueFlow's Color Harmony Generator builds a full palette from one base color using proven color-wheel relationships like complementary, analogous, triadic, tetradic, split-complementary, and monochromatic harmony.",
    audience: "Designers and developers who have one brand color and need a full, harmonious palette around it.",
    useCases: [
      "Expand a single brand color into a complete 5-color palette",
      "Compare harmony types to see which relationship fits a brand's personality",
      "Generate a safe monochromatic scale when a client wants a minimal, low-risk palette",
    ],
    howToSteps: [
      "Enter or pick your base color using the color input.",
      "Choose a harmony type: complementary, analogous, triadic, tetradic, split-complementary, or monochromatic.",
      "Review the generated 5-color palette and its role labels.",
      "Copy any hex value directly from the palette.",
    ],
    faq: [
      {
        question: "What is color harmony?",
        answer:
          "Color harmony refers to combinations of colors that are considered visually pleasing based on their position relative to each other on the color wheel, such as complementary or analogous relationships.",
      },
      {
        question: "Which harmony type should I use for a brand palette?",
        answer:
          "Analogous and monochromatic harmonies tend to feel safest for brand systems, while complementary and triadic harmonies work well when a product needs strong visual contrast or energy.",
      },
    ],
    relatedLinks: [
      { title: "Palette generator", href: "/generator" },
      { title: "Color mixer", href: "/tools/color-mixer" },
      { title: "Color picker", href: "/color-picker" },
      { title: "Palette visualizer", href: "/tools/palette-visualizer" },
    ],
  },
  "color-mixer": {
    slug: "color-mixer",
    path: "/tools/color-mixer",
    title: "Color Mixer: Blend Two Colors Online",
    description:
      "Free online color mixer: blend two colors, get the midpoint mix and a 9-step color scale between them, with HEX, RGB and HSL codes to copy.",
    keywords: [
      "color mixer",
      "color blender",
      "blend two colors",
      "color mixer tool",
      "color interpolator",
      "color scale generator",
      "mix colors online",
      "color gradient between two colors",
    ],
    answer:
      "HueFlow's Color Mixer blends any two colors and generates a smooth 9-step scale between them, so designers can find the exact midpoint or transition tone without manual trial and error.",
    audience: "Designers building gradients, transition states, or in-between shades for a UI or brand system.",
    useCases: [
      "Find the exact midpoint color between a brand color and a neutral",
      "Generate a smooth transition scale for a gradient or hover state",
      "Blend two brand colors to create a new supporting tone",
    ],
    howToSteps: [
      "Pick or enter Color A and Color B using the color inputs.",
      "Review the generated 9-step blended scale between the two colors.",
      "Check the highlighted midpoint mix for the exact 50/50 blend.",
      "Click any step in the scale to copy its hex value.",
    ],
    faq: [
      {
        question: "How does the color mixer blend colors?",
        answer:
          "It linearly interpolates the red, green, and blue channels between the two colors, producing a smooth, predictable scale rather than an artistic or perceptual blend.",
      },
      {
        question: "Can I use this to build a gradient?",
        answer:
          "Yes. The generated steps work well as gradient stops, or you can take the midpoint mix as a single new supporting color.",
      },
    ],
    relatedLinks: [
      { title: "Color mixing chart", href: "/color-mixing-chart" },
      { title: "Pastel colors", href: "/pastel-colors" },
      { title: "Color harmony generator", href: "/tools/color-harmony" },
      { title: "Gradient generator", href: "/tools/gradient" },
      { title: "Color picker", href: "/color-picker" },
      { title: "Palette generator", href: "/generator" },
    ],
  },
  collage: {
    slug: "collage",
    path: "/tools/collage",
    title: "Collage Creator: Combine Photos into One Image (Free)",
    description:
      "Free online collage maker: add up to 6 photos, set the spacing and download one PNG. Runs in your browser, so your images are never uploaded.",
    keywords: [
      "collage creator",
      "collage maker",
      "photo collage maker",
      "free collage maker online",
      "combine images into one",
      "image grid maker",
      "photo grid",
      "mood board collage",
    ],
    answer:
      "HueFlow's Collage Creator combines up to 6 photos into a single grid image. Pick how many images you want, add them, set the gap between them and download the result as a PNG, all in your browser.",
    audience: "Designers, marketers and creators building mood boards, product grids, social posts or brand inspiration boards.",
    useCases: [
      "Build a mood board or color inspiration board from several reference photos",
      "Put product photos side by side for a social post or listing",
      "Combine screenshots into a single image for a case study or presentation",
      "Collect photos to pull a palette from with the image color extractor",
    ],
    howToSteps: [
      "Choose how many images you want, from 2 to 6.",
      "Click each empty slot and add a photo from your device.",
      "Drag the gap slider to set the spacing between images.",
      "Click Download PNG to save the finished collage.",
    ],
    explainerHeading: "How the collage is built",
    explainer: [
      {
        title: "Grid layout",
        body: "Collages with 2 to 4 images use two columns, and collages with 5 or 6 images use three columns. Each photo is cropped to fill its cell evenly.",
      },
      {
        title: "Private by design",
        body: "Photos are read and combined in your browser using a canvas. Nothing is uploaded to a server, so your images stay on your device.",
      },
      {
        title: "Export quality",
        body: "The collage exports as a 1200px wide PNG. Start from higher-resolution photos to keep the result sharp.",
      },
    ],
    faq: [
      {
        question: "Is the collage maker free?",
        answer: "Yes. It is free to use with no signup and no watermark on the exported PNG.",
      },
      {
        question: "Are my photos uploaded anywhere?",
        answer: "No. The collage is created in your browser, so your photos are never sent to HueFlow's servers.",
      },
      {
        question: "How many photos can I combine?",
        answer: "You can combine up to 6 photos in one collage. Choose between 2 and 6 slots.",
      },
      {
        question: "What format does the collage download in?",
        answer: "The collage downloads as a PNG that is 1200 pixels wide. The height depends on how many rows your layout has.",
      },
      {
        question: "Can I get a color palette from my collage?",
        answer: "Yes. Download the collage, then upload it to the image color extractor to pull a palette from all of its photos at once.",
      },
    ],
    relatedLinks: [
      { title: "Image color extractor", href: "/tools/image-colors" },
      { title: "Color palette from image", href: "/color-palette-from-image" },
      { title: "Image recolor tool", href: "/tools/image-recolor" },
      { title: "Palette generator", href: "/generator" },
    ],
  },
  "colorblind-simulator": {
    slug: "colorblind-simulator",
    path: "/tools/colorblind-simulator",
    title: "Color Blind Simulator: Test Palettes for Color Blindness",
    description:
      "Preview any palette under protanopia, deuteranopia and tritanopia to catch colors that become hard to tell apart for color-blind users. Free online tool.",
    keywords: [
      "color blind simulator",
      "color blindness simulator online",
      "protanopia simulator",
      "deuteranopia simulator",
      "tritanopia simulator",
      "colorblind accessibility checker",
      "simulate color blindness palette",
      "color vision deficiency checker",
    ],
    answer:
      "HueFlow's Color Blind Simulator shows how a palette looks under protanopia, deuteranopia, and tritanopia, helping teams catch colors that read as identical to color-blind users before shipping a design.",
    audience: "Designers and product teams validating accessibility for users with color vision deficiencies.",
    useCases: [
      "Check whether success and warning states stay distinguishable for color-blind users",
      "Validate a data-visualization or chart palette before implementation",
      "Compare a palette across all three common color-blindness types at once",
    ],
    howToSteps: [
      "Start from the default palette or set your own colors using the color inputs.",
      "Review the palette under Normal vision as a baseline.",
      "Compare the Protanopia, Deuteranopia, and Tritanopia rows to the baseline.",
      "Adjust any colors that become too similar under a given condition.",
    ],
    faq: [
      {
        question: "What percentage of people are affected by color blindness?",
        answer:
          "Roughly 8% of men and 0.5% of women of Northern European descent have some form of red-green color blindness, making protanopia and deuteranopia the most common types to design for.",
      },
      {
        question: "Should I rely on color alone to show status?",
        answer:
          "No. Even with a color-blind-safe palette, pair color with icons, labels, or patterns so status is never communicated by color alone.",
      },
    ],
    relatedLinks: [
      { title: "Contrast checker", href: "/tools/contrast" },
      { title: "Smart contrast fixer", href: "/tools/contrast-fixer" },
      { title: "Accessibility hub", href: "/accessibility" },
      { title: "Palette generator", href: "/generator" },
    ],
  },
  "tailwind-scale": {
    slug: "tailwind-scale",
    path: "/tools/tailwind-scale",
    title: "Tailwind Color Generator — Hex to 50-950 Scale",
    description:
      "Free Tailwind color generator — turn any hex color into a full Tailwind-style 50-950 shade scale, with a one-click copy as a ready-to-paste config object.",
    keywords: [
      "tailwind color generator",
      "tailwind color scale generator",
      "tailwind shades from hex",
      "generate tailwind color palette from color",
      "tailwind 50 to 950 scale",
      "custom tailwind color palette generator",
      "hex to tailwind shades",
      "tailwind config color generator",
    ],
    answer:
      "HueFlow's Tailwind Color Scale Generator takes any hex color and produces a full 50-950 Tailwind-style shade scale, so teams can drop a brand color straight into a Tailwind config without hand-tuning each step.",
    audience: "Frontend developers and designers building a custom brand color into a Tailwind design system.",
    useCases: [
      "Turn a single brand hex value into a full Tailwind-compatible shade scale",
      "Generate consistent light and dark steps for a new accent or semantic color",
      "Copy a ready-to-paste Tailwind config object for a custom color",
    ],
    howToSteps: [
      "Enter or pick your base hex color.",
      "Review the generated 50 through 950 shade scale.",
      "Click any step to copy its hex value, or use Copy as Tailwind config for the full object.",
      "Paste the result into your tailwind.config.js theme colors.",
    ],
    faq: [
      {
        question: "How is the scale generated from one color?",
        answer:
          "The base color's hue and saturation are preserved across all steps, while lightness follows a curve modeled on Tailwind's own default palettes, so the result looks consistent with Tailwind's built-in colors.",
      },
      {
        question: "Which step matches my original color exactly?",
        answer:
          "The step closest to your base color's actual lightness keeps your exact hex value; every other step is generated around it.",
      },
      {
        question: "Is this a free Tailwind color generator?",
        answer:
          "Yes. Enter any hex code and get a full 50-950 Tailwind-compatible shade scale instantly, with no signup and a one-click copy as a ready-to-paste tailwind.config object.",
      },
    ],
    relatedLinks: [
      { title: "Tailwind CSS colors", href: "/tailwind-colors" },
      { title: "Design token generator", href: "/tools/design-tokens" },
      { title: "Color picker", href: "/color-picker" },
      { title: "Color harmony generator", href: "/tools/color-harmony" },
    ],
  },
  "color-psychology-explorer": {
    slug: "color-psychology-explorer",
    path: "/tools/color-psychology-explorer",
    title: "Color Psychology Explorer: Meaning of Any Color",
    description:
      "Pick any color and see what it signals psychologically, which industries use it best, and real branding and UI use cases. Free color meaning explorer.",
    keywords: [
      "color psychology explorer",
      "color psychology tool",
      "what does this color mean",
      "color meaning by hex",
      "color psychology in branding",
      "explore color meaning online",
      "color emotion checker",
    ],
    answer:
      "HueFlow's Color Psychology Explorer takes any color and instantly shows what it signals psychologically, which industries commonly use it, and concrete use cases, turning static color-meaning content into an interactive lookup.",
    audience: "Designers, marketers, and founders deciding what a color choice communicates before committing to it.",
    useCases: [
      "Check what a candidate brand color signals before finalizing a logo or palette",
      "Compare the psychology of several color options side by side",
      "Explain a color choice to stakeholders with concrete industry examples",
    ],
    howToSteps: [
      "Pick a color using the color input or one of the quick-pick swatches.",
      "Review the psychology summary for that color's hue family.",
      "Check which industries commonly use that hue and why.",
      "Open the full color guide for deeper detail on that specific color.",
    ],
    faq: [
      {
        question: "Is color psychology scientifically proven?",
        answer:
          "Color associations are shaped by culture and context more than universal biology, but consistent patterns exist within a given market, which is why the same hue families recur across similar industries.",
      },
      {
        question: "Should I choose a color based on psychology alone?",
        answer:
          "No. Psychology is one input alongside brand differentiation, accessibility, and category conventions. A color that fits the psychology but looks identical to every competitor can still be a weak choice.",
      },
    ],
    relatedLinks: [
      { title: "Color psychology hub", href: "/color-psychology" },
      { title: "Color meanings hub", href: "/color-meanings" },
      { title: "Color harmony generator", href: "/tools/color-harmony" },
      { title: "Colors hub", href: "/colors" },
    ],
  },
  "random-color-generator": {
    slug: "random-color-generator",
    path: "/random-color-generator",
    title: "Random Color Generator: Get a Random Hex Color Code",
    description:
      "Free random color generator: press space to get a random color with its HEX, RGB, HSL, CMYK and OKLCH codes, or generate a random color palette. Copy any code.",
    keywords: [
      "random color generator",
      "random hex color generator",
      "random color picker",
      "random color palette generator",
      "random color code",
      "random hex code",
      "random rgb color generator",
      "color randomizer",
      "random color palette",
      "random pastel color generator",
    ],
    answer:
      "A random color generator picks a color at random and shows its HEX, RGB and HSL code so you can copy it. HueFlow's generator also names the color, can limit results to pastel, vivid, muted, dark or light tones, and creates a five-color random palette with color locking.",
    audience:
      "For designers hunting for a starting point, developers who need placeholder or test colors, teachers, artists and anyone who wants a quick color idea.",
    useCases: [
      "Find an unexpected starting color for a new design",
      "Get placeholder or test colors for UI code and demos",
      "Break out of a color rut with a random palette",
      "Generate random colors for games, charts and creative projects",
    ],
    howToSteps: [
      "Press the Space bar or click Generate to get a random color.",
      "Choose Color or Palette mode, and pick a style such as pastel, vivid or dark to narrow the results.",
      "In palette mode, lock the colors you like and generate again to replace only the rest.",
      "Click any HEX, RGB, HSL, CMYK or OKLCH value to copy it, or open the palette in the full generator.",
    ],
    explainerHeading: "How the random colors are chosen",
    explainer: [
      {
        title: "Any color",
        body: "In Any mode the red, green and blue channels are each picked at random from 0 to 255, so all 16,777,216 colors in the sRGB range are possible.",
      },
      {
        title: "Styled randomness",
        body: "Pastel, vivid, muted, dark and light modes pick a random hue and then limit saturation and lightness in HSL, which gives random colors that still look usable.",
      },
      {
        title: "Random is not harmonious",
        body: "A random palette has no built-in color harmony. Check text contrast and refine the palette in the generator before using it in a design.",
      },
    ],
    faq: [
      {
        question: "How does the random color generator work?",
        answer:
          "It picks random red, green and blue values (or a random hue with limited saturation and lightness in the pastel, vivid, muted, dark and light styles) and shows the result as a HEX code plus RGB, HSL, CMYK and OKLCH values.",
      },
      {
        question: "Is the random hex color truly random?",
        answer:
          "It uses your browser's pseudo-random number generator, which is random enough for design, testing and inspiration. It is not meant for security or cryptography.",
      },
      {
        question: "Can I generate a random color palette?",
        answer:
          "Yes. Switch to Palette mode to get five random colors, lock the ones you like, and generate again to replace only the unlocked colors. You can open the result in the HueFlow palette generator to export it.",
      },
      {
        question: "Can I get random pastel colors?",
        answer:
          "Yes. Choose the Pastel style and the generator limits saturation and lightness so every result is a soft, light color. Vivid, muted, dark and light styles work the same way.",
      },
      {
        question: "How many random colors are possible?",
        answer:
          "In Any mode there are 16,777,216 possible colors (256 x 256 x 256), which is every color a standard sRGB screen can show.",
      },
    ],
    relatedLinks: [
      { title: "Color palette generator", href: "/generator" },
      { title: "Color picker", href: "/color-picker" },
      { title: "Color converter", href: "/color-converter" },
      { title: "Color wheel", href: "/color-wheel" },
      { title: "Color name finder", href: "/color-name-finder" },
      { title: "Contrast checker", href: "/tools/contrast" },
    ],
  },
  "color-name-finder": {
    slug: "color-name-finder",
    path: "/color-name-finder",
    title: "Color Name Finder: What Color Is This Hex Code?",
    description:
      "Free color name finder: enter any HEX, RGB or HSL code to see the closest color name, its HEX, RGB, HSL, CMYK and OKLCH values, and similar named colors.",
    keywords: [
      "color name finder",
      "what color is this hex code",
      "hex to color name",
      "color name from hex",
      "name that color",
      "color namer",
      "color name identifier",
      "what is the name of this color",
      "rgb to color name",
    ],
    answer:
      "To find the name of a color, enter its HEX, RGB or HSL code and HueFlow compares it with 140 standard named colors, such as the CSS and X11 color names, and shows the closest match with its HEX, RGB, HSL, CMYK and OKLCH values plus other nearby names.",
    audience:
      "For designers, developers and writers who have a color code and need its name, or want a readable name for a design token or palette.",
    useCases: [
      "Name the colors in a palette or design system",
      "Find out what color a hex code is",
      "Pick readable color names for CSS variables and tokens",
      "Compare a color against nearby named colors",
    ],
    howToSteps: [
      "Type or paste a HEX, RGB or HSL code, or pick a color with the color picker.",
      "Read the closest color name and how exact the match is.",
      "Check the similar named colors, and open any name for its full color page.",
      "Copy the HEX, RGB, HSL, CMYK or OKLCH value you need.",
    ],
    explainerHeading: "How color names are matched",
    explainer: [
      {
        title: "Closest named color",
        body: "HueFlow measures the distance between your color and each of 140 named colors in RGB space and returns the nearest one, so there is always an answer.",
      },
      {
        title: "Exact versus approximate",
        body: "When the code is exactly a named color, the tool says so. Otherwise the name is the closest match, not the official name of that exact code.",
      },
      {
        title: "Which names are used",
        body: "The names come from the standard CSS and X11 color list plus common design names, so they are readable in code and in conversation.",
      },
    ],
    faq: [
      {
        question: "How do I find the name of a hex color?",
        answer:
          "Enter the HEX code in the color name finder. HueFlow shows the closest named color, and tells you when the code is an exact match for a named color.",
      },
      {
        question: "Does every hex code have a name?",
        answer:
          "Only a limited number of hex codes have an official name, such as the 140 CSS color names. For every other code the tool shows the closest named color instead.",
      },
      {
        question: "Which color names does HueFlow use?",
        answer:
          "Standard CSS and X11 color names plus common design names, 140 colors in total, each with its own page showing HEX, RGB, HSL and usage.",
      },
      {
        question: "Can I enter RGB or HSL instead of HEX?",
        answer:
          "Yes. Enter RGB values such as 59, 130, 246 or HSL values such as 217, 91%, 60%. The tool detects the format and converts it before matching the name.",
      },
    ],
    relatedLinks: [
      { title: "All named colors", href: "/colors" },
      { title: "Color codes chart", href: "/color-codes" },
      { title: "Color picker", href: "/color-picker" },
      { title: "Color converter", href: "/color-converter" },
      { title: "Random color generator", href: "/random-color-generator" },
      { title: "Shades of color", href: "/shades" },
    ],
  },
};

export const blogPageContent = {
  path: "/blog",
  title: "Color Strategy Resources",
  description:
    "Explore color strategy resources covering accessibility, conversion, Tailwind, branding, trust, and palette decisions for websites and apps.",
  keywords: [
    "color strategy resources",
    "color psychology blog",
    "website color guides",
    "accessibility color articles",
    "brand color resources",
  ],
  answer:
    "HueFlow's resource library helps teams learn how color affects trust, readability, conversion, and brand clarity across SaaS, fintech, ecommerce, AI, and modern marketing websites.",
  featuredArticles: [
    {
      title: "Thanksgiving Color Palette: 8 Palettes, Hex Codes",
      excerpt: "Pumpkin, cranberry, harvest gold and sage with exact codes, eight ready palettes and readable text pairs for menus and invitations.",
      category: "Seasonal",
      readTime: "6 min",
      href: "/blog/thanksgiving-color-palette",
      cover: ["#9B1B30", "#E07B39", "#DA9100", "#6F4E37", "#F5EBDC"],
    },
    {
      title: "Hanukkah Colors: Meaning, Hex Codes and Palettes",
      excerpt: "Why blue and white, where silver and gold come in, the codes to use and six palettes that stay readable.",
      category: "Seasonal",
      readTime: "6 min",
      href: "/blog/hanukkah-colors",
      cover: ["#FFFFFF", "#7FA7E0", "#0038B8", "#D4AF37", "#1F2A44"],
    },
    {
      title: "Winter Color Palette: Hex Codes for All 3 Winters",
      excerpt: "Deep, True and Bright Winter from color analysis, the colors Winters avoid, and four winter palettes for design.",
      category: "Seasonal",
      readTime: "7 min",
      href: "/blog/winter-color-palette",
      cover: ["#FFFFFF", "#C8102E", "#0F52BA", "#009B77", "#1A1A1A"],
    },
    {
      title: "Why We Show Every Palette on a Website First",
      excerpt: "Five swatches can't tell you if a palette works. What the preview checks, how contrast is computed, and how HueFlow is built.",
      category: "Guides",
      readTime: "6 min",
      href: "/blog/palettes-on-a-real-website",
      cover: ["#0F172A", "#3B82F6", "#22C55E", "#FACC15", "#A855F7"],
    },
    {
      title: "Color of the Year 2027: Pantone's Aqua Splash and Every Other Pick",
      excerpt: "Pantone picked Aqua Splash (14-4812). Here it is next to Sherwin-Williams Celery, Benjamin Moore Webster Green and the other 2027 picks, with HEX codes and Pantone's past colors.",
      category: "Trends",
      readTime: "11 min",
      href: "/blog/color-of-the-year-2027",
      cover: ["#E0DDBD", "#64806C", "#615E50", "#7A8F97", "#A6613C"],
    },
    {
      title: "Sherwin-Williams Celery (SW 6421): Hex & Palettes",
      excerpt: "The lightest 2027 Color of the Year: codes, four palettes and six colors that go with it.",
      category: "Trends",
      readTime: "5 min",
      href: "/blog/sherwin-williams-celery",
      cover: ["#F5F1E6", "#E0DDBD", "#B8B08A", "#7A7F5A", "#3E3A2F"],
    },
    {
      title: "Benjamin Moore Webster Green (HC-130): Hex & Palettes",
      excerpt: "A deep, classic green from the Historical Colors: codes, palettes and pairings.",
      category: "Trends",
      readTime: "5 min",
      href: "/blog/benjamin-moore-webster-green",
      cover: ["#F3EEE3", "#B89B72", "#64806C", "#2E3B33", "#8C5A3C"],
    },
    {
      title: "Behr Grounded (T27-01): Hex & Palettes",
      excerpt: "The darkest 2027 pick, an earthy olive: codes, palettes and colors that go with it.",
      category: "Trends",
      readTime: "5 min",
      href: "/blog/behr-grounded",
      cover: ["#E6DFD1", "#A89C80", "#615E50", "#9C5B3B", "#2F2D27"],
    },
    {
      title: "Valspar Cottage Door (8004-38E): Hex & Palettes",
      excerpt: "A soft gray-blue, the first 2027 Color of the Year: codes, palettes and pairings.",
      category: "Trends",
      readTime: "5 min",
      href: "/blog/valspar-cottage-door",
      cover: ["#F4F1EA", "#B9A88F", "#7A8F97", "#C08A5B", "#3E4A50"],
    },
    {
      title: "What Colors Go With Navy Blue? 18 Pairings",
      excerpt: "From white and camel to mustard, coral and blush: 18 navy pairings with HEX codes, contrast checks and ready palettes.",
      category: "Color Pairings",
      readTime: "8 min",
      href: "/blog/colors-that-go-with-navy-blue",
      cover: ["#1F2A44", "#F5EFE0", "#C19A6B", "#E1AD01", "#FF7F50"],
    },
    {
      title: "Conversion Color Strategy",
      excerpt: "Learn how color hierarchy supports trust, CTA clarity, and better landing page conversion decisions.",
      category: "Guides",
      readTime: "7 min",
      href: "/guides/conversion-color-strategy",
    },
    {
      title: "AI Website Color Palettes",
      excerpt: "Six palettes for AI apps and chatbots, and why the usual indigo button fails contrast by a hair.",
      category: "Guides",
      readTime: "6 min",
      href: "/guides/ai-website-color-strategy",
    },
    {
      title: "Why Every Gym Brand Looks the Same",
      excerpt: "Black, orange, and a little red - here's why fitness brands converge on the same palette, and when it's the wrong call.",
      category: "Explainers",
      readTime: "4 min",
      href: "/explainers/why-gym-brands-go-black-and-orange",
    },
    {
      title: "Why Blue and Orange Shows Up Everywhere",
      excerpt: "It's not just because they're complementary - the real reason is how cleanly the two colors split visual roles.",
      category: "Explainers",
      readTime: "4 min",
      href: "/explainers/why-blue-and-orange-works",
    },
    {
      title: "Why Blue Builds Trust",
      excerpt: "A short explainer on why blue remains a reliable default in regulated and trust-heavy categories.",
      category: "Explainers",
      readTime: "4 min",
      href: "/explainers/why-blue-builds-trust",
    },
    {
      title: "How Color Psychology Affects Buyers",
      excerpt: "Review where urgency, calm, trust, and premium cues help or hurt the customer journey.",
      category: "Explainers",
      readTime: "5 min",
      href: "/explainers/how-color-psychology-affects-buyers",
    },
    {
      title: "What Color Represents Trust?",
      excerpt: "Survey numbers for ten colors, whether blue or green is the better pick, and which blues to use.",
      category: "FAQs",
      readTime: "5 min",
      href: "/faqs/trust-colors",
    },
    {
      title: "Best Colors for SaaS Websites",
      excerpt: "See which palettes and semantic roles perform best for product-led SaaS homepages and dashboards.",
      category: "Best Colors",
      readTime: "6 min",
      href: "/best-colors-for/saas-websites",
    },
    {
      title: "Homepage Color Mistakes That Hurt Conversions",
      excerpt: "A human, practical breakdown of the color choices that make homepages feel noisy, cheap, or harder to trust.",
      category: "Guides",
      readTime: "7 min",
      href: "/guides/homepage-color-mistakes-hurting-conversions",
    },
    {
      title: "Healthcare & Medical Website Color Palettes",
      excerpt: "8 healthcare color palettes with hex codes, each shown on a sample website, plus which colors build patient trust.",
      category: "Guides",
      readTime: "6 min",
      href: "/best-colors-for/healthcare-websites",
    },
    {
      title: "Web Design Color Trends for 2026",
      excerpt: "What's actually showing up in new website launches this year, and which trends are worth adopting versus skipping.",
      category: "Guides",
      readTime: "5 min",
      href: "/guides/color-trends-2026",
    },
    {
      title: "How to Design Color Palettes for Color-Blind Users",
      excerpt: "Practical steps for building palettes that still work for the roughly 1 in 12 men with some form of color blindness.",
      category: "Guides",
      readTime: "5 min",
      href: "/guides/color-blind-friendly-design",
    },
    {
      title: "Gradients vs. Solid Colors: Which Converts Better?",
      excerpt: "A practical breakdown of when a gradient background helps a page and when it just adds noise.",
      category: "Guides",
      readTime: "5 min",
      href: "/guides/gradient-vs-solid-website-backgrounds",
    },
    {
      title: "Common Brand Color Mistakes (and How to Fix Them)",
      excerpt: "The recurring color mistakes that quietly make brands look inconsistent, cheap, or hard to trust.",
      category: "Guides",
      readTime: "6 min",
      href: "/guides/brand-color-palette-mistakes",
    },
    {
      title: "Color Psychology for Email Marketing",
      excerpt: "How CTA button color, sender branding, and email background choices actually affect click-through rates.",
      category: "Guides",
      readTime: "5 min",
      href: "/guides/email-marketing-color-psychology",
    },
  ],
  sections: [
    {
      title: "Why this library matters",
      body:
        "Most color content on the web stops at inspiration. This library is designed to help teams make implementation decisions around accessibility, conversion, trust, category fit, and reusable design systems.",
    },
    {
      title: "Built for quick decisions",
      body:
        "Every page leads with a direct answer, groups related guidance into scannable sections, and connects to implementation resources - so you get from question to action without friction.",
    },
    {
      title: "Best use cases",
      body:
        "Use these resources when choosing brand colors, evaluating CTAs, mapping Tailwind or CSS systems, building color tokens, or improving contrast across a marketing site or product UI.",
    },
  ],
  faq: [
    {
      question: "What makes HueFlow resources different from a typical blog?",
      answer:
        "The content is organized around specific decisions - which color, which pairing, which contrast fix - instead of general editorial posts. It's closer to a searchable color strategy library than a casual blog.",
    },
    {
      question: "Which pages should new visitors read first?",
      answer:
        "Start with conversion color strategy, color contrast guidance, and best colors for SaaS websites. Those pages quickly establish the framework most teams need.",
    },
  ],
  relatedLinks: [
    { title: "Guides hub", href: "/guides" },
    { title: "Explainers hub", href: "/explainers" },
    { title: "Comparisons hub", href: "/comparisons" },
    { title: "Resources hub", href: "/resources" },
  ],
};
