import type { Locale } from "@/lib/locale";

// Texts search engines and link previews show for the site as a whole.
export const siteDescription: Record<Locale, string> = {
  en: "Browse, search, and cook from a shared collection of recipes with real ingredients, real steps, and no fluff.",
  bg: "Разглеждай, търси и готви от обща колекция рецепти с истински съставки, истински стъпки и без излишен пълнеж.",
};

export const ogLocale: Record<Locale, string> = { en: "en_US", bg: "bg_BG" };

export const plannerDescription: Record<Locale, string> = {
  en: "Plan breakfast, lunch and dinner for the whole week, track calories and protein, and get a shopping list.",
  bg: "Планирай закуска, обяд и вечеря за цялата седмица, следи калориите и протеина и вземи списък за пазаруване.",
};
