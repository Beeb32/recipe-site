"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { authHref, safeNext } from "@/lib/safeNext";

const loginClass = "hover:text-accent transition-colors whitespace-nowrap";
const signupClass = "rounded-lg bg-accent text-black px-3 sm:px-4 py-1.5 font-semibold whitespace-nowrap hover:brightness-110 transition";

function Links({ logIn, signUp, next }: { logIn: string; signUp: string; next: string }) {
  return (
    <>
      <Link href={authHref("/login", next)} prefetch={false} className={loginClass}>
        {logIn}
      </Link>
      <Link href={authHref("/signup", next)} prefetch={false} className={signupClass}>
        {signUp}
      </Link>
    </>
  );
}

// "Log in" and "Sign up" in the header come back to the page the visitor is on. On the login
// and signup pages themselves they keep the address that was already being carried.
function LinksForThisPage({ logIn, signUp }: { logIn: string; signUp: string }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const onAuthPage = pathname === "/login" || pathname === "/signup";
  return <Links logIn={logIn} signUp={signUp} next={onAuthPage ? safeNext(params.get("next")) : pathname} />;
}

export function AuthLinks({ logIn, signUp }: { logIn: string; signUp: string }) {
  return (
    <Suspense fallback={<Links logIn={logIn} signUp={signUp} next="/" />}>
      <LinksForThisPage logIn={logIn} signUp={signUp} />
    </Suspense>
  );
}
