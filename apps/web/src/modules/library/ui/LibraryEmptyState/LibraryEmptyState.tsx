import { HeartIcon, PlusIcon } from '../../../../shared';
import type { LibraryEmptyStateProps } from './LibraryEmptyState.types';
import styles from './LibraryEmptyState.module.css';

export function LibraryEmptyState({
  isLikedTab = false,
  hasSearch = false,
  statusFilter = 'all',
  onResetSearch,
  onResetStatusFilter,
  onCreateQuiz,
  onExplore,
}: LibraryEmptyStateProps) {
  if (hasSearch) {
    return (
      <div className={styles.emptyCard}>
        <div className={styles.iconChip} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        <h3 className={styles.title}>Нічого не знайдено</h3>
        <p className={styles.description}>
          За вашим пошуковим запитом не знайдено жодної вікторини. Спробуйте змінити ключові слова.
        </p>
        {onResetSearch && (
          <button type="button" className={styles.secondaryBtn} onClick={onResetSearch}>
            Скинути пошук
          </button>
        )}
      </div>
    );
  }

  if (!isLikedTab && statusFilter !== 'all') {
    const isDraftFilter = statusFilter === 'draft';
    return (
      <div className={styles.emptyCard}>
        <div className={styles.iconChip} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        </div>
        <h3 className={styles.title}>
          {isDraftFilter ? 'У вас немає чернеток' : 'Немає опублікованих вікторин'}
        </h3>
        <p className={styles.description}>
          {isDraftFilter
            ? 'Усі ваші вікторини вже опубліковані або ви ще не створювали чернеток.'
            : 'Опублікуйте готову чернетку у редакторі, щоб вона з’явилась у цьому фільтрі.'}
        </p>
        {onResetStatusFilter && (
          <button type="button" className={styles.secondaryBtn} onClick={onResetStatusFilter}>
            Показати всі
          </button>
        )}
      </div>
    );
  }

  if (isLikedTab) {
    return (
      <div className={styles.emptyCard}>
        <div className={styles.iconChip} aria-hidden="true">
          <HeartIcon size={18} />
        </div>
        <h3 className={styles.title}>Немає вподобаних вікторин</h3>
        <p className={styles.description}>
          Знаходьте цікаві вікторини у загальному каталозі та додавайте їх до обраного.
        </p>
        {onExplore && (
          <button type="button" className={styles.primaryBtn} onClick={onExplore}>
            Перейти до каталогу
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={styles.emptyCard}>
      <div className={styles.iconChip} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      </div>
      <h3 className={styles.title}>У вас ще немає вікторин</h3>
      <p className={styles.description}>
        Створіть свою першу вікторину, додайте запитання та діліться нею з учнями або колегами.
      </p>
      {onCreateQuiz && (
        <button type="button" className={styles.primaryBtn} onClick={onCreateQuiz}>
          <PlusIcon size={15} />
          <span>Створити першу вікторину</span>
        </button>
      )}
    </div>
  );
}
