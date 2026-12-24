import type { LibraryStatusFilter } from '../../models';

export interface LibraryEmptyStateProps {
  isLikedTab?: boolean;
  hasSearch?: boolean;
  statusFilter?: LibraryStatusFilter;
  onResetSearch?: () => void;
  onResetStatusFilter?: () => void;
  onCreateQuiz?: () => void;
  onExplore?: () => void;
}
