import Link from "next/link";

import { Header } from "@/components/header";
import { ConverterTool } from "@/components/seo/converter-tool";
import { Breadcrumbs, Dots, Faq, RelatedLinks, eyebrow } from "@/components/seo/page-ui";
import { cmykPrintValues, converterPairs, getReverseConverter, hexOpacitySteps, type ConverterPair } from "@/lib/seo/converter-pages";

const CHECKERBOARD = {
  backgroundColor: "#ffffff",
  backgroundImage:
    "linear-gradient(45deg, #e5e5e5 25%, transparent 25%, transparent 75%, #e5e5e5 75%), linear-gradient(45deg, #e5e5e5 25%, transparent 25%, transparent 75%, #e5e5e5 75%)",
  backgroundSize: "8px 8px",
  backgroundPosition: "0 0, 4px 4px",
};

/** Every opacity from 100% to 0% with its HEX alpha pair, in five short columns. */
function HexOpacityTable() {
  const steps = hexOpacitySteps();
  const columns = [steps.slice(0, 21), steps.slice(21, 41), steps.slice(41, 61), steps.slice(61, 81), steps.slice(81)];

  return (
    <section className="border-t border-black/[0.06]">
      <div className="w-full px-6 py-14 sm:px-8 lg:px-12">
        <p className={eyebrow}>Opacity in HEX</p>
        <h2 className="mt-2 text-[1.75rem] font-semibold tracking-[-0.03em]">Hex opacity table</h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#1c1712]/60">
          The last two digits of an 8-digit HEX code set the opacity. Find the percentage you want and add its pair to your color: 50% blue is
          #3B82F6 + 80 = <span className="font-mono text-[14px] text-[#1c1712]/80">#3B82F680</span>.
        </p>
        <div className="mt-8 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {columns.map((column) => (
            <table key={column[0].percent} className="w-full overflow-hidden rounded-xl text-left text-[14px] ring-1 ring-black/[0.07]">
              <caption className="sr-only">
                Opacity {column[0].percent}% to {column[column.length - 1].percent}% in HEX
              </caption>
              <thead>
                <tr className="border-b border-black/[0.07] bg-[#fafafa] text-[12px] uppercase tracking-[0.1em] text-[#1c1712]/60">
                  <th scope="col" className="px-4 py-2.5 font-semibold">Opacity</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">HEX</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {column.map((step) => (
                  <tr key={step.percent}>
                    <td className="px-4 py-1.5">
                      <span className="flex items-center gap-2.5">
                        <span className="h-3.5 w-3.5 shrink-0 overflow-hidden rounded-full ring-1 ring-black/15" style={CHECKERBOARD} aria-hidden="true">
                          <span className="block h-full w-full" style={{ backgroundColor: `#3B82F6${step.hex}` }} />
                        </span>
                        {step.percent}%
                      </span>
                    </td>
                    <td className="px-4 py-1.5 font-mono text-[13px] text-[#1c1712]/80">{step.hex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
        <div className="mt-8 grid max-w-5xl gap-4 lg:grid-cols-2">
          <div className="rounded-xl p-5 ring-1 ring-black/[0.07]">
            <h3 className="text-[15px] font-semibold">Why 50% can be 80 or 7F</h3>
            <p className="mt-2 text-[14px] leading-6 text-[#1c1712]/65">
              Multiply the opacity by 255, round to a whole number and write it in base 16. 50% is 0.5 × 255 = 127.5, which rounds up to 128, or 80 in
              HEX. Some tables round down and give 7F (127) instead. The two differ by less than half a percent, so either one works.
            </p>
          </div>
          <div className="rounded-xl p-5 ring-1 ring-black/[0.07]">
            <h3 className="text-[15px] font-semibold">Where the pair goes: CSS vs Android</h3>
            <p className="mt-2 text-[14px] leading-6 text-[#1c1712]/65">
              CSS puts the opacity pair last (#RRGGBBAA, so #3B82F680). Android color resources and Flutter put it first (#AARRGGBB and 0xAARRGGBB, so
              #803B82F6 and 0x803B82F6). Using the wrong order gives a different color, not just a different opacity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Common CMYK print values with their screen HEX and RGB, for the CMYK to HEX page. */
function CmykPrintValuesTable() {
  const values = cmykPrintValues();

  return (
    <section className="border-t border-black/[0.06]">
      <div className="w-full px-6 py-14 sm:px-8 lg:px-12">
        <p className={eyebrow}>Print values</p>
        <h2 className="mt-2 text-[1.75rem] font-semibold tracking-[-0.03em]">Common CMYK print values in HEX</h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#1c1712]/60">
          Print specs often give CMYK as four bare numbers, such as 100 80 0 0. These are the HEX and RGB codes the standard formula gives for the
          ones that come up most, the same math as the converter above.
        </p>
        <div className="mt-6 max-w-5xl overflow-x-auto rounded-2xl ring-1 ring-black/[0.07]">
          <table className="w-full min-w-[34rem] text-left text-[14px]">
            <thead>
              <tr className="border-b border-black/[0.07] bg-[#fafafa] text-[12px] uppercase tracking-[0.1em] text-[#1c1712]/60">
                <th scope="col" className="px-4 py-3 font-semibold">CMYK</th>
                <th scope="col" className="px-4 py-3 font-semibold">HEX</th>
                <th scope="col" className="px-4 py-3 font-semibold">RGB</th>
                <th scope="col" className="px-4 py-3 font-semibold">Color</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {values.map((v) => (
                <tr key={v.numbers}>
                  <th scope="row" className="px-4 py-3 font-mono text-[13px] font-medium">
                    <span className="flex items-center gap-3">
                      <span className="h-5 w-5 shrink-0 rounded-full ring-1 ring-black/15" style={{ backgroundColor: v.hex }} aria-hidden="true" />
                      {v.numbers}
                    </span>
                  </th>
                  <td className="px-4 py-3 font-mono text-[13px] text-[#1c1712]/75">{v.hex}</td>
                  <td className="px-4 py-3 font-mono text-[13px] text-[#1c1712]/75">{v.rgb}</td>
                  <td className="px-4 py-3 text-[#1c1712]/75">{v.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid max-w-5xl gap-4 lg:grid-cols-2">
          <div className="rounded-xl p-5 ring-1 ring-black/[0.07]">
            <h3 className="text-[15px] font-semibold">Why print looks different</h3>
            <p className="mt-2 text-[14px] leading-6 text-[#1c1712]/65">
              The formula gives the screen color a CMYK value stands for, not what ink on paper will look like. Real process cyan, for example, prints
              deeper than #00FFFF; screens usually show it as about #00B7EB. To match a printed color on screen, ask the printer for its color profile
              or use the brand&apos;s own HEX spec.
            </p>
          </div>
          <div className="rounded-xl p-5 ring-1 ring-black/[0.07]">
            <h3 className="text-[15px] font-semibold">Every K100 mix is #000000 on screen</h3>
            <p className="mt-2 text-[14px] leading-6 text-[#1c1712]/65">
              With black at 100%, the formula gives #000000 whatever the other three inks are. In print they matter: 60 40 40 100 is a common rich
              black mix, darker than black ink alone, which is why designers use it for large black areas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** One "<format> to <format>" converter page: tool, worked example, sample table, FAQ and links to sibling converters. */
export function ConverterPairView({ pair }: { pair: ConverterPair }) {
  const reverse = getReverseConverter(pair);
  const others = converterPairs.filter((p) => p.slug !== pair.slug);
  const cssCapable = pair.to !== "cmyk";

  return (
    <main className="min-h-screen bg-white text-[#1c1712]">
      <Header />

      {/* ── Header + tool ── */}
      <section className="w-full px-6 pb-12 pt-28 sm:px-8 lg:px-12">
        <Breadcrumbs
          items={[
            { title: "Home", href: "/" },
            { title: "Color Converter", href: "/color-converter" },
            { title: pair.h1, href: pair.path },
          ]}
        />
        <h1 className="mt-8 text-[2.6rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[3.5rem]">{pair.h1}</h1>
        <div className="mt-5 flex max-w-4xl flex-wrap items-start gap-3">
          <span className="mt-1.5"><Dots colors={["#3B82F6", "#E8531F", "#0F766E", "#7C3AED", "#FDE68A"]} /></span>
          <p className="hub-answer min-w-0 flex-1 basis-80 text-[16px] leading-7 text-[#1c1712]/60">
            <span className="font-semibold text-[#1c1712]/85">Free {pair.fromLabel} to {pair.toLabel} converter.</span> {pair.answer}
          </p>
        </div>

        <div className="mt-10">
          <ConverterTool from={pair.from} to={pair.to} initial={pair.exampleFrom} reverseHref={reverse?.path} examples={pair.samples.filter((s) => s.name !== "White").slice(0, 8).map((s) => ({ name: s.name, hex: s.hex }))} />
        </div>
      </section>

      {/* ── How to convert ── */}
      <section className="border-t border-black/[0.06]">
        <div className="w-full px-6 py-14 sm:px-8 lg:px-12">
          <p className={eyebrow}>The formula</p>
          <h2 className="mt-2 text-[1.75rem] font-semibold tracking-[-0.03em]">How to convert {pair.fromLabel} to {pair.toLabel}</h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#1c1712]/60">
            Worked example with {pair.exampleFrom} ({pair.exampleName}):
          </p>
          <ol className="mt-6 grid max-w-5xl gap-4">
            {pair.steps.map((step, i) => (
              <li key={i} className="flex gap-4 rounded-xl p-5 ring-1 ring-black/[0.07]">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1c1712] text-[12px] font-bold text-white">{i + 1}</span>
                <p className="min-w-0 text-[15px] leading-7 text-[#1c1712]/75">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-3xl text-[15px] font-semibold leading-7">
            Result: {pair.exampleFrom} = {pair.exampleTo}
          </p>

          {cssCapable && (
            <div className="mt-8 max-w-3xl min-w-0">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#1c1712]/60">Use it in CSS</p>
              <pre className="mt-2 overflow-x-auto rounded-xl bg-[#1c1712] p-4 font-mono text-[13px] leading-6 text-white/90">
                <code>{`.button {\n  background-color: ${pair.exampleTo};\n}`}</code>
              </pre>
            </div>
          )}
        </div>
      </section>

      {/* ── Sample table ── */}
      <section className="border-t border-black/[0.06]">
        <div className="w-full px-6 py-14 sm:px-8 lg:px-12">
          <p className={eyebrow}>Quick reference</p>
          <h2 className="mt-2 text-[1.75rem] font-semibold tracking-[-0.03em]">
            {pair.to === "rgba" ? "HEX alpha to RGBA opacity chart" : `Common colors in ${pair.fromLabel} and ${pair.toLabel}`}
          </h2>
          <div className="mt-6 max-w-5xl overflow-x-auto rounded-2xl ring-1 ring-black/[0.07]">
            <table className="w-full min-w-[34rem] text-left text-[14px]">
              <thead>
                <tr className="border-b border-black/[0.07] bg-[#fafafa] text-[12px] uppercase tracking-[0.1em] text-[#1c1712]/60">
                  <th className="px-4 py-3 font-semibold">Color</th>
                  <th className="px-4 py-3 font-semibold">{pair.fromLabel}</th>
                  <th className="px-4 py-3 font-semibold">{pair.toLabel}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {pair.samples.map((s) => (
                  <tr key={s.name}>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-3 font-medium">
                        <span className="h-5 w-5 shrink-0 rounded-full ring-1 ring-black/15" style={{ backgroundColor: pair.to === "rgba" ? s.to : s.hex }} aria-hidden="true" />
                        {s.name}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-[13px] text-[#1c1712]/75">{s.from}</td>
                    <td className="px-4 py-3 font-mono text-[13px] text-[#1c1712]/75">{s.to}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {pair.slug === "hex-to-rgba" && <HexOpacityTable />}
      {pair.slug === "cmyk-to-hex" && <CmykPrintValuesTable />}

      {/* ── FAQ ── */}
      <section className="border-t border-black/[0.06]">
        <div className="w-full px-6 py-14 sm:px-8 lg:px-12">
          <p className={eyebrow}>FAQ</p>
          <h2 className="mt-2 text-[1.75rem] font-semibold tracking-[-0.03em]">{pair.fromLabel} to {pair.toLabel}: frequently asked questions</h2>
          <div className="mt-6 max-w-4xl">
            <Faq items={pair.faq} />
          </div>
        </div>
      </section>

      {/* ── More converters ── */}
      <section className="border-t border-black/[0.06]">
        <div className="w-full px-6 py-14 sm:px-8 lg:px-12">
          <p className={eyebrow}>More converters</p>
          <h2 className="mt-2 text-[1.75rem] font-semibold tracking-[-0.03em]">Other color code converters</h2>
          <div className="mt-6">
            <RelatedLinks
              links={[
                { title: "All-in-one color converter", href: "/color-converter" },
                ...others.map((p) => ({ title: p.h1, href: p.path })),
              ]}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-black/[0.06] bg-[#f5f5f5]">
        <div className="flex w-full flex-wrap items-center justify-between gap-6 px-6 py-14 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <h2 className="text-[1.75rem] font-semibold tracking-[-0.03em]">Turn the color into a palette</h2>
            <p className="mt-2 text-[15px] leading-7 text-[#1c1712]/60">
              Open the HueFlow palette generator to build a full color scheme, then check text contrast and export CSS, Tailwind or JSON.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link prefetch={false} href="/generator" className="rounded-full bg-[#1c1712] px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-[#c2410c]">Open the generator</Link>
            <Link prefetch={false} href="/tools/contrast" className="rounded-full px-7 py-3 text-[15px] font-semibold text-[#1c1712]/70 ring-1 ring-black/[0.12] transition hover:text-[#1c1712] hover:ring-black/25">Contrast checker</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
