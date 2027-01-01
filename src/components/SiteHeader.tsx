import Image from "next/image";
import Link from "next/link";
import { getCurrentUser } from "@/lib/dal";
import { logout } from "@/app/actions/auth";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { LanguageToggle } from "@/components/LanguageToggle";
import { AuthLinks } from "@/components/AuthLinks";
import { Icon } from "@/components/Icons";
import { localePath } from "@/lib/localePath";

export async function SiteHeader() {
  const [user, locale] = await Promise.all([getCurrentUser(), getLocale()]);
  const strings = t(locale);

  return (
    <header className="border-b border-black/10 dark:border-white/10 sticky top-0 z-20 bg-background/85 backdrop-blur">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
        <Link href={localePath(locale, "/")} aria-label="Howlish" className="flex items-center gap-2 font-serif font-semibold tracking-tight leading-none text-lg min-[420px]:text-xl whitespace-nowrap">
          {/* Pre-sized 128px file, so no image-optimizer transformations are spent on it. */}
          <Image src="/brand/howlish-badge-128.png" alt="" width={40} height={40} unoptimized priority className="size-9 sm:size-10 shrink-0 -my-1" />
          {/* On narrow phones only the badge shows, so the menu still fits (the address bar already shows howlish.com). */}
          <span className="hidden min-[412px]:inline">
            Howl<i className="font-medium text-accent">ish</i>
            {/* Trademark notice: a national application for the word mark was filed on 2027-01-01. Switch to ® only after registration. */}
            <sup aria-hidden="true" className="relative -top-[0.9em] ml-0.5 align-baseline font-sans text-[0.42em] font-medium opacity-60">™</sup>
          </span>
        </Link>
        <nav className="flex items-center gap-x-3 sm:gap-x-5 text-sm font-medium">
          <Link href={localePath(locale, "/planner")} title={strings.plannerNavLink} className="flex items-center gap-1.5 hover:text-accent transition-colors whitespace-nowrap">
            <Icon name="calendar" size={17} />
            <span className="sr-only min-[520px]:not-sr-only sm:hidden">{strings.plannerNavShort}</span>
            <span className="hidden sm:inline">{strings.plannerNavLink}</span>
          </Link>
          <LanguageToggle locale={locale} />
          {user ? (
            <>
              <Link href={localePath(locale, "/favorites")} className="hover:text-accent transition-colors">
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
            <AuthLinks logIn={strings.logIn} signUp={strings.signUp} locale={locale} />
          )}
        </nav>
      </div>
    </header>
  );
}
