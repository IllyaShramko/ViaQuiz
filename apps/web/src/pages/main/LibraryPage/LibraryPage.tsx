import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DeleteLibraryQuizModal,
  LibraryGrid,
  LibraryTabs,
  LibraryToolbar,
  useDeleteLibraryQuizMutation,
  useGetLikedLibraryQuizzesQuery,
  useGetMyLibraryQuizzesQuery,
  useToggleLibraryLikeMutation,
  type LibraryQuizItem,
  type LibrarySortBy,
  type LibrarySortOrder,
  type LibraryStatusFilter,
  type LibraryTab,
} from '../../../modules/library';
import { TeacherPagination } from '../../../modules/dashboard';
import { useTeacherHeader } from '../../../shared';
import styles from './LibraryPage.module.css';

const ITEMS_PER_PAGE = 12;

export function LibraryPage() {
  useTeacherHeader({ title: 'Бібліотека' });
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<LibraryTab>('my');
  const [statusFilter, setStatusFilter] = useState<LibraryStatusFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState<LibrarySortBy>('updatedAt');
  const [sortOrder, setSortOrder] = useState<LibrarySortOrder>('desc');
  const [page, setPage] = useState(1);

  const [quizToDelete, setQuizToDelete] = useState<LibraryQuizItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [searchTerm]);

  const handleTabChange = (tab: LibraryTab) => {
    setActiveTab(tab);
    setPage(1);
    setSearchTerm('');
    setDebouncedSearch('');
    setStatusFilter('all');
    setSortBy((prev) => {
      if (tab === 'liked' && prev === 'updatedAt') return 'likedAt';
      if (tab === 'my' && prev === 'likedAt') return 'updatedAt';
      return prev;
    });
  };

  const handleStatusFilterChange = (filter: LibraryStatusFilter) => {
    setStatusFilter(filter);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setDebouncedSearch('');
    setPage(1);
  };

  const handleSortByChange = (newSortBy: LibrarySortBy) => {
    setSortBy(newSortBy);
    setSortOrder(newSortBy === 'name' ? 'asc' : 'desc');
    setPage(1);
  };

  const handleToggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    setPage(1);
  };

  const isDraftFilter =
    statusFilter === 'draft' ? true : statusFilter === 'published' ? false : undefined;
  const mySortBy = sortBy === 'likedAt' ? 'updatedAt' : sortBy;
  const likedSortBy = sortBy === 'updatedAt' ? 'likedAt' : sortBy;

  const myQuery = useGetMyLibraryQuizzesQuery(
    {
      isDraft: isDraftFilter,
      search: debouncedSearch || undefined,
      page,
      limit: ITEMS_PER_PAGE,
      sortBy: mySortBy,
      sortOrder,
    },
    { skip: activeTab !== 'my' },
  );

  const likedQuery = useGetLikedLibraryQuizzesQuery(
    {
      search: debouncedSearch || undefined,
      page,
      limit: ITEMS_PER_PAGE,
      sortBy: likedSortBy,
      sortOrder,
    },
    { skip: activeTab !== 'liked' },
  );

  // Background counts keep tab badge totals accurate when searching or filtering by status
  const myCountQuery = useGetMyLibraryQuizzesQuery({ limit: 1 });
  const likedCountQuery = useGetLikedLibraryQuizzesQuery({ limit: 1 });

  const [deleteQuiz, { isLoading: isDeleting }] = useDeleteLibraryQuizMutation();
  const [toggleLike] = useToggleLibraryLikeMutation();

  const myTotal =
    myCountQuery.data?.total ??
    (!debouncedSearch && statusFilter === 'all' ? myQuery.data?.total : undefined) ??
    0;
  const likedTotal =
    likedCountQuery.data?.total ?? (!debouncedSearch ? likedQuery.data?.total : undefined) ?? 0;

  const currentQuery = activeTab === 'my' ? myQuery : likedQuery;
  const quizzes = currentQuery.data?.quizzes || [];
  const currentTotal = currentQuery.data?.total || 0;
  const totalPages = Math.ceil(currentTotal / ITEMS_PER_PAGE);

  const isDebouncing = searchTerm !== debouncedSearch;
  const isLoading = currentQuery.isLoading || currentQuery.isFetching || isDebouncing;

  const handleCardClick = (uuid: string) => {
    const quiz = quizzes.find((item) => item.uuid === uuid);
    if (quiz && 'isDraft' in quiz && quiz.isDraft) {
      navigate(`/quiz/${uuid}/edit`);
    } else {
      navigate(`/quiz/${uuid}`);
    }
  };

  const handleEdit = (uuid: string) => {
    navigate(`/quiz/${uuid}/edit`);
  };

  const handleRequestDelete = (quiz: LibraryQuizItem) => {
    setDeleteError(null);
    setQuizToDelete(quiz);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async (quiz: LibraryQuizItem) => {
    setDeleteError(null);
    try {
      setDeletingId(quiz.id);
      await deleteQuiz(quiz.id).unwrap();
      setIsDeleteModalOpen(false);
      if (quizzes.length === 1 && page > 1) {
        setPage((prev) => Math.max(1, prev - 1));
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string } };
      setDeleteError(
        apiErr?.data?.message || 'Не вдалося видалити вікторину. Спробуйте пізніше.',
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleUnlike = async (uuid: string) => {
    try {
      await toggleLike(uuid).unwrap();
      if (quizzes.length === 1 && page > 1) {
        setPage((prev) => Math.max(1, prev - 1));
      }
    } catch (err) {
      console.error('Failed to toggle like:', err);
    }
  };

  return (
    <div className={styles.container}>
      <LibraryTabs
        activeTab={activeTab}
        onTabChange={handleTabChange}
        myTotal={myTotal}
        likedTotal={likedTotal}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
      />

      <LibraryToolbar
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onClearSearch={handleClearSearch}
        sortBy={sortBy}
        onSortByChange={handleSortByChange}
        sortOrder={sortOrder}
        onToggleSortOrder={handleToggleSortOrder}
        isLikedTab={activeTab === 'liked'}
      />

      <LibraryGrid
        quizzes={quizzes}
        isLoading={isLoading}
        isError={currentQuery.isError}
        isLikedTab={activeTab === 'liked'}
        hasSearch={Boolean(debouncedSearch)}
        statusFilter={statusFilter}
        sortBy={activeTab === 'liked' ? likedSortBy : mySortBy}
        deletingId={deletingId}
        onCardClick={handleCardClick}
        onEdit={handleEdit}
        onRequestDelete={handleRequestDelete}
        onUnlike={handleUnlike}
        onResetSearch={handleClearSearch}
        onResetStatusFilter={() => handleStatusFilterChange('all')}
        onCreateQuiz={() => navigate('/quiz/drafts')}
        onExplore={() => navigate('/dashboard')}
        onRetry={currentQuery.refetch}
      />

      <TeacherPagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      <DeleteLibraryQuizModal
        quiz={quizToDelete}
        isOpen={isDeleteModalOpen}
        isDeleting={isDeleting}
        errorMessage={deleteError}
        onClose={() => {
          if (!isDeleting) {
            setIsDeleteModalOpen(false);
          }
        }}
        onAfterClose={() => {
          setQuizToDelete(null);
          setDeleteError(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
