import { WarningIcon } from '../../../../shared';
import { LibraryEmptyState } from '../LibraryEmptyState';
import { LibraryQuizCard } from '../LibraryQuizCard';
import type { LibraryGridProps } from './LibraryGrid.types';
import styles from './LibraryGrid.module.css';

export function LibraryGrid({
  quizzes,
  isLoading,
  isError,
  isLikedTab = false,
  hasSearch = false,
  statusFilter = 'all',
  sortBy = 'updatedAt',
  deletingId = null,
  onCardClick,
  onEdit,
  onRequestDelete,
  onUnlike,
  onResetSearch,
  onResetStatusFilter,
  onCreateQuiz,
  onExplore,
  onRetry,
}: LibraryGridProps) {
  if (isLoading) {
    return (
      <div className={styles.grid} aria-busy="true" aria-label="Завантаження вікторин">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className={styles.skeletonCard}>
            <div className={styles.skeletonCover} />
            <div className={styles.skeletonBody}>
              <div className={`${styles.skeletonLine} ${styles.skeletonLineTitle}`} />
              <div className={`${styles.skeletonLine} ${styles.skeletonLineMedium}`} />
              <div className={`${styles.skeletonLine} ${styles.skeletonLineShort}`} />
              <div className={styles.skeletonFooter} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.errorCard} role="alert">
        <div className={styles.errorIconChip} aria-hidden="true">
          <WarningIcon size={20} />
        </div>
        <h3 className={styles.errorTitle}>Помилка завантаження</h3>
        <p className={styles.errorText}>
          Не вдалося отримати список вікторин. Перевірте з&apos;єднання з інтернетом та спробуйте ще раз.
        </p>
        {onRetry && (
          <button type="button" className={styles.retryBtn} onClick={onRetry}>
            Спробувати знову
          </button>
        )}
      </div>
    );
  }

  if (quizzes.length === 0) {
    return (
      <LibraryEmptyState
        isLikedTab={isLikedTab}
        hasSearch={hasSearch}
        statusFilter={statusFilter}
        onResetSearch={onResetSearch}
        onResetStatusFilter={onResetStatusFilter}
        onCreateQuiz={onCreateQuiz}
        onExplore={onExplore}
      />
    );
  }

  return (
    <div className={styles.grid}>
      {quizzes.map((quiz) => (
        <LibraryQuizCard
          key={quiz.uuid || quiz.id}
          quiz={quiz}
          isLikedTab={isLikedTab}
          sortBy={sortBy}
          isDeleting={deletingId === quiz.id}
          onClick={onCardClick}
          onEdit={onEdit}
          onRequestDelete={onRequestDelete}
          onUnlike={onUnlike}
        />
      ))}
    </div>
  );
}
