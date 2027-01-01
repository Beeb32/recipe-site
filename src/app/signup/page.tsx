import { redirect } from "next/navigation";
import { SignupForm } from "@/components/AuthForms";
import { getCurrentUser } from "@/lib/dal";
import { tAuth } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { safeNext } from "@/lib/safeNext";
import { localePath } from "@/lib/localePath";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const [{ next: rawNext }, locale, user] = await Promise.all([searchParams, getLocale(), getCurrentUser()]);
  const next = safeNext(Array.isArray(rawNext) ? rawNext[0] : rawNext);
  if (user) redirect(localePath(locale, next));
  return <SignupForm s={tAuth(locale)} next={next} locale={locale} />;
}
