import "server-only";
import { Resend } from "resend";
import type { Locale } from "@/lib/locale";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// The reset e-mail in the language of the page the request came from. The wording doesn't
// assume the reader's gender (Bulgarian past forms would), and says nothing about whether the
// address has an account - the form answers the same either way.
const resetEmail: Record<Locale, { subject: string; lines: (url: string) => { html: string; text: string } }> = {
  en: {
    subject: "Reset your Howlish password",
    lines: (url) => ({
      html: `
      <p>Someone asked for a new password for your Howlish account.</p>
      <p><a href="${url}">Choose a new password</a>. The link works for 1 hour.</p>
      <p>If the request wasn't from you, just ignore this e-mail - your password stays the same.</p>
    `,
      text: `Someone asked for a new password for your Howlish account.\n\nChoose a new password (the link works for 1 hour):\n${url}\n\nIf the request wasn't from you, just ignore this e-mail - your password stays the same.`,
    }),
  },
  bg: {
    subject: "Нова парола за Howlish",
    lines: (url) => ({
      html: `
      <p>Получихме заявка за нова парола за профила ти в Howlish.</p>
      <p><a href="${url}">Избери нова парола</a>. Линкът е валиден 1 час.</p>
      <p>Ако заявката не е от теб, просто не обръщай внимание на това писмо - паролата ти остава същата.</p>
    `,
      text: `Получихме заявка за нова парола за профила ти в Howlish.\n\nИзбери нова парола (линкът е валиден 1 час):\n${url}\n\nАко заявката не е от теб, просто не обръщай внимание на това писмо - паролата ти остава същата.`,
    }),
  },
};

export async function sendPasswordResetEmail(to: string, resetUrl: string, locale: Locale) {
  if (!resend) {
    // No RESEND_API_KEY configured (e.g. local dev) - log the link instead
    // of failing, so the flow is still testable without a real inbox.
    console.log(`[email] Password reset link (${locale}) for ${to}: ${resetUrl}`);
    return;
  }

  const { subject, lines } = resetEmail[locale];
  const { html, text } = lines(resetUrl);
  await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "Howlish <onboarding@resend.dev>",
    to,
    subject,
    html,
    text,
  });
}
