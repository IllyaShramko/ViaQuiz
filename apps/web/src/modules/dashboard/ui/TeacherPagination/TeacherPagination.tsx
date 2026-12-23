import type { TeacherPaginationProps } from './TeacherPagination.types';
import styles from './TeacherPagination.module.css';

export function TeacherPagination({
  page,
  totalPages,
  onPageChange,
}: TeacherPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className={styles['teacher-pagination']}>
      <button
        type="button"
        className={styles['teacher-pagination-btn']}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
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
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        <span>Попередня</span>
      </button>

      <span className={styles['teacher-pagination-info']}>
        Сторінка {page} з {totalPages}
      </span>

      <button
        type="button"
        className={styles['teacher-pagination-btn']}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <span>Наступна</span>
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
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>
    </div>
  );
}
