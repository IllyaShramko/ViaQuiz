import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  useGetPublishedQuizzesQuery,
  TeacherHeroSearch,
  TeacherQuizzesHeader,
  TeacherQuizzesGrid,
  TeacherPagination,
} from '../../../modules/dashboard';
import { useTeacherHeader } from '../../../shared';
import styles from './TeacherMainPage.module.css';

export function TeacherMainPage() {
  useTeacherHeader({ title: 'Головна' });
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const limit = 12;

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading, isFetching, isError, refetch } = useGetPublishedQuizzesQuery({
    search: debouncedSearch || undefined,
    page,
    limit,
  });

  const isDebouncing = searchTerm !== debouncedSearch;
  const isGridLoading = isLoading || isFetching || isDebouncing;

  const quizzes = data?.quizzes || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const handleCardClick = (uuid: string) => {
    navigate(`/quiz/${uuid}`);
  };

  return (
    <div className={styles['teacher-main-page']}>
      <TeacherHeroSearch
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onClear={() => setSearchTerm('')}
      />

      <section className={styles['teacher-catalog-section']}>
        <TeacherQuizzesHeader total={total} />

        <TeacherQuizzesGrid
          quizzes={quizzes}
          isLoading={isGridLoading}
          isError={isError}
          onCardClick={handleCardClick}
          onRetry={refetch}
        />
      </section>

      <TeacherPagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
