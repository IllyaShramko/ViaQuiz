import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGetStudentDashboardQuery } from '../../../modules/students';
import { ArrowRightIcon, pluralizeUk } from '../../../shared';
import styles from './StudentDashboardPage.module.css';

function getGradeToneClass(grade: number): string {
  if (grade >= 10) return styles.gradeHigh;
  if (grade >= 7) return styles.gradeSufficient;
  if (grade >= 4) return styles.gradeMedium;
  return styles.gradeInitial;
}

export function StudentDashboardPage() {
  const navigate = useNavigate();
  const { data, isLoading, error } = useGetStudentDashboardQuery();
  const [joinCode, setJoinCode] = useState('');
  const [joinError, setJoinError] = useState<string | null>(null);

  const handleCodeChange = (rawValue: string) => {
    const digitsOnly = rawValue.replace(/\D/g, '').slice(0, 6);
    setJoinCode(digitsOnly);
    if (joinError) {
      setJoinError(null);
    }
  };

  const handleQuickJoin = (event: FormEvent) => {
    event.preventDefault();
    if (joinCode.length === 0) {
      navigate('/join');
      return;
    }
    if (joinCode.length < 6) {
      setJoinError('Введіть 6 цифр коду');
      return;
    }
    navigate(`/join?code=${joinCode}`);
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingState}>Завантаження кабінету учня...</div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className={styles.container}>
        <div className={styles.errorBanner}>
          Не вдалося завантажити дані учня. Спробуйте оновити сторінку або повторити вхід.
        </div>
      </div>
    );
  }

  const { student, stats, recentResults, courses } = data;
  const hasTests = stats.totalQuizzesPassed > 0;
  const coursesWord = pluralizeUk(stats.coursesCount, [
    'активний курс',
    'активні курси',
    'активних курсів',
  ]);

  return (
    <div className={styles.container}>
      {/* Compact Context & Quick Join Bar */}
      <section className={styles.contextBar} aria-label="Привітання та вхід до гри">
        <div className={styles.contextInfo}>
          <h2 className={styles.greeting}>Привіт, {student.firstName}</h2>
          <p className={styles.meta}>
            <span>
              Клас: <strong className={styles.metaValue}>{student.classroomName}</strong>
            </span>
            <span className={styles.metaDot} aria-hidden="true">·</span>
            <span>
              Вчитель: <strong className={styles.metaValue}>{student.teacherName}</strong>
            </span>
          </p>
        </div>

        <div className={styles.joinBox}>
          <form className={styles.joinForm} onSubmit={handleQuickJoin} noValidate>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={joinCode}
              onChange={(e) => handleCodeChange(e.target.value)}
              placeholder="6-значний код"
              aria-label="6-значний код кімнати"
              className={`${styles.codeInput} ${joinError ? styles.codeInputInvalid : ''}`}
            />
            <button type="submit" className={styles.joinBtn}>
              Приєднатися
            </button>
          </form>
          {joinError && <span className={styles.joinError}>{joinError}</span>}
        </div>
      </section>

      {/* KPI Metrics Grid */}
      <section className={styles.metricsGrid} aria-label="Ключові показники">
        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>Пройдено тестів</span>
          <span className={styles.metricValue}>{stats.totalQuizzesPassed}</span>
          <span className={styles.metricSub}>за весь час</span>
        </div>

        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>Середній бал</span>
          <span className={styles.metricValue}>
            {hasTests ? `${stats.averageGrade} / 12` : '—'}
          </span>
          <span className={styles.metricSub}>за 12-бальною шкалою</span>
        </div>

        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>Точність відповідей</span>
          <span className={styles.metricValue}>
            {hasTests ? `${stats.accuracyPercentage}%` : '—'}
          </span>
          <span className={styles.metricSub}>середній результат</span>
        </div>

        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>Мої курси</span>
          <span className={styles.metricValue}>{stats.coursesCount}</span>
          <span className={styles.metricSub}>{coursesWord}</span>
        </div>
      </section>

      {/* Recent Results Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Останні результати тестувань</h3>
          <div className={styles.sectionLinks}>
            <Link to="/student/performance" className={styles.sectionLink}>
              Аналітика
            </Link>
            <Link to="/student/history" className={styles.sectionLink}>
              <span>Вся історія</span>
              <ArrowRightIcon size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {recentResults.length === 0 ? (
          <div className={styles.emptyCard}>
            <p className={styles.emptyTitle}>Ви ще не проходили жодного тесту</p>
            <p className={styles.emptyDescription}>
              Коли вчитель запустить сесію тестування, введіть 6-значний код вище.
            </p>
          </div>
        ) : (
          <div className={styles.tableCard}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Тест</th>
                    <th>Курс</th>
                    <th>Дата</th>
                    <th className={styles.numericHeader}>Точність</th>
                    <th className={styles.numericHeader}>Оцінка</th>
                    <th aria-label="Деталі" />
                  </tr>
                </thead>
                <tbody>
                  {recentResults.map((item) => {
                    const targetUuid = item.resultUuid || item.uuid;
                    const reportPath = `/student/results/${targetUuid}`;
                    const reportState = { backTo: '/student/dashboard' };

                    return (
                      <tr
                        key={item.uuid}
                        className={styles.tableRow}
                        onClick={() => navigate(reportPath, { state: reportState })}
                      >
                        <td>
                          <Link
                            to={reportPath}
                            state={reportState}
                            className={styles.quizLink}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {item.quizTitle}
                          </Link>
                        </td>
                        <td>{item.courseName}</td>
                        <td className={styles.dateCell}>
                          {item.date}, {item.joinTime}
                        </td>
                        <td className={styles.numericCell}>
                          <span className={styles.accuracyDetail}>
                            {item.correctAnswersCount} / {item.totalQuestionsCount}
                          </span>
                          <span className={styles.accuracyPercent}>
                            {item.accuracyPercentage}%
                          </span>
                        </td>
                        <td className={styles.numericCell}>
                          <span className={`${styles.gradeValue} ${getGradeToneClass(item.grade)}`}>
                            {item.grade} / 12
                          </span>
                        </td>
                        <td className={styles.arrowCell}>
                          <ArrowRightIcon size={15} aria-hidden="true" />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* My Courses Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Мої предмети та курси</h3>
          <Link to="/student/courses" className={styles.sectionLink}>
            <span>Усі курси</span>
            <ArrowRightIcon size={14} aria-hidden="true" />
          </Link>
        </div>

        {courses.length === 0 ? (
          <div className={styles.emptyCard}>
            <p className={styles.emptyTitle}>Курсів поки немає</p>
            <p className={styles.emptyDescription}>
              Ви ще не записані до окремих курсів вашого класу.
            </p>
          </div>
        ) : (
          <div className={styles.coursesGrid}>
            {courses.map((course) => {
              const sessionsWord = pluralizeUk(course.roomsCount, [
                'сесія тестування',
                'сесії тестування',
                'сесій тестування',
              ]);

              return (
                <Link
                  key={course.uuid}
                  to={`/student/performance?course=${course.uuid}`}
                  className={styles.courseCard}
                >
                  <div className={styles.courseHeader}>
                    <h4 className={styles.courseName}>{course.name}</h4>
                    <ArrowRightIcon size={16} className={styles.courseArrow} aria-hidden="true" />
                  </div>
                  <p className={styles.courseMeta}>
                    {course.roomsCount} {sessionsWord}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
