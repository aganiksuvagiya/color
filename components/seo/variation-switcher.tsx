"use client";

import { useState } from "react";

import { ColorVariations } from "@/components/seo/color-variations";
import { getVariationRows } from "@/lib/color-variation-rows";

/** Shades, tints and tones of a color. When the name covers several codes, pick the one to start from. */
export function VariationSwitcher({ bases }: { bases: { label: string; hex: string }[] }) {
  const [active, setActive] = useState(bases[0].hex);

  return (
    <div>
      {bases.length > 1 && (
        <div role="group" aria-label="Start from" className="mt-6 flex flex-wrap gap-2.5">
          {bases.map((base) => {
            const on = base.hex === active;
            return (
              <button
                key={base.hex}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(base.hex)}
                className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full py-2 pl-2.5 pr-4 text-[14px] font-semibold ring-1 transition ${
                  on ? "bg-[#1c1712] text-white ring-[#1c1712]" : "text-[#1c1712]/75 ring-black/[0.14] hover:text-[#1c1712] hover:ring-black/40"
                }`}
              >
                <span className="h-6 w-6 rounded-full ring-1 ring-black/10" style={{ backgroundColor: base.hex }} aria-hidden="true" />
                {base.label}
              </button>
            );
          })}
        </div>
      )}
      <ColorVariations rows={getVariationRows(active)} />
    </div>
  );
}
