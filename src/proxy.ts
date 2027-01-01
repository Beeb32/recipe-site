import { NextResponse, type NextRequest } from "next/server";

// Bulgarian pages have their own addresses under /bg, so search engines can list them.
// /bg/recipes/x is served by the same page as /recipes/x, with the language set to Bulgarian.

const COOKIE = "locale";
const ONE_YEAR = 60 * 60 * 24 * 365;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const headers = new Headers(request.headers);
  const saved = request.cookies.get(COOKIE)?.value;

  if (pathname === "/bg" || pathname.startsWith("/bg/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    headers.set("x-locale", "bg");
    const response = NextResponse.rewrite(url, { request: { headers } });
    // Someone who arrives on a Bulgarian page (for example from Google) keeps Bulgarian
    // on the pages they open next.
    if (saved !== "bg") response.cookies.set(COOKIE, "bg", { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
    return response;
  }

  // A visitor who chose Bulgarian and opens an English address gets the Bulgarian one.
  // Only for plain page loads: form posts (server actions) must reach the address they were sent to.
  if (saved === "bg" && (request.method === "GET" || request.method === "HEAD")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/bg" : `/bg${pathname}`;
    return NextResponse.redirect(url, 307);
  }

  // Set it explicitly, so a value sent by the browser is never trusted.
  headers.set("x-locale", "en");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Pages only: not API routes, Next.js internals, or files with an extension
  // (images, icons, sitemap.xml, robots.txt).
  matcher: ["/((?!api/|_next/|.*\\.\\w+$).*)"],
};
