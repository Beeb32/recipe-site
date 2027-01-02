import { DishMedia } from "@/components/DishMedia";
import { FilmBadge } from "@/components/FilmBadge";
import { Icon } from "@/components/Icons";
import { Description } from "@/components/Description";
import { RecipeActions } from "@/components/RecipeActions";
import { ServingsScaler } from "@/components/ServingsScaler";
import { MethodTabs } from "@/components/MethodTabs";
import { AllergenNote } from "@/components/AllergenNote";
import { recipeImageSrc } from "@/lib/recipeImages";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getRecipeBySlug } from "@/lib/recipes";
import { getCurrentUser } from "@/lib/dal";
import { isFavorited } from "@/lib/favorites";
import { toggleFavorite } from "@/app/actions/favorites";
import { getRatingSummary, getUserRating, getComments } from "@/lib/reviews";
import { getLocale } from "@/lib/locale";
import { t, tagLabel } from "@/lib/i18n";
import { RatingWidget } from "@/components/RatingWidget";
import { authHref } from "@/lib/safeNext";
import { CommentSection } from "@/components/CommentSection";
import { SITE_URL } from "@/lib/site";
import { languageAlternates, localePath } from "@/lib/localePath";
import { ogLocale } from "@/lib/seo";

// ISO 8601 duration (e.g. 1h 30m -> "PT1H30M") - the format schema.org's
// Recipe.totalTime and Google's recipe rich results both require.
function toIsoDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `PT${hours > 0 ? `${hours}H` : ""}${mins > 0 ? `${mins}M` : ""}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const recipe = await getRecipeBySlug(slug, locale);
  if (!recipe) return {};

  const alternates = languageAlternates(`/recipes/${recipe.slug}`, locale);
  const url = alternates.canonical;
  const ogImage = `${url}/opengraph-image`;

  return {
    title: recipe.title,
    description: recipe.description,
    alternates,
    openGraph: {
      type: "article",
      title: recipe.title,
      description: recipe.description,
      url,
      locale: ogLocale[locale],
      images: [{ url: ogImage, width: 1200, height: 630, alt: recipe.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: recipe.title,
      description: recipe.description,
      images: [ogImage],
    },
  };
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();
  const recipe = await getRecipeBySlug(slug, locale);

  if (!recipe) {
    notFound();
  }

  const strings = t(locale);
  const user = await getCurrentUser();
  const [favorited, ratingSummary, userRating, comments] = await Promise.all([
    user ? isFavorited(user.id, recipe.id) : Promise.resolve(false),
    getRatingSummary(recipe.id),
    user ? getUserRating(user.id, recipe.id) : Promise.resolve(null),
    getComments(recipe.id),
  ]);
  const toggleAction = toggleFavorite.bind(null, recipe.id, recipe.slug);
  const actionButton = "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[13px] transition-colors hover:border-accent";

  const recipeUrl = `${SITE_URL}${localePath(locale, `/recipes/${recipe.slug}`)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    url: recipeUrl,
    inLanguage: locale,
    description: recipe.description,
    image: [`${recipeUrl}/opengraph-image`],
    datePublished: recipe.createdAt.toISOString(),
    totalTime: toIsoDuration(recipe.cookTimeMinutes),
    recipeYield: `${recipe.servings}`,
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.steps.map((step) => ({
      "@type": "HowToStep",
      text: step,
    })),
    keywords: recipe.tags.join(", "),
    ...(recipe.nutrition && {
      nutrition: {
        "@type": "NutritionInformation",
        calories: `${recipe.nutrition.caloriesPerServing} calories`,
        proteinContent: `${recipe.nutrition.proteinG}g`,
        carbohydrateContent: `${recipe.nutrition.carbsG}g`,
        fatContent: `${recipe.nutrition.fatG}g`,
      },
    }),
    ...(ratingSummary.count > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: ratingSummary.average,
        reviewCount: ratingSummary.count,
      },
    }),
  };

  return (
    <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link href={localePath(locale, "/")} className="inline-block text-[13px] opacity-60 hover:opacity-100 mb-3">
        ← {strings.allRecipes}
      </Link>
      <h1 className="text-3xl sm:text-[40px] font-semibold tracking-tight leading-tight mb-2">{recipe.title}</h1>
      <Description text={recipe.description} more={strings.readMore} less={strings.readLess} />

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium">
        <span className="flex items-center gap-1.5">
          <Icon name="clock" />
          {recipe.cookTimeMinutes} {strings.min}
        </span>
        <span className="flex items-center gap-1.5">
          <Icon name="people" />
          {recipe.servings} {strings.servings}
        </span>
        <RecipeActions
          rateLabel={ratingSummary.count > 0 ? `${ratingSummary.average.toFixed(1)} (${ratingSummary.count})` : strings.rate}
          save={
            user ? (
              <form action={toggleAction}>
                <button
                  type="submit"
                  aria-pressed={favorited}
                  className={`${actionButton} ${favorited ? "border-accent text-accent [&_svg]:fill-current" : "border-black/10 dark:border-white/12"}`}
                >
                  <Icon name="heart" size={15} />
                  {favorited ? strings.saved : strings.save}
                </button>
              </form>
            ) : (
              <Link href={localePath(locale, authHref("/login", `/recipes/${recipe.slug}`))} prefetch={false} title={strings.logInToSave} className={`${actionButton} border-black/10 dark:border-white/12`}>
                <Icon name="heart" size={15} />
                {strings.save}
              </Link>
            )
          }
        >
          <RatingWidget
            recipeId={recipe.id}
            recipeSlug={recipe.slug}
            average={ratingSummary.average}
            count={ratingSummary.count}
            userRating={userRating}
            canRate={user !== null}
            locale={locale}
          />
        </RecipeActions>
      </div>

      <ul className="mt-3 flex flex-wrap text-xs opacity-60">
        {recipe.tags.map((tag, i) => (
          <li key={tag} className="flex">
            {i > 0 && <span aria-hidden className="px-1.5">·</span>}
            <span className="inline-block first-letter:uppercase">{tagLabel(locale, tag)}</span>
          </li>
        ))}
      </ul>

      <div className={`group relative overflow-hidden rounded-xl border border-black/10 dark:border-white/10 mt-5 ${recipeImageSrc(recipe.slug, "hero") ? "aspect-[16/10] sm:aspect-[2/1]" : "h-24 sm:h-28"}`}>
        <DishMedia slug={recipe.slug} emoji={recipe.imageEmoji} tags={recipe.tags} title={recipe.title} kind="hero" priority sizes="(min-width: 768px) 768px, 100vw" />
        <FilmBadge slug={recipe.slug} locale={locale} large />
      </div>

      {recipe.nutrition && (
        <section aria-label={strings.nutrition} className="mt-3">
          <dl className="grid grid-cols-4 divide-x divide-black/10 dark:divide-white/10 rounded-xl border border-black/10 dark:border-white/10 bg-card text-center">
            {[
              [recipe.nutrition.caloriesPerServing, strings.kcal],
              [`${recipe.nutrition.proteinG} ${strings.gram}`, strings.protein.toLowerCase()],
              [`${recipe.nutrition.carbsG} ${strings.gram}`, strings.carbs.toLowerCase()],
              [`${recipe.nutrition.fatG} ${strings.gram}`, strings.fat.toLowerCase()],
            ].map(([value, label]) => (
              <div key={String(label)} className="flex flex-col-reverse px-1 py-2.5">
                <dt className="text-[11px] sm:text-xs opacity-60">{label}</dt>
                <dd className="font-serif text-lg font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-1 text-right text-[11px] opacity-50">{strings.estimatedNutrition}</p>
        </section>
      )}

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <section className="sm:col-span-1 sm:sticky sm:top-24 sm:self-start rounded-2xl border border-black/10 dark:border-white/10 p-5">
          <ServingsScaler items={recipe.ingredients} baseServings={recipe.servings} locale={locale} />
        </section>

        <section className="sm:col-span-2">
          <MethodTabs steps={recipe.steps} multicooker={recipe.multicooker} locale={locale} />
        </section>
      </div>

      <AllergenNote allergens={recipe.allergens} locale={locale} />

      <CommentSection
        recipeId={recipe.id}
        recipeSlug={recipe.slug}
        comments={comments}
        canComment={user !== null}
        locale={locale}
      />
    </main>
  );
}
