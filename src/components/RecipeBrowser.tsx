"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import type { RecipeCardData } from "@/lib/recipes";
import type { Locale } from "@/lib/locale";
import { t, tagLabel } from "@/lib/i18n";
import { RecipeCard } from "@/components/RecipeCard";
import { Icon } from "@/components/Icons";

// Filter steps chosen from the real data (828 recipes, 2027-01): a third are ready in 30 min and
// 85% in 90; the median is ~390 kcal per serving, protein 0-37+ g.
const TIME_STEPS = [15, 30, 45, 60, 90];
const CALORIE_STEPS = [200, 300, 400, 500, 600, 800];
const PROTEIN_STEPS = [15, 25, 35];
const TAG_PREVIEW_COUNT = 14;
// Tags that say what kind of dish it is. Every other tag names a cuisine ("italian", "bulgarian"),
// so a cuisine added with new recipes shows up in the cuisine menu by itself.
const DISH_TAGS = new Set([
  "breakfast", "lunch", "dinner", "dessert", "baking", "snack", "salad", "soup", "appetizer", "sandwich",
  "vegetarian", "vegan", "quick", "ninja", "movies",
]);
// Cuisines with at least this many recipes are listed first in the menu.
const POPULAR_CUISINE_MIN = 10;

// Phones: each dropdown fills its grid cell. Wider screens: as wide as its text, in one row.
const dropdown = (on: boolean) =>
  `relative flex min-w-0 items-center rounded-lg border text-[13px] transition-colors focus-within:border-accent sm:inline-flex ${
    on ? "border-accent" : "border-black/10 dark:border-white/12"
  }`;
// Recipes listed at first, and added by each click on "Show more recipes".
const PAGE_SIZE = 20;

const chip = (on: boolean) =>
  `rounded-lg border px-3 py-1.5 text-[13px] transition-colors ${
    on ? "border-accent text-foreground" : "border-black/10 dark:border-white/12 opacity-70 hover:opacity-100"
  }`;

const select = "rounded-lg border border-black/10 dark:border-white/12 bg-card px-3 py-2 text-sm outline-none focus:border-accent";

// The search and filters live in the address (?q=домат,лук&kcal=450&n=40), so "Back" from a
// recipe returns to the same results, and a search can be shared as a link.
const PARAM = {
  terms: "q",
  cuisine: "cuisine",
  tag: "tag",
  time: "time",
  calories: "kcal",
  protein: "protein",
  shown: "n",
} as const;

// One labelled dropdown in the row under the search field: "Време: До 30 мин ▾".
function FilterSelect({
  label,
  value,
  onChange,
  children,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`${dropdown(value !== "")} ${className}`}>
      {/* On phones a chosen value speaks for itself ("До 400 kcal"), so its label is left to screen readers. */}
      <span className={`shrink-0 pl-3 ${value ? "opacity-70 max-sm:sr-only" : "opacity-55"}`}>{label}:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        // field-sizing: as wide as the chosen option, not the longest one in the list (where supported).
        className={`min-w-0 flex-1 appearance-none cursor-pointer truncate bg-transparent py-1.5 pr-8 outline-none sm:flex-none sm:pl-1 sm:[field-sizing:content] ${
          value ? "pl-3 font-semibold text-foreground" : "pl-1 opacity-80"
        } [&>option]:bg-card [&>optgroup]:bg-card`}
      >
        {children}
      </select>
      <svg aria-hidden viewBox="0 0 12 12" className="pointer-events-none absolute right-2.5 h-3 w-3 opacity-60">
        <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </label>
  );
}

function numberParam(value: string | null): number | null {
  const n = Number(value);
  return value && Number.isInteger(n) && n > 0 ? n : null;
}

// Ingredient lookups already made in this visit. It outlives the page, so coming back from a
// recipe shows the full results at once instead of looking every word up again.
const ingredientCache = new Map<string, Map<string, number>>();

export function RecipeBrowser({
  recipes,
  allTags,
  locale,
}: {
  recipes: RecipeCardData[];
  allTags: string[];
  locale: Locale;
}) {
  const strings = t(locale);
  // Read once, when the page opens: from then on the page writes the address, not the other way round.
  const params = useSearchParams();
  const [query, setQuery] = useState("");
  const [terms, setTerms] = useState<string[]>(() => {
    const words = (params.get(PARAM.terms) ?? "").split(",").map((word) => word.trim().toLowerCase());
    return [...new Set(words.filter(Boolean))];
  });
  const [activeTag, setActiveTag] = useState<string | null>(() => {
    const tag = params.get(PARAM.tag);
    return tag && allTags.includes(tag) && DISH_TAGS.has(tag) ? tag : null;
  });
  const [cuisine, setCuisine] = useState<string | null>(() => {
    const tag = params.get(PARAM.cuisine);
    return tag && allTags.includes(tag) && !DISH_TAGS.has(tag) ? tag : null;
  });
  const [maxTime, setMaxTime] = useState<number | null>(() => numberParam(params.get(PARAM.time)));
  const [maxCalories, setMaxCalories] = useState<number | null>(() => numberParam(params.get(PARAM.calories)));
  const [minProtein, setMinProtein] = useState<number | null>(() => numberParam(params.get(PARAM.protein)));
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [tagsExpanded, setTagsExpanded] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Kinds of dish go under "More filters"; cuisines get their own menu.
  const categories = allTags.filter((tag) => DISH_TAGS.has(tag));
  const visibleTags = tagsExpanded ? categories : categories.slice(0, TAG_PREVIEW_COUNT);

  // Cuisines with their recipe counts: the big ones first, then the rest from A to Z in the page's language.
  const cuisineMenu = useMemo(() => {
    const counts = new Map<string, number>();
    for (const recipe of recipes) {
      for (const tag of recipe.tags) {
        if (!DISH_TAGS.has(tag)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    const label = (tag: string) => {
      const text = tagLabel(locale, tag);
      return locale === "en"
        ? text.replace(/\b\w/g, (letter) => letter.toUpperCase())
        : text.charAt(0).toUpperCase() + text.slice(1);
    };
    const all = [...counts].map(([tag, count]) => ({ tag, count, label: label(tag) }));
    const popular = all.filter((c) => c.count >= POPULAR_CUISINE_MIN).sort((a, b) => b.count - a.count);
    const other = all
      .filter((c) => c.count < POPULAR_CUISINE_MIN)
      .sort((a, b) => a.label.localeCompare(b.label, locale));
    return { popular, other };
  }, [recipes, locale]);

  // Every term matches a recipe's name/description or one of its ingredients. The text still being
  // typed counts as a term too, so results filter live; Enter or a comma keeps it as a chip.
  const pending = query.trim().toLowerCase();
  const effectiveTerms = useMemo(
    () => (pending && !terms.includes(pending) ? [...terms, pending] : terms),
    [terms, pending],
  );

  // Ingredient matching runs server-side (the ingredient index is too heavy to send to every visitor):
  // for each term, slug -> total matched quantity, used both to include a recipe and to rank it.
  const [ingredientMatches, setIngredientMatches] = useState<Map<string, Map<string, number>>>(() => new Map(ingredientCache));
  const termsKey = effectiveTerms.join("\0");

  useEffect(() => {
    const missing = effectiveTerms.filter((term) => !ingredientMatches.has(term));
    if (missing.length === 0) return;
    const timeoutId = setTimeout(() => {
      for (const term of missing) {
        fetch("/api/ingredient-search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ingredients: [term] }),
        })
          .then((res) => (res.ok ? res.json() : null))
          .then((data: { results: { slug: string; rank: number }[] } | null) => {
            if (!data) return;
            const found = new Map(data.results.map((r) => [r.slug, r.rank]));
            ingredientCache.set(term, found);
            setIngredientMatches((prev) => new Map(prev).set(term, found));
          })
          .catch(() => {});
      }
    }, 250);
    return () => clearTimeout(timeoutId);
    // termsKey is the stable identity of effectiveTerms (a new array on every render).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [termsKey]);

  const loading = effectiveTerms.some((term) => !ingredientMatches.has(term));

  const hasActiveFilters =
    effectiveTerms.length > 0 ||
    cuisine !== null ||
    activeTag !== null ||
    maxTime !== null ||
    maxCalories !== null ||
    minProtein !== null;

  const filtered = useMemo(() => {
    // While a longer word is still being looked up, keep showing what its beginning matched.
    const matchesFor = (term: string) => {
      for (let length = term.length; length > 0; length--) {
        const found = ingredientMatches.get(term.slice(0, length));
        if (found) return found;
      }
      return undefined;
    };
    const sets = effectiveTerms.map((term) => ({ term, ingredients: matchesFor(term) }));

    const matches = recipes.filter((r) => {
      const matchesTerms = sets.every(
        ({ term, ingredients }) =>
          r.title.toLowerCase().includes(term) ||
          r.description.toLowerCase().includes(term) ||
          (ingredients?.has(r.slug) ?? false),
      );
      const matchesCuisine = !cuisine || r.tags.includes(cuisine);
      const matchesTag = !activeTag || r.tags.includes(activeTag);
      const matchesTime = !maxTime || r.cookTimeMinutes <= maxTime;
      // A recipe without a nutrition estimate can't be said to fit, so an active nutrition filter hides it.
      const matchesCalories = !maxCalories || (r.caloriesPerServing != null && r.caloriesPerServing <= maxCalories);
      const matchesProtein = !minProtein || (r.proteinG != null && r.proteinG >= minProtein);
      return matchesTerms && matchesCuisine && matchesTag && matchesTime && matchesCalories && matchesProtein;
    });

    // Recipes using the most of the searched ingredients come first (helps use up a surplus).
    const rank = (slug: string) => sets.reduce((sum, { ingredients }) => sum + (ingredients?.get(slug) ?? 0), 0);
    return sets.length > 0 ? [...matches].sort((a, b) => rank(b.slug) - rank(a.slug)) : matches;
  }, [recipes, effectiveTerms, cuisine, activeTag, maxTime, maxCalories, minProtein, ingredientMatches]);

  // With nothing chosen, showing every recipe at once would be a heavy, unfocused first view,
  // so only the newest 20 are listed; any search or filter looks through all of them.
  const newestFirst = useMemo(
    () => [...recipes].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [recipes],
  );
  const source = hasActiveFilters ? filtered : newestFirst;
  // The count belongs to the search/filter it was raised for, so a new search starts again from the first page.
  const filterKey = [termsKey, cuisine, activeTag, maxTime, maxCalories, minProtein].join("|");
  const [extra, setExtra] = useState(() => ({ key: filterKey, count: numberParam(params.get(PARAM.shown)) ?? PAGE_SIZE }));
  if (extra.key !== filterKey) setExtra({ key: filterKey, count: PAGE_SIZE });
  const shown = extra.key === filterKey ? extra.count : PAGE_SIZE;
  const displayed = source.slice(0, shown);

  // Keep the address in step with what is on screen. replaceState swaps the current history
  // entry instead of adding one per keystroke, so "Back" still leaves the page in one step.
  useEffect(() => {
    const next = new URLSearchParams();
    if (effectiveTerms.length > 0) next.set(PARAM.terms, effectiveTerms.join(","));
    if (cuisine) next.set(PARAM.cuisine, cuisine);
    if (activeTag) next.set(PARAM.tag, activeTag);
    if (maxTime) next.set(PARAM.time, String(maxTime));
    if (maxCalories) next.set(PARAM.calories, String(maxCalories));
    if (minProtein) next.set(PARAM.protein, String(minProtein));
    if (shown > PAGE_SIZE) next.set(PARAM.shown, String(shown));
    const search = next.toString() ? `?${next.toString()}` : "";
    if (search !== window.location.search) {
      window.history.replaceState(null, "", `${window.location.pathname}${search}${window.location.hash}`);
    }
    // termsKey stands for effectiveTerms (a new array on every render).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [termsKey, cuisine, activeTag, maxTime, maxCalories, minProtein, shown]);

  function addTerm() {
    if (pending && !terms.includes(pending)) setTerms((prev) => [...prev, pending]);
    setQuery("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    addTerm();
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === ",") {
      e.preventDefault();
      addTerm();
    } else if (e.key === "Backspace" && query.length === 0 && terms.length > 0) {
      setTerms((prev) => prev.slice(0, -1));
    }
  }

  function clearAllFilters() {
    setQuery("");
    setTerms([]);
    setCuisine(null);
    setActiveTag(null);
    setMaxTime(null);
    setMaxCalories(null);
    setMinProtein(null);
  }

  return (
    <div>
      <section className="pt-10 sm:pt-14 pb-8">
        <h1 className="text-3xl sm:text-[46px] font-semibold tracking-tight leading-tight">{strings.heroTitle}</h1>
        <p className="mt-3 opacity-65">{strings.heroSub(recipes.length)}</p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 flex max-w-2xl items-center gap-3 rounded-xl border border-black/10 dark:border-white/12 bg-card py-1.5 pl-4 pr-1.5 focus-within:border-accent transition-colors"
        >
          <Icon name="search" size={20} className="hidden sm:block opacity-50" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={strings.searchPlaceholder}
            aria-label={strings.searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent py-2.5 text-base outline-none"
          />
          <button type="submit" className="rounded-lg bg-accent px-4 sm:px-6 py-3 text-sm font-semibold text-black hover:brightness-110 transition">
            {strings.searchButton}
          </button>
        </form>

        {terms.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {terms.map((term) => (
              <span key={term} className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-2.5 py-1 text-xs text-background">
                {term}
                <button
                  type="button"
                  onClick={() => setTerms((prev) => prev.filter((x) => x !== term))}
                  aria-label={strings.removeIngredient(term)}
                  className="opacity-70 hover:opacity-100"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <FilterSelect
            label={strings.filterTime}
            value={maxTime ? String(maxTime) : ""}
            onChange={(value) => setMaxTime(value ? Number(value) : null)}
          >
            <option value="">{strings.filterAny}</option>
            {TIME_STEPS.map((n) => (
              <option key={n} value={n}>{strings.upToMinutes(n)}</option>
            ))}
          </FilterSelect>
          <FilterSelect
            label={strings.filterCalories}
            value={maxCalories ? String(maxCalories) : ""}
            onChange={(value) => setMaxCalories(value ? Number(value) : null)}
          >
            <option value="">{strings.filterAny}</option>
            {CALORIE_STEPS.map((n) => (
              <option key={n} value={n}>{strings.upToCalories(n)}</option>
            ))}
          </FilterSelect>
          {/* Phones: cuisine and "More filters" share the second row. */}
          <div className="col-span-2 flex gap-2 sm:contents">
            {(cuisineMenu.popular.length > 0 || cuisineMenu.other.length > 0) && (
              <FilterSelect
                label={strings.filterCuisine}
                value={cuisine ?? ""}
                onChange={(value) => setCuisine(value || null)}
                className="flex-1 sm:flex-none"
              >
                <option value="">{strings.filterAny}</option>
                {cuisineMenu.popular.length > 0 && (
                  <optgroup label={strings.cuisinesPopular}>
                    {cuisineMenu.popular.map((c) => (
                      <option key={c.tag} value={c.tag}>{`${c.label} (${c.count})`}</option>
                    ))}
                  </optgroup>
                )}
                {cuisineMenu.other.length > 0 && (
                  <optgroup label={strings.cuisinesOther}>
                    {cuisineMenu.other.map((c) => (
                      <option key={c.tag} value={c.tag}>{`${c.label} (${c.count})`}</option>
                    ))}
                  </optgroup>
                )}
              </FilterSelect>
            )}
            <button
              type="button"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              className={`${chip(filtersOpen || activeTag !== null || minProtein !== null)} shrink-0 whitespace-nowrap`}
            >
              {strings.moreFilters} {filtersOpen ? "▴" : "▾"}
            </button>
          </div>
          {/* Only when there is something to clear: words in the search or any filter. On phones it gets its own row. */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="col-span-2 inline-flex items-center gap-1.5 justify-self-start rounded-lg px-2 py-1.5 text-[13px] opacity-70 transition hover:text-accent hover:opacity-100"
            >
              <svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3">
                <path d="M3 3l6 6M9 3l-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              {strings.clearAll}
            </button>
          )}
        </div>

        {filtersOpen && (
          <div className="mt-3 max-w-3xl rounded-xl border border-black/10 dark:border-white/10 p-4">
            <div className="flex flex-wrap gap-3">
              <select
                value={minProtein ?? ""}
                onChange={(e) => setMinProtein(e.target.value ? Number(e.target.value) : null)}
                aria-label={strings.estimatedNutrition}
                title={strings.estimatedNutrition}
                className={select}
              >
                <option value="">{strings.anyProtein}</option>
                {PROTEIN_STEPS.map((n) => (
                  <option key={n} value={n}>{strings.proteinAtLeast(n)}</option>
                ))}
              </select>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {visibleTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag === activeTag ? null : tag)}
                  aria-pressed={activeTag === tag}
                  className={`${chip(activeTag === tag)} capitalize`}
                >
                  {tagLabel(locale, tag)}
                </button>
              ))}
              {categories.length > TAG_PREVIEW_COUNT && (
                <button
                  type="button"
                  onClick={() => setTagsExpanded((prev) => !prev)}
                  className="rounded-lg border border-dashed border-black/20 dark:border-white/20 px-3 py-1.5 text-[13px] opacity-70 hover:opacity-100"
                >
                  {tagsExpanded ? strings.showLessTags : strings.showMoreTags}
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      <div ref={resultsRef} id="recipes" className="scroll-mt-20 border-t border-black/10 dark:border-white/10 pt-7">
        {!hasActiveFilters && <h2 className="text-2xl font-semibold tracking-tight mb-4">{strings.newlyAdded}</h2>}
        {hasActiveFilters && (
          <p className="mb-4 text-sm opacity-70">{strings.resultsCount(filtered.length)}</p>
        )}

        {displayed.length === 0 ? (
          !loading && <p className="text-sm opacity-70">{strings.noRecipesMatch}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayed.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} locale={locale} />
            ))}
          </div>
        )}

        {source.length > shown && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExtra({ key: filterKey, count: shown + PAGE_SIZE })}
              className="rounded-lg border border-black/10 dark:border-white/12 px-6 py-3 text-sm font-semibold opacity-80 hover:border-accent hover:opacity-100 transition-colors"
            >
              {strings.showMoreRecipes} ({source.length - shown})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
