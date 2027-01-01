import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { localePath } from "@/lib/localePath";
import { FACEBOOK_URL } from "@/lib/seo";

export async function SiteFooter() {
  const locale = await getLocale();
  const strings = t(locale);

  return (
    <footer className="mt-auto border-t border-black/10 dark:border-white/10 print:hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/brand/howlish-badge-128.png" alt="" width={40} height={40} unoptimized className="size-10 shrink-0" />
          <div>
            <p className="font-serif font-semibold tracking-tight leading-none text-lg">
              Howl<i className="font-medium text-accent">ish</i>
              <sup aria-hidden="true" className="relative -top-[0.9em] ml-0.5 align-baseline font-sans text-[0.42em] font-medium opacity-60">™</sup>
            </p>
            <p className="mt-1 text-sm opacity-60">{strings.footerTagline}</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium">
          <Link href={localePath(locale, "/")} className="hover:text-accent transition-colors">
            {strings.allRecipes}
          </Link>
          <Link href={localePath(locale, "/planner")} className="hover:text-accent transition-colors">
            {strings.plannerNavLink}
          </Link>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 dark:border-white/15 px-3.5 py-1.5 hover:border-accent hover:text-accent transition-colors"
          >
            {strings.footerFacebook}
            <svg aria-hidden width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
        </nav>
      </div>
      <p className="max-w-5xl mx-auto px-4 sm:px-6 pb-6 text-xs opacity-50">© {new Date().getFullYear()} Howlish™</p>
    </footer>
  );
}
