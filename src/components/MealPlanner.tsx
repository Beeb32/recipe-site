"use client";

import Link from "next/link";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { localePath } from "@/lib/localePath";
import { DishIcon } from "@/components/DishIcon";
import {
  DEFAULT_GOAL,
  DEFAULT_PORTIONS,
  MAX_PER_SLOT,
  MEALS,
  addDish,
  cleanServings,
  dayDate,
  dayTotals,
  dishServings,
  moveDish,
  normalizePlan,
  removeDish,
  replaceDish,
  setDishServings,
  shiftWeek,
  shoppingFactors,
  slotKey,
  slugCounts,
  suggestPlan,
  swapDishes,
  toKey,
  weekKeyFor,
  weekTotals,
  type DishRef,
  type Goal,
  type Meal,
  type Plan,
  type PlanRecipe,
} from "@/lib/planner";
import { GoalCalculator } from "@/components/GoalCalculator";
import { PlannerPicker } from "@/components/PlannerPicker";
import { PortionStepper } from "@/components/PortionStepper";
import { ShoppingList } from "@/components/ShoppingList";

const planKey = (week: string) => `wtc.planner.plan.${week}`;
const GOAL_KEY = "wtc.planner.goal";
const PORTIONS_KEY = "wtc.planner.portions";

// How many servings a newly planned dish gets (changed with the stepper next to the daily goal or in the picker).
function loadPortions(): number {
  try {
    return cleanServings(JSON.parse(localStorage.getItem(PORTIONS_KEY) ?? "null")) ?? DEFAULT_PORTIONS;
  } catch {
    return DEFAULT_PORTIONS;
  }
}

function loadPlan(week: string): Plan {
  try {
    const raw = localStorage.getItem(planKey(week));
    // plans saved before a meal could hold several dishes are upgraded on the fly
    return normalizePlan(raw ? JSON.parse(raw) : {});
  } catch {
    return {};
  }
}

function loadGoal(): Goal {
  try {
    const raw = localStorage.getItem(GOAL_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && Number(parsed.kcal) > 0 && Number(parsed.protein) > 0) {
      const goal: Goal = { kcal: Number(parsed.kcal), protein: Number(parsed.protein) };
      if (Number(parsed.fat) > 0) goal.fat = Number(parsed.fat);
      if (Number(parsed.carbs) > 0) goal.carbs = Number(parsed.carbs);
      return goal;
    }
  } catch {
    /* fall through to the default */
  }
  return DEFAULT_GOAL;
}

function Bar({ value, goal, warn = true }: { value: number; goal: number; warn?: boolean }) {
  const pct = goal > 0 ? Math.min(100, (value / goal) * 100) : 0;
  const over = warn && goal > 0 && value > goal * 1.1;
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
      <div className={`h-full rounded-full ${over ? "bg-amber-500" : "bg-accent"}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

const subscribeNothing = () => () => {};

// Dates and saved data only exist in the browser, so the planner itself renders after hydration (server HTML stays a placeholder).
export function MealPlanner(props: { recipes: PlanRecipe[]; favoriteSlugs: string[]; locale: Locale }) {
  const isClient = useSyncExternalStore(subscribeNothing, () => true, () => false);
  if (!isClient) return <div className="min-h-[24rem]" aria-busy="true" />;
  return <Planner {...props} />;
}

function Planner({
  recipes,
  favoriteSlugs,
  locale,
}: {
  recipes: PlanRecipe[];
  favoriteSlugs: string[];
  locale: Locale;
}) {
  const strings = t(locale);
  const bySlug = useMemo(() => new Map(recipes.map((r) => [r.slug, r])), [recipes]);
  const favorites = useMemo(() => new Set(favoriteSlugs), [favoriteSlugs]);

  const [week, setWeek] = useState(() => weekKeyFor(new Date()));
  const [today] = useState(() => toKey(new Date()));
  const [plan, setPlan] = useState<Plan>(() => loadPlan(weekKeyFor(new Date())));
  const [goal, setGoal] = useState<Goal>(() => loadGoal());
  const [portions, setPortionsState] = useState(() => loadPortions());
  const [selDay, setSelDay] = useState(() => (new Date().getDay() + 6) % 7);
  // index = which dish of the meal is being changed; null = adding a new dish to the meal
  // servings = what the dish being picked will be planned for (set in the picker before choosing)
  const [picker, setPicker] = useState<{ day: number; meal: Meal; index: number | null; servings: number } | null>(null);
  const [showList, setShowList] = useState(false);
  const [editGoal, setEditGoal] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [goalDraft, setGoalDraft] = useState({ kcal: "", protein: "", fat: "", carbs: "" });
  const [drag, setDrag] = useState<DishRef | null>(null);
  // a meal (its key) or one dish of a meal (`${key}#${index}`) that a dragged dish is hovering over
  const [overKey, setOverKey] = useState<string | null>(null);

  const savePlan = useCallback(
    (next: Plan) => {
      setPlan(next);
      try {
        localStorage.setItem(planKey(week), JSON.stringify(next));
      } catch {
        /* storage unavailable - the plan just won't persist */
      }
    },
    [week],
  );

  const setPortions = (n: number) => {
    setPortionsState(n);
    try {
      localStorage.setItem(PORTIONS_KEY, JSON.stringify(n));
    } catch {
      /* storage unavailable - the number just won't persist */
    }
  };

  // Adding starts from the default servings; changing a dish starts from what that dish has now.
  const openPicker = (day: number, meal: Meal, index: number | null) => {
    const current = index === null ? undefined : (plan[slotKey(day, meal)] ?? [])[index];
    const recipe = current ? bySlug.get(current.slug) : undefined;
    setPicker({ day, meal, index, servings: current && recipe ? dishServings(current, recipe) : portions });
  };

  const goToWeek = (key: string) => {
    setWeek(key);
    setPlan(loadPlan(key));
  };

  const fmt = useMemo(() => {
    const tag = locale === "bg" ? "bg-BG" : "en-GB";
    return {
      weekday: new Intl.DateTimeFormat(tag, { weekday: "short" }),
      date: new Intl.DateTimeFormat(tag, { day: "numeric", month: "short" }),
    };
  }, [locale]);

  const endDrag = () => {
    setDrag(null);
    setOverKey(null);
  };

  // Dropping on a meal moves the dish there; dropping on another dish swaps the two.
  const dropOnMeal = (targetKey: string) => {
    if (drag) savePlan(moveDish(plan, drag, targetKey));
    endDrag();
  };
  const dropOnDish = (targetKey: string, index: number) => {
    if (drag) savePlan(swapDishes(plan, drag, { key: targetKey, index }));
    endDrag();
  };

  const totals = useMemo(() => weekTotals(plan, bySlug), [plan, bySlug]);
  const planned = totals.meals;
  const counts = useMemo(() => slugCounts(plan, bySlug), [plan, bySlug]);
  const factors = useMemo(() => shoppingFactors(plan, bySlug), [plan, bySlug]);

  const days = Array.from({ length: 7 }, (_, d) => {
    const date = dayDate(week, d);
    return { d, date, key: toKey(date), label: fmt.weekday.format(date), sub: fmt.date.format(date) };
  });
  const thisWeek = weekKeyFor(new Date()) === week;
  const weekLabel = `${fmt.date.format(days[0].date)} - ${fmt.date.format(days[6].date)}`;

  const slotCard = (day: number, meal: Meal, compact: boolean) => {
    const key = slotKey(day, meal);
    // keep each dish's real index in the plan (unknown slugs are skipped but still count for positions)
    const dishes = (plan[key] ?? []).flatMap((dish, index) => {
      const recipe = bySlug.get(dish.slug);
      return recipe ? [{ recipe, dish, index }] : [];
    });
    const isOver = overKey === key && drag !== null && drag.key !== key;
    const base = `relative w-full rounded-xl border transition ${
      isOver ? "border-accent bg-accent/10" : "border-black/10 dark:border-white/15"
    }`;
    // the whole meal is a drop target: a dragged dish is moved here
    const mealDrop = {
      onDragOver: (e: React.DragEvent) => {
        if (!drag) return;
        e.preventDefault();
        setOverKey(key);
      },
      onDragLeave: () => setOverKey((k) => (k === key ? null : k)),
      onDrop: (e: React.DragEvent) => {
        e.preventDefault();
        dropOnMeal(key);
      },
    };
    if (dishes.length === 0) {
      return (
        <button
          type="button"
          onClick={() => openPicker(day, meal, null)}
          aria-label={`${strings.plannerAdd}: ${strings.plannerMeal[meal]}`}
          className={`${base} flex items-center justify-center border-dashed ${compact ? "min-h-20" : "min-h-24"} text-2xl opacity-50 hover:opacity-100 hover:border-accent hover:text-accent`}
          {...mealDrop}
        >
          +
        </button>
      );
    }
    return (
      <div className={`${base} space-y-1 p-1.5`} {...mealDrop}>
        {dishes.map(({ recipe, dish, index }) => {
          const servings = dishServings(dish, recipe);
          const dishKey = `${key}#${index}`;
          const dishOver = overKey === dishKey && drag !== null && !(drag.key === key && drag.index === index);
          const dragging = drag?.key === key && drag.index === index;
          return (
            <div
              key={recipe.slug}
              draggable
              onDragStart={(e) => {
                setDrag({ key, index });
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", dishKey);
              }}
              onDragEnd={endDrag}
              onDragOver={(e) => {
                if (!drag) return;
                e.preventDefault();
                e.stopPropagation();
                setOverKey(dishKey);
              }}
              onDragLeave={() => setOverKey((k) => (k === dishKey ? null : k))}
              onDrop={(e) => {
                e.preventDefault();
                e.stopPropagation();
                dropOnDish(key, index);
              }}
              className={`group relative cursor-grab rounded-lg p-1.5 transition ${
                dishOver ? "bg-accent/20 ring-1 ring-accent" : "bg-black/[0.03] dark:bg-white/[0.05]"
              } ${dragging ? "opacity-40" : ""}`}
            >
              <Link href={localePath(locale, `/recipes/${recipe.slug}`)} draggable={false} className="flex items-start gap-2 pr-12 md:pr-0">
                <DishIcon emoji={recipe.emoji} slug={recipe.slug} tags={recipe.tags} className="h-6 w-6 flex-none text-accent stroke-[2.6]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium leading-snug line-clamp-2 hover:text-accent">{recipe.title}</span>
                  <span className="mt-0.5 block text-[11px] opacity-60">
                    {recipe.kcal != null ? `${recipe.kcal} ${strings.kcal}` : `${recipe.time} ${strings.min}`}
                    {recipe.protein != null ? ` · ${recipe.protein} g` : ""}
                  </span>
                  {recipe.grams != null && (
                    <span className="block text-[11px] opacity-60" title={strings.plannerWeightNote}>
                      {strings.plannerGramsPerServing(recipe.grams)}
                    </span>
                  )}
                </span>
              </Link>
              <div className="mt-1">
                <PortionStepper
                  value={servings}
                  onChange={(n) => savePlan(setDishServings(plan, key, index, n))}
                  locale={locale}
                  text={strings.plannerServingsCount(servings)}
                  size="sm"
                />
              </div>
              <div className="absolute right-1 top-1 flex gap-0.5 rounded-md bg-background/90 text-[11px] shadow-sm md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition">
                <button
                  type="button"
                  onClick={() => openPicker(day, meal, index)}
                  className="rounded px-1.5 py-0.5 hover:bg-black/10 dark:hover:bg-white/10"
                >
                  {strings.plannerChange}
                </button>
                <button
                  type="button"
                  onClick={() => savePlan(removeDish(plan, key, index))}
                  aria-label={`${strings.plannerRemove}: ${recipe.title}`}
                  className="rounded px-1.5 py-0.5 hover:bg-black/10 dark:hover:bg-white/10"
                >
                  ×
                </button>
              </div>
            </div>
          );
        })}
        {(plan[key]?.length ?? 0) < MAX_PER_SLOT && (
          <button
            type="button"
            onClick={() => openPicker(day, meal, null)}
            aria-label={`${strings.plannerAddAnother}: ${strings.plannerMeal[meal]}`}
            className="flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-black/15 dark:border-white/20 py-1 text-[11px] opacity-60 transition hover:border-accent hover:text-accent hover:opacity-100"
          >
            <span aria-hidden>+</span> {strings.plannerAddAnother}
          </button>
        )}
      </div>
    );
  };

  const totalsBlock = (day: number) => {
    const tt = dayTotals(plan, bySlug, day);
    return (
      <div className="space-y-1.5 text-[11px]">
        <div>
          <div className="mb-0.5 flex justify-between">
            <span className="font-medium">{tt.kcal} {strings.kcal}</span>
            <span className="opacity-50">{goal.kcal}</span>
          </div>
          <Bar value={tt.kcal} goal={goal.kcal} />
        </div>
        <div>
          <div className="mb-0.5 flex justify-between">
            <span className="font-medium">{strings.plannerProteinG(tt.protein)}</span>
            <span className="opacity-50">{goal.protein}</span>
          </div>
          <Bar value={tt.protein} goal={goal.protein} warn={false} />
        </div>
        {/* carbs and fat only get a bar when the goal has a target for them (set with the calculator or typed in) */}
        <div>
          <div className="mb-0.5 flex justify-between">
            <span className="font-medium">{strings.plannerCarbsG(tt.carbs)}</span>
            {goal.carbs ? <span className="opacity-50">{goal.carbs}</span> : null}
          </div>
          {goal.carbs ? <Bar value={tt.carbs} goal={goal.carbs} warn={false} /> : null}
        </div>
        <div>
          <div className="mb-0.5 flex justify-between">
            <span className="font-medium">{strings.plannerFatG(tt.fat)}</span>
            {goal.fat ? <span className="opacity-50">{goal.fat}</span> : null}
          </div>
          {goal.fat ? <Bar value={tt.fat} goal={goal.fat} warn={false} /> : null}
        </div>
      </div>
    );
  };

  const autoFill = () => savePlan(suggestPlan(plan, recipes, goal, Math.random, portions));
  const clearWeek = () => {
    if (planned === 0 || window.confirm(strings.plannerClearConfirm)) savePlan({});
  };

  const applyGoal = (next: Goal) => {
    setGoal(next);
    try {
      localStorage.setItem(GOAL_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };
  const openGoalEditor = () => {
    setGoalDraft({ kcal: String(goal.kcal), protein: String(goal.protein), fat: goal.fat ? String(goal.fat) : "", carbs: goal.carbs ? String(goal.carbs) : "" });
    setEditGoal(true);
  };
  const saveGoal = () => {
    const kcal = Math.round(Number(goalDraft.kcal));
    const protein = Math.round(Number(goalDraft.protein));
    // fat and carbs are optional: empty = no target for them
    const fat = goalDraft.fat.trim() === "" ? undefined : Math.round(Number(goalDraft.fat));
    const carbs = goalDraft.carbs.trim() === "" ? undefined : Math.round(Number(goalDraft.carbs));
    const fatOk = fat === undefined || (fat >= 10 && fat <= 400);
    const carbsOk = carbs === undefined || (carbs >= 10 && carbs <= 1000);
    if (kcal >= 500 && kcal <= 10000 && protein >= 10 && protein <= 500 && fatOk && carbsOk) {
      const next: Goal = { kcal, protein };
      if (fat !== undefined) next.fat = fat;
      if (carbs !== undefined) next.carbs = carbs;
      applyGoal(next);
      setEditGoal(false);
    }
  };

  const btn =
    "rounded-full border border-black/15 dark:border-white/25 px-4 py-1.5 text-sm hover:border-accent hover:text-accent transition";
  const pickerKey = picker ? slotKey(picker.day, picker.meal) : "";
  const pickerList = plan[pickerKey] ?? [];
  const pickerCurrent = picker && picker.index !== null ? pickerList[picker.index] : undefined;

  return (
    <div>
      {/* toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => goToWeek(shiftWeek(week, -1))} aria-label={strings.plannerPrevWeek} className="rounded-full border border-black/15 dark:border-white/25 h-9 w-9 hover:border-accent hover:text-accent transition">
            ‹
          </button>
          <div className="min-w-40 text-center text-sm font-medium">{strings.plannerWeekOf(weekLabel)}</div>
          <button type="button" onClick={() => goToWeek(shiftWeek(week, 1))} aria-label={strings.plannerNextWeek} className="rounded-full border border-black/15 dark:border-white/25 h-9 w-9 hover:border-accent hover:text-accent transition">
            ›
          </button>
          {!thisWeek && (
            <button type="button" onClick={() => goToWeek(weekKeyFor(new Date()))} className="ml-1 text-sm text-accent hover:underline">
              {strings.plannerThisWeek}
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={autoFill} className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-black hover:brightness-110 transition">
            {strings.plannerAutoFill}
          </button>
          <button type="button" onClick={() => setShowList(true)} className={btn}>
            {strings.plannerShopping(Object.keys(counts).length)}
          </button>
          <button type="button" onClick={clearWeek} disabled={planned === 0} className={`${btn} disabled:opacity-40 disabled:hover:border-black/15`}>
            {strings.plannerClear}
          </button>
        </div>
      </div>

      {/* goal + summary */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm opacity-80">
        {editGoal ? (
          <form
            className="flex flex-wrap items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              saveGoal();
            }}
          >
            <label className="flex items-center gap-1">
              <input
                type="number"
                min={500}
                max={10000}
                value={goalDraft.kcal}
                onChange={(e) => setGoalDraft((g) => ({ ...g, kcal: e.target.value }))}
                className="w-20 rounded-md border border-black/15 dark:border-white/25 bg-transparent px-2 py-1"
                aria-label={strings.calories}
              />
              {strings.kcal}
            </label>
            <label className="flex items-center gap-1">
              <input
                type="number"
                min={10}
                max={500}
                value={goalDraft.protein}
                onChange={(e) => setGoalDraft((g) => ({ ...g, protein: e.target.value }))}
                className="w-16 rounded-md border border-black/15 dark:border-white/25 bg-transparent px-2 py-1"
                aria-label={strings.protein}
              />
              g {strings.protein.toLowerCase()}
            </label>
            <label className="flex items-center gap-1">
              <input
                type="number"
                min={10}
                max={400}
                value={goalDraft.fat}
                onChange={(e) => setGoalDraft((g) => ({ ...g, fat: e.target.value }))}
                className="w-16 rounded-md border border-black/15 dark:border-white/25 bg-transparent px-2 py-1"
                aria-label={strings.fat}
              />
              g {strings.fat.toLowerCase()}
            </label>
            <label className="flex items-center gap-1">
              <input
                type="number"
                min={10}
                max={1000}
                value={goalDraft.carbs}
                onChange={(e) => setGoalDraft((g) => ({ ...g, carbs: e.target.value }))}
                className="w-16 rounded-md border border-black/15 dark:border-white/25 bg-transparent px-2 py-1"
                aria-label={strings.carbs}
              />
              g {strings.carbs.toLowerCase()}
            </label>
            <button type="submit" className="rounded-full bg-foreground px-3 py-1 text-background">
              {strings.plannerSave}
            </button>
          </form>
        ) : (
          <div>
            {strings.plannerGoal(goal.kcal, goal.protein, goal.fat, goal.carbs)}{" "}
            <button type="button" onClick={openGoalEditor} className="text-accent hover:underline">
              {strings.plannerEditGoal}
            </button>
            {" · "}
            <button type="button" onClick={() => setShowCalc(true)} className="text-accent hover:underline">
              {strings.calcOpen}
            </button>
          </div>
        )}
        <div className="flex items-center gap-2">
          <span>{strings.plannerDefaultPortions}</span>
          <PortionStepper value={portions} onChange={setPortions} locale={locale} />
        </div>
        <div>
          {strings.plannerPlanned(planned)}
          {totals.meals > 0 ? ` · ${strings.plannerAverage(totals.avgKcal, totals.avgProtein, totals.avgCarbs, totals.avgFat)}` : ""}
        </div>
      </div>

      {/* desktop: the whole week */}
      <div className="hidden md:grid grid-cols-[64px_repeat(7,minmax(0,1fr))] gap-2">
        <div />
        {days.map((day) => (
          <div
            key={day.d}
            className={`rounded-lg py-1.5 text-center ${day.key === today ? "bg-accent/15 text-accent" : ""}`}
          >
            <div className="text-sm font-semibold capitalize">{day.label}</div>
            <div className="text-[11px] opacity-60">{day.key === today ? strings.plannerToday : day.sub}</div>
          </div>
        ))}
        {MEALS.map((meal) => (
          <div key={meal} className="contents">
            <div className="pt-3 text-xs font-medium opacity-70">{strings.plannerMeal[meal]}</div>
            {days.map((day) => (
              <div key={day.d} className="flex">{slotCard(day.d, meal, false)}</div>
            ))}
          </div>
        ))}
        <div className="pt-1 text-xs font-medium opacity-70">{strings.plannerTotal}</div>
        {days.map((day) => (
          <div key={day.d}>{totalsBlock(day.d)}</div>
        ))}
      </div>

      {/* phone: one day at a time */}
      <div className="md:hidden">
        <div className="mb-3 grid grid-cols-7 gap-1">
          {days.map((day) => {
            const tt = dayTotals(plan, bySlug, day.d);
            const active = day.d === selDay;
            return (
              <button
                key={day.d}
                type="button"
                onClick={() => setSelDay(day.d)}
                aria-pressed={active}
                className={`rounded-lg border py-1.5 text-center transition ${
                  active ? "border-accent bg-accent/15 text-accent" : "border-black/10 dark:border-white/15"
                }`}
              >
                <div className="text-[11px] font-semibold capitalize">{day.label}</div>
                <div className="text-[11px] opacity-60">{fmt.date.format(day.date).split(" ")[0]}</div>
                <div className={`mx-auto mt-1 h-1 w-1 rounded-full ${tt.meals > 0 ? "bg-accent" : "bg-transparent"}`} />
              </button>
            );
          })}
        </div>
        <div className="space-y-3">
          {MEALS.map((meal) => (
            <div key={meal}>
              <div className="mb-1 text-xs font-medium opacity-70">{strings.plannerMeal[meal]}</div>
              {slotCard(selDay, meal, true)}
            </div>
          ))}
          <div className="rounded-xl border border-black/10 dark:border-white/15 p-3">
            <div className="mb-2 text-xs font-medium opacity-70">
              {strings.plannerTotal} - {days[selDay].label} {days[selDay].sub}
            </div>
            {totalsBlock(selDay)}
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-xs opacity-50">
        <span className="hidden md:inline">{strings.plannerDragHint} </span>
        {strings.plannerNutritionNote} {strings.plannerWeightNote} {strings.plannerSavedNote}
      </p>

      {showCalc && (
        <GoalCalculator
          locale={locale}
          onClose={() => setShowCalc(false)}
          onApply={(next) => {
            applyGoal(next);
            setShowCalc(false);
          }}
        />
      )}

      {picker && (
        <PlannerPicker
          recipes={recipes}
          favoriteSlugs={favorites}
          meal={picker.meal}
          locale={locale}
          currentSlug={pickerCurrent?.slug}
          // adding a dish next to ones already planned (not changing one, not filling an empty meal)
          adding={picker.index === null && pickerList.length > 0}
          takenSlugs={new Set(pickerList.map((d) => d.slug))}
          servings={picker.servings}
          // only for the dish being picked: the default for new dishes is the stepper next to the daily goal
          onServingsChange={(n) => setPicker({ ...picker, servings: n })}
          onPick={(slug) => {
            savePlan(
              picker.index === null
                ? addDish(plan, pickerKey, slug, picker.servings)
                : replaceDish(plan, pickerKey, picker.index, slug, picker.servings),
            );
            setPicker(null);
          }}
          onRemove={
            picker.index !== null
              ? () => {
                  savePlan(removeDish(plan, pickerKey, picker.index as number));
                  setPicker(null);
                }
              : undefined
          }
          onClose={() => setPicker(null)}
        />
      )}
      {showList && <ShoppingList factors={factors} week={week} locale={locale} onClose={() => setShowList(false)} />}
    </div>
  );
}
