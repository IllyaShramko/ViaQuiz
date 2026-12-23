import { Link } from 'react-router-dom';
import { LogoIcon } from '../../../../../shared';
import { useLocale } from '../../../../../shared/i18n/useLocale';
import styles from './Footer.module.css';

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <LogoIcon size={22} className={styles.logoMark} aria-hidden="true" />
              <span>ViaQuiz</span>
            </Link>
            <p className={styles.description}>{t('footer.description')}</p>
          </div>

          <div className={styles.column}>
            <h4 className={styles.heading}>{t('footer.sections')}</h4>
            <a href="/#quizzes" className={styles.link}>
              {t('footer.quizzes')}
            </a>
            <a href="/#features" className={styles.link}>
              {t('footer.features')}
            </a>
            <a href="/#how-it-works" className={styles.link}>
              {t('footer.howItWorks')}
            </a>
          </div>

          <div className={styles.column}>
            <h4 className={styles.heading}>{t('footer.access')}</h4>
            <Link to="/join" className={styles.link}>
              {t('footer.join')}
            </Link>
            <Link to="/login" className={styles.link}>
              {t('footer.login')}
            </Link>
            <Link to="/register" className={styles.link}>
              {t('footer.register')}
            </Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.rights}>{t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
