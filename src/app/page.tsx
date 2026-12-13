import { getAllRecipesLight, getAllTags } from "@/lib/recipes";
import { getLocale } from "@/lib/locale";
import { RecipeBrowser } from "@/components/RecipeBrowser";

export default async function Home() {
  const locale = await getLocale();
  const [recipes, tags] = await Promise.all([getAllRecipesLight(locale), getAllTags()]);

  return (
    <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-12">
      <RecipeBrowser recipes={recipes} allTags={tags} locale={locale} />
    </main>
  );
}
