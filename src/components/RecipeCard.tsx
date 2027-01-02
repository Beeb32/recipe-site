import Link from "next/link";
import type { RecipeCardData } from "@/lib/recipes";
import type { Locale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { DishMedia } from "@/components/DishMedia";
import { FilmBadge } from "@/components/FilmBadge";
import { Icon } from "@/components/Icons";
import { CardPending } from "@/components/CardPending";
import { localePath } from "@/lib/localePath";

export function RecipeCard({ recipe, locale = "en" }: { recipe: RecipeCardData; locale?: Locale }) {
  const strings = t(locale);
  return (
    <Link
      href={localePath(locale, `/recipes/${recipe.slug}`)}
      // Loading twenty recipe pages ahead of time keeps the server busy; the clicked one is what matters.
      prefetch={false}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-card hover:border-accent transition-colors duration-200"
    >
      <div className="relative aspect-video overflow-hidden border-b border-black/10 dark:border-white/10">
        <DishMedia slug={recipe.slug} emoji={recipe.imageEmoji} tags={recipe.tags} title={recipe.title} />
        <FilmBadge slug={recipe.slug} locale={locale} />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-semibold leading-snug mb-1.5 group-hover:text-accent transition-colors">{recipe.title}</h3>
        <p className="text-sm opacity-65 line-clamp-2">{recipe.description}</p>
        <div className="mt-auto pt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium opacity-60">
          <span className="flex items-center gap-1.5">
            <Icon name="clock" size={14} />
            {recipe.cookTimeMinutes} {strings.min}
          </span>
          {recipe.caloriesPerServing != null && (
            <span title={strings.estimatedNutrition} className="flex items-center gap-1.5">
              <Icon name="flame" size={14} />
              {recipe.caloriesPerServing} {strings.kcal}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Icon name="people" size={14} />
            {recipe.servings} {strings.servings}
          </span>
        </div>
      </div>
      <CardPending />
    </Link>
  );
}
