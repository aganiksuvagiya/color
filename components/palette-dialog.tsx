"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

/** The dialog behind a palette card's buttons. Its contents render only while it's open. */
export function PaletteDialog({
  open,
  onClose,
  title,
  intro,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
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
                {title}
              </h2>
              <p className="mt-1 text-[14px] text-[#1c1712]/60">{intro}</p>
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
          {children}
        </div>
      )}
    </dialog>
  );
}
