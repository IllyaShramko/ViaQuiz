import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRightIcon,
  BinIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  EditIcon,
  HeartIcon,
  LogoIcon,
  OneAnswerIcon,
  ViewEyeIcon,
  copyToClipboard,
  formatFullDate,
  formatRelativeTime,
  getUserDisplayName,
  pluralizeQuestions,
} from '../../../../shared';
import type { LibraryQuizCardProps } from './LibraryQuizCard.types';
import styles from './LibraryQuizCard.module.css';

export function LibraryQuizCard({
  quiz,
  isLikedTab = false,
  sortBy = 'updatedAt',
  isDeleting = false,
  onClick,
  onEdit,
  onRequestDelete,
  onUnlike,
}: LibraryQuizCardProps) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLinkCopied, setIsLinkCopied] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  const questionsCount = quiz._count?.questions || 0;
  const viewsCount = quiz._count?.views || 0;
  const likesCount = quiz._count?.likes || 0;
  const displayName = quiz.name?.trim() || 'Новий квіз';
  const keywords = quiz.keywords || [];
  const visibleKeywords = keywords.slice(0, 3);
  const remainingKeywordsCount = keywords.length - visibleKeywords.length;

  const author = 'author' in quiz ? quiz.author : undefined;
  const authorName = author ? getUserDisplayName(author, '') : '';

  const likedAt = 'likedAt' in quiz ? quiz.likedAt : undefined;
  const isLikedDateSort = isLikedTab && (sortBy === 'likedAt' || sortBy === 'updatedAt');
  const dateSource = isLikedDateSort
    ? likedAt || quiz.createdAt
    : sortBy === 'createdAt'
      ? quiz.createdAt
      : quiz.updatedAt;

  const relativeDateLabel = formatRelativeTime(dateSource);
  const fullDateTooltip = isLikedDateSort
    ? `Вподобано: ${formatFullDate(dateSource)}`
    : sortBy === 'createdAt'
      ? `Створено: ${formatFullDate(quiz.createdAt)}`
      : `Оновлено: ${formatFullDate(quiz.updatedAt)}`;

  // Close overflow popover on outside click or Escape key
  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCardKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(quiz.uuid);
    }
  };

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/quiz/${quiz.uuid}`;
    const copied = await copyToClipboard(shareUrl);
    if (!copied) return;

    setIsLinkCopied(true);
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setIsLinkCopied(false);
      setIsMenuOpen(false);
    }, 900);
  };

  return (
    <article
      className={`${styles.card} ${isMenuOpen ? styles.menuOpen : ''} ${isDeleting ? styles.isDeleting : ''}`}
      onClick={() => onClick(quiz.uuid)}
      role="button"
      tabIndex={0}
      onKeyDown={handleCardKeyDown}
    >
      {/* Cover */}
      <div className={styles.coverSection}>
        <div className={styles.coverMedia}>
          {quiz.coverImg ? (
            <>
              <img
                src={quiz.coverImg}
                alt={displayName}
                className={styles.coverImage}
              />
              <div className={styles.coverScrim} />
            </>
          ) : (
            <LogoIcon size={36} className={styles.coverFallbackMark} />
          )}
        </div>

        <div className={styles.coverOverlay}>
          {!isLikedTab && (
            <span className={styles.statusBadge}>
              <span
                className={`${styles.statusDot} ${
                  quiz.isDraft ? styles.statusDotDraft : styles.statusDotPublished
                }`}
                aria-hidden="true"
              />
              <span>{quiz.isDraft ? 'Чернетка' : 'Опубліковано'}</span>
            </span>
          )}

          {isLikedTab && onUnlike && (
            <button
              type="button"
              className={styles.unlikeBtn}
              onClick={(e) => {
                e.stopPropagation();
                onUnlike(quiz.uuid);
              }}
              title="Прибрати з вподобаних"
              aria-label="Прибрати з вподобаних"
            >
              <HeartIcon size={15} aria-hidden="true" />
            </button>
          )}

          {!isLikedTab && (onEdit || onRequestDelete) && (
            <div
              className={styles.menuContainer}
              ref={menuContainerRef}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.menuTrigger}
                aria-label={`Дії для вікторини ${displayName}`}
                aria-expanded={isMenuOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setIsLinkCopied(false);
                  setIsMenuOpen((prev) => !prev);
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="5" cy="12" r="1.75" />
                  <circle cx="12" cy="12" r="1.75" />
                  <circle cx="19" cy="12" r="1.75" />
                </svg>
              </button>

              {isMenuOpen && (
                <div className={styles.menuPopover} role="menu">
                  {onEdit && (
                    <button
                      type="button"
                      className={styles.menuItem}
                      role="menuitem"
                      onClick={() => {
                        setIsMenuOpen(false);
                        onEdit(quiz.uuid);
                      }}
                    >
                      <EditIcon size={14} aria-hidden="true" />
                      <span>Редагувати</span>
                    </button>
                  )}

                  {!quiz.isDraft && (
                    <button
                      type="button"
                      className={`${styles.menuItem} ${isLinkCopied ? styles.menuItemCopied : ''}`}
                      role="menuitem"
                      onClick={handleCopyLink}
                    >
                      {isLinkCopied ? (
                        <CheckIcon size={14} aria-hidden="true" />
                      ) : (
                        <CopyIcon size={14} aria-hidden="true" />
                      )}
                      <span>{isLinkCopied ? 'Скопійовано' : 'Копіювати посилання'}</span>
                    </button>
                  )}

                  {onRequestDelete && (
                    <>
                      <div className={styles.menuDivider} />
                      <button
                        type="button"
                        className={`${styles.menuItem} ${styles.menuItemDanger}`}
                        role="menuitem"
                        onClick={() => {
                          setIsMenuOpen(false);
                          onRequestDelete(quiz);
                        }}
                      >
                        <BinIcon size={13} aria-hidden="true" />
                        <span>Видалити</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{displayName}</h3>
          <ArrowRightIcon size={15} className={styles.titleArrow} aria-hidden="true" />
        </div>

        {authorName && (
          <p className={styles.authorRow}>
            Автор:{' '}
            {author?.uuid ? (
              <button
                type="button"
                className={styles.authorLink}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/users/${author.uuid}`);
                }}
              >
                {authorName}
              </button>
            ) : (
              <span className={styles.authorName}>{authorName}</span>
            )}
          </p>
        )}

        {quiz.description?.trim() ? (
          <p className={styles.desc}>{quiz.description}</p>
        ) : (
          <p className={styles.descEmpty}>Без опису</p>
        )}

        {visibleKeywords.length > 0 && (
          <div className={styles.tagsRow}>
            {visibleKeywords.map((keyword) => (
              <span key={keyword.id} className={styles.tagPill}>
                #{keyword.name}
              </span>
            ))}
            {remainingKeywordsCount > 0 && (
              <span className={styles.tagMore}>+{remainingKeywordsCount}</span>
            )}
          </div>
        )}

        {/* Hairline Footer */}
        <div className={styles.meta}>
          <div className={styles.statsGroup}>
            <span
              className={`${styles.metaItem} ${questionsCount === 0 ? styles.metaZero : styles.metaCount}`}
              title={pluralizeQuestions(questionsCount, true)}
            >
              <OneAnswerIcon size={14} aria-hidden="true" />
              <span>{questionsCount}</span>
            </span>

            <span
              className={`${styles.metaItem} ${viewsCount === 0 ? styles.metaZero : ''}`}
              title={`Переглядів: ${viewsCount}`}
            >
              <ViewEyeIcon size={14} aria-hidden="true" />
              <span>{viewsCount}</span>
            </span>

            {likesCount > 0 && (
              <span className={styles.metaItem} title={`Вподобань: ${likesCount}`}>
                <HeartIcon size={13} aria-hidden="true" />
                <span>{likesCount}</span>
              </span>
            )}
          </div>

          <span className={`${styles.metaItem} ${styles.metaDate}`} title={fullDateTooltip}>
            {sortBy === 'createdAt' ? (
              <CalendarIcon size={13} aria-hidden="true" />
            ) : (
              <ClockIcon size={13} aria-hidden="true" />
            )}
            <span>{relativeDateLabel}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
