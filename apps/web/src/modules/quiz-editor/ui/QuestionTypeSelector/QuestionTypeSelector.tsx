import type { ReactNode } from 'react';
import type { QuestionType } from '../../models';
import type { QuestionTypeSelectorProps } from './QuestionTypeSelector.types';
import {
  MultiChoiceLineIcon,
  SingleChoiceLineIcon,
  TypeLettersLineIcon,
  TypeWordLineIcon,
} from '../editorIcons';
import styles from './QuestionTypeSelector.module.css';

const types: {
  type: QuestionType;
  code: string;
  icon: ReactNode;
  title: string;
  description: string;
}[] = [
  {
    type: 'ONE_ANSWER',
    code: '01',
    icon: <SingleChoiceLineIcon size={16} />,
    title: 'Один варіант',
    description: 'Учасник обирає одну правильну відповідь',
  },
  {
    type: 'MANY_ANSWERS',
    code: '02',
    icon: <MultiChoiceLineIcon size={16} />,
    title: 'Кілька варіантів',
    description: 'Учасник обирає одну або кілька правильних відповідей',
  },
  {
    type: 'TYPE_ANSWER_V1',
    code: '03',
    icon: <TypeWordLineIcon size={16} />,
    title: 'Ввід відповіді',
    description: 'Учасник вписує відповідь текстом',
  },
  {
    type: 'TYPE_ANSWER_V2',
    code: '04',
    icon: <TypeLettersLineIcon size={16} />,
    title: 'По буквах',
    description: 'Учасник заповнює слово або фразу по клітинках',
  },
];

export function QuestionTypeSelector({ onSelect }: QuestionTypeSelectorProps) {
  return (
    <div className={styles['question-type-selector-container']}>
      <div className={styles['question-type-selector-header']}>
        <h2 className={styles['question-type-selector-title']}>Оберіть тип питання</h2>
        <p className={styles['question-type-selector-subtitle']}>
          Тип завжди можна змінити у параметрах питання
        </p>
      </div>

      <div className={styles['question-type-selector-grid']}>
        {types.map(({ type, code, icon, title, description }) => (
          <button
            key={type}
            className={styles['question-type-card']}
            onClick={() => onSelect(type)}
            type="button"
          >
            <div className={styles['question-type-card-top']}>
              <span className={styles['question-type-icon']}>{icon}</span>
              <span className={styles['question-type-code']}>{code}</span>
            </div>
            <div className={styles['question-type-copy']}>
              <span className={styles['question-type-card-title']}>{title}</span>
              <span className={styles['question-type-card-desc']}>{description}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
