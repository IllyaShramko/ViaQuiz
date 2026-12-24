import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { WarningIcon } from '../../../../shared';
import { useLocale } from '../../../../shared/i18n/useLocale';
import { useLoginMutation } from '../../api/authApi';
import { useStudentLoginMutation } from '../../../students/api/studentsApi';
import { useUserContext } from '../../context';
import type { User } from '../../models';
import { extractApiErrorMessage, getSafeRedirectUrl } from '../../utils';
import { PasswordInput } from '../PasswordInput';
import {
  createStudentLoginSchema,
  createTeacherLoginSchema,
  type AuthRole,
  type LoginFormProps,
  type StudentLoginFormData,
  type TeacherLoginFormData,
} from './LoginForm.types';
import styles from './LoginForm.module.css';

export function LoginForm({ onSuccess, onError, defaultRole }: LoginFormProps) {
  const { t } = useLocale();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login: setAuthContext } = useUserContext();

  const roleParam = searchParams.get('role') || searchParams.get('tab') || searchParams.get('type');
  const redirectParam = searchParams.get('redirect') || searchParams.get('from') || '';
  const shouldDefaultToStudent =
    defaultRole === 'student' ||
    roleParam === 'student' ||
    (!roleParam && !defaultRole && (redirectParam.startsWith('/join') || redirectParam.startsWith('/student')));

  const [authRole, setAuthRole] = useState<AuthRole>(shouldDefaultToStudent ? 'student' : 'teacher');
  const [prevRoleParam, setPrevRoleParam] = useState(roleParam);
  const [serverError, setServerError] = useState<string | null>(null);
  const [studentError, setStudentError] = useState<string | null>(null);

  // Sync active role tab when URL query parameter changes without triggering an effect cascade
  if (roleParam !== prevRoleParam) {
    setPrevRoleParam(roleParam);
    if (roleParam === 'student' || roleParam === 'teacher') {
      setAuthRole(roleParam);
    }
  }

  const [loginTeacher, { isLoading: isTeacherLoading }] = useLoginMutation();
  const [loginStudent, { isLoading: isStudentLoading }] = useStudentLoginMutation();

  const teacherSchema = useMemo(() => createTeacherLoginSchema(t), [t]);
  const studentSchema = useMemo(() => createStudentLoginSchema(t), [t]);

  const {
    register: registerTeacher,
    handleSubmit: handleTeacherSubmit,
    formState: { errors: teacherErrors },
  } = useForm<TeacherLoginFormData>({
    resolver: zodResolver(teacherSchema),
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  });

  const {
    register: registerStudent,
    handleSubmit: handleStudentSubmit,
    formState: { errors: studentErrors },
  } = useForm<StudentLoginFormData>({
    resolver: zodResolver(studentSchema),
    mode: 'onTouched',
    defaultValues: { login: '', password: '' },
  });

  const handleRoleChange = (nextRole: AuthRole) => {
    setAuthRole(nextRole);
    setServerError(null);
    setStudentError(null);
  };

  const onSubmitTeacher = async (data: TeacherLoginFormData) => {
    try {
      setServerError(null);
      const response = await loginTeacher(data).unwrap();
      const authenticatedUser: User = { ...response.user, role: 'TEACHER' };
      setAuthContext(response.token, authenticatedUser);
      if (onSuccess) {
        onSuccess();
      } else {
        const targetUrl = getSafeRedirectUrl(searchParams, '/dashboard');
        navigate(targetUrl, { replace: true });
      }
    } catch (err: unknown) {
      const rawMessage = extractApiErrorMessage(err);
      let message = t('login.error_default');

      if (rawMessage) {
        const lower = rawMessage.toLowerCase();
        if (lower.includes('invalid email or password') || lower.includes('invalid credentials')) {
          message = t('login.error_invalid_credentials');
        } else if (lower.includes('not found')) {
          message = t('login.error_user_not_found');
        } else if (lower.includes('invalid email format') || lower.includes('invalid email')) {
          message = t('login.error_email_invalid');
        } else {
          message = rawMessage;
        }
      }

      setServerError(message);
      if (onError) onError(message);
    }
  };

  const onSubmitStudent = async (data: StudentLoginFormData) => {
    try {
      setStudentError(null);
      const response = await loginStudent({
        login: data.login.trim(),
        password: data.password.trim(),
      }).unwrap();

      const authenticatedStudent: User = {
        id: response.student.id,
        uuid: response.student.uuid,
        login: response.student.login,
        firstName: response.student.firstName,
        lastName: response.student.lastName,
        role: 'STUDENT',
        email: '',
        createdAt: '',
        updatedAt: '',
      };
      setAuthContext(response.token, authenticatedStudent);

      if (onSuccess) {
        onSuccess();
      } else {
        const targetUrl = getSafeRedirectUrl(searchParams, '/student/dashboard');
        navigate(targetUrl, { replace: true });
      }
    } catch (err: unknown) {
      const rawMessage = extractApiErrorMessage(err);
      let message = t('login.error_student_invalid');

      if (rawMessage) {
        const lower = rawMessage.toLowerCase();
        if (lower.includes('not found') || lower.includes('invalid')) {
          message = t('login.error_student_invalid');
        } else {
          message = rawMessage;
        }
      }

      setStudentError(message);
      if (onError) onError(message);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.roleSwitch} role="tablist" aria-label={t('login.role_switcher_label')}>
        <button
          type="button"
          role="tab"
          aria-selected={authRole === 'teacher'}
          className={`${styles.roleTab} ${authRole === 'teacher' ? styles.roleTabActive : ''}`}
          onClick={() => handleRoleChange('teacher')}
        >
          {t('login.role_teacher')}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={authRole === 'student'}
          className={`${styles.roleTab} ${authRole === 'student' ? styles.roleTabActive : ''}`}
          onClick={() => handleRoleChange('student')}
        >
          {t('login.role_student')}
        </button>
      </div>

      {authRole === 'teacher' ? (
        <form
          className={styles.form}
          onSubmit={handleTeacherSubmit(onSubmitTeacher)}
          noValidate
        >
          {serverError && (
            <div className={styles.errorBanner} role="alert">
              <WarningIcon size={16} className={styles.errorIcon} aria-hidden="true" />
              <span>{serverError}</span>
            </div>
          )}

          <div className={styles.field}>
            <label className={styles.label} htmlFor="teacher-email">
              {t('login.email_label')}
            </label>
            <input
              id="teacher-email"
              type="email"
              inputMode="email"
              autoComplete="username"
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
              enterKeyHint="next"
              required
              aria-invalid={Boolean(teacherErrors.email)}
              aria-describedby={teacherErrors.email ? 'teacher-email-error' : undefined}
              className={`${styles.input} ${teacherErrors.email ? styles.inputError : ''}`}
              placeholder={t('login.email_placeholder')}
              {...registerTeacher('email')}
            />
            {teacherErrors.email && (
              <span id="teacher-email-error" className={styles.fieldError}>
                {teacherErrors.email.message}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="teacher-password">
              {t('login.password_label')}
            </label>
            <PasswordInput
              id="teacher-password"
              autoComplete="current-password"
              enterKeyHint="done"
              required
              ariaDescribedBy={teacherErrors.password ? 'teacher-password-error' : undefined}
              placeholder={t('login.password_placeholder')}
              registration={registerTeacher('password')}
              error={teacherErrors.password?.message}
              showPasswordLabel={t('login.show_password')}
              hidePasswordLabel={t('login.hide_password')}
            />
            {teacherErrors.password && (
              <span id="teacher-password-error" className={styles.fieldError}>
                {teacherErrors.password.message}
              </span>
            )}
          </div>

          <button type="submit" className={styles.submitBtn} disabled={isTeacherLoading}>
            {isTeacherLoading ? t('login.submitting') : t('login.submit')}
          </button>
        </form>
      ) : (
        <form
          className={styles.form}
          onSubmit={handleStudentSubmit(onSubmitStudent)}
          noValidate
        >
          {studentError && (
            <div className={styles.errorBanner} role="alert">
              <WarningIcon size={16} className={styles.errorIcon} aria-hidden="true" />
              <span>{studentError}</span>
            </div>
          )}

          <div className={styles.field}>
            <label className={styles.label} htmlFor="student-login">
              {t('login.student_login_label')}
            </label>
            <input
              id="student-login"
              type="text"
              autoComplete="username"
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
              enterKeyHint="next"
              required
              aria-invalid={Boolean(studentErrors.login)}
              aria-describedby={studentErrors.login ? 'student-login-error' : undefined}
              className={`${styles.input} ${studentErrors.login ? styles.inputError : ''}`}
              placeholder={t('login.student_login_placeholder')}
              {...registerStudent('login')}
            />
            {studentErrors.login && (
              <span id="student-login-error" className={styles.fieldError}>
                {studentErrors.login.message}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="student-password">
              {t('login.password_label')}
            </label>
            <PasswordInput
              id="student-password"
              autoComplete="current-password"
              enterKeyHint="done"
              required
              ariaDescribedBy={
                studentErrors.password ? 'student-password-error' : 'student-password-hint'
              }
              placeholder={t('login.student_password_placeholder')}
              registration={registerStudent('password')}
              error={studentErrors.password?.message}
              showPasswordLabel={t('login.show_password')}
              hidePasswordLabel={t('login.hide_password')}
            />
            {studentErrors.password ? (
              <span id="student-password-error" className={styles.fieldError}>
                {studentErrors.password.message}
              </span>
            ) : (
              <p id="student-password-hint" className={styles.fieldHint}>
                {t('login.student_password_hint')}
              </p>
            )}
          </div>

          <button type="submit" className={styles.submitBtn} disabled={isStudentLoading}>
            {isStudentLoading ? t('login.student_submitting') : t('login.student_submit')}
          </button>
        </form>
      )}
    </div>
  );
}
