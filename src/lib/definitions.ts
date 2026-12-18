import * as z from "zod";

// The messages in these schemas are codes, not sentences: the form actions turn them into
// text in the visitor's language (see authStrings in i18n.ts).

export const SignupFormSchema = z.object({
  name: z.string().min(2, { error: "nameShort" }).trim(),
  email: z.email({ error: "emailInvalid" }).trim(),
  password: z
    .string()
    .min(8, { error: "passwordShort" })
    .regex(/[a-zA-Z]/, { error: "passwordLetter" })
    .regex(/[0-9]/, { error: "passwordNumber" }),
});

export const LoginFormSchema = z.object({
  email: z.email({ error: "emailInvalid" }).trim(),
  password: z.string().min(1, { error: "passwordRequired" }),
});

export const ForgotPasswordFormSchema = z.object({
  email: z.email({ error: "emailInvalid" }).trim(),
});

export const ResetPasswordFormSchema = z.object({
  token: z.string().min(1),
  password: z
    .string()
    .min(8, { error: "passwordShort" })
    .regex(/[a-zA-Z]/, { error: "passwordLetter" })
    .regex(/[0-9]/, { error: "passwordNumber" }),
});

export type SignupFormState =
  | {
      errors?: {
        name?: string[];
        email?: string[];
        password?: string[];
      };
      message?: string;
      // What was typed (never the password), so the fields are not emptied after a mistake.
      values?: { name?: string; email?: string };
    }
  | undefined;

export type LoginFormState =
  | {
      errors?: {
        email?: string[];
        password?: string[];
      };
      message?: string;
      values?: { email?: string };
    }
  | undefined;

export type ForgotPasswordFormState =
  | {
      errors?: {
        email?: string[];
      };
      message?: string;
      values?: { email?: string };
    }
  | undefined;

export type ResetPasswordFormState =
  | {
      errors?: {
        password?: string[];
      };
      message?: string;
    }
  | undefined;

export type SessionPayload = {
  userId: string;
  expiresAt: Date;
};
