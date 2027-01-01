// Bulgarian pages live under /bg (howlish.com/bg/recipes/...), English ones at the root.
// Paths inside the code stay language-neutral ("/recipes/x"); localePath() adds /bg at the
// point where a link or redirect is made. Safe to use in server and client components.
import type { Locale } from "@/lib/locale";
import { SITE_URL } from "@/lib/site";

export const BG_PREFIX = "/bg";

function hasBgPrefix(path: string): boolean {
  return path === BG_PREFIX || path.startsWith(`${BG_PREFIX}/`) || path.startsWith(`${BG_PREFIX}?`);
}

// "/recipes/x" -> "/bg/recipes/x" in Bulgarian, unchanged in English.
// A path that already carries /bg is left as it is.
export function localePath(locale: Locale, path: string): string {
  if (locale !== "bg" || hasBgPrefix(path)) return path;
  if (path === "/") return BG_PREFIX;
  if (path.startsWith("/?")) return BG_PREFIX + path.slice(1);
  return BG_PREFIX + path;
}

// "/bg/recipes/x" -> "/recipes/x"; "/bg" -> "/"; English paths come back unchanged.
export function stripLocale(pathname: string): string {
  if (!hasBgPrefix(pathname)) return pathname;
  const rest = pathname.slice(BG_PREFIX.length);
  return rest === "" || rest.startsWith("?") ? `/${rest}` : rest;
}

// canonical + hreflang links for a page that exists in both languages.
export function languageAlternates(path: string, locale: Locale) {
  const en = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const bg = `${SITE_URL}${localePath("bg", path)}`;
  return {
    canonical: locale === "bg" ? bg : en,
    languages: { en, bg, "x-default": en },
  };
}
