import { Link } from 'react-router-dom';
import { useLocale } from '../../../../../shared/i18n/useLocale';
import styles from './CtaSection.module.css';

export function CtaSection() {
  const { t } = useLocale();

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.panel}>
          <div className={styles.copy}>
            <h2 className={styles.title}>{t('cta.title')}</h2>
            <p className={styles.subtitle}>{t('cta.subtitle')}</p>
          </div>
          <div className={styles.actions}>
            <Link to="/register" className={styles.primaryAction}>
              {t('cta.button')}
            </Link>
            <Link to="/join" className={styles.secondaryAction}>
              {t('cta.secondary')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
