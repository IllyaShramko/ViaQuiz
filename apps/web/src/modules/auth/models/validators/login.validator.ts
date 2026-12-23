import { z } from 'zod';

type TranslateFn = (key: string) => string;

export function createTeacherLoginSchema(t: TranslateFn) {
  return z.object({
    email: z
      .string()
      .trim()
      .min(1, t('login.error_email_required'))
      .email(t('login.error_email_invalid')),
    password: z.string().min(1, t('login.error_password_required')),
  });
}

export function createStudentLoginSchema(t: TranslateFn) {
  return z.object({
    login: z.string().trim().min(1, t('login.error_login_required')),
    password: z.string().min(1, t('login.error_password_required')),
  });
}

export const teacherLoginSchema = z.object({
  email: z.string().trim().min(1, 'Введіть email').email('Невірний формат email'),
  password: z.string().min(1, 'Введіть пароль'),
});

export type TeacherLoginFormData = z.infer<typeof teacherLoginSchema>;

export const studentLoginSchema = z.object({
  login: z.string().trim().min(1, 'Введіть логін'),
  password: z.string().min(1, 'Введіть пароль'),
});

export type StudentLoginFormData = z.infer<typeof studentLoginSchema>;
