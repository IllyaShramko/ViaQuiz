import type { StepProfileProps } from './StepProfile.types';
import { useLocale } from '../../../../../../shared/i18n/useLocale';
import styles from './StepProfile.module.css';

export function StepProfile({
  register,
  onBack,
  onSkip,
  isLoading,
  isVisible,
}: StepProfileProps) {
  const { t } = useLocale();

  return (
    <div className={`${styles.step} ${!isVisible ? styles.stepHidden : ''}`}>
      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label className={styles.label} htmlFor="register-first-name">
            {t('register.first_name_label')}
          </label>
          <span className={styles.optionalTag}>{t('register.optional')}</span>
        </div>
        <input
          id="register-first-name"
          type="text"
          autoComplete="given-name"
          enterKeyHint="next"
          className={styles.input}
          placeholder={t('register.first_name_placeholder')}
          {...register('firstName')}
        />
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label className={styles.label} htmlFor="register-last-name">
            {t('register.last_name_label')}
          </label>
          <span className={styles.optionalTag}>{t('register.optional')}</span>
        </div>
        <input
          id="register-last-name"
          type="text"
          autoComplete="family-name"
          enterKeyHint="done"
          className={styles.input}
          placeholder={t('register.last_name_placeholder')}
          {...register('lastName')}
        />
      </div>

      <div className={styles.buttonGroup}>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={onBack}
          disabled={isLoading}
        >
          {t('register.back')}
        </button>
        <button
          type="submit"
          className={styles.primaryBtn}
          disabled={isLoading}
        >
          {isLoading ? t('register.sending_code') : t('register.next')}
        </button>
      </div>

      <div className={styles.skipRow}>
        <button
          type="button"
          className={styles.skipBtn}
          onClick={onSkip}
          disabled={isLoading}
        >
          {t('register.skip')}
        </button>
      </div>
    </div>
  );
}
