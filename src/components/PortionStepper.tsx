"use client";

import { MAX_SERVINGS, MIN_SERVINGS } from "@/lib/planner";
import type { Locale } from "@/lib/locale";
import { t } from "@/lib/i18n";

/**
 * A small "− 4 +" stepper for a number of servings. `text` is shown between the buttons instead of the bare
 * number (e.g. "4 servings" on a dish card); `size` picks the button size.
 */
export function PortionStepper({
  value,
  onChange,
  locale,
  text,
  size = "md",
}: {
  value: number;
  onChange: (next: number) => void;
  locale: Locale;
  text?: string;
  size?: "sm" | "md";
}) {
  const strings = t(locale);
  const step = (delta: number) => onChange(Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, value + delta)));
  const btn = `flex flex-none items-center justify-center rounded-full border border-black/15 dark:border-white/25 leading-none transition hover:border-accent hover:text-accent disabled:opacity-30 disabled:hover:border-black/15 dark:disabled:hover:border-white/25 disabled:hover:text-inherit ${
    // "sm" is for the dish cards: finger-sized on the phone layout, compact in the desktop grid (md and up)
    size === "sm" ? "h-8 w-8 text-lg md:h-5 md:w-5 md:text-sm" : "h-7 w-7 text-lg"
  }`;
  return (
    <div className="inline-flex items-center gap-1">
      <button type="button" className={btn} onClick={() => step(-1)} disabled={value <= MIN_SERVINGS} aria-label={strings.servingsFewer}>
        −
      </button>
      <span
        className={`text-center tabular-nums ${size === "sm" ? "min-w-16 text-xs md:min-w-14 md:text-[11px]" : "min-w-6 font-semibold"}`}
        aria-live="polite"
      >
        {text ?? value}
      </span>
      <button type="button" className={btn} onClick={() => step(1)} disabled={value >= MAX_SERVINGS} aria-label={strings.servingsMore}>
        +
      </button>
    </div>
  );
}
