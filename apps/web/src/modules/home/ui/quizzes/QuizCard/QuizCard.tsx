import { useNavigate } from 'react-router-dom';
import { LogoIcon, OneAnswerIcon, ViewEyeIcon } from '../../../../../shared';
import { useLocale } from '../../../../../shared/i18n/useLocale';
import type { QuizCardProps } from './QuizCard.types';
import styles from './QuizCard.module.css';

export function QuizCard({ quiz, onClick }: QuizCardProps) {
  const navigate = useNavigate();
  const { t, pluralize } = useLocale();

  const getAuthorName = (author: {
    login: string;
    firstName: string | null;
    lastName: string | null;
  }) => {
    if (author?.firstName || author?.lastName) {
      return [author.firstName, author.lastName].filter(Boolean).join(' ');
    }
    return author?.login || 'Користувач';
  };

  const questionCount = quiz._count?.questions ?? 0;

  const handleCardClick = () => {
    if (onClick) {
      onClick(quiz);
    } else if (quiz.uuid && !quiz.uuid.startsWith('sample-')) {
      navigate(`/quiz/${quiz.uuid}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      className={`${styles['quiz-card']} card card--interactive`}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
    >
      <div className={styles['quiz-card__header']}>
        {quiz.coverImg ? (
          <img
            src={quiz.coverImg}
            alt={quiz.name}
            className={styles['quiz-card__cover-img']}
            loading="lazy"
          />
        ) : (
          <div className={styles['quiz-card__cover-fallback']}>
            <LogoIcon
              size={36}
              className={styles['quiz-card__logo-icon']}
              aria-hidden="true"
            />
          </div>
        )}
        {quiz.keywords && quiz.keywords.length > 0 && (
          <span className={styles['quiz-card__category-badge']}>
            {quiz.keywords[0].name}
          </span>
        )}
      </div>
      <div className={styles['quiz-card__body']}>
        <h3 className={styles['quiz-card__title']}>{quiz.name}</h3>
        <p className={styles['quiz-card__author']}>
          {t('quizzes.author')}:{' '}
          {quiz.author?.uuid ? (
            <span
              role="button"
              tabIndex={0}
              className={styles['quiz-card__author-link']}
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/users/${quiz.author.uuid}`);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.stopPropagation();
                  navigate(`/users/${quiz.author.uuid}`);
                }
              }}
            >
              {getAuthorName(quiz.author)}
            </span>
          ) : (
            <span>{getAuthorName(quiz.author)}</span>
          )}
        </p>
        <p className={styles['quiz-card__desc']}>
          {quiz.description?.trim() ? quiz.description : t('quizzes.noDescription')}
        </p>
        <div className={styles['quiz-card__footer']}>
          <span className={styles['quiz-card__stat']}>
            <OneAnswerIcon size={16} />
            <span>
              {questionCount}{' '}
              {pluralize(questionCount, {
                uk: ['запитання', 'запитання', 'запитань'],
                en: ['question', 'questions'],
              })}
            </span>
          </span>
          {quiz._count?.views !== undefined && (
            <span className={styles['quiz-card__stat']}>
              <ViewEyeIcon size={16} />
              <span>{quiz._count.views}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
