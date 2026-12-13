import Image from "next/image";
import { DishIcon } from "@/components/DishIcon";
import { recipeImageSrc, type RecipeImageKind } from "@/lib/recipeImages";

/**
 * The picture area of a recipe card / recipe page: the dish picture when the recipe has one,
 * otherwise a calm tile with a line drawing of the kind of dish. Fills its (relatively positioned) parent.
 */
export function DishMedia({
  slug,
  emoji,
  tags,
  title,
  kind = "card",
  priority = false,
  sizes = "(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw",
}: {
  slug: string;
  emoji: string;
  tags: string[];
  title: string;
  kind?: RecipeImageKind;
  priority?: boolean;
  sizes?: string;
}) {
  const src = recipeImageSrc(slug, kind);
  if (src) {
    return (
      <Image
        src={src}
        alt={title}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center bg-tile text-accent">
      <DishIcon emoji={emoji} slug={slug} tags={tags} className={`opacity-85 ${kind === "hero" ? "h-24 w-24" : "h-[72px] w-[72px]"}`} />
    </div>
  );
}
