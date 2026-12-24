import { Button, Modal, WarningIcon, pluralizeQuestions } from '../../../../shared';
import type { DeleteLibraryQuizModalProps } from './DeleteLibraryQuizModal.types';
import styles from './DeleteLibraryQuizModal.module.css';

export function DeleteLibraryQuizModal({
  quiz,
  isOpen,
  isDeleting = false,
  errorMessage = null,
  onClose,
  onAfterClose,
  onConfirm,
}: DeleteLibraryQuizModalProps) {
  const modalOpen = isOpen ?? Boolean(quiz);
  const displayName = quiz?.name?.trim() || 'Новий квіз';
  const questionsCount = quiz?._count?.questions ?? 0;
  const isDraft = Boolean(quiz?.isDraft);

  return (
    <Modal
      isOpen={modalOpen}
      onClose={onClose}
      onAfterClose={onAfterClose}
      isBusy={isDeleting}
      size="sm"
      title={isDraft ? 'Видалити чернетку' : 'Видалити вікторину'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isDeleting}>
            Скасувати
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              if (quiz) onConfirm(quiz);
            }}
            disabled={isDeleting || !quiz}
          >
            {isDeleting ? 'Видалення...' : 'Видалити'}
          </Button>
        </>
      }
    >
      {quiz && (
        <div className={styles.content}>
          <p className={styles.message}>
            Ви впевнені, що хочете видалити {isDraft ? 'чернетку' : 'вікторину'}{' '}
            <strong>«{displayName}»</strong>? Цю дію неможливо скасувати.
          </p>

          {questionsCount > 0 && (
            <div className={styles.warningBox}>
              <WarningIcon size={16} aria-hidden="true" />
              <span>
                У {isDraft ? 'чернетці' : 'вікторині'} збережено{' '}
                {pluralizeQuestions(questionsCount, true)} — вони будуть видалені безповоротно.
              </span>
            </div>
          )}

          {errorMessage && <p className={styles.error}>{errorMessage}</p>}
        </div>
      )}
    </Modal>
  );
}
