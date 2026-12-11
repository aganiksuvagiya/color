"use client";

import { Fragment, useEffect, useEffectEvent, useMemo, useRef } from "react";

// HueFlow colors in rainbow order. Each newly painted letter takes the next one, so a sweep of the
// mouse leaves a rainbow trail in whatever direction it moves. All are dark enough for white.
const PAINT = ["#E8531F", "#EF7D1A", "#D99A0B", "#3E9B45", "#2A9D8F", "#2F6FD6", "#7C4DDB", "#D23F7C"];

const HOLD_MS = 1800;
const NUDGE_MS = 240;
const WAVE_DELAY_MS = 500;
const WAVE_STEP_MS = 45;
const WAVE_HOLD_MS = 520;

// Autoplay: while nobody is playing with the headline, an unseen hand sweeps across a few letters
// at a time, so it stays alive on its own (and on touch screens).
const AUTO_AFTER_WAVE_MS = 1400;
const AUTO_STEP_MS = 85;
const AUTO_RUN = [5, 9] as const;
const AUTO_GAP_MS = [900, 1900] as const;
const AUTO_RESUME_MS = 2500;

const PAINT_IN = "color 140ms ease-out, transform 460ms cubic-bezier(0.34, 1.8, 0.64, 1)";
const NUDGE_IN = "transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)";
const SETTLE = "color 1000ms ease, transform 750ms cubic-bezier(0.34, 1.35, 0.64, 1)";

export type PaintPart = {
  text: string;
  /** Resting colors from the first letter to the last, as a per-letter gradient. Default: inherit. */
  gradient?: [string, string];
};

type Letter = { char: string; rest?: string };

function mixHex(from: string, to: string, t: number) {
  const a = parseInt(from.slice(1), 16);
  const b = parseInt(to.slice(1), 16);
  const channel = (shift: number) => {
    const x = (a >> shift) & 255;
    const y = (b >> shift) & 255;
    return Math.round(x + (y - x) * t);
  };
  return `rgb(${channel(16)}, ${channel(8)}, ${channel(0)})`;
}

/** Words of all parts, each with its letters, resting colors and the index of its first letter. */
function layout(parts: PaintPart[]) {
  const words: { start: number; letters: Letter[] }[] = [];
  let start = 0;
  for (const part of parts) {
    const count = Array.from(part.text.replace(/ /g, "")).length;
    let k = 0;
    for (const word of part.text.split(" ")) {
      const letters = Array.from(word).map((char) => {
        const t = count > 1 ? k++ / (count - 1) : 0;
        return { char, rest: part.gradient ? mixHex(part.gradient[0], part.gradient[1], t) : undefined };
      });
      words.push({ start, letters });
      start += letters.length;
    }
  }
  return words;
}

const jitter = (range: number) => (Math.random() - 0.5) * range;
const between = ([min, max]: readonly [number, number]) => min + Math.floor(Math.random() * (max - min + 1));

/** A random run of letters for one autoplay sweep, in the order they are painted. */
function autoRun(count: number) {
  const length = Math.min(between(AUTO_RUN), count);
  const start = Math.floor(Math.random() * (count - length + 1));
  const run = Array.from({ length }, (_, k) => start + k);
  return Math.random() < 0.6 ? run : run.reverse();
}

/**
 * Headline whose letters the visitor can "paint": a letter under the mouse takes the next HueFlow
 * color, pops up with a springy tilt and nudges its neighbors, then settles back to its resting
 * color. On load a color wave rolls across once; after that, whenever the mouse is not on it, the
 * headline plays by itself, sweeping across a few letters at a time (paused off screen and in
 * background tabs). With reduced motion there is no wave, no autoplay and no movement, only the
 * color under the mouse.
 *
 * The letters are hidden from assistive tech: give the parent element an `aria-label` with the full
 * text. The text content stays the same for search engines.
 */
export function PaintOnHoverText({ parts }: { parts: PaintPart[] }) {
  const words = useMemo(() => layout(parts), [parts]);
  const rest = useMemo(() => words.flatMap((word) => word.letters.map((letter) => letter.rest)), [words]);

  const root = useRef<HTMLSpanElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const timers = useRef(new Map<number, number>());
  const painted = useRef(new Set<number>());
  const nextColor = useRef(0);
  const reduceMotion = useRef(false);
  const autoTimers = useRef<number[]>([]);
  const userActive = useRef(false);
  const inView = useRef(true);

  const schedule = (i: number, ms: number, fn: () => void) => {
    window.clearTimeout(timers.current.get(i));
    timers.current.set(i, window.setTimeout(fn, ms));
  };

  const settle = (i: number) => {
    const el = letters.current[i];
    if (!el) return;
    painted.current.delete(i);
    el.style.transition = SETTLE;
    el.style.color = rest[i] ?? "";
    el.style.transform = "";
  };

  const nudge = (i: number, side: -1 | 1) => {
    const el = letters.current[i];
    if (!el || painted.current.has(i)) return;
    el.style.transition = NUDGE_IN;
    el.style.transform = `translate(${(side * 0.03).toFixed(2)}em, -0.06em) rotate(${side * 4}deg)`;
    schedule(i, NUDGE_MS, () => settle(i));
  };

  const paint = (i: number, mode: "hover" | "wave") => {
    const el = letters.current[i];
    if (!el) return;
    painted.current.add(i);
    el.style.transition = PAINT_IN;
    el.style.color = PAINT[nextColor.current++ % PAINT.length];
    if (!reduceMotion.current) {
      el.style.transform =
        mode === "wave"
          ? "translateY(-0.14em) scale(1.06)"
          : `translate(${jitter(0.08).toFixed(3)}em, ${(-0.1 + jitter(0.08)).toFixed(3)}em) rotate(${jitter(18).toFixed(1)}deg) scale(1.1)`;
      if (mode === "hover") {
        nudge(i - 1, -1);
        nudge(i + 1, 1);
      }
    }
    schedule(i, mode === "wave" ? WAVE_HOLD_MS : HOLD_MS, () => settle(i));
  };

  const stopAuto = () => {
    autoTimers.current.forEach((id) => window.clearTimeout(id));
    autoTimers.current = [];
  };

  const runAuto = () => {
    stopAuto();
    if (userActive.current || reduceMotion.current) return;
    const count = letters.current.length;
    if (!inView.current || document.hidden || count === 0) {
      autoTimers.current.push(window.setTimeout(runAuto, 1000));
      return;
    }
    const run = autoRun(count);
    run.forEach((i, k) => {
      autoTimers.current.push(window.setTimeout(() => paint(i, "hover"), k * AUTO_STEP_MS));
    });
    autoTimers.current.push(window.setTimeout(runAuto, run.length * AUTO_STEP_MS + between(AUTO_GAP_MS)));
  };

  const startAuto = (delay: number) => {
    stopAuto();
    autoTimers.current.push(window.setTimeout(runAuto, delay));
  };

  const waveAt = useEffectEvent((i: number) => paint(i, "wave"));
  const beginAuto = useEffectEvent((delay: number) => startAuto(delay));
  const endAuto = useEffectEvent(() => stopAuto());

  useEffect(() => {
    const pending = timers.current;
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const waves: number[] = [];
    if (!reduceMotion.current) {
      letters.current.forEach((_, i) => {
        waves.push(window.setTimeout(() => waveAt(i), WAVE_DELAY_MS + i * WAVE_STEP_MS));
      });
      beginAuto(WAVE_DELAY_MS + letters.current.length * WAVE_STEP_MS + AUTO_AFTER_WAVE_MS);
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
    });
    if (root.current) observer.observe(root.current);
    return () => {
      waves.forEach((id) => window.clearTimeout(id));
      pending.forEach((id) => window.clearTimeout(id));
      observer.disconnect();
      endAuto();
    };
  }, [words]);

  return (
    // A block box, so the mouse still counts as "on the headline" over the gaps letters leave when
    // they pop out from under it; an inline span would report a pointer leave there.
    <span
      ref={root}
      aria-hidden="true"
      className="block"
      onPointerEnter={(event) => {
        if (event.pointerType === "touch") return;
        userActive.current = true;
        stopAuto();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "touch") return;
        userActive.current = false;
        startAuto(AUTO_RESUME_MS);
      }}
    >
      {words.map(({ start, letters: chars }, w) => (
        <Fragment key={start}>
          {w > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {chars.map(({ char, rest: restColor }, c) => {
              const i = start + c;
              return (
                <span
                  key={i}
                  ref={(el) => {
                    letters.current[i] = el;
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch") paint(i, "hover");
                  }}
                  className="inline-block cursor-default"
                  style={restColor ? { color: restColor } : undefined}
                >
                  {char}
                </span>
              );
            })}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
