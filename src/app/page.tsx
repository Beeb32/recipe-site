import { getAllRecipesLight, getAllTags } from "@/lib/recipes";
import { getLocale } from "@/lib/locale";
import { RecipeBrowser } from "@/components/RecipeBrowser";
import type { Metadata } from "next";
import { languageAlternates } from "@/lib/localePath";
import { homeJsonLd, homeTitle, jsonLdHtml, ogLocale, siteDescription } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const alternates = languageAlternates("/", locale);
  return {
    title: { absolute: homeTitle[locale] },
    alternates,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: homeTitle[locale],
      description: siteDescription[locale],
      url: alternates.canonical,
      locale: ogLocale[locale],
    },
  };
}

export default async function Home() {
  const locale = await getLocale();
  const [recipes, tags] = await Promise.all([getAllRecipesLight(locale), getAllTags()]);

  return (
    <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(homeJsonLd(locale)) }} />
      <RecipeBrowser recipes={recipes} allTags={tags} locale={locale} />
    </main>
  );
}
