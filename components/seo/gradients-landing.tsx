"use client";

import Link from "next/link";

import { Header } from "@/components/header";
import { Breadcrumbs, Faq, eyebrow } from "@/components/seo/page-ui";
import { SectionTitle } from "@/components/seo/shades-page";
import { useCopy } from "@/components/seo/swatch-strip";

export type GradientCard = {
  slug: string;
  name: string;
  description: string;
  css: string;
  tailwind: string;
  /** Where small text passes WCAG AA, as ready-to-show text: "0–41%". */
  textChecks: { label: string; where: string }[];
};

const TIPS = [
  {
    title: "Change the direction",
    body: "Swap \"to right\" for \"to bottom\", \"to bottom right\" or an angle such as 135deg. The percentages on the cards run from the first color to the last, so the readable part turns with the gradient.",
  },
  {
    title: "Give text its own spot",
    body: "Keep the headline over the part that passes. If the text has to cross the whole gradient, put it on a solid panel or use fewer, closer colors.",
  },
  {
    title: "Add a solid color for email",
    body: "Outlook's classic Windows app doesn't draw CSS gradients. Put a background-color line before the gradient in the same rule, so white text still has something dark behind it there.",
  },
  {
    title: "Leave buttons solid",
    body: "A button label is small text, so it needs 4.5:1 across its full width. One flat color is easier to check, and it stands out from the gradient behind it.",
  },
];

/** /gradients: the nine named gradients with copyable code, in the same design as /palettes. */
export function GradientsLanding({ description, cards, faq }: { description: string; cards: GradientCard[]; faq: { question: string; answer: string }[] }) {
  const { copied, copy } = useCopy();

  return (
    <main className="min-h-screen bg-white text-[#1c1712]">
      <Header />

      {/* ── Header ── */}
      <section className="w-full px-6 pb-12 pt-28 sm:px-8 lg:px-12">
        <Breadcrumbs items={[{ title: "Home", href: "/" }, { title: "Gradients", href: "/gradients" }]} />
        <h1 className="mt-8 text-[2.6rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[3.5rem]">CSS Gradients</h1>
        <p className="hub-description mt-5 max-w-3xl text-[16px] leading-7 text-[#1c1712]/60">
          <span className="font-semibold text-[#1c1712]/80">{cards.length} gradients with CSS and Tailwind code.</span> {description}
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          <Link prefetch={false} href="/tools/gradient" className="rounded-full bg-[#1c1712] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#c2410c]">
            Build your own gradient →
          </Link>
          <Link prefetch={false} href="/tools/contrast" className="rounded-full px-4 py-2 text-[13px] font-semibold text-[#1c1712]/65 ring-1 ring-black/[0.12] transition hover:text-[#1c1712] hover:ring-black/25">
            Check text contrast
          </Link>
        </div>
      </section>

      {/* ── Gradients ── */}
      <section className="border-t border-black/[0.06]">
        <div className="w-full px-6 py-14 sm:px-8 lg:px-12">
          <SectionTitle eyebrow="Copy the code" title="Nine named gradients" body="Each card shows the CSS and the part of the gradient where small text passes WCAG AA (4.5:1)." />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {cards.map((g) => {
              const css = `background: ${g.css};`;
              return (
                <article key={g.slug} id={g.slug} className="flex scroll-mt-28 flex-col overflow-hidden rounded-2xl ring-1 ring-black/[0.07]">
                  <div className="h-44 w-full" style={{ background: g.css }} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[17px] font-semibold tracking-[-0.02em]">{g.name}</h3>
                    <p className="mt-1.5 text-[14px] leading-6 text-[#1c1712]/65">{g.description}</p>
                    <dl className="mt-4 space-y-1 text-[13px] leading-5">
                      {g.textChecks.map((t) => (
                        <div key={t.label} className="flex justify-between gap-4">
                          <dt className="text-[#1c1712]/60">{t.label} passes</dt>
                          <dd className="text-right font-semibold">{t.where}</dd>
                        </div>
                      ))}
                    </dl>
                    <code className="mt-4 block break-words rounded-lg bg-[#1c1712]/[0.04] p-3 font-mono text-[12px] leading-5 text-[#1c1712]/80">{css}</code>
                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
                      <button
                        type="button"
                        onClick={() => copy(css)}
                        aria-label={`Copy CSS for ${g.name}`}
                        className="rounded-full bg-[#1c1712] px-3.5 py-1.5 text-[12px] font-semibold text-white transition hover:bg-[#c2410c]"
                      >
                        {copied === css ? "✓ Copied" : "Copy CSS"}
                      </button>
                      <button
                        type="button"
                        onClick={() => copy(g.tailwind)}
                        aria-label={`Copy Tailwind class for ${g.name}`}
                        className="rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-[#1c1712]/65 ring-1 ring-black/[0.12] transition hover:text-[#1c1712] hover:ring-black/25"
                      >
                        {copied === g.tailwind ? "✓ Copied" : "Copy Tailwind class"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="sr-only" role="status">{copied ? "Copied to clipboard" : ""}</p>
        </div>
      </section>

      {/* ── Text on gradients ── */}
      <section className="border-t border-black/[0.06]">
        <div className="w-full px-6 py-16 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className={eyebrow}>Readable text</p>
            <h2 className="mt-2 text-[1.75rem] font-semibold tracking-[-0.03em]">Which of these can carry text?</h2>
            <p className="hub-answer mt-4 text-[16px] leading-8 text-[#1c1712]/70">
              Only Apricot Launch takes one text color from edge to edge: #111111 never drops below 5.30:1 on it. Large headlines need just 3:1, which adds two more: white on Forest
              Canopy (3.30:1 at its weakest point) and #111111 on Sunset Burst (3.65:1). On the other six, white text and dark text each fail somewhere along the way, so keep the
              words on the part that passes.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {TIPS.map((t) => (
              <div key={t.title} className="rounded-xl p-5 ring-1 ring-black/[0.07]">
                <h3 className="text-[15px] font-semibold">{t.title}</h3>
                <p className="mt-1.5 text-[14px] leading-6 text-[#1c1712]/65">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="border-t border-black/[0.06]">
        <div className="w-full px-6 py-16 sm:px-8 lg:px-12">
          <SectionTitle eyebrow="FAQ" title="Questions about CSS gradients" />
          <div className="mt-6 max-w-4xl">
            <Faq items={faq} />
          </div>
        </div>
      </section>
    </main>
  );
}
