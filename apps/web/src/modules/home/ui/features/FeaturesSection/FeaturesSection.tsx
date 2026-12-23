import { useLocale } from '../../../../../shared/i18n/useLocale';
import { FeatureCard } from '../FeatureCard';
import styles from './FeaturesSection.module.css';

const FEATURE_KEYS = ['create', 'share', 'analyze', 'classes'] as const;

const FEATURE_ICONS = [
  // Four question formats
  <svg
    key="create"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="M8.5 12l2.5 2.5 4.5-5" />
  </svg>,
  // Join by PIN or QR code
  <svg
    key="share"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="4" y="4" width="6" height="6" rx="1" />
    <rect x="14" y="4" width="6" height="6" rx="1" />
    <rect x="4" y="14" width="6" height="6" rx="1" />
    <path d="M14 14h2v2h-2zM18 14h2v6h-6v-2" />
  </svg>,
  // 12-point grades and breakdowns
  <svg
    key="analyze"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 19V13" />
    <path d="M12 19V5" />
    <path d="M19 19v-9" />
  </svg>,
  // Classes, courses, and rosters
  <svg
    key="classes"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="9" cy="8.5" r="3" />
    <path d="M4 18.5c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
    <path d="M15.5 7.5a2.5 2.5 0 0 1 0 5" />
    <path d="M16.5 14.5c2 0.4 3.5 1.9 3.5 4" />
  </svg>,
];

export function FeaturesSection() {
  const { t } = useLocale();

  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{t('features.title')}</h2>
          <p className={styles.subtitle}>{t('features.subtitle')}</p>
        </div>

        <div className={styles.grid}>
          {FEATURE_KEYS.map((key, index) => (
            <FeatureCard
              key={key}
              icon={FEATURE_ICONS[index]}
              title={t(`features.${key}.title`)}
              description={t(`features.${key}.description`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
