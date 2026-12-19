import { z } from 'zod';

export const MIN_PASSWORD_LENGTH = 6;

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(MIN_PASSWORD_LENGTH),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

/** Returns which fields are invalid; messages are resolved by the caller (i18n). */
type LoginField = keyof LoginFormValues;

export const validateLogin = (
  values: LoginFormValues
):
  | { valid: true; data: LoginFormValues; fields: LoginField[] }
  | { valid: false; data: null; fields: LoginField[] } => {
  const result = loginSchema.safeParse(values);
  if (result.success) return { valid: true, data: result.data, fields: [] };
  const fields = [...new Set(result.error.issues.map(i => i.path[0]))] as LoginField[];
  return { valid: false, data: null, fields };
};
