import { useLocale } from '../../../../../shared/i18n/useLocale';
import { StepItem } from '../StepItem';
import styles from './HowItWorksSection.module.css';

export function HowItWorksSection() {
  const { t } = useLocale();

  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{t('howItWorks.title')}</h2>
          <p className={styles.subtitle}>{t('howItWorks.subtitle')}</p>
        </div>

        <div className={styles.grid}>
          {[1, 2, 3].map((num) => (
            <StepItem
              key={num}
              number={num}
              title={t(`howItWorks.step${num}.title`)}
              description={t(`howItWorks.step${num}.description`)}
              meta={
                num === 2 ? (
                  <span className={styles.pinPlate} aria-hidden="true">
                    <span className={styles.liveDot} />
                    482 915
                  </span>
                ) : undefined
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
