"use client";

import { useActionState, type ReactNode } from "react";
import Link from "next/link";
import { login, signup, requestPasswordReset, resetPassword } from "@/app/actions/auth";
import type { AuthStrings } from "@/lib/i18n";
import { authHref } from "@/lib/safeNext";
import type { Locale } from "@/lib/locale";
import { localePath } from "@/lib/localePath";

const inputClass =
  "w-full rounded-lg border border-black/10 dark:border-white/12 bg-background px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/25";
const buttonClass =
  "mt-1 w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60";
const errorClass = "mt-1.5 text-xs text-red-600 dark:text-red-400";

function Shell({ title, intro, footer, children }: { title: string; intro?: string; footer?: ReactNode; children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-10 sm:px-6 sm:py-16">
      <div className="rounded-2xl border border-black/10 bg-card p-6 dark:border-white/10 sm:p-8">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{title}</h1>
        {intro && <p className="mt-2 text-sm opacity-70">{intro}</p>}
        <div className="mt-6">{children}</div>
      </div>
      {footer && <p className="mt-5 text-center text-sm opacity-70">{footer}</p>}
    </main>
  );
}

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  errors,
  defaultValue,
  hint,
  aside,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete: string;
  errors?: string[];
  defaultValue?: string;
  hint?: string;
  aside?: ReactNode;
}) {
  const describedBy = errors?.length ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        {aside}
      </div>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={errors?.length ? true : undefined}
        aria-describedby={describedBy}
        className={inputClass}
      />
      {errors?.length ? (
        <ul id={`${id}-error`} className={errorClass}>
          {errors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs opacity-60">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

function FormMessage({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300">
      {children}
    </p>
  );
}

export function LoginForm({ s, next, locale }: { s: AuthStrings; next: string; locale: Locale }) {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <Shell
      title={s.loginTitle}
      intro={s.loginIntro}
      footer={
        <>
          {s.noAccount}{" "}
          <Link href={localePath(locale, authHref("/signup", next))} prefetch={false} className="font-medium text-accent underline underline-offset-2">
            {s.signUpLink}
          </Link>
        </>
      }
    >
      <form action={action} noValidate className="flex flex-col gap-4">
        <input type="hidden" name="next" value={next} />
        {state?.message && <FormMessage>{state.message}</FormMessage>}
        <Field id="email" label={s.email} type="email" autoComplete="email" errors={state?.errors?.email} defaultValue={state?.values?.email} />
        <Field
          id="password"
          label={s.password}
          type="password"
          autoComplete="current-password"
          errors={state?.errors?.password}
          aside={
            <Link href={localePath(locale, "/forgot-password")} prefetch={false} className="text-xs underline underline-offset-2 opacity-70 hover:opacity-100">
              {s.forgotLink}
            </Link>
          }
        />
        <button type="submit" disabled={pending} className={buttonClass}>
          {pending ? s.loggingIn : s.loginButton}
        </button>
      </form>
    </Shell>
  );
}

export function SignupForm({ s, next, locale }: { s: AuthStrings; next: string; locale: Locale }) {
  const [state, action, pending] = useActionState(signup, undefined);
  return (
    <Shell
      title={s.signupTitle}
      intro={s.signupIntro}
      footer={
        <>
          {s.haveAccount}{" "}
          <Link href={localePath(locale, authHref("/login", next))} prefetch={false} className="font-medium text-accent underline underline-offset-2">
            {s.logInLink}
          </Link>
        </>
      }
    >
      <form action={action} noValidate className="flex flex-col gap-4">
        <input type="hidden" name="next" value={next} />
        {state?.message && <FormMessage>{state.message}</FormMessage>}
        <Field id="name" label={s.name} autoComplete="name" errors={state?.errors?.name} defaultValue={state?.values?.name} />
        <Field id="email" label={s.email} type="email" autoComplete="email" errors={state?.errors?.email} defaultValue={state?.values?.email} />
        <Field
          id="password"
          label={s.password}
          type="password"
          autoComplete="new-password"
          errors={state?.errors?.password}
          hint={s.passwordHint}
        />
        <button type="submit" disabled={pending} className={buttonClass}>
          {pending ? s.creating : s.signupButton}
        </button>
      </form>
    </Shell>
  );
}

export function ForgotPasswordForm({ s, locale }: { s: AuthStrings; locale: Locale }) {
  const [state, action, pending] = useActionState(requestPasswordReset, undefined);
  return (
    <Shell
      title={s.forgotTitle}
      intro={state?.message ? undefined : s.forgotIntro}
      footer={
        <Link href={localePath(locale, "/login")} prefetch={false} className="font-medium text-accent underline underline-offset-2">
          {s.backToLogin}
        </Link>
      }
    >
      {state?.message ? (
        <p role="status" className="rounded-lg border border-accent/40 bg-accent/10 px-3 py-2 text-sm">
          {state.message}
        </p>
      ) : (
        <form action={action} noValidate className="flex flex-col gap-4">
          <Field id="email" label={s.email} type="email" autoComplete="email" errors={state?.errors?.email} defaultValue={state?.values?.email} />
          <button type="submit" disabled={pending} className={buttonClass}>
            {pending ? s.sending : s.sendLink}
          </button>
        </form>
      )}
    </Shell>
  );
}

export function ResetPasswordForm({ s, token, locale }: { s: AuthStrings; token: string; locale: Locale }) {
  const [state, action, pending] = useActionState(resetPassword, undefined);

  if (!token) {
    return (
      <Shell title={s.forgotTitle} intro={s.missingToken}>
        <Link href={localePath(locale, "/forgot-password")} prefetch={false} className="text-sm font-medium text-accent underline underline-offset-2">
          {s.requestNew}
        </Link>
      </Shell>
    );
  }

  return (
    <Shell
      title={s.resetTitle}
      footer={
        <Link href={localePath(locale, "/forgot-password")} prefetch={false} className="font-medium text-accent underline underline-offset-2">
          {s.requestNew}
        </Link>
      }
    >
      <form action={action} noValidate className="flex flex-col gap-4">
        <input type="hidden" name="token" value={token} />
        {state?.message && <FormMessage>{state.message}</FormMessage>}
        <Field
          id="password"
          label={s.newPassword}
          type="password"
          autoComplete="new-password"
          errors={state?.errors?.password}
          hint={s.passwordHint}
        />
        <button type="submit" disabled={pending} className={buttonClass}>
          {pending ? s.saving : s.saveNew}
        </button>
      </form>
    </Shell>
  );
}
