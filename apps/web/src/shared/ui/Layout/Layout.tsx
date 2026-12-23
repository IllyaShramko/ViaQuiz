import { useState, useEffect } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useLocale } from '../../i18n/useLocale';
import { LogoIcon } from '../icons';
import '../ui/ui.css';
import styles from './Layout.module.css';

export function Layout() {
  const { t, locale, setLocale } = useLocale();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className={styles.layout}>
      <header
        className={`${styles.header} ${isScrolled ? styles.isScrolled : ''} ${
          isMobileMenuOpen ? styles.hasOpenMenu : ''
        }`}
      >
        <div className={styles.headerInner}>
          <div className={styles.brandGroup}>
            <Link to="/" className={styles.logo} onClick={closeMenu}>
              <LogoIcon size={24} className={styles.logoMark} aria-hidden="true" />
              <span>ViaQuiz</span>
            </Link>

            <nav className={styles.sectionLinks} aria-label="Primary">
              <a href="/#quizzes" className={styles.navLink}>
                {t('nav.quizzes')}
              </a>
              <a href="/#features" className={styles.navLink}>
                {t('nav.features')}
              </a>
              <a href="/#how-it-works" className={styles.navLink}>
                {t('nav.howItWorks')}
              </a>
            </nav>
          </div>

          <div className={styles.desktopActions}>
            <div
              className={styles.langSwitcher}
              role="group"
              aria-label={t('nav.language')}
            >
              <button
                type="button"
                className={`${styles.langBtn} ${locale === 'uk' ? styles.isActive : ''}`}
                aria-pressed={locale === 'uk'}
                onClick={() => setLocale('uk')}
                title="Українська"
              >
                UA
              </button>
              <button
                type="button"
                className={`${styles.langBtn} ${locale === 'en' ? styles.isActive : ''}`}
                aria-pressed={locale === 'en'}
                onClick={() => setLocale('en')}
                title="English"
              >
                EN
              </button>
            </div>

            <Link to="/join" className={styles.navLink}>
              {t('nav.enterCode')}
            </Link>
            <Link to="/login" className={styles.navLink}>
              {t('nav.login')}
            </Link>
            <Link to="/register" className={styles.primaryCta}>
              {t('nav.register')}
            </Link>
          </div>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={t('nav.toggleMenu')}
            aria-expanded={isMobileMenuOpen}
            aria-controls="landing-mobile-menu"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 8h16" />
                  <path d="M4 16h16" />
                </>
              )}
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav
            id="landing-mobile-menu"
            className={styles.mobileDrawer}
            aria-label={t('nav.toggleMenu')}
          >
            <div className={styles.mobileLinks}>
              <a href="/#quizzes" className={styles.mobileLink} onClick={closeMenu}>
                {t('nav.quizzes')}
              </a>
              <a href="/#features" className={styles.mobileLink} onClick={closeMenu}>
                {t('nav.features')}
              </a>
              <a href="/#how-it-works" className={styles.mobileLink} onClick={closeMenu}>
                {t('nav.howItWorks')}
              </a>
            </div>

            <div className={styles.mobileDivider} />

            <div className={styles.mobileLinks}>
              <Link to="/join" className={styles.mobileLink} onClick={closeMenu}>
                {t('nav.enterCode')}
              </Link>
              <Link to="/login" className={styles.mobileLink} onClick={closeMenu}>
                {t('nav.login')}
              </Link>
            </div>

            <div className={styles.mobileFooterRow}>
              <div
                className={styles.langSwitcher}
                role="group"
                aria-label={t('nav.language')}
              >
                <button
                  type="button"
                  className={`${styles.langBtn} ${locale === 'uk' ? styles.isActive : ''}`}
                  aria-pressed={locale === 'uk'}
                  onClick={() => setLocale('uk')}
                >
                  UA
                </button>
                <button
                  type="button"
                  className={`${styles.langBtn} ${locale === 'en' ? styles.isActive : ''}`}
                  aria-pressed={locale === 'en'}
                  onClick={() => setLocale('en')}
                >
                  EN
                </button>
              </div>
              <Link to="/register" className={styles.primaryCta} onClick={closeMenu}>
                {t('nav.register')}
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
