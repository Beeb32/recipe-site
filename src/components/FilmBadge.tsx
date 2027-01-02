import type { Locale } from "@/lib/locale";
import { filmSource, type FilmKind } from "@/lib/filmSources";
import { Icon } from "@/components/Icons";

const KIND_ICON: Record<FilmKind, "film" | "tv" | "game" | "book"> = {
  film: "film",
  series: "tv",
  anime: "tv",
  game: "game",
  comic: "book",
  book: "book",
};

/**
 * A small label in the corner of a recipe picture naming the film, series, game or comic the
 * recipe comes from. Renders nothing for recipes outside the collection. The parent must be
 * relatively positioned (it sits on top of the picture).
 */
export function FilmBadge({ slug, locale, large = false }: { slug: string; locale: Locale; large?: boolean }) {
  const source = filmSource(slug, locale);
  if (!source) return null;
  return (
    <span
      title={`${source.label}: ${source.title}`}
      className={`pointer-events-none absolute z-10 inline-flex max-w-[calc(100%-1rem)] items-center rounded-full bg-black/70 font-medium text-white shadow-sm backdrop-blur-sm ${
        large ? "left-3 bottom-3 gap-2 px-3.5 py-1.5 text-sm" : "left-2 bottom-2 gap-1.5 px-2.5 py-1 text-xs"
      }`}
    >
      <Icon name={KIND_ICON[source.kind]} size={large ? 16 : 14} />
      <span className="truncate">
        {large && <span className="opacity-75">{source.label}: </span>}
        {source.title}
      </span>
    </span>
  );
}
