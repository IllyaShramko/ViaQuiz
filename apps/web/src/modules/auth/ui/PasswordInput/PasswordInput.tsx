import { useState } from 'react';
import type { PasswordInputProps } from './PasswordInput.types';
import styles from './PasswordInput.module.css';

export function PasswordInput({
  id,
  placeholder,
  registration,
  error,
  showPasswordLabel = 'Show password',
  hidePasswordLabel = 'Hide password',
  disabled = false,
  autoComplete,
  enterKeyHint,
  required = false,
  ariaDescribedBy,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={styles.passwordContainer}>
      <input
        id={id}
        type={showPassword ? 'text' : 'password'}
        autoComplete={autoComplete}
        enterKeyHint={enterKeyHint}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={ariaDescribedBy}
        className={`${styles.input} ${error ? styles.inputError : ''}`}
        placeholder={placeholder}
        disabled={disabled}
        {...registration}
      />
      <button
        type="button"
        className={styles.toggleBtn}
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={showPassword ? hidePasswordLabel : showPasswordLabel}
        aria-pressed={showPassword}
        disabled={disabled}
      >
        {showPassword ? (
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
            <line x1="2" y1="2" x2="22" y2="22" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
}
