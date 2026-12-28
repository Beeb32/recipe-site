"use client";

import { useEffect, useMemo, useState } from "react";
import type { Locale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import type { Goal } from "@/lib/planner";
import { ACTIVITIES, AIMS, LIMITS, SEXES, calcRegime, readInput } from "@/lib/nutritionCalc";

const CALC_KEY = "wtc.planner.calc";

type Form = { sex: string; age: string; heightCm: string; weightKg: string; activity: string; aim: string };
const EMPTY: Form = { sex: "", age: "", heightCm: "", weightKg: "", activity: "light", aim: "maintain" };

function loadForm(): Form {
  try {
    const saved = JSON.parse(localStorage.getItem(CALC_KEY) ?? "null");
    if (saved && typeof saved === "object") {
      return {
        sex: String(saved.sex ?? EMPTY.sex),
        age: String(saved.age ?? ""),
        heightCm: String(saved.heightCm ?? ""),
        weightKg: String(saved.weightKg ?? ""),
        activity: String(saved.activity ?? EMPTY.activity),
        aim: String(saved.aim ?? EMPTY.aim),
      };
    }
  } catch {
    /* start empty */
  }
  return EMPTY;
}

// Example daily calories / protein / carbs / fat from body data; "Use as my daily goal" hands the result to the planner.
export function GoalCalculator({ locale, onApply, onClose }: { locale: Locale; onApply: (goal: Goal) => void; onClose: () => void }) {
  const strings = t(locale);
  const [form, setForm] = useState<Form>(() => loadForm());
  const set = (patch: Partial<Form>) => setForm((f) => ({ ...f, ...patch }));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    try {
      localStorage.setItem(CALC_KEY, JSON.stringify(form));
    } catch {
      /* storage unavailable - the details just are not remembered */
    }
  }, [form]);

  const regime = useMemo(() => {
    const input = readInput(form);
    return input ? calcRegime(input) : null;
  }, [form]);

  const input = "w-full rounded-md border border-black/15 dark:border-white/25 bg-transparent px-2 py-1.5 text-sm outline-none focus:border-accent";
  const chip = (active: boolean) =>
    `flex-1 rounded-full border px-3 py-1.5 text-sm transition ${
      active ? "bg-foreground text-background border-foreground" : "border-black/15 dark:border-white/20 hover:border-accent hover:text-accent"
    }`;
  const label = "mb-1 block text-xs font-medium opacity-70";

  const pct = (kcal: number, total: number) => (total > 0 ? Math.round((kcal / total) * 100) : 0);

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/60 sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={strings.calcTitle}
        className="flex w-full max-w-lg max-h-[92vh] flex-col rounded-t-2xl sm:rounded-2xl border border-black/10 dark:border-white/15 bg-background shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-1">
          <h2 className="font-semibold">{strings.calcTitle}</h2>
          <button type="button" onClick={onClose} aria-label={strings.plannerClose} className="rounded-full px-2 py-1 text-lg leading-none opacity-70 hover:opacity-100">
            ×
          </button>
        </div>
        <div className="overflow-y-auto px-4 pb-4">
          <p className="mb-3 text-sm opacity-70">{strings.calcIntro}</p>

          <div className="mb-3">
            <span className={label}>{strings.calcSex}</span>
            <div className="flex gap-2">
              {SEXES.map((s) => (
                <button key={s} type="button" onClick={() => set({ sex: s })} aria-pressed={form.sex === s} className={chip(form.sex === s)}>
                  {strings.calcSexes[s]}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-3 grid grid-cols-3 gap-2">
            <label>
              <span className={label}>{strings.calcAge}</span>
              <input type="number" inputMode="numeric" min={LIMITS.age[0]} max={LIMITS.age[1]} value={form.age} onChange={(e) => set({ age: e.target.value })} className={input} />
            </label>
            <label>
              <span className={label}>{strings.calcHeight}</span>
              <input type="number" inputMode="numeric" min={LIMITS.heightCm[0]} max={LIMITS.heightCm[1]} value={form.heightCm} onChange={(e) => set({ heightCm: e.target.value })} className={input} />
            </label>
            <label>
              <span className={label}>{strings.calcWeight}</span>
              <input type="number" inputMode="decimal" min={LIMITS.weightKg[0]} max={LIMITS.weightKg[1]} step="0.5" value={form.weightKg} onChange={(e) => set({ weightKg: e.target.value })} className={input} />
            </label>
          </div>

          <label className="mb-3 block">
            <span className={label}>{strings.calcActivityLabel}</span>
            <select value={form.activity} onChange={(e) => set({ activity: e.target.value })} className={`${input} bg-background`}>
              {ACTIVITIES.map((a) => (
                <option key={a} value={a}>
                  {strings.calcActivity[a]}
                </option>
              ))}
            </select>
          </label>

          <div className="mb-4">
            <span className={label}>{strings.calcAimLabel}</span>
            <div className="flex flex-wrap gap-2">
              {AIMS.map((a) => (
                <button key={a} type="button" onClick={() => set({ aim: a })} aria-pressed={form.aim === a} className={chip(form.aim === a)}>
                  {strings.calcAims[a]}
                </button>
              ))}
            </div>
          </div>

          {regime ? (
            <div className="rounded-xl border border-black/10 dark:border-white/15 p-3" aria-live="polite">
              <div className="mb-2 text-xs font-medium opacity-70">{strings.calcResultTitle}</div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { v: regime.kcal, u: strings.kcal, l: strings.calories },
                  { v: regime.protein, u: "g", l: strings.protein },
                  { v: regime.carbs, u: "g", l: strings.carbs },
                  { v: regime.fat, u: "g", l: strings.fat },
                ].map((x) => (
                  <div key={x.l} className="rounded-lg bg-black/[0.04] dark:bg-white/[0.06] px-2 py-2 text-center">
                    <div className="text-lg font-semibold leading-tight">
                      {x.v} <span className="text-xs font-normal opacity-70">{locale === "bg" && x.u === "g" ? "г" : x.u}</span>
                    </div>
                    <div className="text-[11px] opacity-70">{x.l}</div>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-xs opacity-70">{strings.calcBurn(regime.bmr, regime.tdee)}</p>
              <p className="mt-1 text-xs opacity-70">
                {strings.calcSplit(
                  pct(regime.protein * 4, regime.kcal),
                  pct(regime.carbs * 4, regime.kcal),
                  pct(regime.fat * 9, regime.kcal),
                )}
              </p>
              <p className="mt-1 text-xs opacity-70">
                {strings.calcFiber}: {regime.fiber} {locale === "bg" ? "г" : "g"} · {strings.calcWater}: {strings.calcLitres(regime.waterL)}
              </p>
              {regime.floored && <p className="mt-1 text-xs text-amber-500">{strings.calcFloor(Math.round(regime.kcal))}</p>}
              <button
                type="button"
                onClick={() => onApply({ kcal: regime.kcal, protein: regime.protein, fat: regime.fat, carbs: regime.carbs })}
                className="mt-3 w-full rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black hover:brightness-110 transition"
              >
                {strings.calcUse}
              </button>
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-black/15 dark:border-white/20 p-3 text-sm opacity-70">{strings.calcFillIn}</p>
          )}

          <p className="mt-3 text-[11px] leading-snug opacity-55">
            {strings.calcDisclaimer} {strings.calcSaved}
          </p>
        </div>
      </div>
    </div>
  );
}
