// Pure logic for the weekly meal planner (no React, no server code), so it is easy to test.

export const MEALS = ["breakfast", "lunch", "dinner"] as const;
export type Meal = (typeof MEALS)[number];

// The slim recipe shape the planner works with (a small subset of the homepage's card data).
export type PlanRecipe = {
  slug: string;
  title: string;
  emoji: string;
  kcal: number | null;
  protein: number | null;
  // Per serving, like kcal and protein (null = not estimated).
  carbs: number | null;
  fat: number | null;
  time: number;
  servings: number;
  tags: string[];
  // Estimated grams of one serving (approximate - worked out from the ingredients), null when unknown.
  grams: number | null;
};

// "<day 0-6, Monday first>-<meal>" -> the dishes planned for that meal, in order (e.g. a soup, then a salad).
// `servings` is how many servings to cook; when it is missing the recipe's own number is meant.
export type Dish = { slug: string; servings?: number };
export type Plan = Record<string, Dish[]>;
// fat and carbs (grams) are optional targets: they only exist once the goal came from the calculator or was typed in
export type Goal = { kcal: number; protein: number; fat?: number; carbs?: number };
export const DEFAULT_GOAL: Goal = { kcal: 2000, protein: 90 };

// A meal can be several dishes (soup + salad + main), up to this many.
export const MAX_PER_SLOT = 4;

// How many servings can be planned for one dish (the same range as the recipe page's servings stepper).
export const MIN_SERVINGS = 1;
export const MAX_SERVINGS = 24;
export const DEFAULT_PORTIONS = 4;

export function slotKey(day: number, meal: Meal): string {
  return `${day}-${meal}`;
}

/** A servings number kept to a whole number inside the allowed range; anything else is `undefined` ("as the recipe says"). */
export function cleanServings(v: unknown): number | undefined {
  const n = typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
  if (!Number.isFinite(n)) return undefined;
  return Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, Math.round(n)));
}

/** How many servings of this dish are planned: the chosen number, else what the recipe makes. */
export function dishServings(dish: Dish, recipe: { servings: number }): number {
  return dish.servings ?? Math.max(1, recipe.servings);
}

// ---- plan editing (all pure: they return a new plan and never change the one passed in) ----

export type DishRef = { key: string; index: number };

const dish = (slug: string, servings?: number): Dish => {
  const s = cleanServings(servings);
  return s === undefined ? { slug } : { slug, servings: s };
};

/**
 * Reads a saved plan. The oldest plans keep ONE slug string per slot, later ones a list of slug strings;
 * the current form is a list of `{ slug, servings }`. All of them are accepted. Anything unreadable is dropped.
 */
export function normalizePlan(raw: unknown): Plan {
  const plan: Plan = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return plan;
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    const dishes: Dish[] = [];
    for (const item of Array.isArray(value) ? value : [value]) {
      const slug = typeof item === "string" ? item : (item as { slug?: unknown } | null)?.slug;
      if (typeof slug !== "string" || slug.length === 0 || dishes.some((d) => d.slug === slug)) continue;
      dishes.push(dish(slug, typeof item === "object" && item ? (item as { servings?: unknown }).servings as number : undefined));
    }
    if (dishes.length > 0) plan[key] = dishes.slice(0, MAX_PER_SLOT);
  }
  return plan;
}

function withSlot(plan: Plan, key: string, dishes: Dish[]): Plan {
  const next: Plan = { ...plan };
  if (dishes.length > 0) next[key] = dishes;
  else delete next[key];
  return next;
}

/** Adds a dish to the end of a meal. Does nothing if the recipe is already there or the meal is full. */
export function addDish(plan: Plan, key: string, slug: string, servings?: number): Plan {
  const list = plan[key] ?? [];
  if (list.some((d) => d.slug === slug) || list.length >= MAX_PER_SLOT) return plan;
  return withSlot(plan, key, [...list, dish(slug, servings)]);
}

/** Puts another recipe in place of the dish at `index` (if that recipe is already in the meal, the two merge). */
export function replaceDish(plan: Plan, key: string, index: number, slug: string, servings?: number): Plan {
  const list = plan[key] ?? [];
  if (index < 0 || index >= list.length) return addDish(plan, key, slug, servings);
  const next = list.map((d, i) => (i === index ? dish(slug, servings) : d));
  const deduped = next.filter((d, i) => next.findIndex((x) => x.slug === d.slug) === i);
  return withSlot(plan, key, deduped);
}

/** Sets how many servings of one dish are planned. */
export function setDishServings(plan: Plan, key: string, index: number, servings: number): Plan {
  const list = plan[key] ?? [];
  const current = list[index];
  const wanted = cleanServings(servings);
  if (!current || wanted === undefined || current.servings === wanted) return plan;
  return withSlot(plan, key, list.map((d, i) => (i === index ? { slug: d.slug, servings: wanted } : d)));
}

export function removeDish(plan: Plan, key: string, index: number): Plan {
  const list = plan[key] ?? [];
  if (index < 0 || index >= list.length) return plan;
  return withSlot(plan, key, list.filter((_, i) => i !== index));
}

/** Moves a dish (with its servings) to the end of another meal. If that meal already has the recipe, the dish just leaves its old meal. */
export function moveDish(plan: Plan, from: DishRef, toKey: string): Plan {
  const source = plan[from.key] ?? [];
  const moving = source[from.index];
  if (!moving || from.key === toKey) return plan;
  const target = plan[toKey] ?? [];
  const already = target.some((d) => d.slug === moving.slug);
  if (!already && target.length >= MAX_PER_SLOT) return plan;
  const next = withSlot(plan, from.key, source.filter((_, i) => i !== from.index));
  return already ? next : withSlot(next, toKey, [...target, moving]);
}

/** Swaps two dishes (in the same meal this just reorders them). Does nothing if it would put a recipe in a meal twice. */
export function swapDishes(plan: Plan, a: DishRef, b: DishRef): Plan {
  const listA = plan[a.key] ?? [];
  const listB = plan[b.key] ?? [];
  const dishA = listA[a.index];
  const dishB = listB[b.index];
  if (!dishA || !dishB || (a.key === b.key && a.index === b.index)) return plan;
  if (a.key === b.key) {
    const next = [...listA];
    next[a.index] = dishB;
    next[b.index] = dishA;
    return withSlot(plan, a.key, next);
  }
  if (listA.some((d, i) => d.slug === dishB.slug && i !== a.index) || listB.some((d, i) => d.slug === dishA.slug && i !== b.index)) return plan;
  const nextA = listA.map((d, i) => (i === a.index ? dishB : d));
  const nextB = listB.map((d, i) => (i === b.index ? dishA : d));
  return withSlot(withSlot(plan, a.key, nextA), b.key, nextB);
}

// ---- kinds of dish (for the picker's "Soups / Salads / Mains / Desserts" filter) ----

export const DISH_KINDS = ["soup", "salad", "main", "dessert"] as const;
export type DishKind = (typeof DISH_KINDS)[number];

// Only a handful of recipes carry a "soup" tag, so soups are recognised by their (language-independent) slug too.
const SOUP_SLUG =
  /(^|-)(soup|chowder|gazpacho|bisque|broth|borscht|chorba|sopa|pozole|minestrone|ramen|pho|laksa|congee|avgolemono|caldo|harira|goulash|bouillabaisse)(-|$)/;
const SALAD_SLUG = /(salad|slaw|tabbouleh|fattoush)/;
const SANDWICH_SLUG = /(^|-)(sandwich(es)?|wraps?|burgers?|subs?)(-|$)/;

export function dishKind(r: { slug: string; tags: string[] }): DishKind {
  if (r.tags.includes("soup") || SOUP_SLUG.test(r.slug)) return "soup";
  // "chicken salad sandwich" is a sandwich, not a salad
  if (r.tags.includes("sandwich") || SANDWICH_SLUG.test(r.slug)) return "main";
  if (r.tags.includes("salad") || SALAD_SLUG.test(r.slug)) return "salad";
  if (r.tags.includes("dessert")) return "dessert";
  return "main";
}

// ---- weeks (all in local time; a week starts on Monday) ----

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function toKey(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function fromKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function mondayOf(d: Date): Date {
  const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const sinceMonday = (copy.getDay() + 6) % 7;
  copy.setDate(copy.getDate() - sinceMonday);
  return copy;
}

export function weekKeyFor(d: Date): string {
  return toKey(mondayOf(d));
}

export function shiftWeek(key: string, weeks: number): string {
  const d = fromKey(key);
  d.setDate(d.getDate() + weeks * 7);
  return toKey(d);
}

export function dayDate(weekKey: string, day: number): Date {
  const d = fromKey(weekKey);
  d.setDate(d.getDate() + day);
  return d;
}

// ---- totals ----

// The recipes planned for one meal (slugs the catalogue no longer knows are skipped).
export function slotRecipes(plan: Plan, bySlug: Map<string, PlanRecipe>, key: string): PlanRecipe[] {
  const list: PlanRecipe[] = [];
  for (const d of plan[key] ?? []) {
    const r = bySlug.get(d.slug);
    if (r) list.push(r);
  }
  return list;
}

// `meals` counts meals that have something planned; `dishes` counts every dish in them.
export function dayTotals(plan: Plan, bySlug: Map<string, PlanRecipe>, day: number) {
  let kcal = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;
  let meals = 0;
  let dishes = 0;
  for (const meal of MEALS) {
    const recipes = slotRecipes(plan, bySlug, slotKey(day, meal));
    if (recipes.length === 0) continue;
    meals++;
    for (const r of recipes) {
      dishes++;
      kcal += r.kcal ?? 0;
      protein += r.protein ?? 0;
      carbs += r.carbs ?? 0;
      fat += r.fat ?? 0;
    }
  }
  return { kcal: Math.round(kcal), protein: Math.round(protein), carbs: Math.round(carbs), fat: Math.round(fat), meals, dishes };
}

export function weekTotals(plan: Plan, bySlug: Map<string, PlanRecipe>) {
  let kcal = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;
  let meals = 0;
  let dishes = 0;
  let days = 0;
  for (let d = 0; d < 7; d++) {
    const t = dayTotals(plan, bySlug, d);
    if (t.meals > 0) days++;
    kcal += t.kcal;
    protein += t.protein;
    carbs += t.carbs;
    fat += t.fat;
    meals += t.meals;
    dishes += t.dishes;
  }
  return {
    kcal,
    protein,
    carbs,
    fat,
    meals,
    dishes,
    avgKcal: days ? Math.round(kcal / days) : 0,
    avgProtein: days ? Math.round(protein / days) : 0,
    avgCarbs: days ? Math.round(carbs / days) : 0,
    avgFat: days ? Math.round(fat / days) : 0,
  };
}

// How often each recipe appears in the plan.
export function slugCounts(plan: Plan, bySlug: Map<string, PlanRecipe>): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const dishes of Object.values(plan)) {
    for (const d of dishes) {
      if (!bySlug.has(d.slug)) continue;
      counts[d.slug] = (counts[d.slug] ?? 0) + 1;
    }
  }
  return counts;
}

/**
 * For the shopping list: how many times the recipe's own amounts are needed in total. Each planned dish adds
 * (servings planned / servings the recipe makes), so the same recipe twice = twice the ingredients, and a dish
 * planned for 2 of a recipe that makes 4 = half of them.
 */
export function shoppingFactors(plan: Plan, bySlug: Map<string, PlanRecipe>): Record<string, number> {
  const factors: Record<string, number> = {};
  for (const dishes of Object.values(plan)) {
    for (const d of dishes) {
      const r = bySlug.get(d.slug);
      if (!r) continue;
      const base = Math.max(1, r.servings);
      factors[d.slug] = (factors[d.slug] ?? 0) + dishServings(d, r) / base;
    }
  }
  return factors;
}

// ---- auto-fill ----

const GENERIC_TAGS = new Set([
  "breakfast", "lunch", "dinner", "dessert", "snack", "quick", "vegetarian", "vegan", "baking",
  "salad", "soup", "appetizer", "sandwich", "asian", "mediterranean", "african",
]);

export function cuisineOf(r: PlanRecipe): string | null {
  return r.tags.find((tag) => !GENERIC_TAGS.has(tag)) ?? null;
}

const SHARE: Record<Meal, number> = { breakfast: 0.25, lunch: 0.35, dinner: 0.4 };

// Recipes that make sense for a meal: tagged for it, with calories known, and no desserts / snacks at lunch or dinner.
export function poolFor(meal: Meal, recipes: PlanRecipe[]): PlanRecipe[] {
  const withKcal = recipes.filter((r) => r.kcal != null);
  const strict = withKcal.filter(
    (r) => r.tags.includes(meal) && (meal === "breakfast" || (!r.tags.includes("dessert") && !r.tags.includes("snack"))),
  );
  if (strict.length >= 12) return strict;
  return withKcal.filter((r) => !r.tags.includes("dessert") && !r.tags.includes("snack"));
}

/**
 * Fills every EMPTY slot of the week with recipes that land near the day's calorie goal, prefer protein,
 * avoid repeating a recipe (or cuisine two meals in a row), and leaves anything already planned alone.
 */
export function suggestPlan(
  plan: Plan,
  recipes: PlanRecipe[],
  goal: Goal,
  rand: () => number = Math.random,
  servings?: number,
): Plan {
  const bySlug = new Map(recipes.map((r) => [r.slug, r]));
  const next: Plan = {};
  for (const [key, dishes] of Object.entries(plan)) next[key] = dishes.map((d) => ({ ...d }));
  const usedOnDay = new Map<string, number[]>();
  for (const [key, dishes] of Object.entries(next)) {
    const day = Number(key.split("-")[0]);
    for (const d of dishes) usedOnDay.set(d.slug, [...(usedOnDay.get(d.slug) ?? []), day]);
  }
  const pools: Record<Meal, PlanRecipe[]> = {
    breakfast: poolFor("breakfast", recipes),
    lunch: poolFor("lunch", recipes),
    dinner: poolFor("dinner", recipes),
  };

  for (let day = 0; day < 7; day++) {
    for (let mi = 0; mi < MEALS.length; mi++) {
      const meal = MEALS[mi];
      const key = slotKey(day, meal);
      // a meal that already has any dish the catalogue knows is left alone
      if (slotRecipes(next, bySlug, key).length > 0) continue;
      let eaten = 0;
      for (const m of MEALS) {
        for (const r of slotRecipes(next, bySlug, slotKey(day, m))) eaten += r.kcal ?? 0;
      }
      let shareLeft = 0;
      for (const m of MEALS) {
        if (slotRecipes(next, bySlug, slotKey(day, m)).length === 0) shareLeft += SHARE[m];
      }
      const target = Math.max(150, ((goal.kcal - eaten) * SHARE[meal]) / Math.max(shareLeft, SHARE[meal]));
      const previous = slotRecipes(next, bySlug, slotKey(day, MEALS[mi - 1] ?? "dinner")).at(-1);
      const previousCuisine = previous ? cuisineOf(previous) : null;

      const scored = pools[meal].map((r) => {
        let score = Math.abs((r.kcal ?? 0) - target);
        score -= (r.protein ?? 0) * 0.8;
        const days = usedOnDay.get(r.slug) ?? [];
        if (days.length > 0) score += 400;
        if (days.some((d) => Math.abs(d - day) <= 2)) score += 300;
        if (previousCuisine && cuisineOf(r) === previousCuisine) score += 150;
        score += rand() * 140;
        return { r, score };
      });
      scored.sort((a, b) => a.score - b.score);
      const top = scored.slice(0, 5);
      const pick = top[Math.floor(rand() * top.length)]?.r;
      if (pick) {
        next[key] = [dish(pick.slug, servings)];
        usedOnDay.set(pick.slug, [...(usedOnDay.get(pick.slug) ?? []), day]);
      }
    }
  }
  return next;
}
