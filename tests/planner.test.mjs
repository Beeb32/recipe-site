// Run with: node --test tests/
import test from "node:test";
import assert from "node:assert/strict";
import {
  weekKeyFor, shiftWeek, dayDate, toKey, suggestPlan, dayTotals, weekTotals, slugCounts, slotKey, MEALS, DEFAULT_GOAL, MAX_PER_SLOT,
  MIN_SERVINGS, MAX_SERVINGS, cleanServings, dishServings, shoppingFactors,
  normalizePlan, addDish, replaceDish, setDishServings, removeDish, moveDish, swapDishes, dishKind,
} from "../src/lib/planner.ts";
import { parseLine, aggregate, aisleOf, formatAmounts, formatNumber } from "../src/lib/shopping.ts";
import { lineGrams, estimateServingGrams } from "../src/lib/servingWeight.ts";
import { calcRegime, readInput } from "../src/lib/nutritionCalc.ts";
import { detectAllergens } from "../src/lib/allergens.ts";

test("weeks start on Monday", () => {
  assert.equal(weekKeyFor(new Date(2026, 9, 21)), "2026-10-19"); // Wed 21 Oct -> Mon 19 Oct
  assert.equal(weekKeyFor(new Date(2026, 9, 25)), "2026-10-19"); // Sun
  assert.equal(weekKeyFor(new Date(2026, 9, 26)), "2026-10-26"); // next Mon
  assert.equal(shiftWeek("2026-10-26", -1), "2026-10-19");
  assert.equal(shiftWeek("2026-12-28", 1), "2027-01-04");
  assert.equal(toKey(dayDate("2026-10-19", 6)), "2026-10-25");
});

test("parseLine reads amounts and units in English and Bulgarian", () => {
  assert.deepEqual(parseLine("1 1/2 cups parboiled (idli) rice"), { value: 1.5, unit: "cup", rest: "parboiled (idli) rice" });
  assert.deepEqual(parseLine("3 tbsp olive oil"), { value: 3, unit: "tbsp", rest: "olive oil" });
  assert.deepEqual(parseLine("1/2 tsp salt"), { value: 0.5, unit: "tsp", rest: "salt" });
  assert.equal(parseLine("2-3 cloves garlic").value, 3);
  assert.equal(parseLine("2-3 cloves garlic").unit, "clove");
  assert.equal(parseLine("6 large eggs").unit, "");
  assert.equal(parseLine("Salt, to taste").value, null);
  assert.equal(parseLine("A pinch of saffron").value, null);
  const bg = parseLine("450г картофи");
  assert.equal(bg.value, 450);
  assert.equal(bg.unit, "g");
  assert.equal(parseLine("2 с.л. олио").unit, "tbsp");
  assert.equal(parseLine("1 1/2 ч.л. сол").unit, "tsp");
  assert.equal(parseLine("1.5 lb beef").value, 1.5);
});

test("aisles", () => {
  assert.equal(aisleOf("onion"), "produce");
  assert.equal(aisleOf("black pepper"), "spices");
  assert.equal(aisleOf("bell pepper"), "produce");
  assert.equal(aisleOf("eggplant"), "produce");
  assert.equal(aisleOf("eggs"), "dairy");
  assert.equal(aisleOf("butter"), "dairy");
  assert.equal(aisleOf("peanut butter"), "pantry");
  assert.equal(aisleOf("chicken thighs"), "meat");
  assert.equal(aisleOf("chicken broth"), "pantry");
  assert.equal(aisleOf("coconut milk"), "pantry");
  assert.equal(aisleOf("tomato paste"), "pantry");
  assert.equal(aisleOf("tomato"), "produce");
  assert.equal(aisleOf("pav rolls"), "bakery");
  assert.equal(aisleOf("breadcrumbs"), "pantry");
  assert.equal(aisleOf("ground ginger"), "spices");
  assert.equal(aisleOf("ginger"), "produce");
  assert.equal(aisleOf("fish sauce"), "pantry");
  assert.equal(aisleOf("olive oil"), "pantry");
});

test("shopping list merges the same ingredient across recipes", () => {
  const groups = aggregate(
    [
      { slug: "a", title: "A", count: 1, lines: [{ text: "2 tbsp olive oil", name: "olive oil" }, { text: "1 onion, sliced", name: "onion" }, { text: "Salt, to taste", name: "salt" }] },
      { slug: "b", title: "B", count: 2, lines: [{ text: "1 tbsp olive oil", name: "olive oil" }, { text: "2 onions", name: "onion" }, { text: "1 cup rice", name: "rice" }] },
    ],
    "en",
  );
  const all = groups.flatMap((g) => g.items);
  const oil = all.find((i) => i.key === "olive oil");
  assert.equal(formatAmounts(oil.amounts, "en"), "4 tbsp"); // 2 + 1*2
  assert.deepEqual(oil.recipes, ["A", "B"]);
  const onion = all.find((i) => i.key === "onion");
  assert.equal(formatAmounts(onion.amounts, "en"), "5"); // 1 + 2*2
  assert.equal(all.find((i) => i.key === "salt").noAmount, true);
  assert.equal(formatAmounts(all.find((i) => i.key === "rice").amounts, "en"), "2 cups");
  assert.equal(groups.find((g) => g.items.some((i) => i.key === "onion")).aisle, "produce");
});

test("units of different kinds stay separate, small amounts roll up", () => {
  const groups = aggregate(
    [
      { slug: "a", title: "A", count: 1, lines: [{ text: "2 cups milk", name: "milk" }, { text: "2 tsp sugar", name: "sugar" }] },
      { slug: "b", title: "B", count: 1, lines: [{ text: "100 ml milk", name: "milk" }, { text: "2 tsp sugar", name: "sugar" }] },
    ],
    "en",
  );
  const items = groups.flatMap((g) => g.items);
  assert.equal(formatAmounts(items.find((i) => i.key === "milk").amounts, "en"), "2 cups + 100 ml");
  assert.equal(formatAmounts(items.find((i) => i.key === "sugar").amounts, "en"), "1 1/3 tbsp"); // 4 tsp -> 1 1/3 tbsp (rounded to eighths below)
});

test("formatNumber", () => {
  assert.equal(formatNumber(0.5), "1/2");
  assert.equal(formatNumber(1.5), "1 1/2");
  assert.equal(formatNumber(3), "3");
  assert.equal(formatNumber(450), "450");
  assert.equal(formatNumber(0.33), "1/3");
  assert.equal(formatNumber(2.67), "2 2/3");
});

function recipe(slug, tags, kcal, protein = 20, carbs = 30, fat = 10) {
  return { slug, title: slug, emoji: "x", kcal, protein, carbs, fat, grams: null, time: 30, servings: 4, tags };
}

// plans are { slot: [{ slug, servings? }] }: `mk` builds one from plain slug lists, `slugs` reads one back
const mk = (o) => Object.fromEntries(Object.entries(o).map(([k, list]) => [k, list.map((s) => (typeof s === "string" ? { slug: s } : s))]));
const slugs = (plan, key) => (plan[key] ?? []).map((d) => d.slug);

test("auto-fill fills every empty slot, keeps what is planned, and avoids repeats", () => {
  const recipes = [];
  for (let i = 0; i < 20; i++) recipes.push(recipe(`b${i}`, ["breakfast"], 300 + i * 10));
  for (let i = 0; i < 20; i++) recipes.push(recipe(`l${i}`, ["lunch", i % 2 ? "italian" : "thai"], 450 + i * 10));
  for (let i = 0; i < 30; i++) recipes.push(recipe(`d${i}`, ["dinner", i % 3 ? "french" : "greek"], 550 + i * 10));
  recipes.push(recipe("cake", ["dessert", "dinner"], 400));
  const fixed = mk({ [slotKey(2, "dinner")]: ["d5"] });
  let n = 0;
  const rand = () => ((n = (n * 9301 + 49297) % 233280) / 233280);
  const plan = suggestPlan(fixed, recipes, DEFAULT_GOAL, rand);
  assert.equal(Object.keys(plan).length, 21);
  assert.deepEqual(plan[slotKey(2, "dinner")], [{ slug: "d5" }]);
  const used = Object.values(plan).flat().map((d) => d.slug);
  assert.equal(new Set(used).size, used.length); // enough recipes, so no repeats
  assert.ok(!used.includes("cake"));
  for (let d = 0; d < 7; d++) {
    assert.ok(slugs(plan, slotKey(d, "breakfast"))[0].startsWith("b"));
    assert.ok(slugs(plan, slotKey(d, "lunch"))[0].startsWith("l"));
    assert.ok(slugs(plan, slotKey(d, "dinner"))[0].startsWith("d"));
  }
  const bySlug = new Map(recipes.map((r) => [r.slug, r]));
  for (let d = 0; d < 7; d++) {
    const t = dayTotals(plan, bySlug, d);
    assert.ok(t.kcal > 1200 && t.kcal < 2400, `day ${d} kcal ${t.kcal}`);
  }
});

test("auto-fill still works with a tiny catalogue", () => {
  const recipes = [recipe("only", ["dinner"], 500)];
  const plan = suggestPlan({}, recipes, DEFAULT_GOAL);
  assert.equal(Object.keys(plan).length, 21);
  assert.ok(MEALS.every((m) => plan[slotKey(0, m)].length === 1 && plan[slotKey(0, m)][0].slug === "only"));
});

// ---- several dishes per meal ----

test("saved plans of every older shape are upgraded, junk is dropped", () => {
  assert.deepEqual(normalizePlan({ "0-lunch": "soup1", "1-dinner": ["a", "b", "a"], "2-lunch": "", "3-lunch": 7, "4-lunch": [null, "x"] }), mk({
    "0-lunch": ["soup1"],
    "1-dinner": ["a", "b"],
    "4-lunch": ["x"],
  }));
  assert.deepEqual(normalizePlan(null), {});
  assert.deepEqual(normalizePlan(["a"]), {});
  assert.deepEqual(normalizePlan("nope"), {});
  assert.equal(normalizePlan({ k: ["a", "b", "c", "d", "e", "f"] }).k.length, MAX_PER_SLOT);
  // the current shape keeps servings; a silly number is clamped, a non-number is forgotten
  assert.deepEqual(
    normalizePlan({ k: [{ slug: "a", servings: 6 }, { slug: "b", servings: 99 }, { slug: "c", servings: "x" }, { slug: "d", servings: 0 }, { slug: "a", servings: 2 }] }).k,
    [{ slug: "a", servings: 6 }, { slug: "b", servings: MAX_SERVINGS }, { slug: "c" }, { slug: "d", servings: MIN_SERVINGS }],
  );
});

test("a meal can hold a soup, a salad and a main; edits never change the old plan object", () => {
  const key = slotKey(0, "lunch");
  const empty = {};
  let plan = addDish(empty, key, "soup");
  plan = addDish(plan, key, "salad");
  plan = addDish(plan, key, "main");
  assert.deepEqual(slugs(plan, key), ["soup", "salad", "main"]);
  assert.deepEqual(empty, {});
  assert.equal(addDish(plan, key, "salad"), plan); // already there
  const full = addDish(plan, key, "dessert");
  assert.equal(full[key].length, 4);
  assert.equal(addDish(full, key, "extra"), full); // meal is full
  assert.deepEqual(slugs(replaceDish(plan, key, 1, "greek-salad"), key), ["soup", "greek-salad", "main"]);
  assert.deepEqual(slugs(replaceDish(plan, key, 1, "main"), key), ["soup", "main"]); // merges with the dish already there
  assert.deepEqual(slugs(removeDish(plan, key, 0), key), ["salad", "main"]);
  assert.equal(removeDish(removeDish(removeDish(plan, key, 0), key, 0), key, 0)[key], undefined); // empty meal disappears
});

test("moving and swapping dishes", () => {
  const a = slotKey(0, "lunch");
  const b = slotKey(0, "dinner");
  const plan = mk({ [a]: ["soup", "salad"], [b]: ["steak"] });
  const moved = moveDish(plan, { key: a, index: 1 }, b);
  assert.deepEqual(slugs(moved, a), ["soup"]);
  assert.deepEqual(slugs(moved, b), ["steak", "salad"]);
  assert.deepEqual(slugs(plan, a), ["soup", "salad"]); // original untouched
  const lastOut = moveDish(mk({ [a]: ["soup"], [b]: ["steak"] }), { key: a, index: 0 }, b);
  assert.equal(lastOut[a], undefined);
  assert.deepEqual(slugs(lastOut, b), ["steak", "soup"]);
  assert.deepEqual(moveDish(mk({ [a]: ["x"], [b]: ["x", "y"] }), { key: a, index: 0 }, b), mk({ [b]: ["x", "y"] })); // already there: just leaves
  assert.equal(moveDish(mk({ [a]: ["x"], [b]: ["1", "2", "3", "4"] }), { key: a, index: 0 }, b)[a][0].slug, "x"); // full target: nothing happens
  assert.equal(moveDish(plan, { key: a, index: 0 }, a), plan);
  const swapped = swapDishes(plan, { key: a, index: 0 }, { key: b, index: 0 });
  assert.deepEqual(slugs(swapped, a), ["steak", "salad"]);
  assert.deepEqual(slugs(swapped, b), ["soup"]);
  assert.deepEqual(slugs(swapDishes(plan, { key: a, index: 0 }, { key: a, index: 1 }), a), ["salad", "soup"]); // reorder
  assert.equal(swapDishes(mk({ [a]: ["x", "y"], [b]: ["y"] }), { key: a, index: 0 }, { key: b, index: 0 })[a][0].slug, "x"); // would duplicate y: refused
});

test("totals and shopping counts add up every dish of a meal", () => {
  const recipes = [recipe("soup", ["lunch"], 200, 10, 20, 6), recipe("salad", ["lunch"], 150, 5, 12, 9), recipe("main", ["lunch"], 500, 30, 45, 22), recipe("gone", ["lunch"], 999, 99, 99, 99)];
  const bySlug = new Map(recipes.filter((r) => r.slug !== "gone").map((r) => [r.slug, r]));
  const plan = mk({ [slotKey(0, "lunch")]: ["soup", "salad", "main", "gone"], [slotKey(0, "dinner")]: ["main"], [slotKey(1, "lunch")]: ["salad"] });
  // 200 + 150 + 500 + 500 kcal; carbs 20 + 12 + 45 + 45; fat 6 + 9 + 22 + 22 ("gone" is not in the catalogue any more)
  assert.deepEqual(dayTotals(plan, bySlug, 0), { kcal: 1350, protein: 75, carbs: 122, fat: 59, meals: 2, dishes: 4 });
  assert.deepEqual(dayTotals(plan, bySlug, 2), { kcal: 0, protein: 0, carbs: 0, fat: 0, meals: 0, dishes: 0 });
  // a recipe without carb/fat estimates adds nothing instead of breaking the sum
  assert.deepEqual(dayTotals(mk({ [slotKey(0, "lunch")]: ["x"] }), new Map([["x", { ...recipe("x", [], 100), carbs: null, fat: null }]]), 0), { kcal: 100, protein: 20, carbs: 0, fat: 0, meals: 1, dishes: 1 });
  const week = weekTotals(plan, bySlug);
  assert.equal(week.meals, 3);
  assert.equal(week.dishes, 5);
  assert.equal(week.kcal, 1500);
  assert.equal(week.carbs, 122 + 12);
  assert.equal(week.fat, 59 + 9);
  assert.deepEqual([week.avgCarbs, week.avgFat], [67, 34]); // over the 2 days that have something planned
  assert.deepEqual(slugCounts(plan, bySlug), { soup: 1, salad: 2, main: 2 });
});

test("auto-fill leaves a meal with several dishes alone and fills the rest with one dish", () => {
  const recipes = [];
  for (let i = 0; i < 12; i++) recipes.push(recipe(`l${i}`, ["lunch"], 450 + i * 10));
  for (let i = 0; i < 12; i++) recipes.push(recipe(`d${i}`, ["dinner"], 550 + i * 10));
  for (let i = 0; i < 12; i++) recipes.push(recipe(`b${i}`, ["breakfast"], 300 + i * 10));
  const key = slotKey(1, "lunch");
  const plan = suggestPlan(mk({ [key]: ["l1", { slug: "l2", servings: 3 }] }), recipes, DEFAULT_GOAL);
  assert.deepEqual(plan[key], [{ slug: "l1" }, { slug: "l2", servings: 3 }]);
  assert.equal(Object.keys(plan).length, 21);
  for (const [k, list] of Object.entries(plan)) if (k !== key) assert.equal(list.length, 1, k);
});

// ---- servings ----

test("servings can be set per dish, are kept when a dish moves, and stay inside the allowed range", () => {
  const a = slotKey(0, "lunch");
  const b = slotKey(3, "dinner");
  let plan = addDish({}, a, "soup", 6);
  plan = addDish(plan, a, "salad"); // no number: as the recipe says
  assert.deepEqual(plan[a], [{ slug: "soup", servings: 6 }, { slug: "salad" }]);
  assert.deepEqual(addDish({}, a, "x", 500)[a], [{ slug: "x", servings: MAX_SERVINGS }]);
  assert.deepEqual(addDish({}, a, "x", 0)[a], [{ slug: "x", servings: MIN_SERVINGS }]);
  assert.deepEqual(addDish({}, a, "x", Number.NaN)[a], [{ slug: "x" }]);

  const more = setDishServings(plan, a, 1, 3);
  assert.deepEqual(more[a][1], { slug: "salad", servings: 3 });
  assert.deepEqual(plan[a][1], { slug: "salad" }); // the old plan is untouched
  assert.equal(setDishServings(more, a, 1, 3), more); // nothing changed
  assert.equal(setDishServings(plan, a, 7, 3), plan); // no such dish
  assert.equal(setDishServings(plan, a, 0, 2.6)[a][0].servings, 3); // whole servings only
  assert.equal(setDishServings(plan, a, 0, 99)[a][0].servings, MAX_SERVINGS);

  assert.deepEqual(moveDish(plan, { key: a, index: 0 }, b)[b], [{ slug: "soup", servings: 6 }]);
  const swapped = swapDishes(plan, { key: a, index: 0 }, { key: a, index: 1 });
  assert.deepEqual(swapped[a], [{ slug: "salad" }, { slug: "soup", servings: 6 }]);
  // choosing another recipe for a dish plans it for the number given with it
  assert.deepEqual(replaceDish(plan, a, 0, "stew", 2)[a][0], { slug: "stew", servings: 2 });
  assert.deepEqual(removeDish(plan, a, 0)[a], [{ slug: "salad" }]);

  assert.equal(cleanServings("4"), 4);
  assert.equal(cleanServings(null), undefined);
  assert.equal(cleanServings(""), undefined);
  assert.equal(dishServings({ slug: "x", servings: 6 }, { servings: 4 }), 6);
  assert.equal(dishServings({ slug: "x" }, { servings: 4 }), 4);
  assert.equal(dishServings({ slug: "x" }, { servings: 0 }), 1);
});

test("shopping amounts follow the servings planned for each dish", () => {
  const r4 = recipe("stew", ["dinner"], 500); // a recipe for 4
  const r2 = { ...recipe("pie", ["dinner"], 300), servings: 2 };
  const bySlug = new Map([r4, r2].map((r) => [r.slug, r]));
  const a = slotKey(0, "dinner");
  const b = slotKey(1, "dinner");
  // untouched dishes need the recipe once each, as before
  assert.deepEqual(shoppingFactors(mk({ [a]: ["stew"], [b]: ["stew", "pie"] }), bySlug), { stew: 2, pie: 1 });
  // 2 servings of a recipe for 4 = half; 6 servings = one and a half; planned twice they add up
  assert.deepEqual(shoppingFactors(mk({ [a]: [{ slug: "stew", servings: 2 }] }), bySlug), { stew: 0.5 });
  assert.deepEqual(shoppingFactors(mk({ [a]: [{ slug: "stew", servings: 6 }], [b]: [{ slug: "stew", servings: 2 }, { slug: "pie", servings: 8 }] }), bySlug), { stew: 2, pie: 4 });
  assert.deepEqual(shoppingFactors(mk({ [a]: ["gone"] }), bySlug), {}); // unknown recipes are skipped
  // calories and protein stay per serving: planning more servings does not change the day's totals
  const few = dayTotals(mk({ [a]: [{ slug: "stew", servings: 1 }] }), bySlug, 0);
  const many = dayTotals(mk({ [a]: [{ slug: "stew", servings: 12 }] }), bySlug, 0);
  assert.deepEqual(few, many);
});

test("auto-fill gives new dishes the default servings", () => {
  const recipes = [recipe("only", ["dinner"], 500)];
  const plan = suggestPlan(mk({ [slotKey(0, "dinner")]: [{ slug: "only", servings: 7 }] }), recipes, DEFAULT_GOAL, Math.random, 2);
  assert.deepEqual(plan[slotKey(0, "dinner")], [{ slug: "only", servings: 7 }]); // already planned: untouched
  assert.deepEqual(plan[slotKey(1, "dinner")], [{ slug: "only", servings: 2 }]);
  assert.deepEqual(suggestPlan({}, recipes, DEFAULT_GOAL)[slotKey(1, "dinner")], [{ slug: "only" }]); // no number given: as the recipe says
});

test("dish kinds: soups are found by slug, salads by tag or slug", () => {
  assert.equal(dishKind({ slug: "minestrone-soup", tags: ["dinner"] }), "soup");
  assert.equal(dishKind({ slug: "gazpacho", tags: ["lunch"] }), "soup");
  assert.equal(dishKind({ slug: "new-england-clam-chowder", tags: ["dinner"] }), "soup");
  assert.equal(dishKind({ slug: "bob-chorba", tags: [] }), "soup");
  assert.equal(dishKind({ slug: "anything", tags: ["soup"] }), "soup");
  assert.equal(dishKind({ slug: "greek-salad", tags: ["lunch", "salad"] }), "salad");
  assert.equal(dishKind({ slug: "classic-coleslaw", tags: ["lunch"] }), "salad");
  assert.equal(dishKind({ slug: "tabbouleh", tags: [] }), "salad");
  assert.equal(dishKind({ slug: "chicken-salad-sandwich", tags: ["lunch"] }), "main"); // a sandwich, not a salad
  assert.equal(dishKind({ slug: "egg-salad-sandwich", tags: ["lunch", "sandwich"] }), "main");
  assert.equal(dishKind({ slug: "chicken-caesar-wrap", tags: ["lunch"] }), "main");
  assert.equal(dishKind({ slug: "bacon-wrapped-dates", tags: [] }), "main");
  assert.equal(dishKind({ slug: "tiramisu", tags: ["dessert"] }), "dessert");
  assert.equal(dishKind({ slug: "hearty-beef-stew", tags: ["dinner"] }), "main"); // a stew is a main
  assert.equal(dishKind({ slug: "spaghetti-bolognese", tags: ["dinner"] }), "main");
});

test("bracketed metric weights and Bulgarian lists", () => {
  const a = parseLine("1 lb (450g) spaghetti");
  assert.deepEqual([a.value, a.unit, a.rest], [450, "g", "spaghetti"]);
  const b = parseLine("1/2 lb (225г) свинска кайма");
  assert.deepEqual([b.value, b.unit], [225, "g"]);
  const groups = aggregate(
    [{ slug: "x", title: "X", count: 1, lines: [{ text: "2 lb chicken thighs", name: "chicken thighs" }, { text: "1 cup flour", name: "flour" }] }],
    "bg",
    { "chicken thighs": "Пилешки бутчета" },
  );
  const meat = groups.find((g) => g.aisle === "meat").items[0];
  assert.equal(meat.label, "Пилешки бутчета");
  assert.deepEqual(meat.amounts, [{ unit: "g", value: 910 }]);
});

import { bgStem, bgTermMatches } from "../src/lib/bgSearch.ts";

test("Bulgarian search: plurals match, substrings do not", () => {
  for (const pair of [["чушка", "чушки"], ["чушки", "чушката"], ["домат", "доматите"], ["яйце", "яйца"], ["лук", "лукове"], ["сирене", "сиренето"], ["фъстък", "фъстъци"], ["червен", "червената"], ["пиле", "пилета"], ["мляко", "млякото"]]) {
    assert.equal(bgStem(pair[0]), bgStem(pair[1]), pair.join(" / "));
  }
  assert.equal(bgTermMatches("чушки", "чушка"), true);
  assert.equal(bgTermMatches("чушка", "чушки"), true);
  assert.equal(bgTermMatches("червена чушка", "чушки"), true);
  assert.equal(bgTermMatches("червена чушка", "червен лук"), false);
  // the old substring check let these through
  assert.equal(bgTermMatches("осолено говеждо", "сол"), false);
  assert.equal(bgTermMatches("шоколад", "око"), false);
  assert.equal(bgTermMatches("оризов оцет", "ориз"), false);
  assert.equal(bgTermMatches("доматен сос", "домат"), false);
  assert.equal(bgTermMatches("ориз басмати", "ориз"), true);
  assert.equal(bgTermMatches("кисело мляко", "кисело мляко"), true);
});

test("Bulgarian search: meat adjectives, yogurt is not milk", () => {
  assert.equal(bgTermMatches("пилешки гърди", "пиле"), true);
  assert.equal(bgTermMatches("свинско месо", "свинско"), true);
  assert.equal(bgTermMatches("агнешко", "агне"), true);
  assert.equal(bgTermMatches("кисело мляко", "мляко"), false);
  assert.equal(bgTermMatches("кисело мляко", "кисело мляко"), true);
  assert.equal(bgTermMatches("кокосово мляко", "мляко"), true);
});

import { scaleLine } from "../src/lib/scale.ts";

test("serving scaler", () => {
  const cases = [
    ["1 1/2 cups flour", 2, "3 cups flour"],
    ["1 cup flour", 2, "2 cups flour"],
    ["2 cups milk", 0.5, "1 cup milk"],
    ["2-3 tbsp oil", 2, "4-6 tbsp oil"],
    ["1 lb (450 g) pork shoulder", 2, "2 lb (900 g) pork shoulder"],
    ["3 inch piece ginger", 2, "3 inch piece ginger"],
    ["Salt to taste", 3, "Salt to taste"],
    ["4 eggs", 0.5, "2 eggs"],
    ["2 eggs", 0.5, "1 egg"],
    ["1 egg", 3, "3 eggs"],
    ["1 egg", 1.25, "1 egg"],
    ["1 small onion, diced", 1.75, "1 1/2 small onions, diced"],
    ["1 onion, diced", 1.25, "1 onion, diced"],
    ["1/2 чаша мляко", 2, "1 чаша мляко"],
    ["3/4 чаша мляко", 2, "1 1/2 чаши мляко"],
    ["2 яйца", 0.5, "1 яйце"],
    ["450 г кайма", 1.5, "675 г кайма"],
    ["1 (14 oz) can tomatoes", 2, "2 (14 oz) cans tomatoes"],
    ["½ cup sugar", 3, "1 1/2 cups sugar"],
    ["3 cloves garlic, minced", 1 / 3, "1 clove garlic, minced"],
    ["2 large ripe tomatoes, diced", 1.5, "3 large ripe tomatoes, diced"],
    ["2 tbsp lime juice", 1.5, "3 tbsp lime juice"],
    ["1 egg yolk", 3, "3 egg yolks"],
    ["1/8 tsp salt", 0.25, "1/8 tsp salt"],
    ["1 tbsp sugar", 1, "1 tbsp sugar"],
    // the bracketed metric amount follows, also with Cyrillic units (a regex \b does not see a boundary after "г")
    ["1 lb (450г) спагети", 2, "2 lb (900г) спагети"],
    ["1/2 lb (225г) свинска кайма", 2, "1 lb (450г) свинска кайма"],
    ["1 1/2 lb (680г) скариди", 0.5, "3/4 lb (340г) скариди"],
  ];
  for (const [line, f, want] of cases) assert.equal(scaleLine(line, f), want, `${line} x ${f}`);
});

test("lineGrams turns ingredient lines into grams", () => {
  const near = (got, want, tol = 0.08) => assert.ok(Math.abs(got - want) <= want * tol, `${got} is not about ${want}`);
  near(lineGrams("2 cups all-purpose flour", "flour"), 250);
  near(lineGrams("1 cup butter, softened", "butter"), 227);
  near(lineGrams("1 lb ground beef", "ground beef"), 454);
  near(lineGrams("500g spaghetti", "spaghetti"), 500);
  near(lineGrams("3 tbsp olive oil", "olive oil"), 40);
  near(lineGrams("2 large eggs", "eggs"), 125);
  assert.equal(lineGrams("Salt, to taste", "salt"), 0);
  // a weight in brackets wins over the piece table: the total, or per piece when it says "each" or comes first
  near(lineGrams("1 whole chicken (about 4 lb)", "whole chicken"), 1814);
  near(lineGrams("4 (8 oz) packages cream cheese", "cream cheese"), 907);
  near(lineGrams("1 (14 oz) can tomatoes", "tomatoes"), 397);
  // "2-inch piece" is a length, not two pieces
  assert.ok(lineGrams("2-inch piece fresh ginger, sliced", "ginger") < 30);
  // whole things named by a word
  near(lineGrams("4 lettuce leaves", "lettuce"), 40);
  near(lineGrams("4 salmon fillets", "salmon"), 640);
  // oil for frying mostly stays in the pan
  assert.ok(lineGrams("2 cups oil, for frying", "oil") < 120);
});

test("estimateServingGrams adds the line grams, the water dry pasta soaks up, and divides by the servings", () => {
  const lines = [
    { text: "1 lb spaghetti", name: "spaghetti" },
    { text: "1 lb ground beef", name: "ground beef" },
    { text: "2 cups tomato sauce", name: "tomato sauce" },
    { text: "Salt, to taste", name: "salt" },
  ];
  const g = estimateServingGrams(lines, 4);
  // 454 + 454 + 490 plus ~545 for the cooked pasta = ~1940 / 4
  assert.ok(g >= 450 && g <= 520, String(g));
  // cooked pasta is not given extra water
  const cooked = estimateServingGrams([{ text: "1 lb cooked spaghetti", name: "spaghetti" }], 4);
  assert.equal(cooked, 110);
  // the bigger the recipe's servings, the lighter each serving (rounded to 5 g under 100 g, 10 g above)
  assert.equal(estimateServingGrams([{ text: "300g flour", name: "flour" }], 8), 40);
  assert.equal(estimateServingGrams([{ text: "Salt", name: "salt" }], 4), null);
  // a soup is served in a bowl even if the recipe leaves the water out of its list
  assert.equal(estimateServingGrams([{ text: "100g lentils", name: "lentils" }], 4, true), 250);
  assert.ok(estimateServingGrams([{ text: "100g lentils", name: "lentils" }], 4, false) < 100);
});

test("calculator: calories from Mifflin-St Jeor x activity, macros from body weight", () => {
  const man = { sex: "male", age: 30, heightCm: 180, weightKg: 80, activity: "moderate", aim: "maintain" };
  // resting 10*80 + 6.25*180 - 5*30 + 5 = 1780; x 1.55 = 2759
  const m = calcRegime(man);
  assert.deepEqual([m.bmr, m.tdee, m.kcal], [1780, 2760, 2760]);
  assert.equal(m.protein, 130); // 1.6 g per kg
  assert.equal(m.fat, 85); // ~27 % of the calories
  assert.equal(m.carbs, 370); // the rest
  assert.ok(Math.abs(m.protein * 4 + m.fat * 9 + m.carbs * 4 - m.kcal) <= 30); // the macros add up to the calories
  // the woman's formula is 166 kcal lower at the same numbers
  assert.equal(calcRegime({ ...man, sex: "female" }).bmr, 1610);
  // losing weight is 20 % under maintenance with more protein, gaining is 10 % over
  const lose = calcRegime({ ...man, aim: "lose" });
  assert.equal(lose.kcal, 2210);
  assert.equal(lose.protein, 160);
  assert.equal(calcRegime({ ...man, aim: "gain" }).kcal, 3030);
  // a small person who diets is not taken under 1200 (women) / 1500 (men) kcal
  const small = calcRegime({ sex: "female", age: 30, heightCm: 165, weightKg: 50, activity: "sedentary", aim: "lose" });
  assert.equal(small.kcal, 1200);
  assert.equal(small.floored, true);
  assert.equal(calcRegime(man).floored, false);
  // very heavy: protein stays within a third of the calories, water is capped
  const heavy = calcRegime({ sex: "male", age: 55, heightCm: 175, weightKg: 120, activity: "sedentary", aim: "lose" });
  assert.ok(heavy.protein * 4 <= heavy.kcal * 0.36);
  assert.equal(heavy.waterL, 3.5);
});

test("calculator: the form is only read when everything is filled in with adult values", () => {
  const ok = { sex: "female", age: "34", heightCm: "168", weightKg: "62,5", activity: "light", aim: "lose" };
  assert.deepEqual(readInput(ok), { sex: "female", age: 34, heightCm: 168, weightKg: 62.5, activity: "light", aim: "lose" }); // comma as decimal sign
  assert.equal(readInput({ ...ok, age: "" }), null);
  assert.equal(readInput({ ...ok, age: "17" }), null); // adults only
  assert.equal(readInput({ ...ok, weightKg: "20" }), null);
  assert.equal(readInput({ ...ok, heightCm: "abc" }), null);
  assert.equal(readInput({ ...ok, activity: "extreme" }), null);
});

// ingredient lines as [text, canonical name]
const al = (...lines) => detectAllergens(lines.map(([text, name]) => ({ text, name })));

test("allergens: named ingredients are found, look-alikes are not", () => {
  const r = al(["2 cups all-purpose flour", "all-purpose flour"], ["1 cup butter, softened", "butter"], ["2 large eggs", "eggs"], ["1 cup walnuts, chopped", "walnuts"], ["1 tbsp soy sauce", "soy sauce"]);
  assert.deepEqual(r.contains, ["gluten", "eggs", "soy", "milk", "nuts"]);
  // look-alikes: eggplant is not egg, coconut milk is not milk, peanut butter is not dairy butter, oyster mushrooms are not molluscs
  assert.deepEqual(al(["1 eggplant", "eggplant"], ["1 can coconut milk", "coconut milk"], ["2 tbsp peanut butter", "peanut butter"], ["200 g oyster mushrooms", "oyster mushrooms"], ["1 butternut squash", "butternut squash"]).contains, ["peanuts"]);
  assert.deepEqual(al(["rice noodles", "rice noodles"], ["1 cup rice flour", "rice flour"], ["8 corn tortillas", "corn tortillas"], ["2 tbsp cornstarch", "cornstarch"]).contains, []);
  assert.deepEqual(al(["lettuce wraps", "lettuce"]).contains, []);
  assert.deepEqual(al(["1 lb shrimp", "shrimp"], ["2 tbsp oyster sauce", "oyster sauce"], ["1 tbsp fish sauce", "fish sauce"]).contains, ["crustaceans", "fish", "molluscs"]);
  assert.deepEqual(al(["1 tsp sesame oil", "sesame oil"], ["2 stalks celery", "celery"], ["1 tbsp dijon mustard", "mustard"]).contains, ["celery", "mustard", "sesame"]);
});

test("allergens: alternatives and ready-made products are only 'maybe'", () => {
  // named after "or" or as an optional extra: not certainly in the dish
  const alt = al(["3 tbsp vegetable oil or ghee", "vegetable oil"], ["1/2 lb chicken breast or shrimp, diced", "chicken breast"]);
  assert.deepEqual(alt.contains, []);
  assert.deepEqual(alt.maybe, ["crustaceans", "milk"]);
  // stock cubes, curry paste, chocolate, wine: depends on the product
  const ready = al(["1 chicken stock cube", "stock cubes"], ["2 tbsp red curry paste", "red curry paste"], ["100 g chocolate chips", "chocolate chips"], ["1 cup red wine", "red wine"]);
  assert.deepEqual(ready.contains, []);
  assert.deepEqual(ready.maybe, ["gluten", "crustaceans", "fish", "soy", "milk", "celery", "mustard", "sulphites"]);
  // an allergen that is certain somewhere is not repeated under "maybe"
  const both = al(["1 cup milk", "milk"], ["100 g chocolate", "chocolate"]);
  assert.deepEqual([both.contains, both.maybe.includes("milk")], [["milk"], false]);
  // nothing found
  assert.deepEqual(al(["2 tomatoes", "tomatoes"], ["1 tbsp olive oil", "olive oil"], ["Salt, to taste", "salt"]), { contains: [], maybe: [] });
});
