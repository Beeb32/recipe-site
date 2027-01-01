import Link from "next/link";
import { rateRecipe } from "@/app/actions/reviews";
import type { Locale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { authHref } from "@/lib/safeNext";
import { localePath } from "@/lib/localePath";

export function RatingWidget({
  recipeId,
  recipeSlug,
  average,
  count,
  userRating,
  canRate,
  locale,
}: {
  recipeId: string;
  recipeSlug: string;
  average: number;
  count: number;
  userRating: number | null;
  canRate: boolean;
  locale: Locale;
}) {
  const action = rateRecipe.bind(null, recipeId, recipeSlug);
  const strings = t(locale);
  const rounded = Math.round(average);

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      <span className="flex items-center gap-2">
        <span aria-hidden className="text-accent">
          {"★".repeat(rounded)}
          {"☆".repeat(5 - rounded)}
        </span>
        <span className="opacity-70">
          {count === 0 ? strings.noRatings : strings.ratingSummary(average.toFixed(1), count)}
        </span>
      </span>
      {canRate ? (
        <form action={action} className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="submit"
              name="value"
              value={n}
              aria-label={strings.rateStars(n)}
              className={`text-xl leading-none hover:opacity-100 transition-opacity ${
                userRating && n <= userRating ? "opacity-100" : "opacity-30"
              }`}
            >
              ★
            </button>
          ))}
          {userRating && <span className="text-xs opacity-60 ml-2">{strings.yourRating(userRating)}</span>}
        </form>
      ) : (
        <Link href={localePath(locale, authHref("/login", `/recipes/${recipeSlug}`))} prefetch={false} className="underline underline-offset-2 opacity-70 hover:opacity-100">
          {strings.logInToRate}
        </Link>
      )}
    </div>
  );
}
