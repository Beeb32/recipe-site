"use client";

import { useState } from "react";
import type { Locale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import type { MulticookerInfo } from "@/lib/recipes";

/** The recipe's steps; recipes that have a Ninja Foodi version get a Standard / Ninja Foodi switch. */
export function MethodTabs({ steps, multicooker, locale }: { steps: string[]; multicooker: MulticookerInfo | null; locale: Locale }) {
  const strings = t(locale);
  const [mode, setMode] = useState<"standard" | "ninja">("standard");
  const ninja = mode === "ninja" && multicooker !== null;
  const shown = ninja ? multicooker.steps : steps;

  const tab = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm transition ${active ? "bg-accent text-black font-medium" : "border border-black/15 dark:border-white/25 hover:border-accent hover:text-accent"}`;

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold">{strings.steps}</h2>
        {multicooker && (
          <div className="flex gap-2" role="tablist">
            <button type="button" role="tab" aria-selected={!ninja} className={tab(!ninja)} onClick={() => setMode("standard")}>
              {strings.methodStandard}
            </button>
            <button type="button" role="tab" aria-selected={ninja} className={tab(ninja)} onClick={() => setMode("ninja")}>
              {strings.methodNinja}
            </button>
          </div>
        )}
      </div>

      {ninja && multicooker && (
        <div className="mb-4 rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-4 text-sm">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-accent px-3 py-1 text-xs text-accent">{strings.ninjaTotal(multicooker.minutes)}</span>
            {multicooker.programs.map((p) => (
              <span key={p} className="rounded-full border border-black/10 dark:border-white/15 px-3 py-1 text-xs">
                {strings.ninjaPrograms[p] ?? p}
              </span>
            ))}
          </div>
          {multicooker.tip && <p className="mb-2 leading-relaxed">💡 {multicooker.tip}</p>}
          <p className="text-xs opacity-60 leading-relaxed">{strings.ninjaNote}</p>
        </div>
      )}

      <ol className="space-y-3 text-sm">
        {shown.map((step, i) => (
          <li key={i} className="flex gap-3">
            <span className="font-medium opacity-50">{i + 1}.</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </>
  );
}
