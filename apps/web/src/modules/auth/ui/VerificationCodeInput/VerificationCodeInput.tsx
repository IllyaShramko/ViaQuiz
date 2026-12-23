import { useRef, useEffect } from 'react';
import type { VerificationCodeInputProps } from './VerificationCodeInput.types';
import styles from './VerificationCodeInput.module.css';

export function VerificationCodeInput({
  value = '',
  onChange,
  onComplete,
  length = 6,
  error,
  disabled = false,
  autoFocus = false,
  ariaLabelPrefix = 'Code digit',
  groupAriaLabel = '6-digit verification code',
  className = '',
  id,
}: VerificationCodeInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const hasAutoFocusedRef = useRef(false);
  const prevDisabledRef = useRef(disabled);

  const cleanValue = value.replace(/\D/g, '').slice(0, length);
  const digits = Array.from({ length }, (_, i) => cleanValue[i] ?? '');
  const hasError = Boolean(error);

  // Focus the last cell when an error occurs while enabled
  useEffect(() => {
    if (hasError && !disabled) {
      inputRefs.current[length - 1]?.focus();
      inputRefs.current[length - 1]?.select();
    }
  }, [hasError, disabled, length]);

  // Automatically focus the first empty input once on initial activation
  useEffect(() => {
    if (autoFocus && !disabled && !hasAutoFocusedRef.current) {
      hasAutoFocusedRef.current = true;
      const targetIndex = Math.min(cleanValue.length, length - 1);
      inputRefs.current[targetIndex]?.focus();
      inputRefs.current[targetIndex]?.select();
    } else if (!autoFocus) {
      hasAutoFocusedRef.current = false;
    }
  }, [autoFocus, disabled, cleanValue.length, length]);

  // Restore focus to the last input when re-enabling after a failed submit
  useEffect(() => {
    const wasDisabled = prevDisabledRef.current;
    prevDisabledRef.current = disabled;

    if (wasDisabled && !disabled && hasError) {
      inputRefs.current[length - 1]?.focus();
      inputRefs.current[length - 1]?.select();
    }
  }, [disabled, hasError, length]);

  const emitDigits = (nextDigits: string[]) => {
    const joined = nextDigits.join('');
    onChange(joined);
    if (nextDigits.length === length && nextDigits.every((d) => d !== '')) {
      onComplete?.(joined);
    }
  };

  const focusSlot = (index: number) => {
    const clamped = Math.max(0, Math.min(index, length - 1));
    inputRefs.current[clamped]?.focus();
    inputRefs.current[clamped]?.select();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (disabled) return;

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (index > 0) focusSlot(index - 1);
      return;
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (index < length - 1) focusSlot(index + 1);
      return;
    }

    if (e.key === 'Backspace') {
      e.preventDefault();
      const nextDigits = [...digits];
      if (digits[index]) {
        nextDigits[index] = '';
        emitDigits(nextDigits);
      } else if (index > 0) {
        nextDigits[index - 1] = '';
        emitDigits(nextDigits);
        focusSlot(index - 1);
      }
      return;
    }

    if (e.key === 'Delete') {
      e.preventDefault();
      if (digits[index]) {
        const nextDigits = [...digits];
        nextDigits[index] = '';
        emitDigits(nextDigits);
      }
      return;
    }

    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      const nextDigits = [...digits];
      nextDigits[index] = e.key;
      emitDigits(nextDigits);
      if (index < length - 1) focusSlot(index + 1);
      return;
    }

    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    if (disabled) return;

    const sanitized = e.target.value.replace(/\D/g, '');
    const nextDigits = [...digits];

    if (!sanitized) {
      nextDigits[index] = '';
      emitDigits(nextDigits);
      return;
    }

    if (sanitized.length > 1) {
      for (let i = 0; i < sanitized.length && index + i < length; i++) {
        nextDigits[index + i] = sanitized[i];
      }
      emitDigits(nextDigits);
      focusSlot(Math.min(length - 1, index + sanitized.length));
      return;
    }

    nextDigits[index] = sanitized;
    emitDigits(nextDigits);
    if (index < length - 1) focusSlot(index + 1);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>, index: number) => {
    e.preventDefault();
    if (disabled) return;

    const sanitized = e.clipboardData.getData('text').replace(/\D/g, '');
    if (!sanitized) return;

    const nextDigits = [...digits];

    if (sanitized.length >= length) {
      for (let i = 0; i < length; i++) {
        nextDigits[i] = sanitized[i];
      }
      emitDigits(nextDigits);
      focusSlot(length - 1);
      return;
    }

    let lastIndex = index;
    for (let i = 0; i < sanitized.length && index + i < length; i++) {
      nextDigits[index + i] = sanitized[i];
      lastIndex = index + i;
    }
    emitDigits(nextDigits);
    focusSlot(Math.min(length - 1, lastIndex + 1));
  };

  return (
    <div
      className={`${styles.container} ${className}`.trim()}
      id={id}
      role="group"
      aria-label={groupAriaLabel}
    >
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            inputRefs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          value={digit}
          disabled={disabled}
          placeholder="·"
          className={[
            styles.digitInput,
            digit ? styles.digitInputFilled : '',
            hasError ? styles.digitInputError : '',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-label={`${ariaLabelPrefix} ${i + 1} / ${length}`}
          aria-invalid={hasError || undefined}
          onKeyDown={(e) => handleKeyDown(e, i)}
          onChange={(e) => handleChange(e, i)}
          onPaste={(e) => handlePaste(e, i)}
          onFocus={(e) => e.target.select()}
          onClick={(e) => (e.target as HTMLInputElement).select()}
        />
      ))}
    </div>
  );
}
