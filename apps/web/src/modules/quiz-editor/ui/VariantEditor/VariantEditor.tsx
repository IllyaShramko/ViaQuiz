import { useEffect } from 'react';
import { MAX_QUESTION_VARIANTS, MIN_QUESTION_VARIANTS } from '@viaquiz/shared-types';
import { CheckLineIcon, CloseLineIcon, PlusLineIcon } from '../editorIcons';
import type { VariantEditorProps } from './VariantEditor.types';
import styles from './VariantEditor.module.css';

// Matches the live gameplay answer tile palette in game-session
const COLORS = ['#2b69dc', '#c66d0d', '#21964b', '#d02866', '#7e3de0', '#148ba6'];
const OPTION_KEYS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function VariantEditor({ variants, questionType, onChange }: VariantEditorProps) {
  // Ensure we have at least 4 empty variants for new questions
  useEffect(() => {
    if (variants.length === 0) {
      onChange(
        Array.from({ length: 4 }).map((_, i) => ({
          text: '',
          type: 'TEXT',
          isCorrect: false,
          order: i,
        })),
      );
    }
  }, [variants.length, onChange]);

  if (variants.length === 0) return null;

  const handleUpdateText = (index: number, text: string) => {
    const newVariants = variants.map((v, i) => (i === index ? { ...v, text } : v));
    onChange(newVariants);
  };

  const handleToggleCorrect = (index: number) => {
    if (questionType === 'ONE_ANSWER') {
      const newVariants = variants.map((v, i) => ({
        ...v,
        isCorrect: i === index,
      }));
      onChange(newVariants);
    } else {
      const newVariants = variants.map((v, i) =>
        i === index ? { ...v, isCorrect: !v.isCorrect } : v,
      );
      onChange(newVariants);
    }
  };

  const handleDelete = (index: number) => {
    if (variants.length <= MIN_QUESTION_VARIANTS) return;
    const newVariants = variants.filter((_, i) => i !== index);
    onChange(newVariants);
  };

  const handleAdd = () => {
    if (variants.length >= MAX_QUESTION_VARIANTS) return;
    onChange([
      ...variants,
      {
        text: '',
        type: 'TEXT',
        isCorrect: false,
        order: variants.length,
      },
    ]);
  };

  return (
    <div className={styles['variant-editor']}>
      <div className={styles['variant-header']}>
        <span className={styles['variant-header-title']}>Варіанти відповідей</span>
        <span className={styles['variant-header-hint']}>
          {questionType === 'ONE_ANSWER'
            ? 'Оберіть одну правильну'
            : 'Оберіть одну або кілька правильних'}
        </span>
      </div>

      <div className={styles['variant-grid']}>
        {variants.map((variant, index) => {
          const isCorrect = variant.isCorrect;
          const color = COLORS[index % COLORS.length];
          const optionKey = OPTION_KEYS[index] ?? String(index + 1);

          return (
            <div
              key={index}
              className={`${styles['variant-card']} ${isCorrect ? styles['is-correct'] : ''}`}
              style={{ '--variant-color': color } as React.CSSProperties}
            >
              <div className={styles['variant-color-stripe']} aria-hidden="true" />
              <span className={styles['variant-keycap']} aria-hidden="true">
                {optionKey}
              </span>
              <input
                type="text"
                className={styles['variant-input']}
                placeholder={`Варіант ${optionKey}`}
                aria-label={`Варіант відповіді ${optionKey}`}
                value={variant.text || ''}
                onChange={(e) => handleUpdateText(index, e.target.value)}
              />
              <div className={styles['variant-actions']}>
                <button
                  type="button"
                  className={styles['variant-correct-toggle']}
                  onClick={() => handleToggleCorrect(index)}
                  aria-pressed={isCorrect}
                  title={
                    isCorrect
                      ? 'Правильна відповідь (натисніть, щоб зняти)'
                      : 'Позначити як правильну'
                  }
                  aria-label={
                    isCorrect
                      ? `Зняти позначку правильної відповіді для варіанта ${optionKey}`
                      : `Позначити варіант ${optionKey} як правильний`
                  }
                >
                  <span
                    className={`${questionType === 'ONE_ANSWER' ? styles['radio-indicator'] : styles['checkbox-indicator']} ${isCorrect ? styles['active'] : ''}`}
                  >
                    {isCorrect && <CheckLineIcon size={14} className={styles['indicator-check']} />}
                  </span>
                </button>
                {variants.length > MIN_QUESTION_VARIANTS && (
                  <button
                    type="button"
                    className={styles['variant-delete-btn']}
                    onClick={() => handleDelete(index)}
                    title="Видалити варіант"
                    aria-label={`Видалити варіант ${optionKey}`}
                  >
                    <CloseLineIcon size={14} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {variants.length < MAX_QUESTION_VARIANTS && (
        <button type="button" className={styles['variant-add-btn']} onClick={handleAdd}>
          <PlusLineIcon size={16} />
          <span>Додати варіант</span>
        </button>
      )}
    </div>
  );
}
