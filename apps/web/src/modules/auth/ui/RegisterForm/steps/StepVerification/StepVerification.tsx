import { MailIcon, WarningIcon } from '../../../../../../shared';
import { useLocale } from '../../../../../../shared/i18n/useLocale';
import { VerificationCodeInput } from '../../../VerificationCodeInput';
import type { StepVerificationProps } from './StepVerification.types';
import styles from './StepVerification.module.css';

/**
 * Format server-side verification error messages into localized text.
 */
function formatVerificationError(
  message: string,
  t: (key: string) => string
): string {
  if (message.includes('Invalid verification code')) {
    const match = message.match(/Remaining attempts:\s*(\d+)/i);
    if (match) {
      return t('register.error_code_attempts').replace('{attempts}', match[1]);
    }
    return t('register.error_code_invalid');
  }

  if (message.includes('Maximum verification attempts exceeded')) {
    return t('register.error_code_attempts_exceeded');
  }

  if (message.includes('Verification code has expired')) {
    return t('register.error_code_expired');
  }

  if (message.includes('Verification code not found')) {
    return t('register.error_code_not_found');
  }

  return message;
}

export function StepVerification({
  register,
  code,
  onCodeChange,
  errors,
  targetEmail,
  cooldown,
  onResend,
  onBack,
  onSubmitForm,
  verificationError,
  onClearError,
  isSubmitting,
  isVisible,
}: StepVerificationProps) {
  const { t } = useLocale();

  const handleCodeChange = (newCode: string) => {
    if (verificationError && onClearError) {
      onClearError();
    }
    onCodeChange(newCode);
  };

  const handleCodeComplete = (completedCode: string) => {
    if (!isSubmitting && completedCode.length === 6) {
      // Allow RHF setValue to commit before triggering form submission
      window.setTimeout(() => {
        onSubmitForm?.();
      }, 50);
    }
  };

  const activeErrorMessage = verificationError
    ? formatVerificationError(verificationError, t)
    : errors.code?.message;
  const hasError = Boolean(verificationError || errors.code);

  return (
    <div
      className={`${styles.verificationStep} ${!isVisible ? styles.stepHidden : ''}`}
    >
      <div className={styles.emailBlock}>
        <p className={styles.infoText}>{t('register.code_sent_to')}</p>
        <div className={styles.emailChip}>
          <MailIcon size={16} className={styles.emailIcon} aria-hidden="true" />
          <span>{targetEmail}</span>
        </div>
      </div>

      <div className={styles.codeGroup}>
        <span className={styles.codeLabel}>{t('register.verification_code_label')}</span>

        {/* Hidden field maintains react-hook-form validation rules for the 6-digit code */}
        <input
          type="hidden"
          value={code}
          {...register('code', {
            required: t('register.error_code_required'),
            minLength: {
              value: 6,
              message: t('register.error_code_length'),
            },
            maxLength: {
              value: 6,
              message: t('register.error_code_length'),
            },
          })}
          onChange={() => {}}
        />

        <VerificationCodeInput
          value={code}
          onChange={handleCodeChange}
          onComplete={handleCodeComplete}
          length={6}
          error={hasError}
          disabled={isSubmitting}
          autoFocus={isVisible}
          ariaLabelPrefix={t('register.code_digit_label')}
          groupAriaLabel={t('register.code_group_label')}
        />

        {hasError && activeErrorMessage && (
          <div className={styles.errorBanner} role="alert">
            <WarningIcon size={16} className={styles.errorIcon} aria-hidden="true" />
            <span>{activeErrorMessage}</span>
          </div>
        )}
      </div>

      <div className={styles.resendRow}>
        {cooldown > 0 ? (
          <span className={styles.resendTimer}>
            {t('register.resend_in')} {cooldown}
            {t('register.resend_cooldown')}
          </span>
        ) : (
          <button
            type="button"
            className={styles.resendBtn}
            onClick={onResend}
            disabled={isSubmitting}
          >
            {t('register.resend_code')}
          </button>
        )}
      </div>

      <div className={styles.buttonGroup}>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={onBack}
          disabled={isSubmitting}
        >
          {t('register.back')}
        </button>
        <button
          type="submit"
          className={styles.primaryBtn}
          disabled={isSubmitting}
        >
          {isSubmitting ? t('register.registering') : t('register.submit')}
        </button>
      </div>
    </div>
  );
}
