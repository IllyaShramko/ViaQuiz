import { Outlet, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { useUserContext } from '../../../modules/auth/context';
import { isStudent } from '../../../modules/auth/utils';
import { removeAuthToken } from '../../api/headers';
import { TeacherLayoutProvider, useTeacherLayout } from './TeacherLayout.context';
import { LogoIcon } from '../icons';
import { UserMenu } from '../UserMenu';
import type { TeacherLayoutProps } from './TeacherLayout.types';
import styles from './TeacherLayout.module.css';

function TeacherLayoutInner({ children }: TeacherLayoutProps) {
  const { user } = useUserContext();
  const location = useLocation();
  const navigate = useNavigate();
  const { headerConfig } = useTeacherLayout();

  if (isStudent(user)) {
    return <Navigate to="/not-found" replace />;
  }

  const handleCreateQuiz = () => {
    navigate('/quiz/drafts');
  };

  const handleLogout = () => {
    removeAuthToken();
    window.location.replace('/');
  };

  const handleBackClick = () => {
    if (typeof headerConfig.backTo === 'function') {
      headerConfig.backTo();
    } else if (typeof headerConfig.backTo === 'string') {
      navigate(headerConfig.backTo);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className={styles['teacher-layout']}>
      {/* Sidebar */}
      <aside className={styles['teacher-sidebar']}>
        <div className={styles['teacher-sidebar__header']}>
          <Link to="/dashboard" className={styles['teacher-logo']}>
            <LogoIcon
              size={20}
              className={styles['teacher-logo__icon']}
              aria-hidden="true"
            />
            <span className={styles['teacher-logo__text']}>ViaQuiz</span>
          </Link>
        </div>

        <nav className={styles['teacher-sidebar__nav']} aria-label="Навігація">
          <span className={styles['teacher-nav-section']}>Навігація</span>

          <Link
            to="/dashboard"
            className={`${styles['teacher-nav-item']} ${location.pathname === '/dashboard' ? styles['is-active'] : ''}`}
          >
            <svg className={styles['teacher-nav-icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
            </svg>
            <span>Головна</span>
          </Link>

          <Link
            to="/classes"
            className={`${styles['teacher-nav-item']} ${location.pathname.startsWith('/classes') ? styles['is-active'] : ''}`}
          >
            <svg className={styles['teacher-nav-icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Мої класи</span>
          </Link>

          <Link
            to="/library"
            className={`${styles['teacher-nav-item']} ${location.pathname.startsWith('/library') ? styles['is-active'] : ''}`}
          >
            <svg className={styles['teacher-nav-icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            <span>Бібліотека</span>
          </Link>

          <Link
            to="/dashboard/reports"
            className={`${styles['teacher-nav-item']} ${location.pathname.startsWith('/dashboard/reports') ? styles['is-active'] : ''}`}
          >
            <svg className={styles['teacher-nav-icon']} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
            <span>Звіти</span>
          </Link>
        </nav>

        <div className={styles['teacher-sidebar__footer']}>
          <p className={styles['teacher-sidebar__copyright']}>
            © {new Date().getFullYear()} ViaQuiz
          </p>
        </div>
      </aside>

      {/* Main Area */}
      <div className={styles['teacher-main-wrapper']}>
        {/* Topbar */}
        <header className={styles['teacher-topbar']}>
          <div className={styles['teacher-topbar__left']}>
            {headerConfig.showBack && (
              <button
                type="button"
                className={styles['teacher-back-btn']}
                onClick={handleBackClick}
                aria-label={headerConfig.backLabel || 'Назад'}
                title={headerConfig.backLabel || 'Назад'}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>
            )}

            {headerConfig.title && (
              <h1 className={styles['teacher-topbar__title']}>
                {headerConfig.title}
              </h1>
            )}

            {headerConfig.badge && (
              <div className={styles['teacher-topbar__badge']}>
                {headerConfig.badge}
              </div>
            )}
          </div>

          <div className={styles['teacher-topbar__actions']}>
            {headerConfig.actions}

            <button
              type="button"
              className={styles['btn-teacher-create']}
              onClick={handleCreateQuiz}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>Створити</span>
            </button>

            <Link to="/join" className={styles['btn-teacher-code']}>
              Введіть код
            </Link>

            <UserMenu user={user} onLogout={handleLogout} />
          </div>
        </header>

        {/* Content Outlet */}
        <main className={styles['teacher-content']}>
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}

export function TeacherLayout(props: TeacherLayoutProps) {
  return (
    <TeacherLayoutProvider>
      <TeacherLayoutInner {...props} />
    </TeacherLayoutProvider>
  );
}
