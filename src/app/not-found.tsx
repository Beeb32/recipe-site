import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { localePath } from "@/lib/localePath";

// Shown for any address the site doesn't have and for recipes that don't exist. Addresses under
// /bg reach it through the proxy with the Bulgarian language set, so it answers in that language.
export default async function NotFound() {
  const locale = await getLocale();
  const strings = t(locale);

  return (
    <main className="max-w-md mx-auto px-6 py-24 text-center">
      <Image src="/brand/howlish-badge-128.png" alt="" width={80} height={80} unoptimized className="size-20 mx-auto mb-5" />
      <h1 className="text-2xl font-semibold tracking-tight mb-2">{strings.notFoundTitle}</h1>
      <p className="opacity-70 mb-6">{strings.notFoundText}</p>
      <Link
        href={localePath(locale, "/")}
        className="inline-block rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium"
      >
        {strings.notFoundBack}
      </Link>
    </main>
  );
}
