import Link from "next/link";
import type { CSSProperties } from "react";

import { Header } from "@/components/header";
import {
  accentFor, ColorBreadcrumb, ColorPanels, h2, lead, section, Sources, SplitSection, TextSamples, textLink, Updated, wrap,
  type PanelColor,
} from "@/components/seo/color-page-parts";
import { DataTableView } from "@/components/seo/data-table";
import { Faq } from "@/components/seo/page-ui";
import { VariationSwitcher } from "@/components/seo/variation-switcher";
import { getClosestNamedColors } from "@/lib/color-names";
import type { ResolvedContentEntry } from "@/lib/seo/content";
import { colorPageHref } from "@/lib/seo/indexable-colors";
import { groupRelatedLinks, hexToolLinks } from "@/lib/seo/related-groups";

/** Colors people compare with violet. Until 2026-12-21 none of these pages linked to /colors/violet. */
const violetComparisons: Record<string, string> = {
  purple: "violet vs purple, side by side",
  indigo: "violet vs indigo",
  lavender: "violet vs lavender",
  magenta: "violet vs magenta",
};

/**
 * Every /colors page except violet, which has its own (violet-page.tsx). The words come from the
 * page's entry; this file only lays them out and adds what can be worked out from the HEX codes.
 */
export function ColorPageView({ entry, name, updated }: { entry: ResolvedContentEntry; name: string; updated?: string }) {
  const fact = (label: string) => entry.quickFacts.find((f) => f.label === label)?.value;
  // Names used for more than one code (azure #007FFF vs #F0FFFF) show every code; the first leads.
  const colors: PanelColor[] = entry.hexVariants?.length
    ? entry.hexVariants.map((v) => ({ name: v.label, hex: v.hex.toUpperCase(), note: v.note }))
    : [{ name, hex: fact("Hex")!.toUpperCase() }];
  const lowerName = name.toLowerCase();
  const bases = colors.map((c) => ({ label: c.name, hex: c.hex }));

  // The generated facts of pages without a hand-written list of codes, minus those the panel already shows.
  const facts = entry.hexVariants?.length ? [] : entry.quickFacts.filter((f) => !["Hex", "HSL", "Closest named color"].includes(f.label));
  const similar = getClosestNamedColors(colors[0].hex, 5);
  const linkGroups = [{ label: `Use ${colors[0].hex}`, links: hexToolLinks }, ...groupRelatedLinks(entry.relatedLinks)];

  return (
    <main className="min-h-screen bg-white text-[#1c1712]" style={{ "--accent": accentFor(colors.map((c) => c.hex)) } as CSSProperties}>
      <Header />

      {/* ── The answer, then every code ── */}
      <section className={`${wrap} pb-14 pt-28 sm:pb-20`}>
        <ColorBreadcrumb name={name} />
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <h1 className="text-balance text-[2.3rem] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[3rem]">{entry.title}</h1>
            <p className="mt-4 max-w-[60ch] text-[15px] leading-7 text-[#1c1712]/70">{entry.description}</p>
          </div>
          <div>
            <p className="hub-answer text-[17px] leading-8 text-[#1c1712]/85">{entry.answer}</p>
            {updated && <Updated iso={updated} />}
          </div>
        </div>
        <h2 className="sr-only">Hex codes</h2>
        <div className="mt-10"><ColorPanels colors={colors} /></div>
      </section>

      <div className={wrap}>
        {(entry.keyTakeaways.length > 0 || facts.length > 0) && (
          <SplitSection title="Key takeaways">
            <ul className="space-y-3">
              {entry.keyTakeaways.map((item) => (
                <li key={item} className="border-b border-black/[0.07] pb-3 text-[16px] leading-7 text-[#1c1712]/80 last:border-0 last:pb-0">{item}</li>
              ))}
            </ul>
            {facts.length > 0 && (
              <dl className="mt-8 grid gap-6 border-t border-black/[0.07] pt-6 sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[13px] text-[#1c1712]/65">{f.label}</dt>
                    <dd className="mt-1 flex items-start gap-2 text-[15px] font-semibold leading-6">
                      {/^#[0-9a-f]{6}$/i.test(f.value) && <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full ring-1 ring-inset ring-black/15" style={{ backgroundColor: f.value }} aria-hidden="true" />}
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </SplitSection>
        )}

        {entry.dataTable && (
          <section className={section}>
            <h2 className={h2}>{entry.dataTable.title}</h2>
            {entry.dataTable.intro && <p className={`${lead} mt-5 max-w-[68ch]`}>{entry.dataTable.intro}</p>}
            <div className="mt-8"><DataTableView table={entry.dataTable} /></div>
            {entry.dataTable.note && <p className="mt-3 max-w-[90ch] text-[14px] leading-6 text-[#1c1712]/70">{entry.dataTable.note}</p>}
          </section>
        )}

        <section id="shades" className={section}>
          <h2 className={h2}>Shades, tints and tones of {lowerName}</h2>
          <p className={`${lead} mt-5 max-w-[68ch]`}>
            {bases.length > 1 ? "Pick a code to start from. Each row moves" : `Each row starts with ${bases[0].hex} and moves`} 10% at a time toward black, white or gray. Click a swatch to copy its hex code.
          </p>
          <VariationSwitcher bases={bases} />
        </section>

        {entry.sections.map((s) => (
          <SplitSection key={s.title} title={s.title}>
            <p className="max-w-[68ch] text-[17px] leading-8 text-[#1c1712]/80">{s.body}</p>
          </SplitSection>
        ))}

        <section id="text" className={section}>
          <h2 className={h2}>What text reads on {lowerName}</h2>
          <p className={`${lead} mt-5 max-w-[68ch]`}>
            Small text needs at least 4.5:1 under WCAG AA, large text and icons 3:1. To test another pair, use the <Link prefetch={false} href="/tools/contrast" className={textLink}>contrast checker</Link>.
          </p>
          <TextSamples colors={colors} />
        </section>

        {/* Template blocks, for pages that aren't hand-written yet */}
        {entry.comparisonRows && !entry.authoredOnly && (
          <section className={section}>
            <h2 className={h2}>Comparison</h2>
            <div className="mt-8">
              <DataTableView
                table={{
                  title: "Comparison",
                  columns: ["Option", "Best for", "Strengths", "Watchouts"],
                  rows: entry.comparisonRows.map((row) => ({ cells: [row.label, row.bestFor, row.strengths, row.watchouts] })),
                }}
              />
            </div>
          </section>
        )}
        {entry.examples && !entry.authoredOnly && (
          <SplitSection title="Examples">
            <div className="space-y-6">
              {entry.examples.map((example) => (
                <div key={example.title}>
                  <h3 className="text-[1.05rem] font-semibold">{example.title}</h3>
                  <p className="mt-1.5 max-w-[68ch] text-[16px] leading-7 text-[#1c1712]/75">{example.body}</p>
                </div>
              ))}
            </div>
          </SplitSection>
        )}

        <section className={section}>
          <h2 className={h2}>Similar colors</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5">
            {similar.map((c) => {
              const href = colorPageHref(c.slug);
              return (
                <li key={c.slug}>
                  <div className="h-28 rounded-2xl ring-1 ring-inset ring-black/[0.08]" style={{ backgroundColor: c.hex }} />
                  <p className="mt-3 text-[15px] font-semibold">
                    {href ? <Link prefetch={false} href={href} className={textLink}>{c.name}</Link> : c.name}
                  </p>
                  <p className="font-mono text-[13px] text-[#1c1712]/70">{c.hex.toUpperCase()}</p>
                </li>
              );
            })}
          </ul>
          {violetComparisons[entry.slug] && (
            <p className={`${lead} mt-8`}>
              Compare: <Link prefetch={false} href="/colors/violet#violet-vs-purple" className={textLink}>{violetComparisons[entry.slug]}</Link>.
            </p>
          )}
        </section>

        <SplitSection id="faq" title="Frequently asked questions">
          <Faq items={entry.faq} />
        </SplitSection>

        <section className={section}>
          <h2 className={h2}>More on {lowerName}</h2>
          <div className="mt-8 gap-x-10 sm:columns-2 lg:columns-4">
            {linkGroups.map((group) => (
              <div key={group.label} className="mb-8 break-inside-avoid">
                <h3 className="text-[15px] font-semibold">{group.label}</h3>
                <ul className="mt-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link prefetch={false} href={link.href} className="block py-1.5 text-[15px] leading-6 text-[#1c1712]/75 underline decoration-black/15 underline-offset-4 transition hover:text-[var(--accent)] hover:decoration-[var(--accent)]">
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {entry.sources && entry.sources.length > 0 && <div className="mt-6"><Sources sources={entry.sources} /></div>}
        </section>
      </div>
    </main>
  );
}
