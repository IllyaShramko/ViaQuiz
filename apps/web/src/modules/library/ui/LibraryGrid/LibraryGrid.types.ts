import type { LibraryQuizItem, LibrarySortBy, LibraryStatusFilter } from '../../models';

export interface LibraryGridProps {
  quizzes: LibraryQuizItem[];
  isLoading: boolean;
  isError: boolean;
  isLikedTab?: boolean;
  hasSearch?: boolean;
  statusFilter?: LibraryStatusFilter;
  sortBy?: LibrarySortBy;
  deletingId?: number | null;
  onCardClick: (uuid: string) => void;
  onEdit?: (uuid: string) => void;
  onRequestDelete?: (quiz: LibraryQuizItem) => void;
  onUnlike?: (uuid: string) => void;
  onResetSearch?: () => void;
  onResetStatusFilter?: () => void;
  onCreateQuiz?: () => void;
  onExplore?: () => void;
  onRetry?: () => void;
}
