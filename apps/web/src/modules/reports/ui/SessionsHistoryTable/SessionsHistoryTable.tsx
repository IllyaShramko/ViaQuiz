import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGetTeacherSessionsQuery } from '../../api';
import { SearchInput } from '../../../../shared';
import type { SessionsHistoryTableProps } from './SessionsHistoryTable.types';
import styles from './SessionsHistoryTable.module.css';

export function SessionsHistoryTable({
  classUuid,
  courseUuid,
  searchPlaceholder = 'Пошук звітів',
}: SessionsHistoryTableProps) {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchQuery(searchInput);
      setPage(1);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchInput]);

  const { data, isLoading, isError } = useGetTeacherSessionsQuery({
    page,
    pageSize: 10,
    search: searchQuery || undefined,
    classUuid,
    courseUuid,
  });

  const handlePrevPage = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);
  const handleNextPage = useCallback(() => {
    if (data && data.total > page * data.pageSize) {
      setPage((p) => p + 1);
    }
  }, [data, page]);

  const formatDate = (isoString: string | null) => {
    if (!isoString) return '—';
    const date = new Date(isoString);
    return date.toLocaleString('uk-UA', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const showCourseOrClassCol = !courseUuid;
  const courseColLabel = classUuid ? 'Курс' : 'Клас / курс';
  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  return (
    <div className={styles.container}>
      <SearchInput
        value={searchInput}
        onChange={setSearchInput}
        placeholder={searchPlaceholder}
        maxWidth={320}
      />

      {isLoading && (
        <div className={styles.stateCard}>Завантаження сесій</div>
      )}

      {isError && (
        <div className={styles.errorBanner} role="alert">
          Не вдалося завантажити звіти сесій
        </div>
      )}

      {!isLoading && !isError && data && (
        <>
          {data.sessions.length === 0 ? (
            <div className={styles.stateCard}>Сесій не знайдено</div>
          ) : (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <colgroup>
                  <col className={styles.colQuizName} />
                  {showCourseOrClassCol && <col className={styles.colCourseOrClass} />}
                  <col className={styles.colParticipants} />
                  <col className={styles.colAvgScore} />
                  <col className={styles.colAvgPercent} />
                  <col className={styles.colDate} />
                </colgroup>
                <thead>
                  <tr>
                    <th>Вікторина</th>
                    {showCourseOrClassCol && <th>{courseColLabel}</th>}
                    <th className={styles.numericHeader}>Учасники</th>
                    <th className={styles.numericHeader}>Сер. бал</th>
                    <th className={styles.numericHeader}>Сер. %</th>
                    <th>Дата</th>
                  </tr>
                </thead>
                <tbody>
                  {data.sessions.map((session) => {
                    const reportPath = `/dashboard/reports/${session.roomUuid}`;
                    return (
                      <tr
                        key={session.roomUuid}
                        className={styles.row}
                        onClick={() => navigate(reportPath)}
                      >
                        <td className={styles.quizNameCell}>
                          <Link
                            to={reportPath}
                            className={styles.quizLink}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {session.quizName}
                          </Link>
                        </td>
                        {showCourseOrClassCol && (
                          <td className={styles.metaCell}>
                            {classUuid
                              ? session.courseName || '—'
                              : session.courseName
                                ? `${session.courseName}${session.groupName ? ` (${session.groupName})` : ''}`
                                : session.groupName
                                  ? `(${session.groupName})`
                                  : '—'}
                          </td>
                        )}
                        <td className={styles.numericCell}>{session.participantsCount}</td>
                        <td className={styles.numericCell}>{session.avgScore.toFixed(1)}</td>
                        <td className={styles.numericCell}>{session.avgPercentage}%</td>
                        <td className={styles.dateCell}>
                          {formatDate(session.endedAt || session.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {data.total > data.pageSize && (
            <div className={styles.pagination}>
              <button
                type="button"
                className={styles.paginationBtn}
                disabled={page === 1}
                onClick={handlePrevPage}
              >
                Назад
              </button>
              <span className={styles.paginationInfo}>
                Сторінка {page} з {totalPages}
              </span>
              <button
                type="button"
                className={styles.paginationBtn}
                disabled={page * data.pageSize >= data.total}
                onClick={handleNextPage}
              >
                Вперед
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
