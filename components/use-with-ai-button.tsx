"use client";

import { useId, useState } from "react";

import { PaletteDialog } from "@/components/palette-dialog";
import { useCopy } from "@/components/seo/swatch-strip";
import { buildAiThemePrompt, lovableHref, type AiTheme } from "@/lib/ai-theme-prompt";

/** Counts which themes people take to an AI builder. The business name is never sent. */
function track(action: "copy_prompt" | "open_lovable", theme: AiTheme) {
  const { gtag } = window as { gtag?: (...args: unknown[]) => void };
  gtag?.("event", "ai_theme", { action, theme: theme.name, page: theme.pagePath });
}

function AiThemePrompt({ theme }: { theme: AiTheme }) {
  const [businessName, setBusinessName] = useState("");
  const { copied, copy } = useCopy();
  const nameId = useId();
  const promptId = useId();
  const prompt = buildAiThemePrompt(theme, businessName);

  return (
    <div>
      <label htmlFor={nameId} className="text-[13px] font-semibold">
        Business name <span className="font-normal text-[#1c1712]/60">(optional)</span>
      </label>
      <input
        id={nameId}
        type="text"
        value={businessName}
        maxLength={80}
        autoComplete="organization"
        onChange={(e) => setBusinessName(e.target.value)}
        className="mt-2 block w-full rounded-xl bg-white px-3 py-2.5 text-[16px] outline-none ring-1 ring-black/[0.14] focus-visible:ring-2 focus-visible:ring-[#c2410c]/60"
      />

      <label htmlFor={promptId} className="mt-5 block text-[13px] font-semibold">
        Prompt
      </label>
      <textarea
        id={promptId}
        readOnly
        value={prompt}
        rows={11}
        spellCheck={false}
        className="mt-2 block w-full resize-y rounded-xl bg-[#f0ebe4] p-3 font-mono text-[12px] leading-5 text-[#1c1712]/80 outline-none focus-visible:ring-2 focus-visible:ring-[#c2410c]/40"
      />

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            copy(prompt);
            track("copy_prompt", theme);
          }}
          className="min-h-11 min-w-[8.25rem] rounded-full bg-[#1c1712] px-5 text-[14px] font-semibold text-white transition hover:bg-[#c2410c]"
        >
          {copied === prompt ? "✓ Copied" : "Copy prompt"}
        </button>
        <a
          href={lovableHref(prompt)}
          target="_blank"
          rel="noopener noreferrer nofollow"
          onClick={() => track("open_lovable", theme)}
          className="inline-flex min-h-11 items-center rounded-full px-5 text-[14px] font-semibold text-[#1c1712]/80 ring-1 ring-black/[0.14] transition hover:text-[#1c1712] hover:ring-black/30"
        >
          Open in Lovable<span aria-hidden="true">&nbsp;↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      <p className="mt-3 text-[13px] leading-5 text-[#1c1712]/60">Lovable opens with this prompt filled in. Nothing is built until you send it.</p>
    </div>
  );
}

/** "Use with AI" on an industry palette card: a prompt that hands the theme to an AI website builder. */
export function UseWithAiButton({ theme }: { theme: AiTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="rounded-full bg-[#1c1712] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#c2410c]"
      >
        Use with AI
      </button>
      <PaletteDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Build a website with this theme"
        intro="Paste the prompt into ChatGPT, Claude, Cursor, v0 or any AI website builder. It gives every color a job, so the AI doesn't pick its own."
      >
        <AiThemePrompt theme={theme} />
      </PaletteDialog>
    </>
  );
}
