import type { ContentSection, DataTable, FaqItem, HexVariant, SourceLink } from "./content";

// Hand-written /colors pages for color names that mean more than one hex code. Each page
// shows every code in use side by side (the first is the one most people mean), explains
// where each comes from, and cites its sources. Contrast figures are WCAG ratios computed
// from the hex values.

export type ColorPageRewrite = {
  title: string;
  description: string;
  answer: string;
  keyTakeaways: string[];
  sections: ContentSection[];
  faq: FaqItem[];
  hexVariants: HexVariant[];
  /** A table of real values, such as what 100% of a print ink is in HEX and RGB. */
  dataTable?: DataTable;
  sources: SourceLink[];
};

export const richColorPages: Record<string, ColorPageRewrite> = {
  azure: {
    title: "Azure Color Hex Code: #007FFF vs #F0FFFF",
    description:
      "Azure has two hex codes: azure blue #007FFF and CSS azure #F0FFFF. Compare them side by side, with RGB, CMYK, contrast, shades and history.",
    answer:
      "Azure has two hex codes in common use. Azure blue, the bright sky blue most people mean, is #007FFF (RGB 0, 127, 255), halfway between blue and cyan. The CSS color named azure is #F0FFFF (RGB 240, 255, 255), a near-white cyan tint. Use #007FFF for accents and #F0FFFF for soft backgrounds.",
    hexVariants: [
      {
        label: "Azure blue",
        hex: "#007FFF",
        note: "The sky blue of art, heraldry and color theory. Some sources round it to #0080FF.",
      },
      {
        label: "CSS azure",
        hex: "#F0FFFF",
        note: "What you get when you write azure in CSS: a near-white cyan from the old X11 color list.",
      },
    ],
    keyTakeaways: [
      "Azure blue is #007FFF (RGB 0, 127, 255), a bright sky blue halfway between blue and cyan.",
      "CSS azure is #F0FFFF (RGB 240, 255, 255), a near-white cyan tint, not a sky blue.",
      "The name comes from the Persian word for lapis lazuli, by way of Arabic, Latin and French.",
      "#007FFF has 3.83:1 contrast on white: fine for large text and icons, too light for body text.",
    ],
    sections: [
      {
        title: "Two colors called azure",
        body: "Ask a painter, a flag maker or a color-theory book for azure and you get a vivid sky blue: #007FFF, with the blue channel at full and green at half. Type azure into CSS and you get #F0FFFF, a tint so pale it is nearly white. Both are correct; they just come from different traditions. You'll also see azure blue written as #0080FF. Half of 255 is 127.5, so sources round the green channel to 127 or 128, and the two codes look identical on screen.",
      },
      {
        title: "Where the name comes from",
        body: "Azure is named after lapis lazuli, the deep blue stone. The Persian name for the stone, lāžaward, passed into Arabic as lāzaward and into medieval Latin, then into French as azur, which is where English took it from. The same root gives Italian azzurro and Spanish azul. The first recorded use of azure as a color name in English is from 1374, in Chaucer's Troilus and Criseyde.",
      },
      {
        title: "Azure in heraldry and sport",
        body: "In heraldry azure is the formal name for blue, one of the main tinctures on coats of arms. Black-and-white engravings, which couldn't show color, marked azure with horizontal lines. The word also lives on in sport: Italy's national teams are known as gli Azzurri, 'the blues', after the blue shirts they play in.",
      },
      {
        title: "Why CSS azure is almost white",
        body: "Early web colors were borrowed from the X11 color list, a set of named colors written for Unix displays in the 1980s. Many of its names don't match their traditional meaning, and X11 drew azure as a pale cyan-white rather than a sky blue. CSS kept the name and the value, so color: azure still gives #F0FFFF today. If you want azure blue in CSS, write the hex code #007FFF.",
      },
      {
        title: "How to use azure blue #007FFF",
        body: "Azure blue is bright, friendly and a little energetic, which suits technology, travel and consumer apps. On white it reaches 3.83:1 contrast. That passes WCAG AA for large text, icons and UI parts, but not for body text or small links. For readable text, darken it to #0066CC, which reaches 5.57:1. Its opposite on the color wheel is orange, so a small orange accent makes it stand out, and navy and white give it a calm, trustworthy frame.",
      },
      {
        title: "How to use CSS azure #F0FFFF",
        body: "CSS azure works as a whisper of color behind content: a card, a sidebar, a highlighted table row. Its contrast with white is only 1.03:1, so on a white page it nearly disappears; give it a border or set it on a slightly gray background if the edge matters. Text is no problem on top of it, since near-black text reaches more than 17:1. Never use it for text or icons on white.",
      },
    ],
    faq: [
      {
        question: "What is the hex code for azure?",
        answer: "Azure blue, the sky blue most people mean, is #007FFF (RGB 0, 127, 255; HSL 210°, 100%, 50%). The CSS named color azure is #F0FFFF (RGB 240, 255, 255), a near-white cyan. Some sources write azure blue as #0080FF, which looks the same.",
      },
      {
        question: "Is azure blue or cyan?",
        answer: "Azure blue sits exactly between blue (#0000FF) and cyan (#00FFFF) on the screen color wheel, at hue 210°. CSS azure is a very light tint of cyan, at hue 180°.",
      },
      {
        question: "What is the difference between blue and azure?",
        answer: "Pure screen blue, #0000FF, has no green at all. Azure blue, #007FFF, adds green at half strength, which moves it toward cyan and makes it read as lighter, brighter and more like a clear sky.",
      },
      {
        question: "Is azure the same as turquoise?",
        answer: "No. Turquoise (#40E0D0) is a blue-green that leans green, at hue 174°. Azure blue is a sky blue at hue 210°, much closer to blue. Only CSS azure is in the cyan family, and it is almost white.",
      },
      {
        question: "Why is CSS azure almost white?",
        answer: "CSS took its color names from the X11 color list, which defined azure as a pale cyan-white. Writing azure in CSS always gives #F0FFFF; for azure blue, use the hex code #007FFF.",
      },
      {
        question: "Is #007FFF accessible on white?",
        answer: "Only for large text and UI parts. #007FFF has a 3.83:1 contrast ratio on white, below the 4.5:1 that WCAG AA asks for body text. Use #0066CC (5.57:1) for links and small text.",
      },
    ],
    sources: [
      { title: "Azure (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Azure_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  "light-yellow": {
    title: "Light Yellow Hex Code: #FFFFE0 vs #FFFFC5",
    description:
      "Light yellow has no single hex code: CSS uses #FFFFE0, Figma #FFFFC5, other sites #FFFFED. See all three side by side, with RGB, contrast and pairings.",
    answer:
      "Light yellow has no single hex code. The CSS color named lightyellow is #FFFFE0 (RGB 255, 255, 224), a barely-there cream yellow. Figma lists light yellow as #FFFFC5, which shows more color, and some sites use #FFFFED. All three are background colors; none works for text on white.",
    hexVariants: [
      {
        label: "CSS light yellow",
        hex: "#FFFFE0",
        note: "The web's named color: write lightyellow in CSS and you get this.",
      },
      {
        label: "Figma's light yellow",
        hex: "#FFFFC5",
        note: "Less blue, so it reads as clearly yellow, even on a white page.",
      },
      {
        label: "Paler variant",
        hex: "#FFFFED",
        note: "Listed by some color sites. On screen it is hard to tell apart from #FFFFE0.",
      },
    ],
    keyTakeaways: [
      "CSS light yellow is #FFFFE0 (RGB 255, 255, 224); Figma's light yellow is #FFFFC5.",
      "All three codes have red and green at full; only the blue channel changes how pale they look.",
      "Light yellow is a background color: its contrast with white is about 1.02:1.",
      "It feels soft and cheerful, and it brightens dim rooms and pale UI surfaces.",
    ],
    sections: [
      {
        title: "Three codes for one name",
        body: "On a screen, yellow is red light plus green light. All three light yellows keep red and green at full strength (255) and differ only in how much blue they add back, and more blue means paler. #FFFFC5 has the least blue (197), so it looks the most yellow. CSS #FFFFE0 has 224 and reads as a soft cream. #FFFFED has 237 and is almost white. That is why three sites can show three different light yellows and all be close enough.",
      },
      {
        title: "Which light yellow to use",
        body: "Use #FFFFE0 when you want the standard named color, or when you write lightyellow in CSS anyway. Use #FFFFC5 when the yellow needs to be seen, for example on a page that is already white, where #FFFFE0 can pass for off-white. Design systems usually have their own: Tailwind's yellow-100, for instance, is #FEF9C3 in Tailwind v3, close to Figma's value.",
      },
      {
        title: "What light yellow feels like",
        body: "Light yellow keeps yellow's optimism but drops its urgency. It suggests morning light, butter and fresh linen rather than warning signs, so it feels warm, gentle and welcoming. In large areas it can feel a little old-fashioned or sleepy; next to crisp white and one strong color it feels fresh.",
      },
      {
        title: "Light yellow in rooms",
        body: "Most people searching for light yellow are choosing paint. Pale yellows are popular for kitchens, breakfast nooks and north-facing rooms, where they make cool, dim light feel warmer. Strong direct sun can push them toward bright yellow, so test a sample on more than one wall and look at it morning and evening. White trim, soft gray, sage green and navy accents all keep a light yellow room from feeling too sweet.",
      },
      {
        title: "Light yellow on screens",
        body: "On screens, light yellow is for highlighted notes, callouts, table rows and 'sticky note' panels. Its contrast with white is only about 1.02:1, so the panel needs a border or a slightly darker edge to show where it ends. Dark text on it is very readable (near-black reaches more than 17:1). Never use light yellow for text, icons or warning colors on a white page: nobody would see them.",
      },
      {
        title: "Light yellow vs pastel yellow vs cream vs ivory",
        body: "These pale yellows are easy to mix up. Pastel yellow is the most colorful of them: Figma lists it as #FFEE8C, a soft butter yellow leaning slightly toward gold. Cream has no CSS name; most sites use #FFFDD0, and Figma lists #FDFBD4. Ivory (#FFFFF0 in CSS) is paler and closer to white, and lemon chiffon (#FFFACD) a touch warmer and deeper. Light yellow sits in the middle: clearly yellow next to ivory and cream, cooler and lighter than lemon chiffon, and much paler than pastel yellow.",
      },
    ],
    faq: [
      {
        question: "What is the hex code for light yellow?",
        answer: "The CSS named color lightyellow is #FFFFE0 (RGB 255, 255, 224). Figma uses #FFFFC5 (RGB 255, 255, 197), and some sites list #FFFFED. All three are pale yellows that differ only in the blue channel.",
      },
      {
        question: "What is the light yellow color called?",
        answer: "Besides light yellow, pale yellows go by names like pale yellow, butter yellow, lemon chiffon, cream and ivory. In CSS the name is written as one word: lightyellow.",
      },
      {
        question: "What is the difference between light yellow and pastel yellow?",
        answer: "Pastel yellow is stronger: Figma lists it as #FFEE8C, while CSS light yellow is #FFFFE0, which is close to cream. Use pastel yellow when the yellow should be noticed, and light yellow for a soft background.",
      },
      {
        question: "What colors go with light yellow?",
        answer: "Soft gray, white, sage green, navy and dusty blue. Navy or charcoal give it contrast; sage and gray keep it calm.",
      },
      {
        question: "Can I use light yellow text on white?",
        answer: "No. Light yellow has about 1.02:1 contrast with white, far below the 4.5:1 WCAG asks for text. Use it as a background with dark text on top.",
      },
      {
        question: "Is light yellow a good room color?",
        answer: "It's a popular choice for kitchens and rooms with little natural light, because it makes cool light feel warmer. Test a sample first: in strong sun pale yellows can look much brighter than on the paint chip.",
      },
    ],
    sources: [
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
      { title: "Light yellow color, Figma", href: "https://www.figma.com/colors/light-yellow/" },
      { title: "Pastel yellow color, Figma", href: "https://www.figma.com/colors/pastel-yellow/" },
      { title: "Cream color, Figma", href: "https://www.figma.com/colors/cream/" },
    ],
  },
  cyan: {
    title: "Cyan Hex #00FFFF: Cyan vs Aqua vs Process Cyan",
    description:
      "Cyan is #00FFFF on screens, the same color CSS calls aqua. Process cyan, the CMYK print ink, is deeper, about #00B7EB. See the codes, contrast and history.",
    answer:
      "Cyan is #00FFFF (RGB 0, 255, 255) on screens: full green and blue light with no red. In CSS, cyan and aqua are the same color. Process cyan, the blue ink in CMYK printing, is a different, deeper color, usually shown on screens as about #00B7EB.",
    hexVariants: [
      {
        label: "Screen cyan (CSS cyan and aqua)",
        hex: "#00FFFF",
        note: "Green and blue at full strength, no red. CSS treats cyan and aqua as the same color.",
      },
      {
        label: "Process cyan (print ink)",
        hex: "#00B7EB",
        note: "An on-screen approximation of the CMYK ink, which can't reach the brightness of #00FFFF.",
      },
    ],
    dataTable: {
      title: "100% cyan in hex and RGB",
      intro:
        "C100 M0 Y0 K0 converts to #00FFFF with the standard CMYK formula, the same math as our CMYK to HEX converter. The printed ink is another matter, so the second row shows how screens show it.",
      columns: ["CMYK value", "HEX", "RGB", "What it is"],
      rows: [
        { hex: "#00FFFF", cells: ["C100 M0 Y0 K0", "#00FFFF", "rgb(0, 255, 255)", "100% cyan by the formula: the screen's pure cyan"] },
        { hex: "#00B7EB", cells: ["Process cyan ink", "#00B7EB", "rgb(0, 183, 235)", "About how printed 100% cyan looks on a screen"] },
        { hex: "#0080FF", cells: ["C100 M50 Y0 K0", "#0080FF", "rgb(0, 128, 255)", "Cyan with half magenta: azure blue"] },
        { hex: "#008080", cells: ["C100 M0 Y0 K50", "#008080", "rgb(0, 128, 128)", "Cyan with half black: CSS teal"] },
      ],
      note: "Printed colors depend on the paper and the printer's color profile, so the process cyan row is an approximation, not a conversion.",
    },
    keyTakeaways: [
      "Screen cyan is #00FFFF (RGB 0, 255, 255), exactly halfway between green and blue.",
      "In CSS, cyan and aqua are two names for the same color.",
      "Process cyan, the C in CMYK, is a deeper ink color, shown on screens as about #00B7EB.",
      "#00FFFF has only 1.25:1 contrast on white but 16.75:1 on black.",
    ],
    sections: [
      {
        title: "Cyan vs aqua: the same color in CSS",
        body: "Both names come from the X11 color list, which called #00FFFF both cyan and aqua. HTML's original 16 named colors used aqua, a name tied to water, and CSS later accepted cyan as well. Today color: cyan and color: aqua give exactly the same #00FFFF. Outside code, people often use aqua for a softer, greener blue-green, but on screens there is no difference.",
      },
      {
        title: "Cyan vs process cyan",
        body: "Screens make color by adding light, so cyan is green plus blue at full strength. Printers make color by subtracting it: cyan ink absorbs red light and reflects the rest. Real cyan ink, called process cyan, can't match the glow of a screen, so it looks deeper and slightly duller; screens usually show it as about #00B7EB. That's why a design that uses #00FFFF on screen looks calmer in print, and why print work should specify the ink (C100 M0 Y0 K0) instead of a hex code.",
      },
      {
        title: "Where the name comes from",
        body: "Cyan comes from the ancient Greek kyanos, a word for a dark blue enamel and for lapis lazuli. Some trace it to the cornflower, Centaurea cyanus, instead. Either way the original meaning was a deep blue, very different from today's bright blue-green. Cyan was first recorded as a color name in English in 1879.",
      },
      {
        title: "How cyan feels",
        body: "Cyan feels electric, clean and cool. It suggests clear water and ice, and also screens, data and science fiction, because it is one of the purest colors a display can make. A little goes a long way: as an accent it feels fresh and technical, while large areas of full-strength cyan are tiring to look at.",
      },
      {
        title: "Using cyan on screens",
        body: "On white, #00FFFF has only 1.25:1 contrast, so it is useless for text, icons or thin lines there. On black it reaches 16.75:1, which is why cyan works so well as an accent in dark mode, charts and code editors. For a light theme, use a deeper cyan: Tailwind v3's cyan-700, #0E7490, reaches 5.36:1 on white. Cyan's opposite on the screen color wheel is red, and it sits naturally next to magenta and yellow, its partners in print.",
      },
      {
        title: "Cyan vs teal vs turquoise",
        body: "Teal (#008080) is cyan at half brightness: darker, calmer and more grown-up. Turquoise (#40E0D0) is softer and leans slightly green, like the stone. Cyan is the brightest and purest of the three, an exact balance of green and blue.",
      },
    ],
    faq: [
      {
        question: "What is the hex code for cyan?",
        answer: "Cyan is #00FFFF on screens (RGB 0, 255, 255; HSL 180°, 100%, 50%). In CSS, the named colors cyan and aqua both give #00FFFF.",
      },
      {
        question: "What is 100% cyan in hex and RGB?",
        answer: "#00FFFF, or rgb(0, 255, 255). That is what C100 M0 Y0 K0 gives with the standard CMYK formula. Printed 100% cyan ink is deeper, and screens show it as about #00B7EB.",
      },
      {
        question: "Are cyan and aqua the same color?",
        answer: "In CSS and HTML, yes: both names mean #00FFFF. In everyday speech and fashion, aqua often describes a softer, greener blue-green.",
      },
      {
        question: "What is the difference between cyan and process cyan?",
        answer: "Cyan (#00FFFF) is the screen color made from green and blue light. Process cyan is the printing ink in CMYK. It is deeper and less bright, and screens show it as about #00B7EB.",
      },
      {
        question: "Is cyan blue or green?",
        answer: "Neither, exactly. Cyan sits halfway between green and blue on the screen color wheel, at hue 180°, with both at full strength.",
      },
      {
        question: "What is the opposite of cyan?",
        answer: "On screens, red (#FF0000). Cyan is made of green and blue light, so red is the one primary it leaves out.",
      },
      {
        question: "What is cyan in CMYK?",
        answer: "Pure process cyan is C100 M0 Y0 K0, and #00FFFF converts to the same values. Printed, it will look like process cyan, deeper than the screen color.",
      },
    ],
    sources: [
      { title: "Cyan, Wikipedia", href: "https://en.wikipedia.org/wiki/Cyan" },
      { title: "Aqua (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Aqua_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  tan: {
    title: "Tan Hex Code #D2B48C: RGB, CMYK, Shades & Meaning",
    description:
      "Tan is #D2B48C in CSS (RGB 210, 180, 140). Get its RGB, HSL and CMYK codes, contrast, shades, where the name comes from and colors that go with it.",
    answer:
      "Tan is #D2B48C (RGB 210, 180, 140; CMYK 0, 14, 33, 18), the CSS named color tan: a light, warm brown like sand or undyed leather. It reads as natural, relaxed and dependable. Dark text works on it (9.0:1 with near-black), but tan itself is too light for text on white.",
    hexVariants: [
      {
        label: "CSS tan",
        hex: "#D2B48C",
        note: "The web's named color, written tan in CSS. It's also the value most color references give for tan.",
      },
    ],
    keyTakeaways: [
      "Tan is #D2B48C: RGB 210, 180, 140, HSL 34°, 44%, 69%, CMYK 0, 14, 33, 18.",
      "The name comes from tannum, the oak bark once used to tan leather.",
      "Tan is a background and accent color: on white it measures only 1.97:1, so never use it for text.",
      "It pairs well with navy, olive, cream, white and terracotta.",
    ],
    sections: [
      {
        title: "Tan color codes",
        body: "Tan is #D2B48C in HEX, rgb(210, 180, 140) in RGB, hsl(34, 44%, 69%) in HSL and roughly 0, 14, 33, 18 in CMYK. In CSS you can write tan or #D2B48C and get exactly the same color. When people search for a 'tan color number', the hex code #D2B48C or the RGB triple 210, 180, 140 is what they need.",
      },
      {
        title: "Where the name comes from",
        body: "Tan comes from tannum, the oak bark that was used to tan leather, and the color is the warm brown of leather treated that way. It was first recorded as a color name in English in 1590. The same root gives us tannin, the bitter compound in bark, tea and red wine.",
      },
      {
        title: "How tan feels",
        body: "Tan is warm, earthy and unfussy. It suggests sand, cardboard, chinos, saddles and leather bags, so it reads as practical and outdoorsy rather than formal. Used everywhere it can look plain or dated; used as one warm neutral next to a stronger color, it makes a palette feel relaxed and natural.",
      },
      {
        title: "Tan in rooms and outfits",
        body: "Tan works as a warmer alternative to gray. Navy gives it the strongest contrast, which is why a tan trench coat or chinos with a navy top is a classic. Olive, cream, white and terracotta keep it earthy, and black makes it look sharper and more modern. In rooms, tan walls or furniture look best with crisp white trim and one deeper accent.",
      },
      {
        title: "Using tan on screens",
        body: "On white, tan measures only 1.97:1, far too low for text, so keep it for backgrounds, cards and illustrations. Near-black text on tan reaches 9.0:1 and reads easily. If you want tan-colored text or links, use a deeper tan such as #6F5638, which reaches 6.85:1 on white. Tan buttons should take dark labels.",
      },
      {
        title: "Tan, beige, khaki or camel?",
        body: "Beige (#F5F5DC in CSS) is paler and cooler. CSS khaki (#F0E68C) is surprisingly yellow; darkkhaki (#BDB76B) is closer to the khaki of uniforms. Camel, often written #C19A6B, is a deeper, more golden brown. Tan sits between them: a sandy, warm light brown.",
      },
    ],
    faq: [
      { question: "What is the hex code for tan?", answer: "Tan is #D2B48C. In CSS you can also just write tan. Its RGB value is 210, 180, 140." },
      { question: "What is the RGB of tan?", answer: "rgb(210, 180, 140). In HSL it's 34°, 44%, 69%, a warm orange-yellow hue at fairly high lightness." },
      { question: "What is tan in CMYK?", answer: "About 0, 14, 33, 18. That's the standard screen-to-print conversion; printed results depend on the paper and printer profile." },
      { question: "Is tan the same as beige?", answer: "No. Beige (#F5F5DC) is paler and cooler. Tan (#D2B48C) is a deeper, warmer, sandier brown." },
      { question: "What colors go with tan?", answer: "Navy, olive, cream, white, terracotta and black. Navy gives the most contrast; olive and terracotta keep it earthy." },
      { question: "Is tan a warm or cool color?", answer: "Warm. Its hue is 34°, on the orange-yellow side of the color wheel." },
    ],
    sources: [
      { title: "Tan (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Tan_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  "forest-green": {
    title: "Forest Green Hex Code #228B22: RGB, Shades & Meaning",
    description:
      "Forest green is #228B22 in CSS (RGB 34, 139, 34). See its codes, contrast on white, shades, history, meaning and the colors that go with it.",
    answer:
      "Forest green is #228B22 (RGB 34, 139, 34; CMYK 76, 0, 76, 45), the CSS color forestgreen: a strong, medium-dark green like summer leaves. It stands for nature, growth and stability. On white it measures 4.39:1, just under the 4.5:1 WCAG asks for body text, so darken it slightly for small text.",
    hexVariants: [
      {
        label: "CSS forest green",
        hex: "#228B22",
        note: "Written forestgreen in CSS, with no space. It comes from the X11 color list.",
      },
      {
        label: "Crayola Forest Green",
        hex: "#5FA777",
        note: "Crayola's crayon of the same name is lighter and more muted.",
      },
    ],
    keyTakeaways: [
      "Forest green is #228B22: RGB 34, 139, 34, HSL 120°, 61%, 34%.",
      "In CSS it's one word: forestgreen.",
      "On white it reaches 4.39:1: fine for large text and icons, just short of AA for body text. #1E7B1E reaches 5.37:1.",
      "It pairs with cream, tan, gold, navy and warm wood tones.",
    ],
    sections: [
      {
        title: "Forest green color codes",
        body: "Forest green is #228B22 in HEX, rgb(34, 139, 34) in RGB, hsl(120, 61%, 34%) in HSL and about 76, 0, 76, 45 in CMYK. In CSS it's written as one word, forestgreen, and gives exactly #228B22. Its red and blue channels are equal, so it's a pure green, neither yellowish nor bluish.",
      },
      {
        title: "A color name from 1810",
        body: "Forest green was first recorded as a color name in English in 1810. It describes the deep green of a temperate forest in leaf, darker than grass and lighter than pine needles in shade. The X11 color list included it, and from there it became one of the named colors in CSS.",
      },
      {
        title: "How forest green feels",
        body: "Forest green feels natural, steady and a little traditional. It's the color of outdoor gear, heritage brands, gardens, and with red, Christmas. Compared with bright greens it looks more grown-up and trustworthy; compared with very dark greens it still has life in it.",
      },
      {
        title: "Forest green in rooms and outfits",
        body: "Deep greens are popular for kitchen cabinets, libraries and accent walls, where they feel rich without being as heavy as black. Forest green pairs well with cream, tan, brass or gold hardware, warm wood and terracotta. In clothing it works with camel, cream and navy.",
      },
      {
        title: "Using forest green on screens",
        body: "On white, forest green measures 4.39:1, just below the 4.5:1 WCAG asks for normal text, though fine for large text and icons. White labels on a forest green button get the same 4.39:1. For buttons and small links, darken it a step to #1E7B1E, which reaches 5.37:1, and keep the original for larger elements.",
      },
      {
        title: "Forest green, green, dark green or sea green?",
        body: "CSS has several greens that are easy to confuse. green (#008000) is a little darker than forest green. darkgreen (#006400) is darker still. seagreen (#2E8B57) leans blue-green. Forest green (#228B22) is the pure, medium-dark green of the group.",
      },
    ],
    faq: [
      { question: "What is the hex code for forest green?", answer: "Forest green is #228B22, written forestgreen in CSS. Its RGB value is 34, 139, 34." },
      { question: "Is forest green a dark green?", answer: "It's medium-dark: HSL lightness 34%. CSS darkgreen (#006400) is noticeably darker." },
      { question: "Is forest green accessible on white?", answer: "Nearly. It measures 4.39:1 on white, enough for large text and icons but just under the 4.5:1 for body text. Use #1E7B1E (5.37:1) for small text." },
      { question: "What is the difference between forest green and green in CSS?", answer: "CSS green is #008000, slightly darker and purer. Forest green, #228B22, is a touch lighter." },
      { question: "What colors go with forest green?", answer: "Cream, tan, gold, navy, terracotta and warm wood tones. Cream and gold give it a classic look." },
    ],
    sources: [
      { title: "Forest green, Wikipedia", href: "https://en.wikipedia.org/wiki/Forest_green" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  crimson: {
    title: "Crimson Color Hex #DC143C: Meaning, RGB & Shades",
    description:
      "Crimson is #DC143C in CSS (RGB 220, 20, 60): a deep red with a touch of blue. See its codes, meaning, history, school crimsons and colors that pair with it.",
    answer:
      "Crimson is #DC143C (RGB 220, 20, 60; CMYK 0, 91, 73, 14), the CSS named color crimson: a strong red leaning slightly toward pink and blue. It stands for passion, courage and tradition. White text on it measures 4.99:1, so it works for buttons and headings. Universities use their own deeper crimsons.",
    hexVariants: [
      {
        label: "CSS crimson",
        hex: "#DC143C",
        note: "The web's named color crimson.",
      },
      {
        label: "Alabama Crimson Flame",
        hex: "#9E1B32",
        note: "The University of Alabama's official primary crimson: deeper, closer to maroon.",
      },
    ],
    keyTakeaways: [
      "Crimson is #DC143C: RGB 220, 20, 60, HSL 348°, 83%, 47%.",
      "The name goes back to the kermes insect, whose dried bodies made a costly red dye.",
      "White text on crimson measures 4.99:1, enough for WCAG AA.",
      "Schools use their own crimsons: Alabama's official one is #9E1B32.",
    ],
    sections: [
      {
        title: "Crimson color codes",
        body: "Crimson is #DC143C in HEX, rgb(220, 20, 60) in RGB, hsl(348, 83%, 47%) in HSL and about 0, 91, 73, 14 in CMYK. Its hue of 348° puts it just on the blue side of pure red, which is what gives crimson its deep, slightly cool look.",
      },
      {
        title: "A red made from insects",
        body: "The word crimson traces back to the kermes insect, whose dried bodies were crushed to make a rich and expensive red dye. It reached English through the Arabic qirmizi and the medieval Latin cremesinus; in Middle English, around 1400, it named both the insect and the dye. The Sanskrit kṛmija is a related word.",
      },
      {
        title: "What crimson means",
        body: "Crimson carries red's passion and energy but feels deeper and more serious. It's linked with love, courage and sacrifice, and also with ceremony and tradition, which is why it shows up on academic robes, banners and crests. In large amounts it can feel intense; as an accent it feels confident and rich.",
      },
      {
        title: "School and team crimson",
        body: "Crimson is a school color at several universities. Harvard's teams are known as the Crimson, and Alabama's as the Crimson Tide. Schools publish their own exact values: Alabama's primary 'Crimson Flame' is #9E1B32 (PMS 201), much deeper than CSS crimson. For brand work, always use the official value rather than the CSS one.",
      },
      {
        title: "Using crimson on screens",
        body: "White text on crimson reaches 4.99:1, so crimson works for buttons, banners and headings. As text on white it also reaches 4.99:1. For even stronger contrast, the deeper #B01030 reaches 7.09:1 with white. Crimson pairs well with navy, charcoal, cream, gold and white. Avoid using the same crimson for both brand and error messages.",
      },
      {
        title: "Crimson, red, scarlet or maroon?",
        body: "CSS red (#FF0000) is pure and bright. Crimson is deeper and leans slightly toward blue. Scarlet leans the other way, toward orange. Maroon (#800000) is much darker and browner, and burgundy is a darker, purplish wine red.",
      },
    ],
    faq: [
      { question: "What is the hex code for crimson?", answer: "Crimson is #DC143C in CSS, RGB 220, 20, 60. School crimsons differ: Alabama's official crimson is #9E1B32." },
      { question: "Is crimson red or pink?", answer: "Red, with a hint of blue. Its hue is 348°, just short of pure red at 360°." },
      { question: "What is the difference between crimson and maroon?", answer: "Crimson (#DC143C) is a bright, deep red. Maroon (#800000) is much darker and browner." },
      { question: "What is the Alabama crimson hex code?", answer: "The University of Alabama lists its primary 'Crimson Flame' as #9E1B32 (RGB 158, 27, 50; PMS 201)." },
      { question: "Is crimson accessible with white text?", answer: "Yes. White on #DC143C measures 4.99:1, which passes WCAG AA for normal text." },
      { question: "What colors go with crimson?", answer: "Navy, charcoal, cream, gold and white. Cream and gold give it a classic, collegiate look." },
    ],
    sources: [
      { title: "Crimson, Wikipedia", href: "https://en.wikipedia.org/wiki/Crimson" },
      { title: "University of Alabama brand colors", href: "https://brand.ua.edu/color/" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  "alice-blue": {
    title: "Alice Blue Color #F0F8FF: Hex, RGB & History",
    description:
      "Alice blue is #F0F8FF (RGB 240, 248, 255): a near-white blue named after Alice Roosevelt. See its codes, its story, how to use it and colors that pair with it.",
    answer:
      "Alice blue is #F0F8FF (RGB 240, 248, 255), the CSS named color aliceblue: an almost-white tint with a hint of blue. It's named after Alice Roosevelt Longworth, Theodore Roosevelt's daughter, whose favorite color it was. On screens it's a background color; its contrast with white is only 1.07:1.",
    hexVariants: [
      {
        label: "CSS alice blue",
        hex: "#F0F8FF",
        note: "Written aliceblue in CSS; one of the X11 color names from 1987.",
      },
    ],
    keyTakeaways: [
      "Alice blue is #F0F8FF: RGB 240, 248, 255, HSL 208°, 100%, 97%.",
      "It's named after Alice Roosevelt Longworth; 'Alice Blue Gown' was the hit song of the 1919 Broadway musical Irene.",
      "It's nearly white, 1.07:1 against white, so it only works as a background tint.",
      "Dark text on it reads very well: near-black reaches 16.6:1.",
    ],
    sections: [
      {
        title: "Alice blue color codes",
        body: "Alice blue is #F0F8FF in HEX, rgb(240, 248, 255) in RGB and hsl(208, 100%, 97%) in HSL. In CSS it's written as one word, aliceblue. It was one of the color names in the X11 list of 1987, which is where most CSS color names come from.",
      },
      {
        title: "Named after a president's daughter",
        body: "The color is named after Alice Roosevelt Longworth, the daughter of President Theodore Roosevelt, whose favorite color it was; the name dates from around 1905. The shade caught on, and 'Alice Blue Gown' was the hit song of Irene, the Broadway musical of 1919.",
      },
      {
        title: "How alice blue looks",
        body: "On screens, CSS alice blue is so light that most people see it as a cool, slightly blue white. That's what makes it useful: it feels cleaner and crisper than plain white or warm off-white, like good paper or a winter sky, without reading as a color.",
      },
      {
        title: "Using alice blue on screens",
        body: "Use alice blue for cards, sidebars, table stripes and info panels. Against white it measures only 1.07:1, so it almost disappears on a white page: give panels a border or set them on a slightly gray background. Text is easy on top of it: near-black reaches 16.6:1. Never use it as a text color.",
      },
      {
        title: "Colors that go with alice blue",
        body: "Navy, slate and steel blue (#4682B4) build a calm, trustworthy blue palette around it. Soft gray keeps it neutral, and a coral or warm orange accent stops a blue-and-white design from feeling cold.",
      },
      {
        title: "Alice blue, azure, ghost white or lavender?",
        body: "These pale CSS tints are easy to mix up. Azure (#F0FFFF) has a cyan tint, ghostwhite (#F8F8FF) a faint violet tint, and lavender (#E6E6FA) is more visibly purple. Alice blue sits between them as the bluest of the near-whites.",
      },
    ],
    faq: [
      { question: "What is the hex code for alice blue?", answer: "Alice blue is #F0F8FF (RGB 240, 248, 255). In CSS you can write aliceblue." },
      { question: "Is alice blue white or blue?", answer: "Technically a very light blue, but at 97% lightness it reads as a cool white on most screens." },
      { question: "Who is alice blue named after?", answer: "Alice Roosevelt Longworth, Theodore Roosevelt's daughter, whose favorite color it was. The name dates from around 1905." },
      { question: "What is the difference between alice blue and azure?", answer: "Both are near-whites. Alice blue (#F0F8FF) has a blue tint; CSS azure (#F0FFFF) has a cyan tint." },
      { question: "What colors go with alice blue?", answer: "Navy, slate, steel blue and soft gray, with coral or warm orange as an accent." },
    ],
    sources: [
      { title: "Alice blue, Wikipedia", href: "https://en.wikipedia.org/wiki/Alice_blue" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  lime: {
    title: "Lime Color Hex: #00FF00 vs Lime Green #32CD32",
    description:
      "In CSS, lime is #00FF00 and lime green is #32CD32, while the color of the fruit is closer to #BFFF00. See all three, their codes and how to use them.",
    answer:
      "Lime means three different greens. The CSS color lime is #00FF00, pure green light at full strength. CSS limegreen is #32CD32, softer and darker. The color named after the fruit is a yellow-green around #BFFF00. All three are far too light for text on white; use them as accents with dark text.",
    hexVariants: [
      {
        label: "CSS lime",
        hex: "#00FF00",
        note: "Pure screen green: green at 255, red and blue at 0.",
      },
      {
        label: "CSS lime green",
        hex: "#32CD32",
        note: "Written limegreen in CSS: softer, from the X11 list.",
      },
      {
        label: "Lime (the color)",
        hex: "#BFFF00",
        note: "The yellow-green of the fruit. Some sources round it to #C0FF00.",
      },
    ],
    keyTakeaways: [
      "CSS lime is #00FF00, CSS limegreen is #32CD32, and the fruit color lime is about #BFFF00.",
      "In CSS, green means the darker #008000, which is why full-strength green is called lime.",
      "None of the three works as text on white (1.20 to 2.12:1); dark text on them reads well.",
      "For readable green text, use something deeper such as #2E7D32 (5.13:1).",
    ],
    sections: [
      {
        title: "Three greens called lime",
        body: "Ask for lime and you can get three different colors. In CSS, lime is #00FF00: the green channel at full strength with no red or blue, the brightest green a screen can show. CSS limegreen (#32CD32) is a softer, slightly darker green. And lime as a color name for the fruit is a yellow-green, around #BFFF00.",
      },
      {
        title: "Why CSS green isn't the brightest green",
        body: "HTML's original 16 color names came from the old VGA palette, and in that set green is the darker #008000 while full-strength #00FF00 is called lime. The X11 color list called #00FF00 green, one of the few clashes between the two lists. CSS kept the HTML meaning, so writing color: green gives a mid-dark green, and you need lime for the bright one.",
      },
      {
        title: "Lime, the fruit color",
        body: "The fruit gives lime its everyday meaning: a zesty yellow-green that suggests citrus, freshness and summer drinks. Lime green was first recorded as a color name in English in 1890. Next to pure screen green, the fruit color looks warmer and more yellow.",
      },
      {
        title: "How lime feels",
        body: "Lime is electric, energetic and playful. It grabs attention instantly, which suits sports, youth brands, sale tags and highlights. In large areas it tires the eye quickly, so it works best as an accent against black, navy, charcoal or white.",
      },
      {
        title: "Using lime on screens",
        body: "On white, lime measures 1.37:1, limegreen 2.12:1 and the fruit color 1.20:1, all useless for text. Dark text on them reads well: black on #00FF00 reaches 15.3:1. On dark backgrounds lime makes a vivid accent, the classic terminal green. For green text or links on a light page, use a deeper green such as #2E7D32, which reaches 5.13:1.",
      },
      {
        title: "Lime, chartreuse or lawn green?",
        body: "CSS has several bright greens next to lime. chartreuse (#7FFF00) and lawngreen (#7CFC00) lean slightly yellow, and greenyellow (#ADFF2F) more so. Lime (#00FF00) is the pure green of the group, and limegreen (#32CD32) the toned-down one.",
      },
    ],
    faq: [
      { question: "What is the hex code for lime?", answer: "In CSS, lime is #00FF00. The fruit color lime is a yellow-green, about #BFFF00. CSS limegreen is #32CD32." },
      { question: "What does #00FF00 mean?", answer: "00 red, FF green, 00 blue: only the green channel, at its maximum (255). That is pure bright green, the CSS named color lime, not CSS green, which is the darker #008000." },
      { question: "Is lime the same as lime green?", answer: "Not in CSS. lime is #00FF00, pure bright green; limegreen is #32CD32, softer and darker." },
      { question: "Why is CSS green darker than lime?", answer: "HTML's original 16 colors, taken from the VGA palette, called #008000 green and #00FF00 lime, and CSS kept those names." },
      { question: "Is lime accessible on white?", answer: "No. Lime measures 1.37:1 on white. Use it with dark text, or choose a deeper green like #2E7D32 for text." },
      { question: "What colors go with lime?", answer: "Black, navy, charcoal and white for contrast; purple or hot pink for a bold, playful look." },
    ],
    sources: [
      { title: "Lime (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Lime_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  "light-gray": {
    title: "Light Gray Color #D3D3D3: Hex, RGB & CSS Grays",
    description:
      "Light gray is #D3D3D3 in CSS (RGB 211, 211, 211). See its codes, why CSS darkgray is lighter than gray, contrast tips and the light grays designers use.",
    answer:
      "Light gray is #D3D3D3 (RGB 211, 211, 211), the CSS named color lightgray, also spelled lightgrey. It's a neutral, even gray used for borders, dividers and disabled states. Watch the CSS names: darkgray (#A9A9A9) is lighter than gray (#808080). No light gray is readable as text on white.",
    hexVariants: [
      {
        label: "CSS light gray",
        hex: "#D3D3D3",
        note: "lightgray or lightgrey in CSS; both spellings work.",
      },
      {
        label: "CSS dark gray",
        hex: "#A9A9A9",
        note: "Despite the name, lighter than CSS gray.",
      },
      {
        label: "CSS gray",
        hex: "#808080",
        note: "From HTML's original 16 colors. Still too light for body text on white.",
      },
    ],
    keyTakeaways: [
      "Light gray is #D3D3D3: RGB 211, 211, 211, HSL 0°, 0%, 83%.",
      "CSS accepts both lightgray and lightgrey.",
      "CSS darkgray (#A9A9A9) is lighter than gray (#808080); the W3C spec itself calls the names inconsistent.",
      "For gray text on white, go at least as dark as #757575 (4.61:1).",
    ],
    sections: [
      {
        title: "Light gray color codes",
        body: "Light gray is #D3D3D3 in HEX, rgb(211, 211, 211) in RGB and hsl(0, 0%, 83%) in HSL; in CMYK it's simply 17% black. CSS accepts both spellings, lightgray and lightgrey, and the same goes for gray and grey in every gray name.",
      },
      {
        title: "Why dark gray is lighter than gray",
        body: "It's one of the best-known oddities in CSS: darkgray (#A9A9A9) is lighter than gray (#808080). The usual explanation is a clash between two color lists. HTML's original gray, from the old VGA palette, is #808080. The X11 list had its own, much lighter gray, close to silver, and its darkgray was named relative to that. CSS took gray from HTML and darkgray from X11. The W3C specification notes the names aren't consistent.",
      },
      {
        title: "What light gray is for",
        body: "Light gray is a workhorse in interface design: borders, dividers, disabled buttons, placeholder blocks while content loads, and alternating table rows. It separates things without adding a color, which keeps attention on the content and the brand color.",
      },
      {
        title: "The gray text trap",
        body: "Light gray text on white measures only 1.50:1, darkgray 2.35:1, and even CSS gray just 3.95:1, below the 4.5:1 WCAG asks for body text. For gray text on white, use #757575 (4.61:1) or darker. For borders that identify form fields, WCAG asks for 3:1 against the background, which light gray doesn't reach but CSS gray does.",
      },
      {
        title: "Light gray in rooms and palettes",
        body: "Light gray walls were the default neutral for years, and they still work in bright, modern spaces. Warm accents keep them from feeling cold: blush, mustard, wood and brass. Navy and charcoal add depth, and white trim makes light gray look intentional rather than dull.",
      },
      {
        title: "Light gray, silver, gainsboro or white smoke?",
        body: "CSS has a ladder of pale grays. silver (#C0C0C0) is slightly darker than light gray, gainsboro (#DCDCDC) slightly lighter, and whitesmoke (#F5F5F5) is nearly white. For page backgrounds, whitesmoke or an even subtler gray usually works better than light gray, which is better kept for lines and edges.",
      },
    ],
    faq: [
      { question: "What is the hex code for light gray?", answer: "Light gray is #D3D3D3 (RGB 211, 211, 211). In CSS you can write lightgray or lightgrey." },
      { question: "Is it gray or grey in CSS?", answer: "Both work. CSS accepts gray and grey in every gray color name." },
      { question: "Why is darkgray lighter than gray in CSS?", answer: "CSS gray (#808080) comes from HTML's original 16 colors, while darkgray (#A9A9A9) comes from the X11 list, where gray was much lighter. The two lists clashed." },
      { question: "Can I use light gray for text?", answer: "Not on white: it measures 1.50:1. For readable gray text, use #757575 (4.61:1) or darker." },
      { question: "What is a good light gray for backgrounds?", answer: "Very pale grays such as whitesmoke (#F5F5F5) work best for page and card backgrounds; keep #D3D3D3 for borders and dividers." },
    ],
    sources: [
      { title: "Grey, Wikipedia", href: "https://en.wikipedia.org/wiki/Grey" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
      { title: "WCAG 2.2: Non-text Contrast, W3C", href: "https://www.w3.org/TR/WCAG22/#non-text-contrast" },
    ],
  },
  gold: {
    title: "Gold Color Hex #FFD700 vs Metallic Gold #D4AF37",
    description:
      "Gold is #FFD700 in CSS, but metallic gold is closer to #D4AF37 and old gold to #CFB53B. Compare them side by side, with RGB, CMYK, contrast and pairings.",
    answer:
      "Gold has more than one hex code. The CSS color gold is #FFD700 (RGB 255, 215, 0), a bright golden yellow. Metallic gold, the color most people picture for jewelry and awards, is closer to #D4AF37, and old gold is a duller #CFB53B. None of them is readable as text on white.",
    hexVariants: [
      { label: "CSS gold", hex: "#FFD700", note: "The web's named color gold: bright and sunny, close to golden yellow." },
      { label: "Metallic gold", hex: "#D4AF37", note: "The flat on-screen stand-in for gold metal; deeper and less yellow." },
      { label: "Old gold", hex: "#CFB53B", note: "A muted, slightly greenish gold, first recorded in the early 19th century." },
    ],
    keyTakeaways: [
      "CSS gold is #FFD700; metallic gold is about #D4AF37; old gold is #CFB53B.",
      "Flat color can't shine, so screens fake metal with gradients and highlights.",
      "All three fail as text on white (1.40 to 2.10:1); for gold-toned text use something like #7A5C1E (6.22:1).",
      "Gold looks richest next to black, navy, deep green and cream.",
    ],
    sections: [
      {
        title: "Gold color codes",
        body: "CSS gold is #FFD700 in HEX, rgb(255, 215, 0) in RGB, hsl(51, 100%, 50%) in HSL and 0, 16, 100, 0 in CMYK. Metallic gold, #D4AF37, is rgb(212, 175, 55) and hsl(46, 65%, 52%). In CSS, writing gold always gives the bright #FFD700, so use the hex code when you want the deeper metallic tone.",
      },
      {
        title: "Which gold is the real gold?",
        body: "Gold is a metal, and metal isn't one flat color: it changes with light, angle and reflections. Color lists pick a single value to stand for it. The X11 and CSS gold (#FFD700) is a bright golden yellow, metallic gold (#D4AF37) is the deeper, browner tone of polished metal, and old gold (#CFB53B) is duller still. Golden yellow, #FFDF00, recorded as a color name in 1597, sits right next to CSS gold.",
      },
      {
        title: "Making gold look like metal on screens",
        body: "A flat #D4AF37 reads as mustard rather than metal. Designers get the metallic look by placing a lighter gold next to a darker one: a soft gradient from a pale highlight through #D4AF37 to a deep shade such as darkgoldenrod (#B8860B), or a thin light edge on a gold shape. Keep gold areas small, like rules, icons, badges and borders, since large flat gold areas look cheap.",
      },
      {
        title: "Gold and contrast",
        body: "Gold is light, so it fails as text on white: CSS gold measures 1.40:1, metallic gold 2.10:1 and darkgoldenrod 3.25:1, all below the 4.5:1 WCAG asks for. Put dark text on gold buttons instead: near-black on CSS gold reaches 12.7:1. For gold-toned text on a white page, use a deep golden brown such as #7A5C1E (6.22:1).",
      },
      {
        title: "Colors that go with gold",
        body: "Gold looks most expensive next to deep, quiet colors: black, navy, emerald or forest green, and burgundy. Cream and ivory keep it soft and classic. Bright yellow next to gold makes it look flat, and so do other saturated warm colors.",
      },
      {
        title: "What gold means",
        body: "Gold stands for wealth, success and reward, because it points to a precious metal: gold medals, gold standards, golden anniversaries. It's also tied to celebration and to the sacred in religious art. Read the full symbolism, culture and history on the gold color meaning page.",
      },
    ],
    faq: [
      { question: "What is the hex code for gold?", answer: "CSS gold is #FFD700 (RGB 255, 215, 0). For a metallic gold, use about #D4AF37; old gold is #CFB53B." },
      { question: "What color is #FFD700?", answer: "A bright golden yellow. #FFD700 is the CSS named color gold: RGB 255, 215, 0 and HSL 51°, 100%, 50%. It is a flat yellow with a warm lean, not a metal look; for metallic gold, use a deeper tone such as #D4AF37." },
      { question: "What is the difference between gold and metallic gold?", answer: "CSS gold (#FFD700) is a bright golden yellow. Metallic gold (#D4AF37) is deeper and browner, closer to polished gold metal." },
      { question: "How do you make gold look metallic in design?", answer: "Use a gradient or highlight: a lighter gold next to a deeper one, such as a pale highlight into #D4AF37 and #B8860B. One flat gold never looks like metal." },
      { question: "Is gold text readable on white?", answer: "No. CSS gold measures 1.40:1 and metallic gold 2.10:1 on white. Use dark text on gold, or a deep golden brown like #7A5C1E for text." },
      { question: "What colors go with gold?", answer: "Black, navy, emerald, burgundy, cream and ivory." },
    ],
    sources: [
      { title: "Gold (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Gold_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  silver: {
    title: "Silver Color Hex #C0C0C0: RGB, Shades & Metallic Look",
    description:
      "Silver is #C0C0C0 in CSS (RGB 192, 192, 192): technically a light gray. See its codes, how to make it look metallic on screens, contrast and pairings.",
    answer:
      "Silver is #C0C0C0 (RGB 192, 192, 192; CMYK 0, 0, 0, 25), the CSS named color silver. On a screen it's simply a light gray: what makes silver look like metal is shine, so designers add gradients and highlights. Silver is far too light for text on white (1.82:1); dark text on it reads well.",
    hexVariants: [
      { label: "CSS silver", hex: "#C0C0C0", note: "One of HTML's original 16 colors. On its own, a neutral light gray." },
    ],
    keyTakeaways: [
      "Silver is #C0C0C0: RGB 192, 192, 192, HSL 0°, 0%, 75%.",
      "It's one of HTML's original 16 named colors.",
      "Flat silver reads as light gray; metal needs gradients, highlights or reflections.",
      "On white it measures 1.82:1, so use it for surfaces, borders and icons with dark text.",
    ],
    sections: [
      {
        title: "Silver color codes",
        body: "Silver is #C0C0C0 in HEX, rgb(192, 192, 192) in RGB, hsl(0, 0%, 75%) in HSL and 25% black in CMYK. It's one of the 16 original HTML color names, alongside gray, white and black. Silver was recorded as a color name in English as early as 1481.",
      },
      {
        title: "Why silver looks gray on screens",
        body: "Real silver is defined by reflection: bright highlights, dark reflections and everything in between. A single flat color can't do that, so #C0C0C0 looks like a light neutral gray. In CSS, silver sits between darkgray (#A9A9A9) and lightgray (#D3D3D3).",
      },
      {
        title: "Making silver look metallic",
        body: "To suggest metal, use a gradient from near-white through #C0C0C0 to a darker gray, add a thin bright edge, or let a photo of real metal do the work. Cool hints help too: a tiny touch of blue in the darker stops reads as steel or chrome. Keep it to buttons, badges, icons and frames rather than large backgrounds.",
      },
      {
        title: "Silver and contrast",
        body: "On white, silver measures only 1.82:1, so never use it for text or essential icons there. Near-black text on silver reaches 9.8:1 and reads easily. For a gray that's still readable as text on white, go down to about #757575 (4.61:1).",
      },
      {
        title: "Colors that go with silver",
        body: "Silver pairs well with navy, black and white, with deep blues and purples, and with emerald for a jewel-toned look. For warmth, add blush, cognac leather or wood. Silver and gold together work when one clearly leads and the other is a small accent.",
      },
      {
        title: "What silver means",
        body: "Silver suggests modern technology, polish and calm: steel, chrome and phones, as well as the moon and mirrors. It also marks milestones: a silver anniversary is 25 years, and a silver medal is second place. The silver color meaning page covers its symbolism in full.",
      },
    ],
    faq: [
      { question: "What is the hex code for silver?", answer: "Silver is #C0C0C0 (RGB 192, 192, 192). In CSS you can write silver." },
      { question: "Is silver the same as gray?", answer: "On screens, nearly. CSS silver is a neutral light gray; what makes silver look like metal is shine, which needs gradients or highlights." },
      { question: "How do you make silver look metallic?", answer: "Use a gradient from near-white through #C0C0C0 to a darker gray, add a bright edge, or use a photo of real metal." },
      { question: "Is silver text readable on white?", answer: "No. It measures 1.82:1. Use dark text on silver, or a darker gray such as #757575 for text." },
      { question: "What colors go with silver?", answer: "Navy, black, white, deep blue, purple and emerald; blush or wood for warmth." },
    ],
    sources: [
      { title: "Silver (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Silver_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  lavender: {
    title: "Lavender Color Hex: #E6E6FA vs Floral #B57EDC",
    description:
      "CSS lavender is #E6E6FA, a near-white tint. The lavender of the flower is closer to #B57EDC. Compare both, with RGB, contrast, shades and pairings.",
    answer:
      "Lavender has two common hex codes. The CSS color lavender is #E6E6FA (RGB 230, 230, 250), so pale it reads as a lilac-tinted white. The color of the flower, called floral lavender, is #B57EDC (RGB 181, 126, 220), a clear soft purple. Neither works as text on white; both suit backgrounds and accents.",
    hexVariants: [
      { label: "CSS lavender", hex: "#E6E6FA", note: "The web's named color; sometimes called lavender mist. Almost white." },
      { label: "Lavender (floral)", hex: "#B57EDC", note: "The purple of the lavender flower, from Maerz and Paul's color dictionary." },
    ],
    keyTakeaways: [
      "CSS lavender is #E6E6FA; floral lavender is #B57EDC.",
      "Lavender was first recorded as a color name in English in 1705.",
      "Neither works as text on white (1.23:1 and 3.01:1); for text use a deep purple like #5B4B8A (7.45:1).",
      "Lavender pairs well with sage, cream, soft gray and navy.",
    ],
    sections: [
      {
        title: "Lavender color codes",
        body: "CSS lavender is #E6E6FA, rgb(230, 230, 250), hsl(240, 67%, 94%). Floral lavender is #B57EDC, rgb(181, 126, 220), hsl(275, 57%, 68%). The two share a name but look very different: the CSS value is a background tint, the floral one a visible purple.",
      },
      {
        title: "Which lavender do you mean?",
        body: "When the X11 color list named #E6E6FA lavender, it chose a whisper of a tint; some references call it lavender mist to tell it apart. The color of the plant is much deeper, and that's floral lavender, #B57EDC. If you want lavender to read as purple, use the floral value or something close to it.",
      },
      {
        title: "Lavender's purple neighbors",
        body: "Several named colors sit close by. Lavender blue, also called periwinkle (#CCCCFF), is cooler and bluer. CSS mediumpurple (#9370DB), sometimes called deep lavender, is a stronger purple. Lilac leans pinker than lavender, and violet is more saturated.",
      },
      {
        title: "Lavender and contrast",
        body: "CSS lavender measures 1.23:1 on white, so it only works as a background, and dark text on it reads easily (14.5:1 with near-black). Floral lavender reaches 3.01:1 on white: fine for large shapes, not for text. For lavender-family text or buttons with white labels, deepen it to a muted purple such as #5B4B8A (7.45:1).",
      },
      {
        title: "Colors that go with lavender",
        body: "Lavender is calm next to sage green, cream, soft gray and muted gold, and crisp next to navy or charcoal. Pale lavender backgrounds work well behind deep purple headings and a single warm accent.",
      },
      {
        title: "What lavender means",
        body: "Lavender borrows its meaning from the plant: calm, rest and gentleness, with a touch of nostalgia. It's also a historic color of LGBTQ+ identity. The lavender color meaning page covers its symbolism and history.",
      },
    ],
    faq: [
      { question: "What is the hex code for lavender?", answer: "CSS lavender is #E6E6FA. The flower color, floral lavender, is #B57EDC." },
      { question: "Why is CSS lavender almost white?", answer: "The X11 color list, which CSS adopted, defined lavender as a very pale tint (#E6E6FA). The flower's color is the deeper #B57EDC." },
      { question: "What is the difference between lavender and lilac?", answer: "Both are pale purples; lavender leans slightly blue and gray, lilac leans pinker." },
      { question: "Is lavender readable as text on white?", answer: "No. CSS lavender is 1.23:1 and floral lavender 3.01:1. Use a deep purple such as #5B4B8A for text." },
      { question: "What colors go with lavender?", answer: "Sage green, cream, soft gray, muted gold, navy and charcoal." },
    ],
    sources: [
      { title: "Lavender (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Lavender_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  turquoise: {
    title: "Turquoise Hex #40E0D0: RGB, Shades & Turquoise Blue",
    description:
      "Turquoise is #40E0D0 in CSS (RGB 64, 224, 208). See its codes, turquoise blue #00FFEF, dark turquoise, contrast tips and the colors that go with it.",
    answer:
      "Turquoise is #40E0D0 (RGB 64, 224, 208; CMYK 71, 0, 7, 12), the CSS named color turquoise: a bright blue-green that leans slightly green. Turquoise blue (#00FFEF) is a more vivid variant. All turquoises are light, so they need dark text: near-black on #40E0D0 reaches 10.8:1, while white text fails.",
    hexVariants: [
      { label: "CSS turquoise", hex: "#40E0D0", note: "The web's named color turquoise." },
      { label: "Turquoise blue", hex: "#00FFEF", note: "A more vivid, bluer turquoise, first recorded as a color name in 1900." },
      { label: "CSS dark turquoise", hex: "#00CED1", note: "Written darkturquoise in CSS; a little deeper and bluer." },
    ],
    keyTakeaways: [
      "CSS turquoise is #40E0D0: RGB 64, 224, 208, HSL 174°, 72%, 56%.",
      "Turquoise was first recorded as a color name in English in 1573.",
      "It's light: white text on it measures only 1.64:1, so use dark text.",
      "Coral is its classic partner; white, sand and navy work too.",
    ],
    sections: [
      {
        title: "Turquoise color codes",
        body: "Turquoise is #40E0D0 in HEX, rgb(64, 224, 208) in RGB, hsl(174, 72%, 56%) in HSL and about 71, 0, 7, 12 in CMYK. Its hue of 174° puts it just on the green side of cyan (180°). In CSS you can write turquoise and get exactly #40E0D0.",
      },
      {
        title: "The turquoise family in CSS",
        body: "CSS has a small ladder of turquoises. paleturquoise (#AFEEEE) is soft and light, mediumturquoise (#48D1CC) a touch deeper, turquoise (#40E0D0) the reference, and darkturquoise (#00CED1) bluer and stronger. Turquoise blue, #00FFEF, is a vivid variant that isn't a CSS name.",
      },
      {
        title: "Named after a stone",
        body: "The color takes its name from the turquoise stone, and was first recorded as a color name in English in 1573. That's why it carries the stone's associations: protection, good fortune and the jewelry of Persia, Tibet and the American Southwest.",
      },
      {
        title: "Turquoise and contrast",
        body: "Turquoise is a light color: white text on it measures only 1.64:1 and darkturquoise 1.95:1. Use near-black text on turquoise buttons and badges (10.8:1). For turquoise-family text on white, go much deeper, to a teal such as #0E7490 (5.36:1).",
      },
      {
        title: "Colors that go with turquoise",
        body: "Coral is turquoise's classic partner, since the two sit roughly across the color wheel and together feel tropical. White and sand keep it beachy, navy makes it crisp, and gold or brass give it a Southwest-jewelry feel.",
      },
      {
        title: "What turquoise means",
        body: "Turquoise suggests calm, clarity and holidays by the sea, plus the protective meaning of the stone. The turquoise color meaning page covers its cultural and spiritual meanings.",
      },
    ],
    faq: [
      { question: "What is the hex code for turquoise?", answer: "Turquoise is #40E0D0 (RGB 64, 224, 208). Turquoise blue is #00FFEF; CSS darkturquoise is #00CED1." },
      { question: "Is turquoise blue or green?", answer: "Both: a blue-green at hue 174°, just on the green side of cyan." },
      { question: "What is the difference between turquoise and teal?", answer: "Teal (#008080) is much darker and calmer; turquoise (#40E0D0) is bright and light." },
      { question: "Can I use white text on turquoise?", answer: "No: it measures 1.64:1. Use near-black text, which reaches 10.8:1." },
      { question: "What colors go with turquoise?", answer: "Coral, white, sand, navy and gold." },
    ],
    sources: [
      { title: "Turquoise (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Turquoise_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  navy: {
    title: "Navy Color Hex #000080: RGB, CMYK & Navy Shades",
    description:
      "Navy is #000080 in CSS (RGB 0, 0, 128). See its codes, real navies like U.S. Navy blue #022A3A and peacoat #2B2E43, contrast and colors that go with it.",
    answer:
      "Navy is #000080 (RGB 0, 0, 128; CMYK 100, 100, 0, 50), the CSS named color navy: pure blue at half brightness. Real-world navies are usually darker and grayer: the official U.S. Navy blue is #022A3A, and Pantone's Peacoat is #2B2E43. White text on any of them reads very well, at 13:1 or more.",
    hexVariants: [
      { label: "CSS navy", hex: "#000080", note: "Pure blue at half strength: saturated and quite purple-blue." },
      { label: "U.S. Navy blue", hex: "#022A3A", note: "The U.S. Navy's official color: dark, with a hint of green-blue." },
      { label: "Peacoat (Pantone)", hex: "#2B2E43", note: "Pantone 19-3920 TCX: the soft, grayish navy of clothing." },
    ],
    keyTakeaways: [
      "CSS navy is #000080: RGB 0, 0, 128, HSL 240°, 100%, 25%.",
      "The name comes from British naval uniforms: officers' uniform rules of 1748 made dark blue standard.",
      "Real navies are darker and grayer, like U.S. Navy blue #022A3A and Pantone Peacoat #2B2E43.",
      "White text on navy reaches 16:1, so it's one of the safest dark brand colors.",
    ],
    sections: [
      {
        title: "Navy color codes",
        body: "CSS navy is #000080 in HEX, rgb(0, 0, 128) in RGB, hsl(240, 100%, 25%) in HSL and 100, 100, 0, 50 in CMYK. It's one of HTML's original 16 colors, and close to CSS midnightblue (#191970).",
      },
      {
        title: "Why most navies don't look like #000080",
        body: "CSS navy is fully saturated blue, which on screen looks bright and slightly purple next to the navy of a suit or a uniform. Real navies are darker and grayer. The U.S. Navy's official blue is #022A3A, and Pantone's Peacoat (19-3920 TCX) is #2B2E43. Some navies' uniforms are so dark they're described as a tone of black. For a brand or website, a softer navy usually looks more refined than #000080.",
      },
      {
        title: "Where the name comes from",
        body: "The first uniform regulations for British Royal Navy officers, in 1748, made dark blue the main color. It was first called marine blue, and 'navy blue' appears in the British press by about 1780.",
      },
      {
        title: "Navy and contrast",
        body: "Navy is one of the most readable brand colors. White text on CSS navy reaches 16.0:1, on U.S. Navy blue 15.1:1 and on Peacoat 13.3:1, all far above AAA. As a text color on white it works just as well, which makes navy a natural choice for headings, links and footers.",
      },
      {
        title: "Colors that go with navy",
        body: "Navy acts like a dark neutral, so almost everything works with it. White, cream and light gray are the safe partners; mustard, coral and orange are bold warm accents; sky blue, sage and blush keep it calm. The colors that go with navy blue guide covers 18 pairings.",
      },
      {
        title: "What navy means",
        body: "Navy stands for trust, authority and calm confidence, from naval uniforms to business suits and banks. The navy color meaning page covers its symbolism in full.",
      },
    ],
    faq: [
      { question: "What is the hex code for navy?", answer: "CSS navy is #000080 (RGB 0, 0, 128). Real-world navies are darker, such as U.S. Navy blue #022A3A or Pantone Peacoat #2B2E43." },
      { question: "Is navy the same as navy blue?", answer: "Yes. In CSS the name is navy, #000080; 'navy blue' is the everyday name for the same family of dark blues." },
      { question: "What navy hex code should I use for a website?", answer: "#000080 can look bright and purple-blue. Many brands use a softer, grayer navy instead; check that white text stays above 4.5:1, which any dark navy easily does." },
      { question: "Is white text readable on navy?", answer: "Yes: 16.0:1 on CSS navy, 15.1:1 on U.S. Navy blue and 13.3:1 on Peacoat." },
      { question: "What colors go with navy?", answer: "White, cream, light gray, camel, mustard, coral, sky blue, sage and blush." },
    ],
    sources: [
      { title: "Navy blue, Wikipedia", href: "https://en.wikipedia.org/wiki/Navy_blue" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  maroon: {
    title: "Maroon Hex #800000 vs X11 Maroon #B03060",
    description:
      "Maroon is #800000 in CSS, but the X11 color list defines a much rosier maroon, #B03060. Compare both, with RGB, CMYK, contrast, shades and pairings.",
    answer:
      "Maroon is #800000 (RGB 128, 0, 0; CMYK 0, 100, 100, 50) in CSS: pure red at half brightness, a deep brownish red. The older X11 color list defined maroon differently, as #B03060, a brighter, rosier shade. White text works on both: 10.95:1 on CSS maroon and 6.11:1 on X11 maroon.",
    hexVariants: [
      { label: "CSS maroon", hex: "#800000", note: "One of HTML's original 16 colors: red at half strength." },
      { label: "X11 maroon", hex: "#B03060", note: "The X11 list's 'maroon': brighter and rosier. CSS kept the HTML value instead." },
    ],
    keyTakeaways: [
      "CSS maroon is #800000; the X11 color list's maroon is #B03060.",
      "Maroon was first recorded as a color name in English in 1789.",
      "White text on CSS maroon reaches 10.95:1, so it works for buttons and headers.",
      "Maroon is browner than burgundy and darker than crimson.",
    ],
    sections: [
      {
        title: "Maroon color codes",
        body: "CSS maroon is #800000 in HEX, rgb(128, 0, 0) in RGB, hsl(0, 100%, 25%) in HSL and 0, 100, 100, 50 in CMYK. Its hue is pure red; it looks brownish only because it's so dark.",
      },
      {
        title: "Two maroons: HTML vs X11",
        body: "HTML's original 16 colors defined maroon as #800000. The X11 color list, used on Unix displays, called a different color maroon: #B03060, much brighter and more toned toward rose. When CSS adopted the X11 names, it kept HTML's maroon, so color: maroon gives #800000. Different dictionaries define maroon differently too, which is why you'll see both.",
      },
      {
        title: "Where the name comes from",
        body: "Maroon comes from the French marron, meaning chestnut, and was first recorded as a color name in English in 1789. The chestnut connection explains the brown in it.",
      },
      {
        title: "Maroon and contrast",
        body: "White text on CSS maroon reaches 10.95:1, and on X11 maroon 6.11:1, so both work for buttons, banners and headings. As a text color on white, CSS maroon reads just as well. Dark text on maroon doesn't work; keep labels white or cream.",
      },
      {
        title: "Colors that go with maroon",
        body: "Maroon looks classic with cream and gold, which is the collegiate look, and serious with navy and charcoal. Blush and sage soften it. Avoid pairing it with crimson or bright red, which makes both look muddy.",
      },
      {
        title: "Maroon, burgundy or crimson?",
        body: "Maroon (#800000) leans brown, like chestnut. Burgundy leans purple, like red wine. Crimson (#DC143C) is much brighter and slightly blue. The maroon color meaning page covers what maroon stands for.",
      },
    ],
    faq: [
      { question: "What is the hex code for maroon?", answer: "CSS maroon is #800000 (RGB 128, 0, 0). The X11 color list defines maroon as #B03060." },
      { question: "Why are there two maroon hex codes?", answer: "HTML's color names used #800000; the X11 list used #B03060. CSS kept the HTML value." },
      { question: "What is the difference between maroon and burgundy?", answer: "Maroon leans brown (chestnut); burgundy leans purple (red wine)." },
      { question: "Is white text readable on maroon?", answer: "Yes: 10.95:1 on #800000 and 6.11:1 on #B03060." },
      { question: "What colors go with maroon?", answer: "Cream, gold, navy, charcoal, blush and sage." },
    ],
    sources: [
      { title: "Maroon, Wikipedia", href: "https://en.wikipedia.org/wiki/Maroon" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  indigo: {
    title: "Indigo Color Hex #4B0082: RGB, CMYK & Shades",
    description:
      "Indigo is #4B0082 in CSS (RGB 75, 0, 130), a deep purple-blue. See its codes, the bluer spectral indigo #4000FF, contrast, shades and pairings.",
    answer:
      "Indigo is #4B0082 (RGB 75, 0, 130; CMYK 42, 100, 0, 49) in CSS: a deep color that leans clearly toward purple. The indigo of the rainbow and of reference charts is bluer, around #4000FF, a vivid purplish blue. White text works on both: 12.95:1 on CSS indigo and 7.89:1 on #4000FF.",
    hexVariants: [
      { label: "CSS indigo", hex: "#4B0082", note: "The web's named color: dark and purple-leaning." },
      { label: "Indigo (spectral)", hex: "#4000FF", note: "A vivid purplish blue, closer to the indigo between blue and violet." },
    ],
    keyTakeaways: [
      "CSS indigo is #4B0082; the bluer reference indigo is about #4000FF.",
      "Indigo was first recorded as a color name in English in 1289.",
      "White text on CSS indigo reaches 12.95:1, so it's safe for buttons and dark sections.",
      "Indigo and gold is a classic, rich pairing.",
    ],
    sections: [
      {
        title: "Indigo color codes",
        body: "CSS indigo is #4B0082 in HEX, rgb(75, 0, 130) in RGB, hsl(275, 100%, 25%) in HSL and about 42, 100, 0, 49 in CMYK. At hue 275° it sits on the purple side of blue, which is why it can look more like a dark violet than a blue on screen.",
      },
      {
        title: "Purple indigo vs blue indigo",
        body: "The word covers a range. The CSS value, #4B0082, is purple-leaning and dark. Color references that place indigo between blue and violet in the spectrum use a bluer value, such as #4000FF, a vivid purplish blue. Denim's indigo is bluer and grayer still. Pick the one that matches what you mean: purple-dark, vivid spectral, or denim.",
      },
      {
        title: "A very old color name",
        body: "Indigo was recorded as a color name in English as early as 1289, named after the indigo dye. Isaac Newton later listed it as one of the seven colors of the spectrum, between blue and violet.",
      },
      {
        title: "Indigo and contrast",
        body: "Indigo is dark, so it's easy to use for text and buttons. White text on CSS indigo reaches 12.95:1, and on #4000FF 7.89:1, both AAA for normal text. As a text color on white it reads just as well. Dark text on indigo doesn't work.",
      },
      {
        title: "Colors that go with indigo",
        body: "Indigo looks rich with gold and cream, fresh with coral or peach, and calm with silver, soft gray and lavender. In dark interfaces, a deep indigo makes a softer alternative to pure black or navy.",
      },
      {
        title: "Indigo, navy or violet?",
        body: "Navy (#000080) is a dark blue with no purple in it. Violet is lighter and clearly purple. Indigo sits between them. The indigo color meaning page covers what indigo stands for.",
      },
    ],
    faq: [
      { question: "What is the hex code for indigo?", answer: "CSS indigo is #4B0082 (RGB 75, 0, 130). A bluer, spectral indigo is about #4000FF." },
      { question: "Is indigo blue or purple?", answer: "In between. CSS indigo leans purple (hue 275°); the spectral indigo leans blue." },
      { question: "Is white text readable on indigo?", answer: "Yes: 12.95:1 on #4B0082 and 7.89:1 on #4000FF." },
      { question: "What is the difference between indigo and navy?", answer: "Navy is a pure dark blue; indigo has violet in it." },
      { question: "What colors go with indigo?", answer: "Gold, cream, coral, peach, silver, soft gray and lavender." },
    ],
    sources: [
      { title: "Indigo (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Indigo_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  // Has its own layout (components/seo/violet-page.tsx), which holds the section text, so the
  // takeaways and sections stay empty here.
  violet: {
    title: "Violet vs Purple Side by Side, With Hex Codes",
    description:
      "Violet is bluer than purple. See both side by side with hex, RGB and CMYK codes, plus violet vs indigo, lavender and lilac, and why the codes differ.",
    answer:
      "Violet is bluer than purple, and it has its own place in the rainbow. Purple is a mix of red and blue. Violet's hex code is #8000FF (RGB 128, 0, 255) on the color wheel, but CSS uses #EE82EE (RGB 238, 130, 238), a much paler pinkish purple. Purple is #800080.",
    hexVariants: [
      { label: "CSS violet", hex: "#EE82EE", note: "The web's named color: light, pinkish, closer to orchid than to rainbow violet." },
      { label: "Color wheel violet", hex: "#8000FF", note: "The vivid violet of the color wheel; screens use it to stand in for the rainbow's violet." },
      { label: "CSS dark violet", hex: "#9400D3", note: "Written darkviolet in CSS; between the other two." },
    ],
    keyTakeaways: [],
    sections: [],
    faq: [
      { question: "What is the hex code for violet?", answer: "It depends on which violet you mean. CSS violet is #EE82EE, a pale pinkish purple. The deep violet of the color wheel is #8000FF or #7F00FF, which look the same. Some sites give #8F00FF, slightly redder. CSS darkviolet is #9400D3." },
      { question: "What is the RGB and CMYK code for violet?", answer: "CSS violet is rgb(238, 130, 238), about 0, 45, 0, 7 in CMYK. Color wheel violet is rgb(128, 0, 255), about 50, 100, 0, 0. The CMYK values are straight conversions, and the deep violet prints duller than it looks on a screen." },
      { question: "Are violet and purple the same color?", answer: "No, though people often use the words for the same colors. Violet is a spectral color, light of about 380 to 450 nanometers. Purple is a mix of red, blue and violet light and isn't in the rainbow. On screens violet (#8000FF) looks bluer and purple (#800080) redder." },
      { question: "Is violet purple or blue?", answer: "It sits between them and is closer to blue than purple is. On screens, violet #8000FF is blue at full strength with half as much red, while purple #800080 has red and blue in equal parts. In everyday speech violet is often called a kind of purple." },
      { question: "Why is violet in the rainbow and not purple?", answer: "A rainbow spreads sunlight out by wavelength, and violet is the shortest wavelength we can see, about 380 to 450 nanometers. Purple has no wavelength of its own. We see it when red light mixes with blue or violet light, and in a rainbow those sit at opposite ends." },
      { question: "What is the difference between violet and indigo?", answer: "On screens, mostly lightness. CSS indigo (#4B0082) has nearly the same hue as color wheel violet (#8000FF), 275° against 270°, but it's half as light." },
      { question: "Why is CSS violet so light?", answer: "CSS took the name and value from the X11 color list, which defined violet as a light pinkish purple. For the rainbow's violet, use #8000FF." },
      { question: "What text color works on violet?", answer: "Dark text on CSS violet (7.68:1); white text on color wheel violet (6.25:1) or darkviolet (6.56:1)." },
      { question: "What colors go with violet?", answer: "Soft yellow, sage, cream, silver and deep green. Pale yellow gives the strongest contrast; sage and cream keep it calm." },
      { question: "What is the opposite of violet on the color wheel?", answer: "On the painter's wheel, yellow. On the screen color wheel, the opposite of #8000FF is #80FF00, a lime green, and the opposite of CSS violet #EE82EE is #82EE82, a light green." },
    ],
    sources: [
      { title: "Violet (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Violet_(color)" },
      { title: "Shades of violet, Wikipedia", href: "https://en.wikipedia.org/wiki/Shades_of_violet" },
      { title: "Visible spectrum, Wikipedia", href: "https://en.wikipedia.org/wiki/Visible_spectrum" },
      { title: "Lilac (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Lilac_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  magenta: {
    title: "Magenta Hex #FF00FF vs Process Magenta",
    description:
      "Magenta is #FF00FF on screens, the same as CSS fuchsia. Process magenta, the CMYK print ink, is shown as about #FF0090. Compare both, with codes and contrast.",
    answer:
      "Magenta is #FF00FF (RGB 255, 0, 255) on screens: red and blue light at full strength with no green. In CSS, magenta and fuchsia are identical. Process magenta, the M in CMYK printing, is an ink rather than an RGB color; screens approximate it as about #FF0090. Dark text reads better on magenta than white.",
    hexVariants: [
      { label: "Screen magenta (CSS magenta and fuchsia)", hex: "#FF00FF", note: "Red and blue at full strength, no green. Identical to CSS fuchsia." },
      { label: "Process magenta (print ink)", hex: "#FF0090", note: "An approximation: process magenta is an ink, not an RGB color." },
    ],
    dataTable: {
      title: "100% magenta in hex and RGB",
      intro:
        "Run C0 M100 Y0 K0 through the standard CMYK formula and you get #FF00FF, which is also CSS fuchsia. Magenta ink on paper looks deeper and slightly more crimson, so the second row gives its usual screen stand-in.",
      columns: ["CMYK value", "HEX", "RGB", "What it is"],
      rows: [
        { hex: "#FF00FF", cells: ["C0 M100 Y0 K0", "#FF00FF", "rgb(255, 0, 255)", "100% magenta by the formula: screen magenta, the same as CSS fuchsia"] },
        { hex: "#FF0090", cells: ["Process magenta ink", "#FF0090", "rgb(255, 0, 144)", "About how printed 100% magenta looks on a screen"] },
        { hex: "#FF0000", cells: ["C0 M100 Y100 K0", "#FF0000", "rgb(255, 0, 0)", "Magenta with full yellow: pure red"] },
        { hex: "#800080", cells: ["C0 M100 Y0 K50", "#800080", "rgb(128, 0, 128)", "Magenta with half black: CSS purple"] },
      ],
      note: "There is no fixed conversion from ink to screen: printed magenta depends on the paper and the printer's color profile, so treat #FF0090 as a stand-in.",
    },
    keyTakeaways: [
      "Screen magenta is #FF00FF, and CSS fuchsia is exactly the same color.",
      "Process magenta, the M in CMYK, is an ink; on screens it's approximated as about #FF0090.",
      "The name comes from a dye patented in 1859 as fuchsine and renamed after that year's Battle of Magenta.",
      "Near-black text on magenta (5.67:1) beats white text (3.14:1).",
    ],
    sections: [
      {
        title: "Magenta color codes",
        body: "Magenta is #FF00FF in HEX, rgb(255, 0, 255) in RGB, hsl(300, 100%, 50%) in HSL and 0, 100, 0, 0 in CMYK. In CSS, magenta and fuchsia are two names for exactly the same color.",
      },
      {
        title: "Screen magenta vs process magenta",
        body: "On a screen, magenta is made by adding red and blue light. In print, magenta is one of the four process inks (CMYK), and it absorbs green light. The ink can't glow like a screen, so it looks deeper and slightly more crimson; screens show it as about #FF0090. If a design must match in print, specify the ink (C0 M100 Y0 K0) rather than trusting #FF00FF.",
      },
      {
        title: "Where the name comes from",
        body: "The color is named after an aniline dye patented in 1859 by François-Emmanuel Verguin, who first called it fuchsine. It was soon renamed magenta, after the Battle of Magenta in northern Italy that same year. That's why fuchsia and magenta still sit side by side as names.",
      },
      {
        title: "Magenta and contrast",
        body: "White text on magenta measures 3.14:1, enough only for large text. Near-black text reaches 5.67:1 and reads better. As a text color on white, magenta (3.14:1) fails for body copy; use it for large headings and accents, or deepen it for links.",
      },
      {
        title: "Colors that go with magenta",
        body: "Magenta is bold next to black, navy and white, and electric next to teal or lime. To calm it down, pair it with soft gray, cream or blush, and keep magenta to one accent.",
      },
      {
        title: "What magenta means",
        body: "Magenta suggests creativity, confidence and nonconformity. It also isn't in the rainbow: the brain makes it from red and blue light. The magenta color meaning page covers more.",
      },
    ],
    faq: [
      { question: "What is the hex code for magenta?", answer: "Magenta is #FF00FF (RGB 255, 0, 255). CSS fuchsia is the same color. Process magenta is approximated as about #FF0090." },
      { question: "What is 100% magenta in RGB?", answer: "rgb(255, 0, 255), which is #FF00FF. That is what C0 M100 Y0 K0 gives with the standard CMYK formula: red and blue at full strength, no green. Printed 100% magenta ink is deeper, about #FF0090 on screens." },
      { question: "Is magenta the same as fuchsia?", answer: "In CSS, yes: both mean #FF00FF. In paint and fashion, fuchsia is often a slightly pinker shade." },
      { question: "What is process magenta?", answer: "The magenta ink used in CMYK printing. It's an ink rather than an RGB color, and screens show it as roughly #FF0090." },
      { question: "Should I use white or black text on magenta?", answer: "Near-black: 5.67:1 against 3.14:1 for white." },
      { question: "What colors go with magenta?", answer: "Black, navy, white, teal and lime; soft gray or cream to calm it down." },
    ],
    sources: [
      { title: "Magenta, Wikipedia", href: "https://en.wikipedia.org/wiki/Magenta" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  coral: {
    title: "Coral Color Hex #FF7F50: RGB, Shades & Light Coral",
    description:
      "Coral is #FF7F50 in CSS (RGB 255, 127, 80), a pink-orange. Compare light coral #F08080 and coral pink #F88379, with codes, contrast and pairings.",
    answer:
      "Coral is #FF7F50 (RGB 255, 127, 80; CMYK 0, 50, 69, 0), the CSS named color coral: a warm pink-orange that leans orange on screens. Light coral (#F08080) and coral pink (#F88379) are pinker. All three need dark text: near-black on coral reaches 7.12:1, while white text measures only 2.50:1.",
    hexVariants: [
      { label: "CSS coral", hex: "#FF7F50", note: "The web's named color; on screen it reads as a shade of orange." },
      { label: "CSS light coral", hex: "#F08080", note: "Written lightcoral in CSS: softer and pinker." },
      { label: "Coral pink", hex: "#F88379", note: "A pinker coral, first recorded as a color name in 1892." },
    ],
    keyTakeaways: [
      "CSS coral is #FF7F50; light coral is #F08080; coral pink is #F88379.",
      "Coral was first recorded as a color name in English in 1513.",
      "All corals need dark text: white measures only 2.47 to 2.59:1.",
      "Pantone named Living Coral (16-1546) its Color of the Year for 2019.",
    ],
    sections: [
      {
        title: "Coral color codes",
        body: "CSS coral is #FF7F50 in HEX, rgb(255, 127, 80) in RGB, hsl(16, 100%, 66%) in HSL and 0, 50, 69, 0 in CMYK. Its hue of 16° puts it on the orange side of red, which is why web coral looks more orange than many people expect.",
      },
      {
        title: "Which coral do you mean?",
        body: "Coral covers a range from orange to pink. The CSS value, #FF7F50, is the most orange. CSS lightcoral (#F08080) is pinker and softer, and coral pink (#F88379) sits between them. Pantone's Living Coral, its 2019 Color of the Year (16-1546), is another pink-orange. If you want coral to read as pink, choose one of the pinker values.",
      },
      {
        title: "Named after the reef",
        body: "Coral was first recorded as a color name in English in 1513, after the pinkish-red coral used in jewelry and charms. That's why it still feels warm, summery and connected to the sea.",
      },
      {
        title: "Coral and contrast",
        body: "Coral is light enough that white text fails: 2.50:1 on CSS coral, 2.59:1 on light coral and 2.47:1 on coral pink. Use near-black text instead (7.12:1 on #FF7F50). For a coral button with white text, deepen it considerably and check that the label reaches 4.5:1.",
      },
      {
        title: "Colors that go with coral",
        body: "Navy and coral is a classic nautical pairing, and turquoise and coral feel tropical. Mint, white, sand and gold also work. Keep coral to accents and buttons in interfaces; large coral areas get loud quickly.",
      },
      {
        title: "Coral, salmon or peach?",
        body: "Coral is the most saturated of the three. Salmon is lighter and pinker, and peach is paler and more beige. The coral color meaning page covers what coral stands for.",
      },
    ],
    faq: [
      { question: "What is the hex code for coral?", answer: "CSS coral is #FF7F50 (RGB 255, 127, 80). Light coral is #F08080 and coral pink is #F88379." },
      { question: "Is coral pink or orange?", answer: "A pink-orange. Web coral leans orange (hue 16°); light coral and coral pink lean pinker." },
      { question: "Can I use white text on coral?", answer: "Not at normal sizes: 2.50:1. Near-black text reaches 7.12:1." },
      { question: "Was coral a Pantone Color of the Year?", answer: "Yes. Pantone named Living Coral (16-1546) its Color of the Year for 2019." },
      { question: "What colors go with coral?", answer: "Navy, turquoise, mint, white, sand and gold." },
    ],
    sources: [
      { title: "Coral (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Coral_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  beige: {
    title: "Beige Color Hex #F5F5DC: RGB, CMYK & Warmer Beiges",
    description:
      "Beige is #F5F5DC in CSS (RGB 245, 245, 220), a pale, slightly yellow neutral. Compare desert sand and French beige, with codes, contrast and pairings.",
    answer:
      "Beige is #F5F5DC (RGB 245, 245, 220; CMYK 0, 0, 10, 4), the CSS named color beige: a very pale, slightly yellow neutral. Many beiges used in fashion and interiors are warmer and deeper, like desert sand (#EDC9AF) or French beige (#A67B5B). CSS beige is a background color; dark text on it reads very well (16.1:1).",
    hexVariants: [
      { label: "CSS beige", hex: "#F5F5DC", note: "The web's named color: pale, slightly yellow, close to cream." },
      { label: "Desert sand", hex: "#EDC9AF", note: "A warmer, pinkish beige, closer to what many people picture." },
      { label: "French beige", hex: "#A67B5B", note: "A deep, warm beige-brown." },
    ],
    keyTakeaways: [
      "CSS beige is #F5F5DC; warmer beiges include desert sand #EDC9AF and French beige #A67B5B.",
      "Beige comes from the French word for natural wool, neither bleached nor dyed.",
      "It was first recorded as a color name in English in 1887.",
      "CSS beige is almost white on screen (1.11:1 against white); use it for backgrounds with dark text.",
    ],
    sections: [
      {
        title: "Beige color codes",
        body: "CSS beige is #F5F5DC in HEX, rgb(245, 245, 220) in RGB, hsl(60, 56%, 91%) in HSL and 0, 0, 10, 4 in CMYK. Its red and green channels are equal, so its slight tint is yellow, not orange or pink.",
      },
      {
        title: "Why CSS beige looks so pale",
        body: "The X11 and CSS beige is a very light, slightly yellow tint, close to cream. The beige of trench coats, linen and living rooms is usually warmer and deeper: desert sand (#EDC9AF) has a pinkish warmth, and French beige (#A67B5B) is a deep beige-brown. For a beige that reads as beige rather than off-white, use a warmer value.",
      },
      {
        title: "Where the name comes from",
        body: "Beige originally meant natural wool that had been neither bleached nor dyed. It came into use as a color name in France around 1855–1860 and in English by 1887.",
      },
      {
        title: "Beige and contrast",
        body: "CSS beige is almost white: 1.11:1 against white, so a beige panel on a white page needs a border or a slightly darker edge. Near-black text on it reaches 16.1:1. French beige (#A67B5B) is deeper but still only 3.75:1 against white, so it's an accent, not a text color.",
      },
      {
        title: "Colors that go with beige",
        body: "Beige works with white, navy, olive, sage, terracotta and black. One deep accent keeps a beige room or brand from looking flat; navy or olive are the safest choices.",
      },
      {
        title: "Beige, tan, cream or ivory?",
        body: "Tan (#D2B48C) is darker and browner. Cream is paler and more yellow. Ivory (#FFFFF0) is whiter than all of them. The beige color meaning page covers what beige stands for.",
      },
    ],
    faq: [
      { question: "What is the hex code for beige?", answer: "CSS beige is #F5F5DC (RGB 245, 245, 220). Warmer beiges include desert sand #EDC9AF and French beige #A67B5B." },
      { question: "Why does CSS beige look almost white?", answer: "The X11 and CSS value is a very pale, slightly yellow tint. Beiges in fashion and interiors are usually warmer and deeper." },
      { question: "Is beige warm or cool?", answer: "Usually warm. CSS beige has a slight yellow tint; desert sand and French beige are warmer still." },
      { question: "Where does the word beige come from?", answer: "From French, for natural wool that was neither bleached nor dyed. It's been an English color name since 1887." },
      { question: "What colors go with beige?", answer: "White, navy, olive, sage, terracotta and black." },
    ],
    sources: [
      { title: "Beige, Wikipedia", href: "https://en.wikipedia.org/wiki/Beige" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  olive: {
    title: "Olive Color Hex #808000 vs Olive Drab #6B8E23",
    description:
      "Olive is #808000 in CSS, olive drab is #6B8E23 and dark olive green is #556B2F. Compare all three, with RGB, CMYK, contrast and pairings.",
    answer:
      "Olive is #808000 (RGB 128, 128, 0; CMYK 0, 0, 100, 50) in CSS: yellow at half brightness, a muted yellow-green. CSS olivedrab (#6B8E23) is greener, and darkolivegreen (#556B2F) deeper. Olive sits awkwardly for text: 4.20:1 on white and 5.01:1 with black text, so check contrast or go darker.",
    hexVariants: [
      { label: "CSS olive", hex: "#808000", note: "One of HTML's original 16 colors: yellow at half strength." },
      { label: "CSS olive drab", hex: "#6B8E23", note: "Written olivedrab in CSS; named after the military color, first recorded in 1892." },
      { label: "CSS dark olive green", hex: "#556B2F", note: "Written darkolivegreen in CSS; deeper and more muted." },
    ],
    keyTakeaways: [
      "CSS olive is #808000; olivedrab is #6B8E23; darkolivegreen is #556B2F.",
      "Olive measures 4.20:1 on white, just under AA for body text; darkolivegreen reaches 5.95:1.",
      "The U.S. Army used several numbered olive drab shades, so there's no single 'army green'.",
      "Olive pairs well with cream, terracotta, mustard and rust.",
    ],
    sections: [
      {
        title: "Olive color codes",
        body: "CSS olive is #808000 in HEX, rgb(128, 128, 0) in RGB, hsl(60, 100%, 25%) in HSL and 0, 0, 100, 50 in CMYK. With red and green equal and no blue, it's technically a dark yellow, which our eyes read as a yellow-green.",
      },
      {
        title: "Olive, olive drab and dark olive green",
        body: "CSS has three olives. olive (#808000) is the yellowest. olivedrab (#6B8E23) is greener and was first recorded as a color name in 1892. darkolivegreen (#556B2F) is the deepest and most muted. Real military olive drab varied: the U.S. Army used several numbered shades, such as OD #3, OD #7 and OG-107, so there's no single official 'army green' hex.",
      },
      {
        title: "Named after the fruit",
        body: "Olive takes its name from the green of unripe olives and olive leaves, and carries the old symbolism of the olive branch: peace and reconciliation. The olive color meaning page covers that history.",
      },
      {
        title: "Olive and contrast",
        body: "Olive is a mid-tone, which makes it tricky: white text on it measures 4.20:1 and black text 5.01:1, so neither is comfortable at small sizes. olivedrab is similar (3.81:1 with white). For olive buttons with white labels or olive text on white, use darkolivegreen (#556B2F, 5.95:1) or darker.",
      },
      {
        title: "Colors that go with olive",
        body: "Olive and terracotta is a classic earthy pairing. Cream, mustard, rust and camel keep it warm; navy and blush make it more modern. Olive works well in outdoor, food and sustainable brands.",
      },
      {
        title: "Olive, sage or khaki?",
        body: "Sage is grayer, lighter and cooler. Khaki is lighter still, close to sand. Olive is the darkest and most yellow of the three.",
      },
    ],
    faq: [
      { question: "What is the hex code for olive?", answer: "CSS olive is #808000 (RGB 128, 128, 0). Olive drab is #6B8E23 and dark olive green is #556B2F." },
      { question: "What is the difference between olive and olive drab?", answer: "Olive (#808000) is a yellowish green; olive drab (#6B8E23) is greener and named after the military color." },
      { question: "What is the army green hex code?", answer: "There isn't a single one: the U.S. Army used several olive drab shades. CSS olivedrab (#6B8E23) is the common web stand-in." },
      { question: "Can I use white text on olive?", answer: "Only for large text: 4.20:1. Use darkolivegreen (#556B2F, 5.95:1) or darker for buttons." },
      { question: "What colors go with olive?", answer: "Cream, terracotta, mustard, rust, camel, navy and blush." },
    ],
    sources: [
      { title: "Olive (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Olive_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  // Base hues, codes first (2026-11-17). Search Console demand: yellow about 60 different
  // "yellow hex / rgb / hue / code" queries; red "#ff0000 meaning", "ff0000", "0xff0000",
  // "ffff0000", "pantone ff0000"; white "white rgb/hex", "#fff", off-white codes; blue "0000ff",
  // "blue values", "professional blue". The meaning, history and culture live on
  // /color-meanings/<name>. Contrast figures use the same rounding as the variant cards
  // (lib/accessibility.ts). Each page also carries numbers only HueFlow has: the palette library,
  // Tailwind steps checked for contrast, and the Machado color-blind simulator.
  yellow: {
    title: "Yellow Color Code: Hex #FFFF00, RGB 255, 255, 0",
    description:
      "Yellow is #FFFF00 in hex and RGB 255, 255, 0. Its HSL, HSV, CMYK, decimal and binary values, Munsell, NCS and Pantone yellows, and yellows that pass contrast.",
    answer:
      "Pure yellow is #FFFF00 in hex (#FF0 for short) and RGB 255, 255, 0: red and green light at full strength, no blue. In HSL it's 60°, 100%, 50%, in HSV 60°, 100%, 100%, and in print CMYK 0, 0, 100, 0. It's the lightest pure hue a screen can show, so yellow text on white is unreadable (1.07:1). Put dark text on yellow instead.",
    hexVariants: [
      { label: "Web yellow", hex: "#FFFF00", note: "The CSS named color yellow and the screen's own yellow: red and green light at full strength." },
      { label: "Munsell yellow", hex: "#FFDB00", note: "An sRGB stand-in for yellow in the Munsell color system, a touch warmer, toward gold." },
      { label: "NCS yellow", hex: "#FFD300", note: "The sRGB approximation of NCS 0580-Y, the pure yellow of the Natural Color System." },
      { label: "Pantone yellow", hex: "#FEDF00", note: "The screen value given for Pantone's yellow (TPX). For print, Pantone's own swatch is the reference." },
    ],
    dataTable: {
      title: "100% yellow in hex and RGB",
      intro:
        "By the standard CMYK formula, C0 M0 Y100 K0 is #FFFF00. Process yellow ink leans slightly warm, toward gold, so screens usually show it as #FFEF00 instead.",
      columns: ["CMYK value", "HEX", "RGB", "What it is"],
      rows: [
        { hex: "#FFFF00", cells: ["C0 M0 Y100 K0", "#FFFF00", "rgb(255, 255, 0)", "100% yellow by the formula: the screen's pure yellow"] },
        { hex: "#FFEF00", cells: ["Process yellow ink", "#FFEF00", "rgb(255, 239, 0)", "About how printed 100% yellow looks on a screen"] },
        { hex: "#FF8000", cells: ["C0 M50 Y100 K0", "#FF8000", "rgb(255, 128, 0)", "Yellow with half magenta: orange"] },
        { hex: "#808000", cells: ["C0 M0 Y100 K50", "#808000", "rgb(128, 128, 0)", "Yellow with half black: CSS olive"] },
      ],
      note: "Treat #FFEF00 as a stand-in: how printed yellow looks depends on the paper and the printer's color profile.",
    },
    keyTakeaways: [
      "Yellow is #FFFF00, RGB 255, 255, 0, HSL 60°, 100%, 50%, HSV 60°, 100%, 100% and CMYK 0, 0, 100, 0.",
      "Its hue number is 60°, halfway between red (0°) and green (120°).",
      "#FFFF00 on white is 1.07:1. For yellow-toned text, go as dark as Tailwind's yellow-700 (#A16207, 4.92:1).",
      "Yellow keeps its look for red-green color-blind users, which helps it work as a warning color.",
    ],
    sections: [
      {
        title: "Yellow color codes",
        body: "Pure yellow is #FFFF00 in HEX, or #FF0 for short. In RGB it's rgb(255, 255, 0), or rgb(100%, 100%, 0%). In HSL it's hsl(60, 100%, 50%), and in HSV (also called HSB) it's 60°, 100%, 100%. The CMYK conversion is 0, 0, 100, 0: no cyan, magenta or black, only yellow ink. As a single number, #FFFF00 is 16776960 in decimal and 11111111 11111111 00000000 in binary, one byte each for red, green and blue. In CSS and HTML the keyword yellow gives exactly #FFFF00.",
      },
      {
        title: "What hue number is yellow?",
        body: "On the screen color wheel yellow sits at 60°, halfway between red at 0° and green at 120°. A screen has no yellow pixels at all; it lights the red and green parts of each pixel at full strength and your eye does the rest. Yellow light in a rainbow is roughly 575 to 585 nanometers. In light, yellow's opposite is blue (#0000FF), and the two together make white. On the painter's red-yellow-blue wheel, yellow is a primary and its opposite is purple.",
      },
      {
        title: "Which yellow? Web, Munsell, NCS and Pantone",
        body: "#FFFF00 is a screen value: as much red and green as a display can give. Paint and print systems define their pure yellow differently, and their yellows convert to warmer screen values that lean slightly toward orange: Munsell yellow comes out near #FFDB00, the Natural Color System's yellow (NCS 0580-Y) near #FFD300, and Pantone's yellow near #FEDF00. Put them side by side and #FFFF00 looks cooler and a little greener. If you're matching a printed brand yellow, start from the brand's Pantone or CMYK spec, not from #FFFF00.",
      },
      {
        title: "Yellow in code, wiring and words",
        body: "Not every platform agrees on yellow. In the Unity game engine, Color.yellow is RGBA(1, 0.92, 0.016, 1), about #FFEB04, and Unity's own documentation admits it isn't a fully saturated yellow; use new Color(1, 1, 0) for #FFFF00. In electronics, the IEC 60757 color code abbreviates yellow as YE, and in CMYK it's simply Y. In science words the Greek prefix xantho- means yellow, as in xanthophyll, the yellow pigment in leaves. The English word goes back to Old English geolu, which shares an Indo-European root with gold and yell.",
      },
      {
        title: "Getting yellow past a contrast check",
        body: "Yellow is the lightest pure hue, so it works behind dark text and fails as text on white. #FFFF00 on white measures 1.07:1, and even Tailwind's yellow-500 (#EAB308) only reaches 1.92:1. We checked every step of Tailwind's yellow scale: yellow-700 (#A16207, 4.92:1) is the first one dark enough for text on white, and by then it reads as mustard rather than yellow. Turn it around and yellow is easy: black text on yellow reaches 19.56:1, navy (#000080) 14.91:1.",
      },
      {
        title: "Yellow buttons and dark mode",
        body: "On a dark background yellow is easy to read: #FFFF00 on #121212 measures 17.45:1. Pure yellow can glow uncomfortably against black, though, so many dark themes use a warmer yellow such as Tailwind's yellow-400 (#FACC15, 12.23:1). For a yellow button, use dark text: #111111 on #FACC15 is 12.33:1, while white text on the same button is only 1.53:1. Yellow has one more advantage: our deuteranopia simulator barely changes it (#FFFF00 becomes #FFFA31), so a yellow warning still looks yellow to most color-blind users.",
      },
      {
        title: "Shades of yellow and their codes",
        body: "For backgrounds and highlights: light yellow #FFFFE0, cream #FFFFCC and lemon chiffon #FFFACD. Warmer and deeper: gold #FFD700, goldenrod #DAA520 and dark goldenrod #B8860B. Toward green: yellow-green #9ACD32 and chartreuse #7FFF00. All of these except cream are CSS named colors. In our palette library, 51 of the 240 palettes use at least one yellow, but only 11 use two or more, so yellow mostly plays the accent.",
      },
    ],
    faq: [
      { question: "What is the hex code for yellow?", answer: "#FFFF00, or #FF0 for short. It's also the CSS named color yellow." },
      { question: "What is yellow in RGB?", answer: "rgb(255, 255, 0): red and green at full strength, no blue. As percentages, rgb(100%, 100%, 0%)." },
      { question: "What is 100% yellow in RGB?", answer: "rgb(255, 255, 0), or #FFFF00. That is what C0 M0 Y100 K0 gives with the standard CMYK formula. Printed process yellow is a little warmer, and screens show it as about #FFEF00." },
      { question: "What is the hue number of yellow?", answer: "60° on the HSL and HSV color wheel, halfway between red (0°) and green (120°)." },
      { question: "What is yellow in HSL, HSV and CMYK?", answer: "HSL 60°, 100%, 50%; HSV (HSB) 60°, 100%, 100%; CMYK 0, 0, 100, 0." },
      { question: "What is yellow in binary and decimal?", answer: "#FFFF00 is 11111111 11111111 00000000 in binary (one byte each for red, green and blue) and 16776960 in decimal." },
      { question: "What is the abbreviation for yellow?", answer: "Y in CMYK, and YE in the IEC 60757 color code for wires and electronic parts. As a word prefix, xantho- means yellow." },
      { question: "What is Color.yellow in Unity?", answer: "RGBA(1, 0.92, 0.016, 1), about #FFEB04, a little warmer than pure yellow. For #FFFF00, use new Color(1, 1, 0)." },
    ],
    sources: [
      { title: "Yellow, Wikipedia", href: "https://en.wikipedia.org/wiki/Yellow" },
      { title: "Shades of yellow, Wikipedia", href: "https://en.wikipedia.org/wiki/Shades_of_yellow" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
      { title: "Color.yellow, Unity Scripting API", href: "https://docs.unity.com/en-us/engine/current/script-reference/unityengine/color/yellow" },
      { title: "Electronic color code (IEC 60757 codes), Wikipedia", href: "https://en.wikipedia.org/wiki/Electronic_color_code" },
    ],
  },
  red: {
    title: "#FF0000 Meaning: Red Color Code, RGB & Pantone",
    description:
      "#FF0000 is pure red, RGB 255, 0, 0. What each digit means, 0xFF0000 and FFFF0000 in code, Pantone and NCS reds, a red scale from #330000 to #FFCCCC, and contrast.",
    answer:
      "#FF0000 is the hex code for pure red. Read it in pairs: FF means red at its maximum (255), and the two 00 pairs mean no green and no blue. So it's RGB 255, 0, 0, HSL 0°, 100%, 50% and CMYK 0, 100, 100, 0, and in CSS it's the named color red. On white it measures about 4:1, below the 4.5:1 body text needs, so for red text use a deeper red such as #DC2626.",
    hexVariants: [
      { label: "Web red", hex: "#FF0000", note: "The CSS named color red: the red channel at full strength, green and blue off." },
      { label: "Pantone red", hex: "#ED2839", note: "The screen value given for Pantone's red in its Textile Paper eXtended list (TPX 032M)." },
      { label: "NCS red", hex: "#C40234", note: "The sRGB approximation of NCS S 1080-R, the Natural Color System's pure red: deeper and slightly bluer." },
      { label: "Pigment red", hex: "#ED1B24", note: "Red printed with CMYK inks (magenta plus yellow), converted to a screen value." },
    ],
    keyTakeaways: [
      "#FF0000 means full red (FF = 255), no green (00) and no blue (00): RGB 255, 0, 0.",
      "On Android red is 0xFFFF0000, because the first FF is the alpha. 0xFF000000 there is black.",
      "No Pantone ink equals #FF0000. Pantone's red converts to about #ED2839.",
    ],
    sections: [
      {
        title: "What #FF0000 means",
        body: "A hex color code is three pairs of hexadecimal digits, one pair each for red, green and blue, running from 00 (0) to FF (255). #FF0000 reads as FF red, 00 green, 00 blue: the red part of every pixel at full strength and the other two switched off. That's the purest, most saturated red a standard screen can show. Written other ways, it's rgb(255, 0, 0), HSL 0°, 100%, 50%, HSV 0°, 100%, 100%, CMYK 0, 100, 100, 0, and 16711680 as a decimal number. In CSS, red, #FF0000 and #F00 are all the same color.",
      },
      {
        title: "0xFF0000, FFFF0000 and the alpha trap",
        body: "Programmers often write the same value as 0xFF0000. Once transparency comes in, the order of the digits matters, and platforms disagree. CSS puts alpha last (#RRGGBBAA), so #FF0000FF is fully opaque red and #FF000000 is red at zero opacity, in other words invisible. Android packs colors as ARGB with alpha first: its Color.RED is 0xFFFF0000, and 0xFF000000 means opaque black. If a red turns black or vanishes after you copy a code from one platform to another, this is almost always why.",
      },
      {
        title: "Which red? Web, Pantone, NCS and print",
        body: "#FF0000 is a screen red, made of light. Print and paint systems define red their own way, and their reds convert to slightly different screen values: Pantone's red (TPX 032M) comes out near #ED2839, the Natural Color System's pure red (NCS S 1080-R) near a deeper #C40234, and red printed with CMYK inks near #ED1B24. No Pantone ink matches #FF0000 exactly, because a screen can show a more intense red than ink on paper can. For a brand red, start from the brand's Pantone or CMYK spec and its official screen value.",
      },
      {
        title: "Shades and tints of red",
        body: "Keep the hue at 0° and saturation at 100%, move only the lightness, and you get a clean red scale: #330000 (10%), #660000 (20%), #990000 (30%), #CC0000 (40%), #FF0000 (50%), #FF3333 (60%), #FF6666 (70%), #FF9999 (80%) and #FFCCCC (90%). The darker steps are shades and the lighter ones tints. Named reds sit around this scale: dark red #8B0000, firebrick #B22222, crimson #DC143C, fire engine red #CE2029 and tomato #FF6347.",
      },
      {
        title: "Red text, red buttons, dark mode",
        body: "Pure red is a mid-tone, which makes it awkward for text in both directions. #FF0000 on white measures 3.998:1, which rounds to 4:1, below the 4.5:1 WCAG asks for body text, and white text on red is the same. Black on red does better at 5.25:1. In Tailwind's red scale, red-600 (#DC2626, 4.83:1) is the first step that passes as text on white, and #CC0000 reaches 5.89:1. In dark mode, #FF0000 on #121212 is 4.69:1 but harsh on the eyes; a softer red such as #F87171 reaches 6.77:1.",
      },
      {
        title: "How #FF0000 looks to color-blind users",
        body: "Red means error almost everywhere, and that's exactly where it fails some people. Run #FF0000 through our deuteranopia simulator and it comes out as #A39000, an olive yellow. Tailwind's red-600 and green-600, a very common error and success pair, end up as #8F801B and #958951, only 1.13:1 apart. So give every red message an icon or a word as well.",
      },
    ],
    faq: [
      { question: "What does #FF0000 mean?", answer: "It's pure red in hex: FF red (255), 00 green, 00 blue. That's RGB 255, 0, 0, the CSS color red." },
      { question: "What color is #FF0000?", answer: "Pure red, the most saturated red a standard screen can show. Its CSS color name is red." },
      { question: "What is the Pantone for #FF0000?", answer: "There's no exact match. Pantone's red (TPX 032M) converts to about #ED2839; a screen can show a purer red than ink." },
      { question: "What is 0xFFFF0000?", answer: "Opaque red in ARGB order, as Android uses it: FF alpha, then FF red, 00 green, 00 blue. CSS puts alpha last instead: #FF0000FF." },
      { question: "Is #FF0000 accessible on white?", answer: "Not for body text: it's about 4:1, below the 4.5:1 WCAG asks for. Use #DC2626 (4.83:1) or #CC0000 (5.89:1) for red text." },
      { question: "What are other red hex codes?", answer: "Dark red #8B0000, firebrick #B22222, crimson #DC143C, fire engine red #CE2029 and tomato #FF6347." },
    ],
    sources: [
      { title: "Red, Wikipedia", href: "https://en.wikipedia.org/wiki/Red" },
      { title: "Shades of red, Wikipedia", href: "https://en.wikipedia.org/wiki/Shades_of_red" },
      { title: "CSS Color Module Level 4: hex notation and named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#hex-notation" },
      { title: "android.graphics.Color, Android Developers", href: "https://developer.android.com/reference/android/graphics/Color" },
    ],
  },
  white: {
    title: "White Color Code: Hex #FFFFFF, RGB 255, 255, 255",
    description:
      "White is #FFFFFF (#FFF) and RGB 255, 255, 255. Its HSL, HSV and CMYK values, off-white codes like white smoke, snow and ivory, and white in dark mode and print.",
    answer:
      "White is #FFFFFF in hex, or #FFF for short, and RGB 255, 255, 255: red, green and blue light all at full strength. In HSL it's 0°, 0%, 100%, in HSV 0°, 0%, 100%, and in CMYK 0, 0, 0, 0, which in print simply means no ink. For a softer white on big areas, many designers reach for an off-white such as white smoke #F5F5F5 or snow #FFFAFA.",
    hexVariants: [
      { label: "White", hex: "#FFFFFF", note: "Pure white, every channel at 255. The CSS named color white." },
      { label: "White smoke", hex: "#F5F5F5", note: "A neutral, very light gray-white, popular for page backgrounds and cards." },
      { label: "Snow", hex: "#FFFAFA", note: "A white with the faintest hint of pink, slightly warmer than pure white." },
      { label: "Ivory", hex: "#FFFFF0", note: "A warm off-white with a faint yellow tint." },
    ],
    keyTakeaways: [
      "White is #FFFFFF (#FFF), RGB 255, 255, 255, HSL 0°, 0%, 100% and CMYK 0, 0, 0, 0.",
      "On a screen white is red, green and blue light at full strength; in print it's the paper, with no ink.",
      "White is in 141 of the 240 palettes in HueFlow's library, more than any other color.",
      "Black on white is 21:1, the highest contrast there is.",
    ],
    sections: [
      {
        title: "White color codes",
        body: "Pure white is #FFFFFF in HEX, #FFF in shorthand, and rgb(255, 255, 255) in RGB. In HSL it's hsl(0, 0%, 100%) and in HSV 0°, 0%, 100%: no saturation and full lightness, so the hue value doesn't matter at all. In CMYK it's 0, 0, 0, 0. As a single number it's 16777215, the largest 24-bit color value. In CSS, white, #FFF, #FFFFFF and rgb(255, 255, 255) all give the same color; #FFFFFFFF and #FFFF add an explicit full opacity, and Android's Color.WHITE is 0xFFFFFFFF.",
      },
      {
        title: "What #FFFFFF means",
        body: "Each pair of digits in a hex code is one channel, from 00 to FF (0 to 255). #FFFFFF is FF red, FF green and FF blue: every part of the pixel at full brightness. Red, green and blue light at full strength add up to white, the same reason white light contains every color. #FFF is the 3-digit shorthand, where each digit is doubled, so #FFF expands to #FFFFFF.",
      },
      {
        title: "Off-white color codes",
        body: "Pure white can look cold or glaring across a whole page, so many designs use an off-white instead. CSS has a surprising number built in: white smoke #F5F5F5 (neutral), ghost white #F8F8FF (cool, faintly blue), snow #FFFAFA (faintly pink), floral white #FFFAF0 and ivory #FFFFF0 (warm), seashell #FFF5EE, old lace #FDF5E6, linen #FAF0E6 and antique white #FAEBD7 (warmer, toward beige), and mint cream #F5FFFA and honeydew #F0FFF0 (faintly green). Outside CSS, cream is usually given as #FFFDD0 and eggshell as #F0EAD6.",
      },
      {
        title: "Why almost every palette has a white",
        body: "In HueFlow's palette library, 141 of the 240 palettes include a white or near-white, about 59%, far more than any hue. Most palettes need one light neutral for backgrounds and space, and white is usually it. On a white page, near-black text reads best: #111111 reaches 18.88:1 and #333333 12.63:1. To lift a card off a white page, #F5F5F5 is enough, though at 1.09:1 against white it needs a border or shadow if the edge matters; dark text on it still reaches 17.32:1.",
      },
      {
        title: "White in dark mode and on colors",
        body: "In dark mode, pure white text on #121212 is 18.73:1, which can glare across long paragraphs, so many themes use a light gray such as #E0E0E0 (14.19:1). White text works on dark and mid-dark colors: on navy it reaches 16.01:1, on Tailwind's blue-600 (#2563EB) 5.17:1. It fails on light ones: white on yellow is 1.07:1, and on mid gray #808080 only 3.95:1. For white body text to pass 4.5:1, the background needs to be at least as dark as gray #767676.",
      },
      {
        title: "White in print",
        body: "In print, white usually isn't an ink. CMYK 0, 0, 0, 0 means no ink at all, so the white you see is the paper, and the same #FFFFFF design looks bright on coated paper and warmer on recycled stock. For white on colored or clear materials, printers add a separate opaque white ink. That's also why hunting for a Pantone that equals #FFFFFF doesn't get far: on paper, white depends on the paper.",
      },
    ],
    faq: [
      { question: "What is the hex code for white?", answer: "#FFFFFF, or #FFF for short. It's the CSS named color white." },
      { question: "What is white in RGB?", answer: "rgb(255, 255, 255): red, green and blue all at full strength." },
      { question: "Is #FFF the same as #FFFFFF?", answer: "Yes. In 3-digit shorthand each digit is doubled, so #FFF expands to #FFFFFF." },
      { question: "What is the hex code for off-white?", answer: "There isn't a single one. Popular choices are white smoke #F5F5F5, snow #FFFAFA, ivory #FFFFF0 and floral white #FFFAF0; eggshell is about #F0EAD6." },
      { question: "What is the white smoke color code?", answer: "#F5F5F5, RGB 245, 245, 245: a neutral, very light gray-white and a CSS named color." },
    ],
    sources: [
      { title: "White, Wikipedia", href: "https://en.wikipedia.org/wiki/White" },
      { title: "Shades of white, Wikipedia", href: "https://en.wikipedia.org/wiki/Shades_of_white" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
      { title: "android.graphics.Color, Android Developers", href: "https://developer.android.com/reference/android/graphics/Color" },
    ],
  },
  blue: {
    title: "Blue Color Code: Hex #0000FF, RGB 0, 0, 255",
    description:
      "Blue is #0000FF in hex and RGB 0, 0, 255. Its HSL, HSV and CMYK values, Pantone and NCS blues, a blue value scale from #000033 to #CCCCFF, and blues for UI text.",
    answer:
      "Pure blue is #0000FF in hex (#00F for short) and RGB 0, 0, 255: only the blue part of each pixel lit. In HSL it's 240°, 100%, 50%, in HSV 240°, 100%, 100%, and in CMYK 100, 100, 0, 0. It's the darkest of the three screen primaries, so it reads well as text on white (8.59:1) and almost disappears on black (2.44:1).",
    hexVariants: [
      { label: "Web blue", hex: "#0000FF", note: "The CSS named color blue: the blue channel at full strength, red and green off." },
      { label: "Pantone blue", hex: "#0018A8", note: "The screen value given for Pantone's Blue in its Textile Paper eXtended (TPX) list: deep and dark." },
      { label: "NCS blue", hex: "#0087BD", note: "The sRGB approximation of NCS 2060-B, the Natural Color System's pure blue: much lighter, toward cyan." },
      { label: "Pigment blue", hex: "#333399", note: "Blue printed with CMYK inks (cyan plus magenta), converted to a screen value: a muted, dusky blue." },
    ],
    keyTakeaways: [
      "Blue is #0000FF, RGB 0, 0, 255, HSL 240°, 100%, 50% and CMYK 100, 100, 0, 0.",
      "Print and paint blues differ: Pantone blue is about #0018A8, NCS blue #0087BD, CMYK pigment blue #333399.",
      "In dark mode pure blue fails (2.18:1 on #121212); Tailwind's blue-500 (#3B82F6) is the darkest step that still passes.",
    ],
    sections: [
      {
        title: "Blue color codes",
        body: "Pure blue is #0000FF in HEX, or #00F for short. In RGB it's rgb(0, 0, 255), in HSL hsl(240, 100%, 50%) and in HSV 240°, 100%, 100%. The CMYK conversion is 100, 100, 0, 0: full cyan and magenta ink. As a single number it's just 255, because the red and green bytes are zero. In CSS, blue, #00F, #0000FF and rgb(0, 0, 255) are the same color, and Android's Color.BLUE is 0xFF0000FF, alpha first.",
      },
      {
        title: "Where blue sits on the color wheel",
        body: "Blue is at 240° on the screen color wheel, a third of the way round from both red (0°) and green (120°). Its opposite there is yellow (#FFFF00): blue and yellow light together make white. On the painter's red-yellow-blue wheel, blue is a primary and its complement is orange, which is the pairing designers usually mean by blue and orange. Blue light in the rainbow runs from roughly 450 to 495 nanometers.",
      },
      {
        title: "Which blue? Web, Pantone, NCS and print",
        body: "#0000FF is a screen blue, made of light, and other systems pick their blue very differently. Pantone's Blue converts to about #0018A8, a deep, dark blue. The Natural Color System's pure blue (NCS 2060-B) comes out near #0087BD, much lighter and leaning toward cyan. Blue printed with CMYK inks, cyan plus magenta, converts to a muted #333399. Ink can't reach the intensity of #0000FF, so a screen blue nearly always looks duller in print; for a brand blue, start from the Pantone or CMYK spec.",
      },
      {
        title: "Blue value scale",
        body: "Keep the hue at 240° and saturation at 100%, change only the lightness, and you get a clean blue value scale: #000033 (10%), #000066 (20%), #000099 (30%), #0000CC (40%), #0000FF (50%), #3333FF (60%), #6666FF (70%), #9999FF (80%) and #CCCCFF (90%). Steps darker than #0000FF are shades, lighter ones tints. Familiar named blues sit around this scale: navy #000080, medium blue #0000CD, royal blue #4169E1, dodger blue #1E90FF and sky blue #87CEEB.",
      },
      {
        title: "A professional blue for links and buttons",
        body: "Blue is the classic link color, and one of the few pure hues that works as text on white: #0000FF measures 8.59:1, and white text on blue the same. Most modern interfaces tone it down, though. In Tailwind's blue scale, blue-600 (#2563EB, 5.17:1) is the first step that passes as text on white, and blue-700 (#1D4ED8, 6.70:1) looks calmer still. If you want blue to look serious and established, go darker: navy (#000080) reaches 16.01:1.",
      },
      {
        title: "Blue in dark mode, and for color-blind users",
        body: "On dark backgrounds pure blue fails: #0000FF on #121212 is only 2.18:1, because blue is the darkest screen primary. We checked Tailwind's whole blue scale on #121212, and blue-500 (#3B82F6, 5.09:1) is the darkest step that still passes; #60A5FA reaches 7.37:1. The good news is color blindness: our deuteranopia simulator turns #0000FF into #003DFB, still clearly blue, which makes blue one of the safest colors for links and focus rings. Blue is also in 70 of the 240 palettes in our palette library, second only to orange.",
      },
    ],
    faq: [
      { question: "What is the hex code for blue?", answer: "#0000FF, or #00F for short. It's the CSS named color blue." },
      { question: "What is blue in RGB?", answer: "rgb(0, 0, 255): blue at full strength, no red or green." },
      { question: "What color is #0000FF?", answer: "Pure blue, the CSS named color blue. The code reads 00 red, 00 green, FF blue: only the blue channel, at its maximum (255)." },
      { question: "What is the Pantone for blue?", answer: "Pantone's Blue converts to about #0018A8 on screens. No ink matches #0000FF exactly." },
      { question: "What is a professional blue color code?", answer: "Darker, calmer blues read as the most professional: navy #000080, or Tailwind's #1D4ED8 and #1E3A8A. Pure #0000FF looks loud." },
      { question: "Is #0000FF accessible?", answer: "On white, yes: 8.59:1. On dark backgrounds, no: 2.18:1 on #121212. Use a lighter blue such as #60A5FA in dark mode." },
    ],
    sources: [
      { title: "Blue, Wikipedia", href: "https://en.wikipedia.org/wiki/Blue" },
      { title: "Shades of blue, Wikipedia", href: "https://en.wikipedia.org/wiki/Shades_of_blue" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
      { title: "android.graphics.Color, Android Developers", href: "https://developer.android.com/reference/android/graphics/Color" },
    ],
  },
  // "What color is X?" batch (2026-11-18). Search Console, 16 months: 73 queries for these nine
  // names ("bisque color", "what color is camel", "hot pink meaning", "what is dodger blue",
  // "wheat hex code", "teal azure color", "medical teal color"...). Except for teal, Google sent
  // them to the noindexed /color-meanings/<name> templates, so those now redirect here (see
  // color-redirects.ts) and each page answers the "what color is it" and meaning questions too.
  // ΔE figures are CIEDE2000; palette counts are swatches within ΔE 5 in lib/palette-library.ts.
  camel: {
    title: "What Color Is Camel? Hex #C19A6B, RGB & the Camel Coat",
    description:
      "Camel is a light yellowish brown, the color of camel hair: #C19A6B, RGB 193, 154, 107. Its codes, the coat that made it famous, and how to use it on screens.",
    answer:
      "Camel is a light yellowish brown, the color of a camel's coat. Most color references give it as #C19A6B, which is RGB 193, 154, 107, HSL 33°, 41%, 59% and CMYK 0, 20, 45, 24. It's deeper and more golden than tan (#D2B48C). There's no camel keyword in CSS, so use the hex code.",
    hexVariants: [
      { label: "Camel", hex: "#C19A6B", note: "The camel of the ISCC-NBS color dictionary and most color references: a light yellowish brown." },
      { label: "Camel for text", hex: "#8C683B", note: "Step 700 of HueFlow's scale for camel. Dark enough for text on white (5.05:1)." },
      { label: "Tan, for comparison", hex: "#D2B48C", note: "The CSS named color tan: lighter and sandier, with less gold in it." },
    ],
    keyTakeaways: [
      "Camel is #C19A6B: RGB 193, 154, 107, HSL 33°, 41%, 59%, CMYK 0, 20, 45, 24.",
      "It isn't a CSS keyword. color: camel does nothing, so use the hex code.",
      "Camel is too light for text on white (2.59:1), but dark text on camel reads well (7.29:1 with #111111).",
    ],
    sections: [
      {
        title: "What color is camel?",
        body: "Camel is the color of camel hair: a light, warm brown with some gold in it. The ISCC-NBS dictionary, which gives colors plain-English names, files it under light yellowish brown. Its hue is 33°, in the orange part of the color wheel, but the saturation is only 41%, and that mutes the orange down to brown. As a color word it's fairly young. Maerz and Paul's Dictionary of Color dates its first recorded use in English to 1916. Next to tan (#D2B48C) camel looks darker and more golden; next to caramel (#C68E17) it looks soft and a little dusty.",
      },
      {
        title: "Camel color codes",
        body: "In code, camel is #C19A6B. That's rgb(193, 154, 107), hsl(33, 41%, 59%), HSV 33°, 45%, 76% and roughly CMYK 0, 20, 45, 24, or 12687979 as a single decimal number. Tan, wheat and bisque are CSS named colors, but camel never made the list, so browsers ignore color: camel. Some color lists give camel as #C4A484, a lighter and grayer value that's more often called light brown. We use #C19A6B because it's the value with a documented source.",
      },
      {
        title: "The coat that named a color",
        body: "The polo coat, also called the camel coat, is where most people meet this color: an overcoat associated with polo players in England. It was first made from camel hair; blends of camel hair and wool later became standard because they last longer. A 1951 Collier's fashion article laid down the old rules: a camel polo coat for summer, the country and the American South, and a navy overcoat for the city and for autumn, winter and spring. The best-known camel coat today is Max Mara's 101801, designed by Anne-Marie Beretta in 1981 and still made. Harrods has estimated that about 140,000 have been sold.",
      },
      {
        title: "Camel on a screen",
        body: "Camel is a mid-light color, so it fails as text on white at 2.59:1, and white text on a camel button fails the same way. Dark text fixes it: #111111 on camel reaches 7.29:1, navy (#000080) 6.18:1 and a softer ink like #1F2A44 5.5:1. For camel-colored text, darken it. HueFlow's scale generator puts #C19A6B at step 500; its step 700, #8C683B, reaches 5.05:1 on white, and #976F3F is about the lightest camel that still passes (4.51:1). Dark mode is easy: camel on #121212 measures 7.23:1.",
      },
      {
        title: "Where camel shows up in our palettes",
        body: "Seven of the 240 palettes in HueFlow's library have a swatch close to camel. What's interesting is the job it does there. In Marble & Gold and Black & Gold Label (#B8975A), and in Champagne Toast and Antique Shop (#C9A66B), the camel-like swatch stands in for gold. Next to black or white, a muted camel can pass for brushed gold without looking yellow.",
      },
    ],
    faq: [
      { question: "What color is camel?", answer: "A light yellowish brown, the color of camel hair. Its usual hex code is #C19A6B." },
      { question: "Is camel a color?", answer: "Yes. It has been a color name in English since at least 1916, though it isn't one of the CSS named colors." },
      { question: "What is the hex code for camel?", answer: "#C19A6B, RGB 193, 154, 107." },
      { question: "Is camel a warm or cool color?", answer: "Warm. Its hue is 33°, between orange and yellow, muted down to a brown." },
      { question: "What colors go with camel?", answer: "Navy is the traditional partner, especially in menswear. White, cream, black, burgundy and olive work too. For text on camel, use near-black or navy." },
    ],
    sources: [
      { title: "Camel (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Camel_(color)" },
      { title: "Polo coat, Wikipedia", href: "https://en.wikipedia.org/wiki/Polo_coat" },
      { title: "Anne Marie Beretta, Wikipedia", href: "https://en.wikipedia.org/wiki/Anne_Marie_Beretta" },
      { title: "101801 coat, Max Mara", href: "https://in.maxmara.com/icon/101801-coat" },
    ],
  },
  "hot-pink": {
    title: "Hot Pink Color Code #FF69B4: Meaning, RGB & Tailwind",
    description:
      "Hot pink is #FF69B4, the CSS color hotpink. Its RGB and CMYK codes, what it says, its near-twin in Tailwind, and why white text fails on a hot pink button.",
    answer:
      "Yes, hot pink is a color, and a named one in CSS: hotpink, written as one word, is #FF69B4, RGB 255, 105, 180. It's a bright, slightly purplish pink at hue 330°. It comes across as loud, playful and confident. On screens, put dark text on it, because white text on hot pink is only 2.65:1.",
    hexVariants: [
      { label: "Hot pink", hex: "#FF69B4", note: "The CSS named color hotpink, inherited from the X11 color list." },
      { label: "Deep pink", hex: "#FF1493", note: "The CSS named color deeppink: stronger and closer to magenta." },
      { label: "Tailwind pink-400", hex: "#F472B6", note: "The closest Tailwind step, almost indistinguishable from hotpink (ΔE 2.1)." },
      { label: "Tailwind pink-600", hex: "#DB2777", note: "The first Tailwind pink that passes as text on white (4.6:1), and with white text on it." },
    ],
    keyTakeaways: [
      "Hot pink is #FF69B4: RGB 255, 105, 180, HSL 330°, 100%, 71%, CMYK 0, 59, 29, 0.",
      "In Tailwind, pink-400 (#F472B6) is a near-exact match.",
      "Use dark text on hot pink (7.13:1 with #111111). White text fails at 2.65:1.",
      "With deuteranopia hot pink can look gray, so don't let it carry meaning on its own.",
    ],
    sections: [
      {
        title: "Hot pink codes",
        body: "Hot pink is #FF69B4 in HEX and rgb(255, 105, 180) in RGB. In HSL it's hsl(330, 100%, 71%), in HSV 330°, 59%, 100%, and the CMYK conversion is about 0, 59, 29, 0. As a decimal number it's 16738740. In CSS and HTML you can write hotpink, all one word, and get exactly #FF69B4; hot-pink, or hot pink with a space, won't work. The ISCC-NBS dictionary, which gives every color a plain description, calls it vivid purplish red.",
      },
      {
        title: "What hot pink says",
        body: "Pale pink is gentle. Hot pink is the same family turned all the way up, so it reads as loud, playful and sure of itself rather than sweet. It's tied to particular moments. Along with bubblegum pink, it was one of the big colors of 2000s fashion, and the Y2K revival of the early 2020s brought it back. Then the 2023 Barbie film went further. Its sets leaned on one shade, Pantone 219, so heavily that the production used up its paint supplier Rosco's remaining stock of pink.",
      },
      {
        title: "Hot pink in Tailwind and other tools",
        body: "In Tailwind, pink-400 (#F472B6) is about as close as it gets. The color difference is 2.1 (ΔE 2000), small enough that most people can't tell the two apart side by side. HueFlow's own scale generator agrees and puts #FF69B4 at step 400. Tools that use the older X11 list, such as R and Tcl/Tk, also know hotpink1 to hotpink4. hotpink1 is #FF6EB4, a hair off hotpink itself, and hotpink4 is a deep #8B3A62.",
      },
      {
        title: "Why white text fails on hot pink",
        body: "It surprises people, but hot pink is a light color. White text on #FF69B4 measures 2.65:1, well under the 4.5:1 that body text needs, and even deep pink only gets white text to 3.64:1. There are two fixes. Keep hot pink and use dark text: #111111 reaches 7.13:1, the softer #1B1B1B 6.51:1. Or keep white text and darken the pink to Tailwind's pink-600 (#DB2777, 4.6:1) or CSS medium violet red (#C71585, 5.42:1). In dark mode hot pink works well as text, at 7.08:1 on #121212.",
      },
      {
        title: "Hot pink and color blindness",
        body: "Run #FF69B4 through our deuteranopia simulator and it comes out as #A7A9B0, a light gray. With protanopia it turns a dusty blue, #7E8EB6. So a hot pink badge next to a gray one can look the same to some users; add a label or an icon when the pink means something. Our Hot Pink Studio palette pairs it with deep pink, medium violet red, lavender blush (#FFF0F5) and a near-black #1B1B1B, so there's always a dark color for text.",
      },
    ],
    faq: [
      { question: "Is hot pink a color?", answer: "Yes. It's a CSS named color, hotpink, with the hex code #FF69B4." },
      { question: "What color is hot pink?", answer: "A bright, slightly purplish pink: RGB 255, 105, 180." },
      { question: "What does hot pink represent?", answer: "Fun, boldness and confidence. It's pink without the softness, and it's closely tied to 2000s fashion and the Barbie look." },
      { question: "What is the hex code for hot pink?", answer: "#FF69B4. Deep pink, its stronger neighbor, is #FF1493." },
      { question: "Is hot pink the same as magenta?", answer: "No. Magenta (#FF00FF) has no green at all and sits at 300°. Hot pink is lighter and warmer, at 330°." },
    ],
    sources: [
      { title: "Shades of pink: hot pink, Wikipedia", href: "https://en.wikipedia.org/wiki/Shades_of_pink#Hot_pink" },
      { title: "Barbie (film): production design, Wikipedia", href: "https://en.wikipedia.org/wiki/Barbie_(film)" },
      { title: "'Barbie' production emptied a company's worldwide supply of pink paint, Los Angeles Times (2023)", href: "https://www.latimes.com/entertainment-arts/movies/story/2023-06-03/barbie-production-design-shortage-pink-paint-greta-gerwig" },
      { title: "X11 color names, Wikipedia", href: "https://en.wikipedia.org/wiki/X11_color_names" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  bisque: {
    title: "What Color Is Bisque? Hex #FFE4C4, RGB 255, 228, 196",
    description:
      "Bisque is a pale peach-beige, CSS color #FFE4C4 (RGB 255, 228, 196), named after unglazed fired pottery. Its codes, X11's bisque1 to bisque4, and close matches.",
    answer:
      "Bisque is a very pale orange, close to a peachy beige: #FFE4C4 in hex, RGB 255, 228, 196. It's a CSS named color, and it takes its name from bisque (or biscuit) pottery, which is clay fired without a glaze. Use it as a warm background. It's far too light for text (1.22:1 on white).",
    hexVariants: [
      { label: "Bisque", hex: "#FFE4C4", note: "The CSS named color bisque. In X11 it's also bisque1." },
      { label: "bisque2", hex: "#EED5B7", note: "X11's next step down, available by name in R and Tcl/Tk." },
      { label: "bisque3", hex: "#CDB79E", note: "A deeper, grayer bisque from the same X11 set." },
      { label: "bisque4", hex: "#8B7D6B", note: "The darkest X11 bisque, a gray-brown. On white it's 4:1, enough for large text only." },
    ],
    keyTakeaways: [
      "Bisque is #FFE4C4: RGB 255, 228, 196, HSL 33°, 100%, 88%, CMYK 0, 11, 23, 0.",
      "Its hue, 33°, is the same as camel's. Bisque is just much lighter and purer.",
      "Background only: 1.22:1 on white. Near-black text on bisque reaches 15.42:1.",
    ],
    sections: [
      {
        title: "What color is bisque?",
        body: "Bisque looks like unglazed porcelain with a little peach in it: a pale orange washed almost to cream. In numbers it's hue 33°, full saturation and 88% lightness, so the orange is there but heavily diluted with white. It sits in a crowded corner of the CSS color list. Blanched almond (#FFEBCD) is a touch lighter, peach puff (#FFDAB9) a touch pinker, and wheat (#F5DEB3) a touch yellower and grayer. The differences are only 2.9, 3.9 and 4.6 (ΔE 2000), so on most screens they look like one color under four slightly different lights.",
      },
      {
        title: "Bisque color codes",
        body: "In CSS, bisque and #FFE4C4 are interchangeable. The other formats: rgb(255, 228, 196), hsl(33, 100%, 88%), HSV 33°, 23%, 100%, CMYK about 0, 11, 23, 0, and 16770244 as a decimal number. The name reached the web through the X11 color list, which also defines numbered versions: bisque1 is the same as bisque, and bisque2 (#EED5B7), bisque3 (#CDB79E) and bisque4 (#8B7D6B) get steadily darker. Browsers don't accept the numbered names, but R, Tcl/Tk and other X11-based tools do.",
      },
      {
        title: "Named after pottery",
        body: "In ceramics, biscuit or bisque is pottery that has been fired in a kiln without a glaze. Sometimes that's the finished piece, as with biscuit porcelain figures or terracotta, but more often it's a halfway stage before the glaze goes on. The color name borrows the pale, matte look of fired porcelain before glazing.",
      },
      {
        title: "Using bisque in a design",
        body: "Bisque only works behind things. It measures 1.22:1 against white, so bisque text disappears, and a bisque card on a white page needs a border or a shadow. Dark text is easy on it: #111111 reaches 15.42:1 and #333333 10.32:1. For a warm, bakery-like pair, saddle brown (#8B4513) text on bisque reaches 5.8:1. Tailwind has no bisque, but orange-100 (#FFEDD5) is close (ΔE 3.8). In our palette library 13 of the 240 palettes have a bisque-like swatch, from pastel sets like Peach Blossom to autumn ones like Pumpkin Spice and Maple Syrup.",
      },
    ],
    faq: [
      { question: "What color is bisque?", answer: "A pale peach-beige, or a very light, soft orange. Its hex code is #FFE4C4." },
      { question: "Is bisque white or beige?", answer: "Closer to beige. It's lighter than most beiges but clearly warmer than any white, with a peach tint." },
      { question: "What is the hex code for bisque?", answer: "#FFE4C4, RGB 255, 228, 196. In CSS you can just write bisque." },
      { question: "Where does the name bisque come from?", answer: "From bisque or biscuit pottery: ceramics fired without a glaze." },
    ],
    sources: [
      { title: "Biscuit (pottery), Wikipedia", href: "https://en.wikipedia.org/wiki/Biscuit_(pottery)" },
      { title: "X11 color names, Wikipedia", href: "https://en.wikipedia.org/wiki/X11_color_names" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  wheat: {
    title: "Wheat Color Hex Code #F5DEB3: RGB, CMYK & X11 wheat1",
    description:
      "Wheat is #F5DEB3 (RGB 245, 222, 179), a pale yellow-beige CSS color. Its codes, why X11's wheat1 is a different color, and how to use wheat as a background.",
    answer:
      "Wheat is #F5DEB3 in hex and RGB 245, 222, 179: the pale yellow-beige of a wheat grain. It's a CSS named color, so you can also write wheat. HSL is 39°, 77%, 83% and CMYK about 0, 9, 27, 4. It's a background color: on white it measures 1.31:1, while near-black text on wheat reaches 14.37:1.",
    hexVariants: [
      { label: "Wheat", hex: "#F5DEB3", note: "The CSS named color wheat." },
      { label: "wheat1", hex: "#FFE7BA", note: "X11's wheat1. It isn't the same as plain wheat: it's lighter and brighter." },
      { label: "wheat4", hex: "#8B7E66", note: "The darkest of X11's numbered wheats, a grayish brown." },
    ],
    keyTakeaways: [
      "Wheat is #F5DEB3: RGB 245, 222, 179, HSL 39°, 77%, 83%, CMYK 0, 9, 27, 4.",
      "In R and other X11 tools, wheat1 is #FFE7BA, not #F5DEB3.",
    ],
    sections: [
      {
        title: "Wheat color codes",
        body: "HEX #F5DEB3, RGB rgb(245, 222, 179), HSL hsl(39, 77%, 83%), HSV 39°, 27%, 96%, CMYK about 0, 9, 27, 4, decimal 16113331. In CSS, wheat and #F5DEB3 give the same color. If you just want to know what it looks like: a pale, slightly golden beige, more like a husked grain of wheat than a ripe field. Wheat has been a color name since at least 1711, according to Maerz and Paul's Dictionary of Color, and it reached the web through the X11 color list. The ISCC-NBS dictionary calls it pale yellow.",
      },
      {
        title: "The wheat1 surprise",
        body: "X11 gives many of its colors four numbered versions, and they don't always start from the named color. bisque1 and ivory1 are identical to bisque and ivory, but wheat1 is #FFE7BA, lighter and brighter than wheat. The darker steps run wheat2 #EED8AE, wheat3 #CDBA96 and wheat4 #8B7E66. Wheat and wheat1 are only 2.0 apart (ΔE 2000), but if you match a chart made in R with wheat1 against a web page that uses wheat, the hex codes won't agree.",
      },
      {
        title: "Wheat, bisque, tan or beige?",
        body: "Wheat's hue is 39°, a little yellower than bisque at 33°, and it's grayer. Tan (#D2B48C) is close in hue but much darker. CSS beige (#F5F5DC) is a different thing again: a pale yellow at hue 60°, so next to wheat it looks slightly green. If a design calls for wheat and you only have Tailwind, orange-200 (#FED7AA) is the nearest step, but it's visibly pinker (ΔE 5.2). An arbitrary value such as bg-[#F5DEB3] is the honest choice.",
      },
      {
        title: "Wheat as a background",
        body: "Wheat is a popular warm background. In our palette library, 18 of the 240 palettes have a swatch within ΔE 5 of it, and Coffee House uses #F5DEB3 itself, next to coffee browns. Text on wheat is easy: #111111 reaches 14.37:1, and saddle brown (#8B4513) 5.4:1 if you want a brown ink. Wheat-toned text on white is harder; you need to go as dark as #996B14 (4.7:1).",
      },
    ],
    faq: [
      { question: "What is the hex code for wheat?", answer: "#F5DEB3, RGB 245, 222, 179." },
      { question: "What color is wheat?", answer: "A pale yellow-beige, the color of a husked wheat grain." },
      { question: "Is wheat a CSS color?", answer: "Yes. color: wheat gives #F5DEB3." },
      { question: "What colors go with wheat?", answer: "Browns such as saddle brown (#8B4513) or coffee (#6F4E37), deep greens, navy and terracotta. For text, use near-black or a dark brown." },
    ],
    sources: [
      { title: "Wheat (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Wheat_(color)" },
      { title: "X11 color names, Wikipedia", href: "https://en.wikipedia.org/wiki/X11_color_names" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  teal: {
    title: "Teal Color Code #008080: RGB, HTML & Close Matches",
    description:
      "Teal is #008080, RGB 0, 128, 128, one of HTML's original 16 colors. Its codes, teal vs Tailwind teal and dark cyan, clinical teal, and teal in dark mode.",
    answer:
      "Teal is #008080 in hex and RGB 0, 128, 128: green and blue at half strength, no red. In HSL it's 180°, 100%, 25%, and in CMYK 100, 0, 0, 50. teal is one of the 16 original HTML color names, so color: teal works in every browser. Be careful with Tailwind: its teal-500 (#14B8A6) is a much lighter, greener color.",
    hexVariants: [
      { label: "Teal", hex: "#008080", note: "One of the 16 basic HTML colors: cyan at half brightness." },
      { label: "Dark cyan", hex: "#008B8B", note: "CSS darkcyan, from the X11 list. Slightly brighter than teal and easy to mix up with it." },
      { label: "Teal blue", hex: "#367588", note: "Teal blue in the ISCC-NBS color dictionary: grayer and bluer." },
      { label: "Tailwind teal-500", hex: "#14B8A6", note: "What teal means in Tailwind's default palette: lighter and greener than #008080." },
    ],
    keyTakeaways: [
      "Teal is #008080: RGB 0, 128, 128, HSL 180°, 100%, 25%, CMYK 100, 0, 0, 50.",
      "It's one of the 16 basic HTML colors, which came from the Windows VGA palette.",
      "Tailwind's teal-500 (#14B8A6) isn't #008080. The closest Tailwind step is teal-700 (#0F766E).",
      "Teal fails as text in dark mode (3.92:1 on #121212); light sea green #20B2AA reaches 7.15:1.",
    ],
    sections: [
      {
        title: "Teal color codes",
        body: "Written out, teal is rgb(0, 128, 128), hsl(180, 100%, 25%), HSV 180°, 100%, 50% and CMYK 100, 0, 0, 50, or 32896 as a single decimal number. The hex, #008080, is easy to read once you know that 80 is 128, half of FF: teal is cyan (#00FFFF) with its green and blue cut in half.",
      },
      {
        title: "Teal in HTML",
        body: "teal was one of the first sixteen color names browsers learned. HTML 4.01 (1999) defines 16 basic colors, and the earlier HTML 3.2 specification described the same set as the standard 16 colors of the Windows VGA palette. Teal sits there with navy (#000080), maroon (#800000), olive (#808000) and purple (#800080), each one a full color at half brightness. So the keyword teal has meant #008080 since the 1990s, in old HTML attributes and in modern CSS alike.",
      },
      {
        title: "Teal, dark cyan and Tailwind teal",
        body: "Two other colors in code are easy to mistake for teal. CSS darkcyan (#008B8B) comes from the X11 list, where 8B (139) is the usual dark level, so it's a shade brighter than teal. The difference is small (ΔE 4.0) but it shows in a side-by-side swatch, and darkcyan fails as text on white (4.15:1) where teal passes (4.77:1). Tailwind is the bigger trap. Its teal-500 is #14B8A6, a light turquoise-green 18.9 ΔE away from #008080. If you want real teal in Tailwind, teal-700 (#0F766E) is the nearest step, at ΔE 5.0.",
      },
      {
        title: "Teal or azure?",
        body: "People search for teal azure as if it were one color. In CSS the two share a hue, 180°, and sit at opposite ends of it: teal is that hue at 25% lightness, and CSS azure (#F0FFFF) is the same hue at 97%, an almost-white with a cold tint. The azure most people picture, the bright sky blue #007FFF, is a different hue altogether, at 210°. For something between teal and that blue, try teal blue (#367588). It leans blue and still passes as text on white at 5.18:1.",
      },
      {
        title: "Clinical teal",
        body: "Blue-greens like teal are hospital colors for a practical reason. Surgical scrubs are usually green or blue because staring at red blood and tissue, then looking at something white, can leave a blue-green afterimage, and scrubs in those colors keep it from showing. In the UK, scrubs are sometimes called theatre blues. Our Clinic Calm palette builds on that: light cyan #E0FFFF, pale turquoise #AFEEEE, light sea green #20B2AA, teal #008080 and a deep #004953, which reaches 9.59:1 on the light cyan. One catch for dark mode: teal on #121212 is only 3.92:1, so use #20B2AA (7.15:1) for text there.",
      },
    ],
    faq: [
      { question: "What is the hex code for teal?", answer: "#008080. In CSS you can also write teal." },
      { question: "What is teal in RGB?", answer: "rgb(0, 128, 128): no red, half green, half blue." },
      { question: "Is teal an HTML color?", answer: "Yes. It's one of the 16 basic HTML colors, along with navy, maroon, olive and purple." },
      { question: "Is Tailwind's teal the same as #008080?", answer: "No. Tailwind's teal-500 is #14B8A6, much lighter. teal-700 (#0F766E) is the closest step." },
      { question: "What's the difference between teal and dark cyan?", answer: "Dark cyan (#008B8B) is slightly brighter. Teal (#008080) passes as text on white and dark cyan doesn't." },
    ],
    sources: [
      { title: "Teal, Wikipedia", href: "https://en.wikipedia.org/wiki/Teal" },
      { title: "Web colors: basic colors, Wikipedia", href: "https://en.wikipedia.org/wiki/Web_colors" },
      { title: "HTML 3.2 Reference Specification, W3C", href: "https://www.w3.org/TR/REC-html32" },
      { title: "Scrubs (clothing), Wikipedia", href: "https://en.wikipedia.org/wiki/Scrubs_(clothing)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  ivory: {
    title: "What Color Is Ivory? Hex #FFFFF0, RAL 1014 & Cream",
    description:
      "Ivory on screens is #FFFFF0, a barely yellow white; ivory paint (RAL 1014) is a yellow beige. Codes for both, ivory vs cream, and ivory as a page background.",
    answer:
      "Ivory is an off-white with a faint yellow tint. On screens it's the CSS color ivory, #FFFFF0 (RGB 255, 255, 240). In paint it's much darker: RAL 1014 Ivory, the European standard, is a yellowish beige of about #DDC49A. Which one people mean depends on whether they're choosing a web color or painting a door.",
    hexVariants: [
      { label: "Ivory (CSS)", hex: "#FFFFF0", note: "The CSS and X11 ivory: white with the blue turned down a little." },
      { label: "RAL 1014 Ivory", hex: "#DDC49A", note: "Ivory in the RAL paint standard, as an approximate screen value: a yellow beige." },
      { label: "RAL 1015 Light ivory", hex: "#E6D2B5", note: "RAL's lighter ivory, long the required color for taxis in Germany." },
    ],
    keyTakeaways: [
      "CSS ivory is #FFFFF0: RGB 255, 255, 240, HSL 60°, 100%, 97%, CMYK 0, 0, 6, 0.",
      "Against white it measures 1.01:1. You see the tint over a large area, not along an edge.",
      "Paint ivories are darker: RAL 1014 is about #DDC49A, RAL 1015 about #E6D2B5.",
    ],
    sections: [
      {
        title: "Screen ivory and paint ivory",
        body: "The two ivories people find look nothing alike. CSS ivory, #FFFFF0, is pure white with the blue channel lowered by 15, just enough warmth to notice across a whole page and to miss on a small swatch. RAL 1014 Ivory, from the European paint and coatings standard, is a yellowish beige that converts to roughly #DDC49A, and RAL 1015 Light ivory, long the required color for German taxis, is about #E6D2B5. That gap is behind searches like ivory yellow: in a paint catalog, ivory really is yellow.",
      },
      {
        title: "Where the name comes from",
        body: "The color is named after ivory itself, the material of elephant and walrus tusks, and was in use as a color word in English by 1385. It was among the X11 colors drawn up in 1987 and reached CSS from there. The material has a darker side in paint history. Ivory black, a deep black pigment, was once made by grinding charred ivory in oil. Today the name survives as another word for bone black, and no ivory is used.",
      },
      {
        title: "Ivory, cream or off-white?",
        body: "On screens these are all small steps away from white. Ivory (#FFFFF0) is the subtlest, 6.9 ΔE from white. Cream (#FFFDD0) is clearly yellower, about 9.2 ΔE from ivory, and eggshell (#F0EAD6) is grayer and duller. In Tailwind, amber-50 (#FFFBEB) is within 1.9 ΔE of ivory, so bg-amber-50 is an ivory background in all but name. Outside screens, ivory is closely tied to weddings and other formal occasions in Western culture.",
      },
      {
        title: "Ivory as a page background",
        body: "Ivory-like whites are common page colors in our palette library: 29 of the 240 palettes have one, and Ivory Tower is built on #FFFFF0 with warm grays and a deep brown, #3C3226. Text is no problem; #111111 reaches 18.72:1 and saddle brown 7.04:1. Edges are the catch. Ivory against white measures 1.01:1, so a white card on an ivory page is invisible without a border or a shadow.",
      },
    ],
    faq: [
      { question: "What color is ivory?", answer: "An off-white with a faint yellow tint. On screens it's #FFFFF0." },
      { question: "Is ivory white or yellow?", answer: "On screens it's practically white. In paint, RAL 1014 Ivory is a yellow beige." },
      { question: "What is the hex code for ivory?", answer: "#FFFFF0 in CSS. RAL 1014 Ivory is about #DDC49A." },
      { question: "Is ivory lighter than cream?", answer: "On screens, yes. CSS ivory (#FFFFF0) is lighter and less yellow than cream (#FFFDD0)." },
    ],
    sources: [
      { title: "Ivory (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Ivory_(color)" },
      { title: "List of RAL colours: RAL 1014 and RAL 1015, Wikipedia", href: "https://en.wikipedia.org/wiki/List_of_RAL_colours" },
      { title: "Bone char (ivory black), Wikipedia", href: "https://en.wikipedia.org/wiki/Bone_char" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  "saddle-brown": {
    title: "Saddle Brown #8B4513: RGB, CSS saddlebrown & Contrast",
    description:
      "Saddle brown is #8B4513 (RGB 139, 69, 19), the CSS color saddlebrown. Its codes, its X11 twin chocolate4, and why it works as text where other CSS browns fail.",
    answer:
      "Saddle brown is #8B4513 in hex, RGB 139, 69, 19: a deep, reddish leather brown. In CSS it's written saddlebrown, one word. It's dark enough for body text on white (7.1:1), which several named browns aren't, but it disappears in dark mode (2.64:1 on #121212).",
    hexVariants: [
      { label: "Saddle brown", hex: "#8B4513", note: "The CSS named color saddlebrown, and also X11's chocolate4." },
      { label: "Sienna", hex: "#A0522D", note: "The CSS named color sienna: lighter and a little redder." },
      { label: "Tailwind amber-800", hex: "#92400E", note: "The nearest Tailwind step, almost a match (ΔE 2.6)." },
    ],
    keyTakeaways: [
      "Saddle brown is #8B4513: RGB 139, 69, 19, HSL 25°, 76%, 31%, CMYK 0, 50, 86, 45.",
      "It passes as text on white at 7.1:1, which clears even the stricter 7:1 level.",
    ],
    sections: [
      {
        title: "Saddle brown codes",
        body: "In CSS write saddlebrown, all one word, or #8B4513; saddle-brown, or saddle brown with a space, won't work. Converted, it's rgb(139, 69, 19), hsl(25, 76%, 31%), HSV 25°, 86%, 55%, about CMYK 0, 50, 86, 45, and 9127187 in decimal. Tailwind has no saddle brown, but amber-800 (#92400E) is close enough that most people won't see a difference (ΔE 2.6).",
      },
      {
        title: "The same hex as chocolate4",
        body: "In the X11 color list that CSS borrowed from, many colors come in four numbered versions, and the darkest usually tops out at 8B, or 139. Saddle brown has no numbered versions of its own, but it's exactly chocolate4: the darkest step of X11 chocolate (#D2691E) is #8B4513. sienna4 (#8B4726) is a close neighbor. So in R or Tcl/Tk, saddlebrown and chocolate4 draw the same color.",
      },
      {
        title: "A brown you can set text in",
        body: "Several CSS browns look dark enough for text and aren't: chocolate (#D2691E) measures 3.63:1 on white and peru (#CD853F) 2.99:1. Saddle brown passes at 7.1:1, which clears even the 7:1 AAA level, and white text on a saddle brown button is 7.1:1 too. It also works on the light warm colors: 5.4:1 on wheat, 5.8:1 on bisque, 6.31:1 on linen and 7.04:1 on ivory. In dark mode it fails (2.64:1 on #121212), so switch to a light brown such as burlywood (#DEB887, 10.09:1) there. In our palette library, close relatives show up in Leather & Brass (#80461B), Saffron Spice (#8A4B08) and Maple Syrup (#8A3A0F).",
      },
    ],
    faq: [
      { question: "What is the hex code for saddle brown?", answer: "#8B4513, RGB 139, 69, 19." },
      { question: "How do you write saddle brown in CSS?", answer: "saddlebrown, as one word, or #8B4513." },
      { question: "Is saddle brown good for text?", answer: "On light backgrounds, yes: 7.1:1 on white. On dark backgrounds, no." },
    ],
    sources: [
      { title: "X11 color names, Wikipedia", href: "https://en.wikipedia.org/wiki/X11_color_names" },
      { title: "Shades of brown, Wikipedia", href: "https://en.wikipedia.org/wiki/Shades_of_brown" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  "dodger-blue": {
    title: "Dodger Blue Hex #1E90FF: RGB and the Real Dodgers Blue",
    description:
      "Dodger blue is #1E90FF (RGB 30, 144, 255), a CSS color named after the LA Dodgers. Who added it in 1989, the team's actual blue #005A9C, and contrast tips.",
    answer:
      "Dodger blue is #1E90FF in hex, RGB 30, 144, 255: a bright azure blue. It's a CSS named color, dodgerblue, named after the Los Angeles Dodgers, though the team actually wears a darker royal blue, #005A9C. Dodger blue is too light for text on white (3.24:1); for text, use #0073E6 or something darker.",
    hexVariants: [
      { label: "Dodger blue", hex: "#1E90FF", note: "The CSS named color dodgerblue." },
      { label: "Dodgers team blue", hex: "#005A9C", note: "The blue in the team's logo files: much darker, a royal blue." },
      { label: "dodgerblue3", hex: "#1874CD", note: "X11's darker dodger blue. It passes as text on white (4.75:1)." },
      { label: "Tailwind blue-500", hex: "#3B82F6", note: "The nearest Tailwind step (ΔE 5.7), slightly more violet." },
    ],
    keyTakeaways: [
      "Dodger blue is #1E90FF: RGB 30, 144, 255, HSL 210°, 100%, 56%, CMYK 88, 44, 0, 0.",
      "The Dodgers' own blue is #005A9C. The web color is lighter, closer to the blue around Dodger Stadium.",
      "As text on white it fails (3.24:1). #1874CD and #0073E6 pass.",
    ],
    sections: [
      {
        title: "What is dodger blue?",
        body: "Dodger blue is a vivid azure blue, and its name is a small piece of web history. In 1989 Paul Raveling, a software engineer at the University of Southern California's Information Sciences Institute, was tuning colors to look right on computer monitors, and he proposed a big update to the X11 color list. One of his additions was dodgerblue, after the Los Angeles Dodgers. The X11 list later became the basis of the web's named colors, so every browser still knows it. The phrase is older than the color: Tommy Lasorda, who managed the Dodgers from 1977 to 1996, liked to say he bled Dodger blue.",
      },
      {
        title: "Dodger blue color codes",
        body: "In CSS write dodgerblue, one word, or #1E90FF. Its other values are rgb(30, 144, 255), hsl(210, 100%, 56%), HSV 210°, 88%, 100% and CMYK about 88, 44, 0, 0; as a decimal number it's 2003199. X11-based tools such as R also have darker numbered versions: dodgerblue2 #1C86EE, dodgerblue3 #1874CD and dodgerblue4 #104E8B.",
      },
      {
        title: "Not the team's blue",
        body: "The web color isn't what the players wear. The blue in the Dodgers' logo files is #005A9C, a much darker royal blue. Dodger blue is closer to the lighter blue used around Dodger Stadium. Raveling himself has pointed out that the X11 colors were tuned on HP monitors, and that monitors later settled on different gamma. The sRGB standard that browsers read #1E90FF in today didn't arrive until 1996, seven years after dodgerblue.",
      },
      {
        title: "Dodger blue for text and buttons",
        body: "As text, dodger blue is lighter than it looks. On white it measures 3.24:1, under the 4.5:1 that body text needs, and white text on a dodger blue button is the same 3.24:1, enough only for large text. Either put dark text on it (#111111 reaches 5.83:1) or darken the blue. The lightest blue of the same hue that passes on white is about #0073E6 (4.57:1); X11's dodgerblue3, #1874CD, reaches 4.75:1 and the team's #005A9C 7.14:1. In dark mode it's the other way round: #1E90FF on #121212 reads well at 5.79:1.",
      },
      {
        title: "Color blindness, and a palette",
        body: "Blue holds up well for color-blind users, and dodger blue is no exception: our deuteranopia simulator turns it into #2386FD, still plainly blue. In our palette library it anchors Cobalt Pop, between cobalt #0047AB and light sky blue #87CEFA, with a warm #FFB703 accent.",
      },
    ],
    faq: [
      { question: "What is dodger blue?", answer: "A bright azure blue, #1E90FF, and a CSS named color named after the Los Angeles Dodgers." },
      { question: "What is the hex code for dodger blue?", answer: "#1E90FF, RGB 30, 144, 255." },
      { question: "Is dodger blue the Dodgers' team color?", answer: "Not exactly. The team's blue is a darker #005A9C." },
      { question: "How do you write dodger blue in CSS?", answer: "dodgerblue, one word, or #1E90FF." },
      { question: "Is dodger blue accessible?", answer: "Not as text on white (3.24:1). It works in dark mode (5.79:1) and with dark text on top of it." },
    ],
    sources: [
      { title: "Dodger blue, Wikipedia", href: "https://en.wikipedia.org/wiki/Dodger_blue" },
      { title: "How 'Dodger blue' became a permanent part of the internet, Los Angeles Times (2017)", href: "https://www.latimes.com/sports/dodgers/la-sp-how-dodger-blue-became-part-of-the-internet-20171030-story.html" },
      { title: "X11 color names, Wikipedia", href: "https://en.wikipedia.org/wiki/X11_color_names" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
  linen: {
    title: "Linen Color #FAF0E6: Hex, RGB & Off-White Matches",
    description:
      "Linen is #FAF0E6 (RGB 250, 240, 230), the CSS color for the whitish shade of linen cloth. Its codes, linen vs flax and old lace, and linen as a background.",
    answer:
      "Linen is a warm off-white: #FAF0E6 in hex, RGB 250, 240, 230. It's the CSS named color linen, meant to show the whitish color of linen cloth, like a handkerchief, rather than the raw flax it's made from. HSL is 30°, 67%, 94%. Use it for backgrounds; near-black text on linen reaches 16.79:1.",
    hexVariants: [
      { label: "Linen", hex: "#FAF0E6", note: "The CSS named color linen." },
      { label: "Old lace", hex: "#FDF5E6", note: "CSS oldlace: a hair lighter and yellower (ΔE 2.9)." },
      { label: "Antique white", hex: "#FAEBD7", note: "CSS antiquewhite: a little deeper and more beige (ΔE 4.1)." },
      { label: "Flax", hex: "#EEDC82", note: "The color of raw flax fiber in Maerz and Paul's dictionary: a pale straw yellow." },
    ],
    keyTakeaways: [
      "Linen is #FAF0E6: RGB 250, 240, 230, HSL 30°, 67%, 94%, CMYK 0, 4, 8, 2.",
      "It's a background color: 1.12:1 against white.",
      "In Tailwind, orange-50 (#FFF7ED) is nearly the same color (ΔE 1.7).",
    ],
    sections: [
      {
        title: "What color is linen?",
        body: "Linen is white with a little warmth in it: hue 30°, toward orange, at 94% lightness. It's an X11 color named for the whitish color of linen cloth. Raw flax, the plant fiber linen is spun from, is much yellower: the color flax is a pale yellowish gray, like straw. Maerz and Paul's 1930 Dictionary of Color shows it at about #EEDC82 and dates the name to 1915. So the color linen describes finished cloth, not the raw fiber.",
      },
      {
        title: "Linen color codes",
        body: "#FAF0E6 converts to rgb(250, 240, 230), hsl(30, 67%, 94%), HSV 30°, 8%, 98% and roughly CMYK 0, 4, 8, 2, or 16445670 in decimal. In CSS, linen and #FAF0E6 are the same color. Unlike bisque or wheat, linen has no numbered X11 versions.",
      },
      {
        title: "Linen among the CSS off-whites",
        body: "CSS has a cluster of warm whites that are hard to tell apart. Old lace (#FDF5E6) is 2.9 ΔE from linen, antique white (#FAEBD7) 4.1, and seashell (#FFF5EE) leans pinker. Against pure white, linen measures 1.12:1 and 6.3 ΔE: enough to look warm across a page, not enough to outline a card. Tailwind's orange-50 (#FFF7ED) is within 1.7 ΔE, so bg-orange-50 is a ready-made linen.",
      },
      {
        title: "Why so many palettes have a linen",
        body: "Linen-like whites are the most common background in our palette library: 45 of the 240 palettes have a swatch within ΔE 5 of #FAF0E6, more than for ivory (29) or wheat (18). Next to warm colors, a warm white like this looks softer than pure white. Text is easy on linen, #111111 at 16.79:1, and a brown ink like saddle brown (#8B4513) still reaches 6.31:1. As for what linen means as a color, it brings the fabric to mind: natural, calm and a little relaxed.",
      },
    ],
    faq: [
      { question: "What color is linen?", answer: "A warm off-white, #FAF0E6: white with a slight orange-beige tint." },
      { question: "What is the hex code for linen?", answer: "#FAF0E6, RGB 250, 240, 230." },
      { question: "Is linen white or beige?", answer: "In between. It's an off-white, warmer than white and much lighter than beige." },
      { question: "What does the color linen mean?", answer: "It suggests natural fabric: calm, simple and a little relaxed." },
    ],
    sources: [
      { title: "Shades of white: linen, Wikipedia", href: "https://en.wikipedia.org/wiki/Shades_of_white#Linen" },
      { title: "Flax (color), Wikipedia", href: "https://en.wikipedia.org/wiki/Flax_(color)" },
      { title: "CSS Color Module Level 4: named colors, W3C", href: "https://www.w3.org/TR/css-color-4/#named-colors" },
    ],
  },
};
