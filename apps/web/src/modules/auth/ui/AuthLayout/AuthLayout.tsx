import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import heroScene from '../../../../assets/landing-hero-scene.jpg';
import { LogoIcon } from '../../../../shared';
import { useLocale } from '../../../../shared/i18n/useLocale';
import { AuthTransitionContext } from './authTransitionContext';
import styles from './AuthLayout.module.css';

type AuthSide = 'login' | 'register';
type TransitionPhase = 'idle' | 'exiting' | 'sliding' | 'entering';

function getSideFromPath(path: string): AuthSide | null {
  if (path === '/login' || path.startsWith('/login?') || path.startsWith('/login/')) {
    return 'login';
  }
  if (path === '/register' || path.startsWith('/register?') || path.startsWith('/register/')) {
    return 'register';
  }
  return null;
}

export function AuthLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { locale, setLocale, t } = useLocale();

  const routeSide: AuthSide = getSideFromPath(pathname) ?? 'register';
  const [visualSide, setVisualSide] = useState<AuthSide>(routeSide);
  const [prevRouteSide, setPrevRouteSide] = useState<AuthSide>(routeSide);
  const [phase, setPhase] = useState<TransitionPhase>('idle');
  const timersRef = useRef<number[]>([]);

  // Keep layout aligned on external navigation such as browser Back/Forward
  if (routeSide !== prevRouteSide) {
    setPrevRouteSide(routeSide);
    if (phase === 'idle') {
      setVisualSide(routeSide);
    }
  }

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const navigateWithTransition = useCallback(
    (to: string) => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];

      const nextSide = getSideFromPath(to);
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!nextSide || nextSide === visualSide || prefersReducedMotion) {
        setPhase('idle');
        if (nextSide) setVisualSide(nextSide);
        navigate(to);
        return;
      }

      const isMobile = window.matchMedia('(max-width: 960px)').matches;
      setPhase('exiting');

      if (isMobile) {
        const t1 = window.setTimeout(() => {
          setPhase('sliding');
          navigate(to);
          setVisualSide(nextSide);
        }, 160);
        const t2 = window.setTimeout(() => {
          setPhase('entering');
        }, 192);
        const t3 = window.setTimeout(() => {
          setPhase('idle');
        }, 440);
        timersRef.current = [t1, t2, t3];
        return;
      }

      const t1 = window.setTimeout(() => {
        setPhase('sliding');
        navigate(to);
        setVisualSide(nextSide);
      }, 200);
      // Overlap form entrance by 100ms with the long settle of the 860ms scene glide
      const t2 = window.setTimeout(() => {
        setPhase('entering');
      }, 960);
      const t3 = window.setTimeout(() => {
        setPhase('idle');
      }, 1280);
      timersRef.current = [t1, t2, t3];
    },
    [navigate, visualSide],
  );

  const contextValue = useMemo(
    () => ({
      navigateWithTransition,
      isTransitioning: phase === 'exiting' || phase === 'sliding',
    }),
    [navigateWithTransition, phase],
  );

  const shellClassName = [
    styles.authShell,
    visualSide === 'login' ? styles.isLogin : '',
    phase === 'exiting' ? styles.phaseExiting : '',
    phase === 'sliding' ? styles.phaseSliding : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <AuthTransitionContext.Provider value={contextValue}>
      <div className={shellClassName}>
        <div className={styles.formColumn}>
          <header className={styles.topBar}>
            <Link to="/" className={styles.brand}>
              <LogoIcon size={24} className={styles.logoMark} aria-hidden="true" />
              <span>ViaQuiz</span>
            </Link>

            <div className={styles.topActions}>
              <Link to="/join" className={styles.topLink}>
                {t('nav.enterCode')}
              </Link>
              <div className={styles.langSwitcher} role="group" aria-label={t('nav.language')}>
                <button
                  type="button"
                  className={`${styles.langBtn} ${locale === 'uk' ? styles.langBtnActive : ''}`}
                  aria-pressed={locale === 'uk'}
                  onClick={() => setLocale('uk')}
                  title="Українська"
                >
                  UA
                </button>
                <button
                  type="button"
                  className={`${styles.langBtn} ${locale === 'en' ? styles.langBtnActive : ''}`}
                  aria-pressed={locale === 'en'}
                  onClick={() => setLocale('en')}
                  title="English"
                >
                  EN
                </button>
              </div>
            </div>
          </header>

          <main className={styles.main}>
            <div className={styles.outletWrap}>
              <Outlet />
            </div>
          </main>

          <footer className={styles.bottomBar}>
            <span>{t('footer.rights')}</span>
          </footer>
        </div>

        <aside className={styles.scenePanel} aria-hidden="true">
          <img
            src={heroScene}
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            className={styles.sceneImage}
          />
          <div className={styles.sceneScrimBase} />
          <div className={styles.sceneScrimLeft} />
          <div className={styles.sceneScrimRight} />
        </aside>
      </div>
    </AuthTransitionContext.Provider>
  );
}
