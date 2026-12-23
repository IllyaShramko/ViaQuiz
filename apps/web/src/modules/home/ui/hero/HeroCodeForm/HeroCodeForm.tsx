import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import {
  heroCodeSchema,
  type HeroCodeFormData,
  type HeroCodeFormProps,
} from './HeroCodeForm.types';
import { useLocale } from '../../../../../shared/i18n/useLocale';
import styles from './HeroCodeForm.module.css';

export function HeroCodeForm({ onSubmitCode }: HeroCodeFormProps) {
  const { t } = useLocale();
  const navigate = useNavigate();

  const { register, handleSubmit } = useForm<HeroCodeFormData>({
    resolver: zodResolver(heroCodeSchema),
    defaultValues: {
      code: '',
    },
  });

  const onSubmit = (data: HeroCodeFormData) => {
    const trimmed = data.code.trim();
    if (onSubmitCode) {
      onSubmitCode(trimmed);
      return;
    }

    if (trimmed) {
      navigate(`/join?code=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/join');
    }
  };

  return (
    <form
      id="enter-code"
      className={styles.form}
      onSubmit={handleSubmit(onSubmit)}
    >
      <span className={styles.prefix} aria-hidden="true">
        <span className={styles.liveDot} />
        PIN
      </span>
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder={t('hero.codePlaceholder')}
        aria-label={t('hero.codePlaceholder')}
        className={styles.input}
        maxLength={12}
        {...register('code')}
      />
      <button
        type="submit"
        className={styles.submit}
        aria-label={t('hero.submitCode')}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      </button>
    </form>
  );
}
