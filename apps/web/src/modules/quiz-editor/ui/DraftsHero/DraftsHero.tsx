import type { DraftsHeroProps } from './DraftsHero.types';
import styles from './DraftsHero.module.css';

export function DraftsHero({
  title = 'Чернетки',
  subtitle,
  draftsCount,
  maxDrafts = 3,
  rightSlot,
}: DraftsHeroProps) {
  const isFull = typeof draftsCount === 'number' && draftsCount >= maxDrafts;

  const defaultSubtitle = isFull
    ? `Усі ${maxDrafts} слоти зайняті — опублікуйте або видаліть чернетку, щоб створити нову`
    : 'Оберіть чернетку для редагування або створіть нову';

  return (
    <div className={styles.header}>
      <div className={styles.headingGroup}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle || defaultSubtitle}</p>
      </div>

      {rightSlot && <div className={styles.rightSlot}>{rightSlot}</div>}
    </div>
  );
}
