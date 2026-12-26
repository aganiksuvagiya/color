// The eight brand palettes on /palettes. Each used to have its own short page; those now redirect
// (see merged-pages.ts), so a card links to the full guide for that kind of site instead.
export type CuratedPaletteEntry = {
  name: string;
  industry: string;
  colors: string[];
  guide: { title: string; href: string };
};

const saas = { title: "SaaS color guide", href: "/best-colors-for/saas-websites" };

export const curatedPalettes: CuratedPaletteEntry[] = [
  { name: "SaaS Trust Spectrum", industry: "SaaS", colors: ["#1E3A5F", "#2563EB", "#94A3B8", "#F1F5F9", "#10B981"], guide: saas },
  { name: "Fintech Growth Grid", industry: "Fintech", colors: ["#1E3A5F", "#1D4ED8", "#059669", "#ECFDF5", "#D97706"], guide: { title: "Fintech color guide", href: "/best-colors-for/fintech-brands" } },
  { name: "Luxury Editorial Noir", industry: "Luxury", colors: ["#0A0A0A", "#1C1C1C", "#B8962E", "#F5F0E8", "#FFFFFF"], guide: { title: "Luxury color guide", href: "/best-colors-for/luxury-brand-websites" } },
  { name: "Creative Orbit", industry: "Creative", colors: ["#5B21B6", "#A855F7", "#EC4899", "#F59E0B", "#1F2937"], guide: { title: "AI website color guide", href: "/guides/ai-website-color-strategy" } },
  { name: "Wellness Nature Calm", industry: "Wellness", colors: ["#4A7C59", "#87B99A", "#D4C5A9", "#F2EAD3", "#3D2B1F"], guide: { title: "Wellness color guide", href: "/best-colors-for/yoga-and-wellness-studio-websites" } },
  { name: "Startup Bold Modern", industry: "Startup", colors: ["#111827", "#6366F1", "#F59E0B", "#E5E7EB", "#FFFFFF"], guide: saas },
  { name: "Dark Mode Pro", industry: "Dark mode", colors: ["#0D1117", "#161B22", "#21262D", "#388BFD", "#3FB950"], guide: { title: "Dark mode color guide", href: "/guides/dark-mode-color-guide" } },
  { name: "DTC Energy Stack", industry: "DTC", colors: ["#1A1A1A", "#F15B2A", "#FFFFFF", "#E8E8E8", "#D4380D"], guide: { title: "Ecommerce color guide", href: "/best-colors-for/ecommerce-conversions" } },
];
