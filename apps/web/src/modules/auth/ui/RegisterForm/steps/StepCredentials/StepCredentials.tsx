import type { StepCredentialsProps } from './StepCredentials.types';
import { useLocale } from '../../../../../../shared/i18n/useLocale';
import { PasswordInput } from '../../../PasswordInput';
import styles from './StepCredentials.module.css';

export function StepCredentials({
  register,
  errors,
  getValues,
  isLoading,
  isVisible,
}: StepCredentialsProps) {
  const { t } = useLocale();

  const passwordDescribedBy = errors.password
    ? 'register-password-hint register-password-error'
    : 'register-password-hint';

  return (
    <div className={`${styles.step} ${!isVisible ? styles.stepHidden : ''}`}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="register-login">
          {t('register.login_label')}
        </label>
        <input
          id="register-login"
          type="text"
          autoComplete="username"
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          enterKeyHint="next"
          required={isVisible}
          aria-invalid={Boolean(errors.login)}
          aria-describedby={errors.login ? 'register-login-error' : undefined}
          className={`${styles.input} ${errors.login ? styles.inputError : ''}`}
          placeholder={t('register.login_placeholder')}
          {...register('login', {
            required: t('register.error_login_required'),
            minLength: {
              value: 3,
              message: t('register.error_login_min'),
            },
            maxLength: {
              value: 20,
              message: t('register.error_login_max'),
            },
            pattern: {
              value: /^[a-zA-Z0-9_-]+$/,
              message: t('register.error_login_pattern'),
            },
          })}
        />
        {errors.login && (
          <span id="register-login-error" className={styles.fieldError}>
            {errors.login.message}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="register-email">
          {t('register.email_label')}
        </label>
        <input
          id="register-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          enterKeyHint="next"
          required={isVisible}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'register-email-error' : undefined}
          className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          placeholder={t('register.email_placeholder')}
          {...register('email', {
            required: t('register.error_email_required'),
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: t('register.error_email_invalid'),
            },
          })}
        />
        {errors.email && (
          <span id="register-email-error" className={styles.fieldError}>
            {errors.email.message}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label className={styles.label} htmlFor="register-password">
            {t('register.password_label')}
          </label>
          <span id="register-password-hint" className={styles.labelHint}>
            {t('register.password_hint')}
          </span>
        </div>
        <PasswordInput
          id="register-password"
          autoComplete="new-password"
          enterKeyHint="next"
          required={isVisible}
          ariaDescribedBy={passwordDescribedBy}
          placeholder={t('register.password_placeholder')}
          registration={register('password', {
            required: t('register.error_password_required'),
            minLength: {
              value: 6,
              message: t('register.error_password_min'),
            },
            maxLength: {
              value: 64,
              message: t('register.error_password_max'),
            },
          })}
          error={errors.password?.message}
          showPasswordLabel={t('register.show_password')}
          hidePasswordLabel={t('register.hide_password')}
        />
        {errors.password && (
          <span id="register-password-error" className={styles.fieldError}>
            {errors.password.message}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="register-confirm-password">
          {t('register.confirm_password_label')}
        </label>
        <PasswordInput
          id="register-confirm-password"
          autoComplete="new-password"
          enterKeyHint="done"
          required={isVisible}
          ariaDescribedBy={
            errors.confirmPassword ? 'register-confirm-password-error' : undefined
          }
          placeholder={t('register.confirm_password_placeholder')}
          registration={register('confirmPassword', {
            required: t('register.error_confirm_password_required'),
            validate: (val) =>
              val === getValues('password') || t('register.error_passwords_match'),
          })}
          error={errors.confirmPassword?.message}
          showPasswordLabel={t('register.show_password')}
          hidePasswordLabel={t('register.hide_password')}
        />
        {errors.confirmPassword && (
          <span id="register-confirm-password-error" className={styles.fieldError}>
            {errors.confirmPassword.message}
          </span>
        )}
      </div>

      <button type="submit" className={styles.submitBtn} disabled={isLoading}>
        {isLoading ? t('register.checking') : t('register.next')}
      </button>
    </div>
  );
}
