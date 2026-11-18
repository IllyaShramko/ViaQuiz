import type { LibraryQuizItem } from '../../models';

export interface DeleteLibraryQuizModalProps {
  quiz: LibraryQuizItem | null;
  isOpen: boolean;
  isDeleting?: boolean;
  errorMessage?: string | null;
  onClose: () => void;
  onAfterClose?: () => void;
  onConfirm: (quiz: LibraryQuizItem) => void;
}
