import { useLocale } from '../../../../../../shared/i18n/useLocale';
import type { RegisterStepsProps } from './RegisterSteps.types';
import styles from './RegisterSteps.module.css';

export function RegisterSteps({ currentStep }: RegisterStepsProps) {
  const { t } = useLocale();

  const labels = [
    t('register.step_credentials'),
    t('register.step_profile'),
    t('register.step_verification'),
  ];

  const activeLabel = labels[currentStep] ?? labels[0];

  return (
    <div className={styles.stepper} aria-label={`${currentStep + 1} / ${labels.length}: ${activeLabel}`}>
      <div className={styles.metaRow}>
        <span className={styles.counter}>
          {String(currentStep + 1).padStart(2, '0')} / {String(labels.length).padStart(2, '0')}
        </span>
        <span className={styles.activeTitle}>{activeLabel}</span>
      </div>

      <div className={styles.bars}>
        {labels.map((label, step) => {
          const isCompleted = currentStep > step;
          const isActive = currentStep === step;

          return (
            <div key={label} className={styles.segment} aria-current={isActive ? 'step' : undefined}>
              <div
                className={[
                  styles.bar,
                  isCompleted ? styles.barCompleted : '',
                  isActive ? styles.barActive : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
              <span
                className={[
                  styles.segmentLabel,
                  isCompleted ? styles.segmentLabelCompleted : '',
                  isActive ? styles.segmentLabelActive : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {String(step + 1).padStart(2, '0')} {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
