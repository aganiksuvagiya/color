/** hex (#RRGGBB) → weight */
export type Tally = Record<string, number>;

export type TextKind = "body" | "heading" | "link";
export type RuleGroup = "text" | "background" | "border" | "other";

export type ButtonStyle = {
  background: string | null;
  text: string;
  border: string | null;
  /** The color right behind the button, for outline buttons. */
  surface: string;
  radius: string;
  fontWeight: string;
  label: string;
  count: number;
  /** Total on-page area in px², so a big call-to-action outweighs a row of small tabs. */
  area: number;
};

/** Everything read from the rendered page, before any ranking. All colors are opaque #RRGGBB. */
export type RawSiteColors = {
  url: string;
  title: string;
  themeColor: string | null;
  pageBackground: string;
  /** Background color under each sampled point of the page (count). */
  areas: Tally;
  /** Visible text color by kind (characters). */
  text: Record<TextKind, Tally>;
  /** text color → background behind it → characters */
  textOn: Record<string, Tally>;
  buttons: ButtonStyle[];
  borders: Tally;
  /** Fills and strokes of inline SVG (logos, icons). */
  graphics: Tally;
  /** Colors declared in CSS rules that match something on the page. */
  rulesUsed: Record<RuleGroup, Tally>;
  /** Colors declared in CSS rules that match nothing in the page's HTML. */
  rulesUnused: Record<RuleGroup, Tally>;
  /** Background colors of button-like selectors (.btn, button, .cta). */
  ruleButtons: Tally;
  /** Custom properties named like primary / secondary / accent / brand that hold a color. */
  variables: { name: string; hex: string }[];
  stats: {
    stylesheets: number;
    stylesheetsFailed: number;
    rules: number;
    textChars: number;
    scriptShell: boolean;
  };
};

export type ColorRole = "background" | "text" | "heading" | "link" | "button" | "border" | "graphic" | "stylesheet";

export type PaletteColor = { hex: string; share: number; roles: ColorRole[] };
export type BrandColor = { hex: string; reasons: string[]; neutral: boolean };
export type TextColor = { hex: string; label: string; share: number; background: string | null; contrast: number | null };
export type BackgroundColor = { hex: string; label: string; share: number };
export type ButtonColor = ButtonStyle & { share: number; contrast: number; fromCss: boolean };

export type SiteColorReport = {
  url: string;
  title: string;
  pageBackground: string;
  palette: PaletteColor[];
  primary: BrandColor | null;
  secondary: BrandColor | null;
  accent: BrandColor | null;
  text: TextColor[];
  backgrounds: BackgroundColor[];
  buttons: ButtonColor[];
  notes: string[];
};
