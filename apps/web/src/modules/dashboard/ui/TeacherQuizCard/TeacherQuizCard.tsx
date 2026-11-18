import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRightIcon,
  LogoIcon,
  OneAnswerIcon,
  ViewEyeIcon,
  pluralizeQuestions,
} from '../../../../shared';
import type { TeacherQuizCardProps } from './TeacherQuizCard.types';
import styles from './TeacherQuizCard.module.css';

export function TeacherQuizCard({ quiz, onClick }: TeacherQuizCardProps) {
  const navigate = useNavigate();
  const authorName =
    quiz.author?.firstName && quiz.author?.lastName
      ? `${quiz.author.firstName} ${quiz.author.lastName}`
      : quiz.author?.firstName || quiz.author?.login || 'Користувач';

  const questionsCount = quiz._count?.questions || 0;
  const viewsCount = quiz._count?.views || 0;

  return (
    <Link
      to={`/quiz/${quiz.uuid}`}
      className={styles['teacher-quiz-card']}
      onClick={(e) => {
        if (e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
          e.preventDefault();
          onClick(quiz.uuid);
        }
      }}
    >
      <div className={styles['teacher-quiz-card__header']}>
        {quiz.coverImg ? (
          <img
            src={quiz.coverImg}
            alt={quiz.name}
            className={styles['teacher-quiz-card__cover-img']}
          />
        ) : (
          <div className={styles['teacher-quiz-card__cover-fallback']}>
            <LogoIcon
              size={36}
              className={styles['teacher-quiz-card__logo-icon']}
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      <div className={styles['teacher-quiz-card__body']}>
        <h4 className={styles['teacher-quiz-card__title']}>{quiz.name}</h4>
        <p className={styles['teacher-quiz-card__author']}>
          Автор:{' '}
          {quiz.author?.uuid ? (
            <span
              role="button"
              tabIndex={0}
              className={styles['teacher-quiz-card__author-link']}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                navigate(`/users/${quiz.author.uuid}`);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  e.stopPropagation();
                  navigate(`/users/${quiz.author.uuid}`);
                }
              }}
            >
              {authorName}
            </span>
          ) : (
            <span>{authorName}</span>
          )}
        </p>
        <p className={styles['teacher-quiz-card__desc']}>
          {quiz.description || 'Немає опису для цієї вікторини.'}
        </p>

        <div className={styles['teacher-quiz-card__footer']}>
          <div className={styles['teacher-quiz-card__stats-row']}>
            <span className={styles['teacher-quiz-card__stat']}>
              <OneAnswerIcon size={16} />
              <span>{pluralizeQuestions(questionsCount, true)}</span>
            </span>
            <span className={styles['teacher-quiz-card__stat']}>
              <ViewEyeIcon size={16} />
              <span>{viewsCount}</span>
            </span>
          </div>
          <span className={styles['teacher-quiz-card__action-hint']}>
            <span>Переглянути</span>
            <ArrowRightIcon size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
