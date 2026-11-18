import type {
  SortOrder,
  UserQuizSortBy,
  LikedQuizSortBy,
} from '@viaquiz/shared-types';
import type { QuizDetail, PublicQuizSummary } from '../../home/models';
export type { QuizDetail, PublicQuizSummary, UserQuizSortBy, LikedQuizSortBy };

export type LibraryTab = 'my' | 'liked';
export type LibraryStatusFilter = 'all' | 'published' | 'draft';

export type LibrarySortBy = UserQuizSortBy | LikedQuizSortBy;
export type LibrarySortOrder = SortOrder;

export type LibraryQuizItem = QuizDetail | PublicQuizSummary;

export interface LibraryQueryParams {
  page?: number;
  limit?: number;
  isDraft?: boolean;
  search?: string;
  sortBy?: LibrarySortBy;
  sortOrder?: LibrarySortOrder;
}

export interface MyQuizzesResponse {
  quizzes: QuizDetail[];
  total: number;
}

export interface LikedQuizzesResponse {
  quizzes: PublicQuizSummary[];
  total: number;
}
