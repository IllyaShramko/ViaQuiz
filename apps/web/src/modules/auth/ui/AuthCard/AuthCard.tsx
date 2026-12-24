import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { WarningIcon } from '../../../../shared';
import { useAuthTransition } from '../AuthLayout/authTransitionContext';
import type { AuthCardProps } from './AuthCard.types';
import styles from './AuthCard.module.css';

export function AuthCard({
  title,
  subtitle,
  serverError,
  footerText,
  footerLinkText,
  footerLinkTo,
  isWide = false,
  children,
}: AuthCardProps) {
  const authTransition = useAuthTransition();

  const handleFooterClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }

    if (
      authTransition &&
      footerLinkTo &&
      (footerLinkTo.startsWith('/login') || footerLinkTo.startsWith('/register'))
    ) {
      e.preventDefault();
      authTransition.navigateWithTransition(footerLinkTo);
    }
  };

  return (
    <div className={`${styles.formWrap} ${isWide ? styles.formWrapWide : ''}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      {serverError && (
        <div className={styles.serverError} role="alert">
          <WarningIcon size={16} className={styles.errorIcon} aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {children}

      {footerText && footerLinkText && footerLinkTo && (
        <div className={styles.footer}>
          <span>{footerText}</span>{' '}
          <Link to={footerLinkTo} className={styles.footerLink} onClick={handleFooterClick}>
            {footerLinkText}
          </Link>
        </div>
      )}
    </div>
  );
}
