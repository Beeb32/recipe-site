"use client";

import { useState } from "react";
import type { Locale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { scaleLine } from "@/lib/scale";

const MIN = 1;
const MAX = 24;

/** The ingredient list with a servings stepper: change the number and every amount is recalculated. */
export function ServingsScaler({ items, baseServings, locale }: { items: string[]; baseServings: number; locale: Locale }) {
  const strings = t(locale);
  const base = Math.max(baseServings, 1);
  const [servings, setServings] = useState(base);
  const factor = servings / base;
  const changed = servings !== base;

  const step = (delta: number) => setServings((n) => Math.min(MAX, Math.max(MIN, n + delta)));
  const btn =
    "flex h-7 w-7 flex-none items-center justify-center rounded-full border border-black/15 dark:border-white/25 text-lg leading-none transition hover:border-accent hover:text-accent disabled:opacity-30 disabled:hover:border-black/15 dark:disabled:hover:border-white/25 disabled:hover:text-inherit";

  return (
    <>
      <h2 className="font-semibold mb-3">{strings.ingredients}</h2>
      <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-black/10 dark:border-white/10 py-2 pl-3 pr-1.5">
        <span className="text-sm opacity-70">{strings.servingsLabel}</span>
        <div className="flex items-center gap-1">
          <button type="button" className={btn} onClick={() => step(-1)} disabled={servings <= MIN} aria-label={strings.servingsFewer}>
            −
          </button>
          <span className="min-w-6 text-center font-semibold tabular-nums" aria-live="polite">
            {servings}
          </span>
          <button type="button" className={btn} onClick={() => step(1)} disabled={servings >= MAX} aria-label={strings.servingsMore}>
            +
          </button>
        </div>
      </div>
      {changed && (
        <p className="mb-3 -mt-2 text-xs opacity-60">
          {strings.servingsScaledNote(base)}{" "}
          <button type="button" className="text-accent hover:underline" onClick={() => setServings(base)}>
            {strings.servingsReset}
          </button>
        </p>
      )}
      <ul className="space-y-2 text-sm">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="opacity-50">•</span>
            <span>{changed ? scaleLine(item, factor) : item}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
