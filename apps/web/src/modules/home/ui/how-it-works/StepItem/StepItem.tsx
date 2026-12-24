import type { StepItemProps } from './StepItem.types';
import styles from './StepItem.module.css';

export function StepItem({ number, title, description, meta }: StepItemProps) {
  const formattedIndex = String(number).padStart(2, '0');

  return (
    <div className={styles.step}>
      <span className={styles.index}>{formattedIndex}</span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {meta && <div className={styles.meta}>{meta}</div>}
    </div>
  );
}
