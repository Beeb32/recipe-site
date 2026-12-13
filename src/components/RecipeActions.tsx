"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "@/components/Icons";

/**
 * The rate and save buttons of a recipe. The rating stars stay folded away until asked for.
 * Meant to sit inside a wrapping flex row: the opened panel takes a line of its own.
 */
export function RecipeActions({ rateLabel, save, children }: { rateLabel: string; save: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex w-full gap-2 sm:ml-auto sm:w-auto">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[13px] transition-colors hover:border-accent ${
            open ? "border-accent" : "border-black/10 dark:border-white/12"
          }`}
        >
          <Icon name="star" size={15} />
          {rateLabel}
        </button>
        {save}
      </div>
      {open && <div className="w-full">{children}</div>}
    </>
  );
}
