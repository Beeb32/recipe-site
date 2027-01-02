import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { BulgarianSuggestion } from "@/components/BulgarianSuggestion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getLocale } from "@/lib/locale";
import { ogLocale, siteDescription } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
});

// Defaults for every page. Pages that exist in both languages (home, planner, recipes) add
// their own canonical address and hreflang links; there is deliberately no site-wide
// canonical here, or every page without its own would point at the home page.
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const description = siteDescription[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      template: `%s | ${SITE_NAME}`,
      default: SITE_NAME,
    },
    description,
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: SITE_NAME,
      description,
      locale: ogLocale[locale],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      className={`${inter.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {locale === "en" && <BulgarianSuggestion />}
        <div className="flex-1 flex flex-col">{children}</div>
        <SiteFooter />
        {/* Visitor counts in Vercel → Analytics: no cookies, so no consent banner is needed. */}
        <Analytics />
      </body>
    </html>
  );
}
