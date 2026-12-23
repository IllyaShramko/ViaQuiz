import { ArrowLeftLineIcon } from '../editorIcons';
import type { DraftsTopbarProps } from './DraftsTopbar.types';
import styles from './DraftsTopbar.module.css';

export function DraftsTopbar({
  draftsCount,
  maxDrafts,
  onBack,
  title = 'Конструктор',
  backText = 'До панелі',
}: DraftsTopbarProps) {
  const isFull = draftsCount >= maxDrafts;

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <button
          type="button"
          className={styles.backButton}
          onClick={onBack}
        >
          <ArrowLeftLineIcon size={16} />
          <span>{backText}</span>
        </button>

        <span className={styles.divider} aria-hidden="true" />
        <span className={styles.sectionTitle}>{title}</span>
      </div>

      <div className={styles.right}>
        <div
          className={`${styles.slotMeter} ${isFull ? styles.isFull : ''}`}
          aria-label={`Чернетки: ${draftsCount} з ${maxDrafts}`}
        >
          <span className={styles.slotLabel}>Чернетки</span>
          <span className={styles.slotTrack} aria-hidden="true">
            {Array.from({ length: maxDrafts }, (_, idx) => (
              <span
                key={idx}
                className={`${styles.slotPip} ${idx < draftsCount ? styles.slotPipFilled : ''}`}
              />
            ))}
          </span>
          <span className={styles.slotRatio}>
            <span className={styles.slotCount}>{draftsCount}</span> / {maxDrafts}
          </span>
        </div>
      </div>
    </header>
  );
}
