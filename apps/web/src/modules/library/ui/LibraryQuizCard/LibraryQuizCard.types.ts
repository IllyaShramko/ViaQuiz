import type { LibraryQuizItem, LibrarySortBy } from '../../models';

export interface LibraryQuizCardProps {
  quiz: LibraryQuizItem;
  isLikedTab?: boolean;
  sortBy?: LibrarySortBy;
  isDeleting?: boolean;
  onClick: (uuid: string) => void;
  onEdit?: (uuid: string) => void;
  onRequestDelete?: (quiz: LibraryQuizItem) => void;
  onUnlike?: (uuid: string) => void;
}
