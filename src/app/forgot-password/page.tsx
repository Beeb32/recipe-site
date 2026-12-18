import { ForgotPasswordForm } from "@/components/AuthForms";
import { tAuth } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function ForgotPasswordPage() {
  return <ForgotPasswordForm s={tAuth(await getLocale())} />;
}
