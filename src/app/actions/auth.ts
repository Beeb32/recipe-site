"use server";

import bcrypt from "bcryptjs";
import crypto from "crypto";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createSession, deleteSession } from "@/lib/session";
import { sendPasswordResetEmail } from "@/lib/email";
import { SITE_URL } from "@/lib/site";
import { localePath } from "@/lib/localePath";
import { getLocale, type Locale } from "@/lib/locale";
import { authError } from "@/lib/i18n";
import { safeNext } from "@/lib/safeNext";
import {
  SignupFormSchema,
  LoginFormSchema,
  ForgotPasswordFormSchema,
  ResetPasswordFormSchema,
  type SignupFormState,
  type LoginFormState,
  type ForgotPasswordFormState,
  type ResetPasswordFormState,
} from "@/lib/definitions";

const RESET_TOKEN_TTL_MS = 60 * 60 * 1000; // 1 hour

function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function typed(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" ? value : "";
}

// The schemas give back error codes; show them in the visitor's language.
function translateErrors(locale: Locale, fieldErrors: Record<string, string[] | undefined>) {
  return Object.fromEntries(
    Object.entries(fieldErrors).map(([field, codes]) => [field, codes?.map((code) => authError(locale, code))]),
  );
}

export async function signup(state: SignupFormState, formData: FormData): Promise<SignupFormState> {
  const locale = await getLocale();
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      errors: translateErrors(locale, validatedFields.error.flatten().fieldErrors),
      values: { name: typed(formData, "name"), email: typed(formData, "email") },
    };
  }

  const { name, email, password } = validatedFields.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { errors: { email: [authError(locale, "emailTaken")] }, values: { name, email } };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, passwordHash },
    select: { id: true },
  });

  await createSession(user.id);
  redirect(localePath(locale, safeNext(formData.get("next"))));
}

export async function login(state: LoginFormState, formData: FormData): Promise<LoginFormState> {
  const locale = await getLocale();
  const validatedFields = LoginFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      errors: translateErrors(locale, validatedFields.error.flatten().fieldErrors),
      values: { email: typed(formData, "email") },
    };
  }

  const { email, password } = validatedFields.data;

  const user = await prisma.user.findUnique({ where: { email } });
  // Deliberately the same generic message for "no such user" and "wrong
  // password" - distinguishing them lets an attacker enumerate valid emails.
  const invalidMessage = { message: authError(locale, "invalidLogin"), values: { email } };
  if (!user) {
    return invalidMessage;
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    return invalidMessage;
  }

  await createSession(user.id);
  redirect(localePath(locale, safeNext(formData.get("next"))));
}

export async function requestPasswordReset(
  state: ForgotPasswordFormState,
  formData: FormData,
): Promise<ForgotPasswordFormState> {
  const locale = await getLocale();
  const validatedFields = ForgotPasswordFormSchema.safeParse({
    email: formData.get("email"),
  });

  if (!validatedFields.success) {
    return {
      errors: translateErrors(locale, validatedFields.error.flatten().fieldErrors),
      values: { email: typed(formData, "email") },
    };
  }

  const { email } = validatedFields.data;
  // Same message whether or not the account exists - otherwise this form
  // becomes a way to check which emails are registered.
  const confirmation = { message: authError(locale, "resetSent") };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return confirmation;
  }

  // Clear out any earlier unused tokens for this user so only the most
  // recent reset link is valid.
  await prisma.passwordResetToken.deleteMany({ where: { userId: user.id } });

  const token = crypto.randomBytes(32).toString("hex");
  await prisma.passwordResetToken.create({
    data: {
      tokenHash: hashToken(token),
      userId: user.id,
      expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
    },
  });

  await sendPasswordResetEmail(email, `${SITE_URL}${localePath(locale, "/reset-password")}?token=${token}`, locale);

  return confirmation;
}

export async function resetPassword(
  state: ResetPasswordFormState,
  formData: FormData,
): Promise<ResetPasswordFormState> {
  const locale = await getLocale();
  const validatedFields = ResetPasswordFormSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return { errors: translateErrors(locale, validatedFields.error.flatten().fieldErrors) };
  }

  const { token, password } = validatedFields.data;

  const resetToken = await prisma.passwordResetToken.findUnique({
    where: { tokenHash: hashToken(token) },
  });

  if (!resetToken || resetToken.expiresAt < new Date()) {
    return { message: authError(locale, "resetInvalid") };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.update({
    where: { id: resetToken.userId },
    data: { passwordHash },
  });
  await prisma.passwordResetToken.delete({ where: { id: resetToken.id } });

  await createSession(resetToken.userId);
  redirect(localePath(locale, "/"));
}

export async function logout() {
  await deleteSession();
  redirect(localePath(await getLocale(), "/"));
}
