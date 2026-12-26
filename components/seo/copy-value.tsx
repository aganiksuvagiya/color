"use client";

import { useCopy } from "@/components/seo/swatch-strip";

// Codes printed on the color itself. `ink` must read at 4.5:1 or better on that color.

/** The HEX code, large; the whole line copies it. */
export function CopyHex({ name, hex, ink }: { name: string; hex: string; ink: string }) {
  const { copied, copy } = useCopy();

  return (
    <button
      type="button"
      onClick={() => copy(hex)}
      aria-label={`Copy ${name} HEX: ${hex}`}
      className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-x-3 gap-y-2 text-left outline-offset-4 focus-visible:outline-2"
      style={{ color: ink, outlineColor: ink }}
    >
      <span className="text-[2.6rem] font-bold leading-none tracking-[-0.03em] tabular-nums">{hex}</span>
      <span className="rounded-full border px-3 py-1.5 text-[13px] font-semibold" style={{ borderColor: `${ink}66` }} aria-hidden="true">
        {copied === hex ? "Copied" : "Copy"}
      </span>
    </button>
  );
}

/** The other formats, one per row; each row copies its value. */
export function CopyValueRows({ name, rows, ink }: { name: string; rows: { label: string; value: string }[]; ink: string }) {
  const { copied, copy } = useCopy();

  return (
    <ul style={{ color: ink }}>
      {rows.map(({ label, value }) => (
        <li key={label} className="border-t" style={{ borderColor: `${ink}33` }}>
          <button
            type="button"
            onClick={() => copy(value)}
            aria-label={`Copy ${name} ${label}: ${value}`}
            className="group/row flex min-h-11 w-full cursor-pointer items-center gap-3 py-2 text-left text-[14px] outline-offset-2 focus-visible:outline-2"
            style={{ outlineColor: ink }}
          >
            <span className="w-14 shrink-0 font-semibold">{label}</span>
            <span className="min-w-0 flex-1 break-words font-mono text-[13px]">{value}</span>
            <span className="shrink-0 text-[13px] font-semibold" aria-hidden="true">
              {copied === value ? (
                "Copied"
              ) : (
                <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="transition-transform duration-200 group-hover/row:-translate-y-0.5">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                </svg>
              )}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
