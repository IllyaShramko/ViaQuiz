import styles from './TeacherQuizSkeleton.module.css';

export function TeacherQuizSkeleton() {
  return (
    <div className={styles['teacher-quiz-card']} aria-hidden="true">
      <div className={styles['teacher-quiz-card__header']} />
      <div className={styles['teacher-quiz-card__body']}>
        <div className={`${styles['teacher-skeleton-line']} ${styles['teacher-skeleton-line--title']}`} />
        <div className={`${styles['teacher-skeleton-line']} ${styles['teacher-skeleton-line--author']}`} />
        <div className={`${styles['teacher-skeleton-line']} ${styles['teacher-skeleton-line--desc']}`} />
        <div className={`${styles['teacher-skeleton-line']} ${styles['teacher-skeleton-line--desc-short']}`} />
        <div className={styles['teacher-quiz-card__footer']}>
          <div className={`${styles['teacher-skeleton-line']} ${styles['teacher-skeleton-line--stat']}`} />
          <div className={`${styles['teacher-skeleton-line']} ${styles['teacher-skeleton-line--stat-short']}`} />
        </div>
      </div>
    </div>
  );
}
