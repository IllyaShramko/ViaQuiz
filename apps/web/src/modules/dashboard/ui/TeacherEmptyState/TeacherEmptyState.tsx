import type { TeacherEmptyStateProps } from './TeacherEmptyState.types';
import styles from './TeacherEmptyState.module.css';

export function TeacherEmptyState({
  title = 'Нічого не знайдено',
  message = 'Змініть пошуковий запит або створіть власну вікторину',
  isError = false,
  onRetry,
}: TeacherEmptyStateProps) {
  return (
    <div className={isError ? styles['teacher-quizzes-error'] : styles['teacher-quizzes-empty']}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.message}>{message}</p>
      {isError && onRetry && (
        <button
          type="button"
          className={styles['retry-btn']}
          onClick={onRetry}
        >
          Спробувати знову
        </button>
      )}
    </div>
  );
}
