import type { QuestionType } from '../../models';
import type { QuestionSettingsProps } from './QuestionSettings.types';
import styles from './QuestionSettings.module.css';

export function QuestionSettings({ question, onUpdate, onSave }: QuestionSettingsProps) {
  return (
    <aside className={styles['question-settings']}>
      <div className={styles['settings-header']}>
        <span className={styles['settings-header-label']}>Параметри</span>
      </div>

      <div className={styles['settings-body']}>
        <div className={styles['settings-group']}>
          <label className={styles['settings-label']} htmlFor="questionType">
            Тип питання
          </label>
          <select
            id="questionType"
            name="questionType"
            className={styles['settings-select']}
            value={question.type}
            onChange={(e) => onUpdate({ type: e.target.value as QuestionType })}
          >
            <option value="ONE_ANSWER">Один варіант</option>
            <option value="MANY_ANSWERS">Кілька варіантів</option>
            <option value="TYPE_ANSWER_V1">Ввід відповіді</option>
            <option value="TYPE_ANSWER_V2">По буквах</option>
          </select>
        </div>

        <div className={styles['settings-group']}>
          <label className={styles['settings-label']} htmlFor="timeLimit">
            Час на відповідь
          </label>
          <select
            id="timeLimit"
            name="timeLimit"
            className={`${styles['settings-select']} ${styles['settings-select-mono']}`}
            value={question.timeLimit}
            onChange={(e) => onUpdate({ timeLimit: Number(e.target.value) })}
          >
            <option value="5000">5 с</option>
            <option value="10000">10 с</option>
            <option value="15000">15 с</option>
            <option value="20000">20 с</option>
            <option value="30000">30 с</option>
            <option value="45000">45 с</option>
            <option value="60000">60 с</option>
            <option value="90000">90 с</option>
            <option value="120000">120 с</option>
          </select>
        </div>

        <div className={styles['settings-group']}>
          <label className={styles['settings-label']} htmlFor="points">
            Бали
          </label>
          <select
            id="points"
            name="points"
            className={`${styles['settings-select']} ${styles['settings-select-mono']}`}
            value={question.points}
            onChange={(e) => onUpdate({ points: Number(e.target.value) })}
          >
            <option value="0">0</option>
            <option value="500">500</option>
            <option value="1000">1000</option>
            <option value="2000">2000</option>
            <option value="3000">3000</option>
            <option value="5000">5000</option>
          </select>
        </div>
      </div>

      {onSave && (
        <div className={styles['settings-footer']}>
          <button
            type="button"
            className={styles['settings-save-btn']}
            onClick={onSave}
          >
            Готово
          </button>
        </div>
      )}
    </aside>
  );
}
