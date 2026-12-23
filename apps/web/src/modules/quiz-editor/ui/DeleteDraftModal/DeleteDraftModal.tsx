import { Button, Modal, pluralizeQuestions } from '../../../../shared';
import { WarningLineIcon } from '../editorIcons';
import type { DeleteDraftModalProps } from './DeleteDraftModal.types';
import styles from './DeleteDraftModal.module.css';

export function DeleteDraftModal({
  draft,
  isOpen,
  isDeleting = false,
  errorMessage = null,
  onClose,
  onAfterClose,
  onConfirm,
}: DeleteDraftModalProps) {
  const modalOpen = isOpen ?? Boolean(draft);
  const displayName = draft?.name?.trim() || 'Нова вікторина';
  const questionsCount = draft?._count?.questions ?? draft?.questions?.length ?? 0;

  return (
    <Modal
      isOpen={modalOpen}
      onClose={onClose}
      onAfterClose={onAfterClose}
      isBusy={isDeleting}
      size="sm"
      title="Видалити чернетку"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isDeleting}>
            Скасувати
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              if (draft) onConfirm(draft);
            }}
            disabled={isDeleting || !draft}
          >
            {isDeleting ? 'Видалення' : 'Видалити'}
          </Button>
        </>
      }
    >
      {draft && (
        <div className={styles.content}>
          <p className={styles.message}>
            Видалити чернетку <strong>«{displayName}»</strong>? Цю дію неможливо скасувати
          </p>

          {questionsCount > 0 && (
            <div className={styles.warningBox}>
              <WarningLineIcon size={16} />
              <span>
                Збережено {pluralizeQuestions(questionsCount, true)} — вони будуть видалені безповоротно
              </span>
            </div>
          )}

          {errorMessage && <p className={styles.error}>{errorMessage}</p>}
        </div>
      )}
    </Modal>
  );
}
