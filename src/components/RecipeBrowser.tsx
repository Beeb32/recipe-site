"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { RecipeCardData } from "@/lib/recipes";
import type { Locale } from "@/lib/locale";
import { t, tagLabel } from "@/lib/i18n";
import { RecipeCard } from "@/components/RecipeCard";
import { Icon } from "@/components/Icons";

// Filter steps chosen from the real data (median ~390 kcal, protein 0-37+ g across 698 recipes).
const CALORIE_STEPS = [300, 450, 600, 800];
const PROTEIN_STEPS = [15, 25, 35];
// The one-click filters under the search field.
const QUICK_TIME = 30;
const QUICK_CALORIES = 450;
const QUICK_PROTEIN = 25;
const TAG_PREVIEW_COUNT = 14;
// Recipes listed at first, and added by each click on "Show more recipes".
const PAGE_SIZE = 20;

const chip = (on: boolean) =>
  `rounded-lg border px-3 py-1.5 text-[13px] transition-colors ${
    on ? "border-accent text-foreground" : "border-black/10 dark:border-white/12 opacity-70 hover:opacity-100"
  }`;

const select = "rounded-lg border border-black/10 dark:border-white/12 bg-card px-3 py-2 text-sm outline-none focus:border-accent";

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
  const [query, setQuery] = useState("");
  const [terms, setTerms] = useState<string[]>([]);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [maxTime, setMaxTime] = useState<number | null>(null);
  const [maxCalories, setMaxCalories] = useState<number | null>(null);
  const [minProtein, setMinProtein] = useState<number | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [tagsExpanded, setTagsExpanded] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // "ninja" has its own one-click filter, so it is not repeated among the categories.
  const categories = allTags.filter((tag) => tag !== "ninja");
  const visibleTags = tagsExpanded ? categories : categories.slice(0, TAG_PREVIEW_COUNT);

  // Every term matches a recipe's name/description or one of its ingredients. The text still being
  // typed counts as a term too, so results filter live; Enter or a comma keeps it as a chip.
  const pending = query.trim().toLowerCase();
  const effectiveTerms = useMemo(
    () => (pending && !terms.includes(pending) ? [...terms, pending] : terms),
    [terms, pending],
  );

  // Ingredient matching runs server-side (the ingredient index is too heavy to send to every visitor):
  // for each term, slug -> total matched quantity, used both to include a recipe and to rank it.
  const [ingredientMatches, setIngredientMatches] = useState<Map<string, Map<string, number>>>(new Map());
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
    effectiveTerms.length > 0 || activeTag !== null || maxTime !== null || maxCalories !== null || minProtein !== null;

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
      const matchesTag = !activeTag || r.tags.includes(activeTag);
      const matchesTime = !maxTime || r.cookTimeMinutes <= maxTime;
      // A recipe without a nutrition estimate can't be said to fit, so an active nutrition filter hides it.
      const matchesCalories = !maxCalories || (r.caloriesPerServing != null && r.caloriesPerServing <= maxCalories);
      const matchesProtein = !minProtein || (r.proteinG != null && r.proteinG >= minProtein);
      return matchesTerms && matchesTag && matchesTime && matchesCalories && matchesProtein;
    });

    // Recipes using the most of the searched ingredients come first (helps use up a surplus).
    const rank = (slug: string) => sets.reduce((sum, { ingredients }) => sum + (ingredients?.get(slug) ?? 0), 0);
    return sets.length > 0 ? [...matches].sort((a, b) => rank(b.slug) - rank(a.slug)) : matches;
  }, [recipes, effectiveTerms, activeTag, maxTime, maxCalories, minProtein, ingredientMatches]);

  // With nothing chosen, showing every recipe at once would be a heavy, unfocused first view,
  // so only the newest 20 are listed; any search or filter looks through all of them.
  const newestFirst = useMemo(
    () => [...recipes].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [recipes],
  );
  const source = hasActiveFilters ? filtered : newestFirst;
  // The count belongs to the search/filter it was raised for, so a new search starts again from the first page.
  const filterKey = [termsKey, activeTag, maxTime, maxCalories, minProtein].join("|");
  const [extra, setExtra] = useState({ key: filterKey, count: PAGE_SIZE });
  if (extra.key !== filterKey) setExtra({ key: filterKey, count: PAGE_SIZE });
  const shown = extra.key === filterKey ? extra.count : PAGE_SIZE;
  const displayed = source.slice(0, shown);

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

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={clearAllFilters}
            aria-pressed={!hasActiveFilters}
            className={chip(!hasActiveFilters)}
          >
            {strings.allTag}
          </button>
          <button
            type="button"
            onClick={() => setMaxTime(maxTime === QUICK_TIME ? null : QUICK_TIME)}
            aria-pressed={maxTime === QUICK_TIME}
            className={chip(maxTime === QUICK_TIME)}
          >
            {strings.thirtyMinOrLess}
          </button>
          <button
            type="button"
            onClick={() => setMaxCalories(maxCalories === QUICK_CALORIES ? null : QUICK_CALORIES)}
            aria-pressed={maxCalories === QUICK_CALORIES}
            className={chip(maxCalories === QUICK_CALORIES)}
          >
            {strings.caloriesUnder(QUICK_CALORIES)}
          </button>
          <button
            type="button"
            onClick={() => setMinProtein(minProtein === QUICK_PROTEIN ? null : QUICK_PROTEIN)}
            aria-pressed={minProtein === QUICK_PROTEIN}
            className={chip(minProtein === QUICK_PROTEIN)}
          >
            {strings.highProtein}
          </button>
          {allTags.includes("ninja") && (
            <button
              type="button"
              onClick={() => setActiveTag(activeTag === "ninja" ? null : "ninja")}
              aria-pressed={activeTag === "ninja"}
              className={chip(activeTag === "ninja")}
            >
              {tagLabel(locale, "ninja")}
            </button>
          )}
          <button
            type="button"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
            className={chip(filtersOpen || (activeTag !== null && activeTag !== "ninja"))}
          >
            {strings.moreFilters} {filtersOpen ? "▴" : "▾"}
          </button>
        </div>

        {filtersOpen && (
          <div className="mt-3 max-w-3xl rounded-xl border border-black/10 dark:border-white/10 p-4">
            <div className="flex flex-wrap gap-3">
              <select
                value={maxTime ?? ""}
                onChange={(e) => setMaxTime(e.target.value ? Number(e.target.value) : null)}
                aria-label={strings.anyCookTime}
                className={select}
              >
                <option value="">{strings.anyCookTime}</option>
                <option value="15">{strings.fifteenMinOrLess}</option>
                <option value="30">{strings.thirtyMinOrLess}</option>
                <option value="60">{strings.oneHourOrLess}</option>
              </select>
              <select
                value={maxCalories ?? ""}
                onChange={(e) => setMaxCalories(e.target.value ? Number(e.target.value) : null)}
                aria-label={strings.estimatedNutrition}
                title={strings.estimatedNutrition}
                className={select}
              >
                <option value="">{strings.anyCalories}</option>
                {CALORIE_STEPS.map((n) => (
                  <option key={n} value={n}>{strings.caloriesUnder(n)}</option>
                ))}
              </select>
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
          <div className="flex items-center gap-4 mb-4 text-sm">
            <span className="opacity-70">{strings.resultsCount(filtered.length)}</span>
            <button type="button" onClick={clearAllFilters} className="underline opacity-70 hover:opacity-100">
              {strings.clearFilters}
            </button>
          </div>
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
