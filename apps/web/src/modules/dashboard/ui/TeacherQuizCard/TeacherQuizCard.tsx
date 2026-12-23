import { Link } from 'react-router-dom';
import { LogoIcon, pluralizeUk } from '../../../../shared';
import type { TeacherQuizCardProps } from './TeacherQuizCard.types';
import styles from './TeacherQuizCard.module.css';

export function TeacherQuizCard({ quiz, onClick }: TeacherQuizCardProps) {
  const authorName =
    quiz.author?.firstName && quiz.author?.lastName
      ? `${quiz.author.firstName} ${quiz.author.lastName}`
      : quiz.author?.firstName || quiz.author?.login || 'Користувач';

  const questionsCount = quiz._count?.questions || 0;
  const viewsCount = quiz._count?.views || 0;

  return (
    <article className={styles['teacher-quiz-card']}>
      <div className={styles['teacher-quiz-card__header']}>
        {quiz.coverImg ? (
          <img
            src={quiz.coverImg}
            alt={quiz.name}
            loading="lazy"
            className={styles['teacher-quiz-card__cover-img']}
          />
        ) : (
          <div className={styles['teacher-quiz-card__cover-fallback']}>
            <LogoIcon
              size={32}
              className={styles['teacher-quiz-card__logo-icon']}
              aria-hidden="true"
            />
          </div>
        )}
        {quiz.keywords && quiz.keywords.length > 0 && (
          <span className={styles['teacher-quiz-card__tag']}>{quiz.keywords[0].name}</span>
        )}
      </div>

      <div className={styles['teacher-quiz-card__body']}>
        <h4 className={styles['teacher-quiz-card__title']}>
          <Link
            to={`/quiz/${quiz.uuid}`}
            className={styles['teacher-quiz-card__link']}
            onClick={(e) => {
              if (e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
                e.preventDefault();
                onClick(quiz.uuid);
              }
            }}
          >
            {quiz.name}
          </Link>
        </h4>

        <p className={styles['teacher-quiz-card__author']}>
          Автор:{' '}
          {quiz.author?.uuid ? (
            <Link
              to={`/users/${quiz.author.uuid}`}
              className={styles['teacher-quiz-card__author-link']}
            >
              {authorName}
            </Link>
          ) : (
            <span className={styles['teacher-quiz-card__author-name']}>{authorName}</span>
          )}
        </p>

        {quiz.description?.trim() ? (
          <p className={styles['teacher-quiz-card__desc']}>{quiz.description}</p>
        ) : (
          <p className={styles['teacher-quiz-card__desc-empty']}>Без опису</p>
        )}

        <div className={styles['teacher-quiz-card__footer']}>
          <span className={styles['teacher-quiz-card__stat']}>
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
              <circle cx="12" cy="12" r="9" />
              <path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5" />
              <circle cx="12" cy="16.5" r="0.5" fill="currentColor" />
            </svg>
            <span className={styles['teacher-quiz-card__stat-value']}>
              {questionsCount} {pluralizeUk(questionsCount, ['запитання', 'запитання', 'запитань'])}
            </span>
          </span>

          <span className={styles['teacher-quiz-card__stat']}>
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
              <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" />
              <circle cx="12" cy="12" r="2.5" />
            </svg>
            <span className={styles['teacher-quiz-card__stat-value']}>{viewsCount}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
