import Link from "next/link";
import { getCurrentUser } from "@/lib/dal";
import { logout } from "@/app/actions/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Icon } from "@/components/Icons";

export async function SiteHeader() {
  const [user, locale] = await Promise.all([getCurrentUser(), getLocale()]);
  const strings = t(locale);

  return (
    <header className="border-b border-black/10 dark:border-white/10 sticky top-0 z-20 bg-background/85 backdrop-blur">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
        <Link href="/" aria-label="What to cook" className="font-serif font-semibold tracking-tight leading-none text-[15px] min-[420px]:text-xl whitespace-nowrap">
          What <i className="font-medium text-accent">to</i>
          {/* On the narrowest phones the name takes two lines so the menu still fits. */}
          <br className="min-[420px]:hidden" /> cook
        </Link>
        <nav className="flex items-center gap-x-3 sm:gap-x-5 text-sm font-medium">
          <Link href="/planner" title={strings.plannerNavLink} className="flex items-center gap-1.5 hover:text-accent transition-colors whitespace-nowrap">
            <Icon name="calendar" size={17} />
            <span className="sr-only min-[520px]:not-sr-only sm:hidden">{strings.plannerNavShort}</span>
            <span className="hidden sm:inline">{strings.plannerNavLink}</span>
          </Link>
          <LanguageToggle locale={locale} />
          {user ? (
            <>
              <Link href="/favorites" className="hover:text-accent transition-colors">
                {strings.favorites}
              </Link>
              <span className="hidden sm:inline opacity-60 whitespace-nowrap">{strings.hi(user.name)}</span>
              <form action={logout}>
                <button type="submit" className="opacity-70 hover:opacity-100 whitespace-nowrap">
                  {strings.logOut}
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-accent transition-colors whitespace-nowrap">
                {strings.logIn}
              </Link>
              <Link href="/signup" className="rounded-lg bg-accent text-black px-3 sm:px-4 py-1.5 font-semibold whitespace-nowrap hover:brightness-110 transition">
                {strings.signUp}
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
