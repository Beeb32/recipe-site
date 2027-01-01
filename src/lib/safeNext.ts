// Where to send someone after they log in or sign up: back to the page they came from.
// The value travels in the address bar and in a form, so anyone can change it. Only a plain
// path on this site is accepted; anything else (another site, "//evil.com", the login pages
// themselves) falls back to the home page.

import { stripLocale } from "@/lib/localePath";

const AUTH_PATHS = ["/login", "/signup", "/forgot-password", "/reset-password"];

export function safeNext(value: unknown): string {
  if (typeof value !== "string") return "/";
  if (value.length > 300 || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/";
  // Control characters (line breaks, tabs, ...) have no place in a path.
  if (/[\u0000-\u001f\u007f]/.test(value)) return "/";
  const path = stripLocale(value.split(/[?#]/)[0]);
  if (AUTH_PATHS.includes(path)) return "/";
  return value;
}

// A link to a login or signup page that comes back to `path` afterwards.
export function authHref(page: "/login" | "/signup", path: string): string {
  const next = safeNext(path);
  return next === "/" ? page : `${page}?next=${encodeURIComponent(next)}`;
}
