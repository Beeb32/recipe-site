// Recipes that stay in the database but are not shown anywhere on the site (not listed, not searchable, not in the
// sitemap or planner, and their page answers "not found"). Add a slug here to take a recipe offline without needing
// access to the live database; remove it to bring the recipe back.
export const HIDDEN_RECIPE_SLUGS: string[] = ["hong-shao-rou"];

export const isHiddenRecipe = (slug: string): boolean => HIDDEN_RECIPE_SLUGS.includes(slug);
