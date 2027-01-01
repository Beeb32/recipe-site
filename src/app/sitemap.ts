import type { MetadataRoute } from "next";
import { getAllRecipeSlugs } from "@/lib/recipes";
import { languageAlternates } from "@/lib/localePath";

type Entry = MetadataRoute.Sitemap[number];

// Every page is listed twice, once per language, and each entry names both versions
// (hreflang), so search engines show the right one to English and Bulgarian searchers.
function bothLanguages(path: string, rest: Omit<Entry, "url" | "alternates">): Entry[] {
  const { languages } = languageAlternates(path, "en");
  const alternates = { languages: { en: languages.en, bg: languages.bg } };
  return [
    { url: languages.en, alternates, ...rest },
    { url: languages.bg, alternates, ...rest },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const recipes = await getAllRecipeSlugs();

  return [
    ...bothLanguages("/", { lastModified: new Date(), changeFrequency: "weekly", priority: 1 }),
    ...bothLanguages("/planner", { lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 }),
    ...recipes.flatMap((recipe) =>
      bothLanguages(`/recipes/${recipe.slug}`, { lastModified: recipe.createdAt, changeFrequency: "monthly", priority: 0.7 }),
    ),
  ];
}
