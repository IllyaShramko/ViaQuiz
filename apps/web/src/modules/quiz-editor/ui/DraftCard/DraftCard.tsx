import { useEffect, useRef, useState } from 'react';
import { LogoIcon, pluralizeQuestions } from '../../../../shared';
import {
  ArrowRightLineIcon,
  CalendarLineIcon,
  ClockLineIcon,
  EditLineIcon,
  MoreHorizontalLineIcon,
  PublishLineIcon,
  QuestionCircleLineIcon,
  TrashLineIcon,
} from '../editorIcons';
import { formatDraftFullDate, formatDraftRelativeTime } from '../../utils/formatDraftDate';
import type { DraftCardProps } from './DraftCard.types';
import styles from './DraftCard.module.css';

export function DraftCard({
  draft,
  isDeleting = false,
  isPublishing = false,
  sortBy = 'updatedAt',
  onOpen,
  onDelete,
  onPublish,
}: DraftCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  const questionsCount = draft._count?.questions ?? draft.questions?.length ?? 0;
  const hasQuestions = questionsCount > 0;
  const displayName = draft.name?.trim() || 'Нова вікторина';
  const keywords = draft.keywords || [];
  const visibleKeywords = keywords.slice(0, 3);
  const remainingKeywordsCount = keywords.length - visibleKeywords.length;

  const dateSource = sortBy === 'createdAt' ? draft.createdAt : draft.updatedAt;
  const relativeDateLabel = formatDraftRelativeTime(dateSource);
  const fullDateTooltip =
    sortBy === 'createdAt'
      ? `Створено: ${formatDraftFullDate(draft.createdAt)}`
      : `Оновлено: ${formatDraftFullDate(draft.updatedAt)}`;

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

    const handleKeyDown = (event: KeyboardEvent) => {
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

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(draft.uuid);
    }
  };

  return (
    <article
      className={`${styles.card} ${isMenuOpen ? styles.menuOpen : ''} ${isDeleting ? styles.isDeleting : ''}`}
      onClick={() => onOpen(draft.uuid)}
      role="button"
      tabIndex={0}
      onKeyDown={handleCardKeyDown}
    >
      {/* Cover */}
      <div className={styles.coverSection}>
        <div className={styles.coverMedia}>
          {draft.coverImg ? (
            <>
              <img
                src={draft.coverImg}
                alt={displayName}
                className={styles.coverImage}
              />
              <div className={styles.coverScrim} />
            </>
          ) : (
            <LogoIcon size={32} className={styles.coverFallbackMark} aria-hidden="true" />
          )}
        </div>

        <div className={styles.coverOverlay}>
          <span
            className={`${styles.statusBadge} ${hasQuestions ? styles.statusBadgeReady : ''}`}
          >
            <span
              className={`${styles.statusDot} ${hasQuestions ? styles.statusDotReady : ''}`}
              aria-hidden="true"
            />
            <span>{hasQuestions ? 'У роботі' : 'Порожній'}</span>
          </span>

          <div
            className={styles.menuContainer}
            ref={menuContainerRef}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.menuTrigger}
              aria-label={`Дії для чернетки ${displayName}`}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <MoreHorizontalLineIcon size={16} />
            </button>

            {isMenuOpen && (
              <div className={styles.menuPopover} role="menu">
                <button
                  type="button"
                  className={styles.menuItem}
                  role="menuitem"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpen(draft.uuid);
                  }}
                >
                  <EditLineIcon size={16} />
                  <span>Редагувати</span>
                </button>

                {onPublish && (
                  <button
                    type="button"
                    className={styles.menuItem}
                    role="menuitem"
                    disabled={!hasQuestions || isPublishing}
                    title={
                      !hasQuestions
                        ? 'Додайте щонайменше 1 запитання у редакторі'
                        : 'Перевірити та опублікувати вікторину'
                    }
                    onClick={() => {
                      setIsMenuOpen(false);
                      onPublish(draft);
                    }}
                  >
                    <PublishLineIcon size={16} />
                    <span>{isPublishing ? 'Завантаження' : 'Опублікувати'}</span>
                  </button>
                )}

                <div className={styles.menuDivider} />

                <button
                  type="button"
                  className={`${styles.menuItem} ${styles.menuItemDanger}`}
                  role="menuitem"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onDelete(draft);
                  }}
                >
                  <TrashLineIcon size={16} />
                  <span>Видалити</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h2 className={styles.title}>{displayName}</h2>
          <ArrowRightLineIcon size={16} className={styles.titleArrow} />
        </div>

        {draft.description?.trim() ? (
          <p className={styles.desc}>{draft.description}</p>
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

        <div className={styles.meta}>
          <span
            className={`${styles.metaItem} ${!hasQuestions ? styles.metaZero : styles.metaCount}`}
          >
            <QuestionCircleLineIcon size={16} />
            <span>{pluralizeQuestions(questionsCount, true)}</span>
          </span>

          <span className={`${styles.metaItem} ${styles.metaDate}`} title={fullDateTooltip}>
            {sortBy === 'createdAt' ? (
              <CalendarLineIcon size={16} />
            ) : (
              <ClockLineIcon size={16} />
            )}
            <span>{relativeDateLabel}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
