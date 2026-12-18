"use client";

import { useEffect, useId, useRef, useState } from "react";

import { buildPaletteEmbedHtml } from "@/lib/palette-embed";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
}

function CodeIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </svg>
  );
}

/** The embed preview and its HTML, with a copy button. Shared by the dialog and the generator's Export panel. */
export function PaletteEmbedCode({ name, colors, onCopy }: { name: string; colors: string[]; onCopy?: () => void }) {
  const [copied, setCopied] = useState(false);
  const code = buildPaletteEmbedHtml({ name, colors });
  const codeId = useId();

  return (
    <div>
      {/* The exact HTML people paste, so the preview can't drift from it. Built from escaped text. */}
      <div className="rounded-xl bg-[#f6f2ec] px-4 py-1 [&>div]:my-3!" dangerouslySetInnerHTML={{ __html: code }} />
      <div className="mt-4 flex items-center justify-between gap-3">
        <label htmlFor={codeId} className="text-[13px] font-semibold text-[#1c1712]">
          HTML code
        </label>
        <button
          type="button"
          onClick={() => {
            void copyText(code);
            setCopied(true);
            onCopy?.();
            setTimeout(() => setCopied(false), 2000);
          }}
          className="rounded-full bg-[#1c1712] px-4 py-1.5 text-[13px] font-semibold text-white transition hover:bg-[#c2410c]"
        >
          {copied ? "✓ Copied" : "Copy code"}
        </button>
      </div>
      <textarea
        id={codeId}
        readOnly
        value={code}
        rows={6}
        spellCheck={false}
        onFocus={(e) => e.currentTarget.select()}
        className="mt-2 block w-full resize-y rounded-xl bg-[#f0ebe4] p-3 font-mono text-[11px] leading-5 text-[#1c1712]/75 outline-none focus-visible:ring-2 focus-visible:ring-[#c2410c]/40"
      />
      <p className="mt-2 text-[12px] leading-5 text-[#1c1712]/60">
        Paste it into a blog post or web page, for example a WordPress &ldquo;Custom HTML&rdquo; block. It has no script and loads nothing from HueFlow.
      </p>
    </div>
  );
}

/**
 * "Embed" button for a palette card. Opens a dialog with a preview and the HTML to paste. The
 * dialog's contents render only while it's open, so the page's HTML doesn't carry a copy of every
 * palette's embed code.
 */
export function EmbedPaletteButton({
  name,
  colors,
  variant = "icon",
  className = "",
}: {
  name: string;
  colors: string[];
  /** "icon": a small round button (palette library cards); "text": a pill that says "Embed". */
  variant?: "icon" | "text";
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  const buttonClass =
    variant === "icon"
      ? "grid h-[30px] w-[30px] place-items-center rounded-full text-[#1c1712]/65 ring-1 ring-black/[0.12] transition hover:text-[#1c1712] hover:ring-black/25"
      : "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold text-[#1c1712]/70 ring-1 ring-black/[0.12] transition hover:text-[#1c1712] hover:ring-black/25";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={variant === "icon" ? `Embed ${name} on your site` : undefined}
        title={variant === "icon" ? "Embed on your site" : undefined}
        className={`${buttonClass} ${className}`}
      >
        <CodeIcon />
        {variant === "text" && "Embed"}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        // A click on the backdrop lands on the dialog element itself.
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto w-[min(680px,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-auto rounded-2xl bg-white p-0 text-[#1c1712] shadow-[0_24px_60px_rgba(28,23,18,0.25)] backdrop:bg-[#1c1712]/45"
      >
        {open && (
          <div className="p-5 sm:p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 id={titleId} className="text-[1.15rem] font-semibold tracking-[-0.01em]">
                  Embed this palette
                </h2>
                <p className="mt-1 text-[14px] text-[#1c1712]/60">Show {name} on your blog or website, with every hex code.</p>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#1c1712]/60 transition hover:bg-black/[0.05] hover:text-[#1c1712]"
                aria-label="Close"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <PaletteEmbedCode name={name} colors={colors} />
          </div>
        )}
      </dialog>
    </>
  );
}
