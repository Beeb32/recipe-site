"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { authHref, safeNext } from "@/lib/safeNext";
import type { Locale } from "@/lib/locale";
import { localePath, stripLocale } from "@/lib/localePath";

const loginClass = "hover:text-accent transition-colors whitespace-nowrap";
const signupClass = "rounded-lg bg-accent text-black px-3 sm:px-4 py-1.5 font-semibold whitespace-nowrap hover:brightness-110 transition";

function Links({ logIn, signUp, next, locale }: { logIn: string; signUp: string; next: string; locale: Locale }) {
  return (
    <>
      <Link href={localePath(locale, authHref("/login", next))} prefetch={false} className={loginClass}>
        {logIn}
      </Link>
      <Link href={localePath(locale, authHref("/signup", next))} prefetch={false} className={signupClass}>
        {signUp}
      </Link>
    </>
  );
}

// "Log in" and "Sign up" in the header come back to the page the visitor is on. On the login
// and signup pages themselves they keep the address that was already being carried.
// `next` is kept without the /bg part; the language is added where the link is made.
function LinksForThisPage({ logIn, signUp, locale }: { logIn: string; signUp: string; locale: Locale }) {
  const pathname = stripLocale(usePathname());
  const params = useSearchParams();
  const onAuthPage = pathname === "/login" || pathname === "/signup";
  return <Links logIn={logIn} signUp={signUp} locale={locale} next={onAuthPage ? stripLocale(safeNext(params.get("next"))) : pathname} />;
}

export function AuthLinks({ logIn, signUp, locale }: { logIn: string; signUp: string; locale: Locale }) {
  return (
    <Suspense fallback={<Links logIn={logIn} signUp={signUp} locale={locale} next="/" />}>
      <LinksForThisPage logIn={logIn} signUp={signUp} locale={locale} />
    </Suspense>
  );
}
