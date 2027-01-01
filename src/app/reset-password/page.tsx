import { ResetPasswordForm } from "@/components/AuthForms";
import { tAuth } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const [{ token }, locale] = await Promise.all([searchParams, getLocale()]);
  return <ResetPasswordForm s={tAuth(locale)} token={(Array.isArray(token) ? token[0] : token) ?? ""} locale={locale} />;
}
