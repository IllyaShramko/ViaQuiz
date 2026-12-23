import { useNavigate } from 'react-router-dom';
import { LogoIcon } from '../../../../../shared';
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
    return author?.login || t('nav.user');
  };

  const questionCount = quiz._count?.questions ?? 0;
  const isSample = Boolean(quiz.uuid?.startsWith('sample-'));

  const handleCardClick = () => {
    if (onClick) {
      onClick(quiz);
    } else if (quiz.uuid && !isSample) {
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
      className={styles.card}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.cover}>
        {quiz.coverImg ? (
          <img
            src={quiz.coverImg}
            alt={quiz.name}
            className={styles.coverImg}
            loading="lazy"
          />
        ) : (
          <div className={styles.coverFallback}>
            <LogoIcon size={32} className={styles.fallbackLogo} aria-hidden="true" />
          </div>
        )}
        {quiz.keywords && quiz.keywords.length > 0 && (
          <span className={styles.categoryChip}>{quiz.keywords[0].name}</span>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{quiz.name}</h3>
        <p className={styles.author}>
          {t('quizzes.author')}:{' '}
          {quiz.author?.uuid && !isSample ? (
            <button
              type="button"
              className={styles.authorLink}
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/users/${quiz.author.uuid}`);
              }}
            >
              {getAuthorName(quiz.author)}
            </button>
          ) : (
            <span className={styles.authorName}>{getAuthorName(quiz.author)}</span>
          )}
        </p>
        <p className={styles.description}>
          {quiz.description?.trim() ? quiz.description : t('quizzes.noDescription')}
        </p>

        <div className={styles.footer}>
          <span className={styles.stat}>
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
            <span className={styles.statValue}>
              {questionCount}{' '}
              {pluralize(questionCount, {
                uk: ['запитання', 'запитання', 'запитань'],
                en: ['question', 'questions'],
              })}
            </span>
          </span>

          {quiz._count?.views !== undefined && (
            <span className={styles.stat}>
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
              <span className={styles.statValue}>{quiz._count.views}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
