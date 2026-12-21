// Dish pictures live in public/recipe-images/<slug>-card.webp (640x360, for cards) and
// <slug>-hero.webp (1200x675, for the recipe page), plus <slug>-icon.webp (a small round crop used as the
// recipe's icon in the cards and elsewhere). A recipe is listed here only once its files exist -
// recipes not listed keep the tinted emoji "dish tile" (see DishMedia). No database change needed.
//
// To add a picture: put the three files in public/recipe-images/ and add the slug below
// (the helper script tools/add-recipe-image.mjs does both).
export const RECIPES_WITH_IMAGES: ReadonlySet<string> = new Set<string>([
  "aji-de-gallina",
  "arancini",
  "bacalhau-a-bras",
  "banh-xeo",
  "blini",
  "boeuf-bourguignon",
  "bouillabaisse",
  "bun-cha",
  "chakapuli",
  "chole-bhature",
  "colcannon",
  "croque-monsieur",
  "farikal",
  "ful-medames",
  "gambas-al-ajillo",
  "ghormeh-sabzi",
  "gigantes-plaki",
  "gravlax",
  "hong-shao-rou",
  "hot-and-sour-soup",
  "idli-sambar",
  "imam-bayildi",
  "kasespatzle",
  "kimbap",
  "kotlet-schabowy",
  "kuku-sabzi",
  "lahmacun",
  "langos",
  "lumpia-shanghai",
  "mango-sticky-rice",
  "masala-dosa",
  "mofongo",
  "mole-poblano",
  "nasi-lemak",
  "olivier-salad",
  "osso-buco-alla-milanese",
  "pad-see-ew",
  "panna-cotta",
  "pao-de-queijo",
  "papa-a-la-huancaina",
  "pasta-alla-norma",
  "pastitsio",
  "patatas-bravas",
  "pav-bhaji",
  "pelmeni",
  "placki-ziemniaczane",
  "rogan-josh",
  "salade-nicoise",
  "saltimbocca-alla-romana",
  "sauerbraten",
  "scotch-eggs",
  "shiro-wat",
  "sisig",
  "southern-fried-chicken",
  "sticky-toffee-pudding",
  "swedish-meatballs",
  "swiss-cheese-fondue",
  "tarte-tatin",
  "tom-kha-gai",
  "tortilla-espanola",
  "trinidad-chicken-pelau",
  "trinidad-doubles",
]);

export type RecipeImageKind = "card" | "hero" | "icon";

/** Public URL of a recipe's picture, or null if it has none yet. */
export function recipeImageSrc(slug: string, kind: RecipeImageKind): string | null {
  return RECIPES_WITH_IMAGES.has(slug) ? `/recipe-images/${slug}-${kind}.webp` : null;
}
