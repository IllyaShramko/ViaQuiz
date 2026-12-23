import {
  ArrowLeftLineIcon,
  CheckLineIcon,
  PublishLineIcon,
  WarningLineIcon,
} from '../editorIcons';
import type { EditorHeaderProps } from './EditorHeader.types';
import styles from './EditorHeader.module.css';

export function EditorHeader({
  quizName,
  saveStatus,
  onNameChange,
  onPublish,
  onBack,
  isPublishing,
  isDraft,
  hasQuestions,
}: EditorHeaderProps) {
  const renderSaveStatus = () => {
    switch (saveStatus) {
      case 'saving':
        return <span className={`${styles['save-status']} ${styles['saving']}`}>Збереження</span>;
      case 'saved':
        return (
          <span className={`${styles['save-status']} ${styles['saved']}`}>
            <CheckLineIcon size={16} />
            <span>Збережено</span>
          </span>
        );
      case 'error':
        return (
          <span className={`${styles['save-status']} ${styles['error']}`}>
            <WarningLineIcon size={16} />
            <span>Помилка збереження</span>
          </span>
        );
      default:
        return null;
    }
  };

  const isButtonDisabled = !isDraft || isPublishing || !hasQuestions;

  return (
    <header className={styles['editor-header']}>
      <div className={styles['editor-header-left']}>
        <button type="button" className={styles['editor-back-btn']} onClick={onBack}>
          <ArrowLeftLineIcon size={16} />
          <span>Чернетки</span>
        </button>

        <span className={styles['editor-divider']} aria-hidden="true" />

        <input
          type="text"
          className={styles['editor-quiz-name-input']}
          value={quizName}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Назва вікторини"
          aria-label="Назва вікторини"
        />
      </div>

      <div className={styles['editor-header-right']}>
        {renderSaveStatus()}

        <button
          type="button"
          className={styles['editor-publish-btn']}
          onClick={onPublish}
          disabled={isButtonDisabled}
          title={
            !hasQuestions
              ? 'Додайте хоча б одне питання для публікації'
              : !isDraft
                ? 'Вікторину уже опубліковано'
                : 'Опублікувати вікторину'
          }
        >
          <PublishLineIcon size={16} />
          <span>{isPublishing ? 'Публікація' : isDraft ? 'Опублікувати' : 'Опубліковано'}</span>
        </button>
      </div>
    </header>
  );
}
