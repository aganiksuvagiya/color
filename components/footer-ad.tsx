"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// Native banner from the ad network (owner's code, 2026-12-10). The script looks for the
// `container-<key>` element and fills it with ads.
const AD_KEY = "6d475ff6d3bd6e40dfd40a5f2f616def";
const AD_SRC = `https://bauval.org/21/${AD_KEY}`;

// Pages that stay ad-free: legal and account pages (see "Ads" in docs/GROWTH-PLAN.md).
const AD_FREE = ["/about", "/contact", "/privacy", "/terms", "/profile", "/admin"];

function isAdFree(pathname: string) {
  return AD_FREE.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

/**
 * Sponsored band at the top of the footer. The ad script loads only when the footer comes
 * near the screen, so it never slows the page itself. Nothing shows until an ad has really
 * been placed: with an ad blocker or no fill, the band takes no space at all.
 */
export function FooterAd() {
  const pathname = usePathname();
  const hidden = isAdFree(pathname);

  if (hidden) return null;
  return <FooterAdSlot />;
}

function FooterAdSlot() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    if (!wrapper || !container) return;

    let script: HTMLScriptElement | null = null;
    const markFilled = () => {
      if (container.childElementCount > 0) setFilled(true);
    };
    const filling = new MutationObserver(markFilled);
    filling.observe(container, { childList: true });

    const load = () => {
      if (script) return;
      script = document.createElement("script");
      script.async = true;
      script.src = AD_SRC;
      script.setAttribute("data-cfasync", "false");
      script.setAttribute("fetchpriority", "high");
      wrapper.appendChild(script);
    };

    let nearScreen: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      nearScreen = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            load();
            nearScreen?.disconnect();
          }
        },
        { rootMargin: "800px 0px" },
      );
      nearScreen.observe(wrapper);
    } else {
      load();
    }

    return () => {
      nearScreen?.disconnect();
      filling.disconnect();
      script?.remove();
      container.replaceChildren();
    };
  }, []);

  return (
    <div ref={wrapperRef} className={filled ? "mx-auto max-w-[1400px] px-6 pt-12 sm:px-8" : undefined}>
      {filled && (
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1c1712]/60">Sponsored</p>
          <p className="text-xs text-[#1c1712]/60">Ads help keep HueFlow free</p>
        </div>
      )}
      <div className={filled ? "overflow-hidden rounded-2xl bg-[#FAFAF9] p-3 ring-1 ring-black/[0.06] sm:p-4" : undefined}>
        <div id={`container-${AD_KEY}`} ref={containerRef} />
      </div>
    </div>
  );
}
