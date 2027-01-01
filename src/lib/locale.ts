import "server-only";
import { cookies, headers } from "next/headers";

export type Locale = "en" | "bg";

// The language of the current request. Pages get it from the address (src/proxy.ts sets the
// x-locale header: /bg/... is Bulgarian, everything else English); routes the proxy does not
// cover (/api/...) fall back to the visitor's saved choice in the "locale" cookie.
export async function getLocale(): Promise<Locale> {
  const fromAddress = (await headers()).get("x-locale");
  if (fromAddress === "bg" || fromAddress === "en") return fromAddress;
  const store = await cookies();
  return store.get("locale")?.value === "bg" ? "bg" : "en";
}
