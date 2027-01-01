import type { Locale } from "@/lib/locale";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const FACEBOOK_URL = "https://www.facebook.com/howlishkitchen";

// Texts search engines and link previews show for the site as a whole.
export const siteDescription: Record<Locale, string> = {
  en: "Browse, search, and cook from a shared collection of recipes with real ingredients, real steps, and no fluff.",
  bg: "Разглеждай, търси и готви от обща колекция рецепти с истински съставки, истински стъпки и без излишен пълнеж.",
};

export const ogLocale: Record<Locale, string> = { en: "en_US", bg: "bg_BG" };

// Title of the home page in search results and browser tabs: says what the site is, not only its
// name (Google shows the name "Howlish" separately above it). Kept under ~60 characters so Google
// doesn't cut it off. "800+" stays true as recipes are added.
export const homeTitle: Record<Locale, string> = {
  en: "Howlish – 800+ recipes with nutrition and a weekly planner",
  bg: "Howlish – над 800 рецепти с калории и седмично меню",
};

export const plannerDescription: Record<Locale, string> = {
  en: "Plan breakfast, lunch and dinner for the whole week, track calories and protein, and get a shopping list.",
  bg: "Планирай закуска, обяд и вечеря за цялата седмица, следи калориите и протеина и вземи списък за пазаруване.",
};

// Structured data for the home page (English and Bulgarian): who runs the site, with its logo
// and Facebook page, and the site's own name. Google uses these for the name, the logo and the
// knowledge panel it shows for the brand; they must describe the whole site, so the address is
// always the domain's home page, whichever language is showing.
export function homeJsonLd(locale: Locale) {
  const home = `${SITE_URL}/`;
  const organizationId = `${home}#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE_NAME,
        url: home,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/howlish-badge-512.png`,
          width: 512,
          height: 512,
        },
        sameAs: [FACEBOOK_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        name: SITE_NAME,
        alternateName: "howlish.com",
        url: home,
        description: siteDescription[locale],
        inLanguage: ["en", "bg"],
        publisher: { "@id": organizationId },
      },
    ],
  };
}

// JSON for a <script type="application/ld+json"> tag. "<" is escaped so no text inside can close
// the tag early (the recommendation in Next.js' JSON-LD guide).
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
