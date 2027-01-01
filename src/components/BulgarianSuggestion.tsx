"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { setLocale } from "@/components/LanguageToggle";

// Visitors whose browser lists Bulgarian but who landed on an English page (for example from a
// Google result) get ONE quiet offer to switch: only on the first page of their first visit.
// Visitors whose browser has no Bulgarian never see it, and nothing happens on its own - search
// engines and people who want English are never redirected. The offer is gone as soon as they
// answer, open another page, or come back later.
const SHOWN_KEY = "howlish-bg-offer-shown";

function alreadyShown(): boolean {
  try {
    return localStorage.getItem(SHOWN_KEY) !== null;
  } catch {
    return true; // storage blocked: better never than on every page
  }
}

// Decided once per page load; remembering it keeps the bar up while this page is open even
// after the "shown" flag below is saved.
let offerOnThisLoad: boolean | null = null;

function shouldOffer(): boolean {
  if (offerOnThisLoad === null) {
    const chosen = /(?:^|;\s*)locale=/.test(document.cookie);
    const readsBulgarian = navigator.languages.some((language) => language.toLowerCase().startsWith("bg"));
    offerOnThisLoad = readsBulgarian && !chosen && !alreadyShown();
  }
  return offerOnThisLoad;
}

const noSubscription = () => () => {};

export function BulgarianSuggestion() {
  // Read in the browser only (the server can't know the visitor's languages), so the bar never
  // appears in the server HTML that search engines see.
  const offer = useSyncExternalStore(noSubscription, shouldOffer, () => false);
  const pathname = usePathname();
  const [landingPage] = useState(pathname);
  const [dismissed, setDismissed] = useState(false);
  // Once the visitor opens another page, the offer stays gone - also if they come back to this one.
  if (pathname !== landingPage && !dismissed) setDismissed(true);

  useEffect(() => {
    if (!offer) return;
    try {
      localStorage.setItem(SHOWN_KEY, "1");
    } catch {}
  }, [offer]);

  if (!offer || dismissed || pathname !== landingPage) return null;

  function stayInEnglish() {
    document.cookie = `locale=en; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    setDismissed(true);
  }

  return (
    <div lang="bg" className="border-b border-accent/25 bg-accent/10 print:hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
        <p>
          <span className="font-semibold">Howlish е и на български.</span>{" "}
          <span className="opacity-75">Всички рецепти и седмичното меню са преведени.</span>
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLocale("bg")}
            className="rounded-full bg-accent text-black font-semibold px-4 py-1.5 hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Премини на български
          </button>
          <button type="button" onClick={stayInEnglish} className="opacity-70 hover:opacity-100 whitespace-nowrap">
            Остани на английски
          </button>
        </div>
      </div>
    </div>
  );
}
