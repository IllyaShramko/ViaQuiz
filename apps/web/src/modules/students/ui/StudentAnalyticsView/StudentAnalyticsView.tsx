import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRightLineIcon,
  StudentGradeDistributionChart,
  StudentProgressChart,
} from '../../../classes';
import { pluralizeUk } from '../../../../shared';
import type { StudentAnalyticsViewProps } from './StudentAnalyticsView.types';
import styles from './StudentAnalyticsView.module.css';

function formatDisplayDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-');
  if (!year || !month || !day) return dateStr;
  return `${day}.${month}.${year}`;
}

function getGradeToneClass(grade: number): string {
  if (grade >= 10) return styles.gradeHigh;
  if (grade >= 7) return styles.gradeSufficient;
  if (grade >= 4) return styles.gradeMedium;
  return styles.gradeInitial;
}

export function StudentAnalyticsView({
  data,
  isLoading,
  isFetching = false,
  isError = false,
  preset,
  customFrom,
  customTo,
  appliedRange,
  isCustomInvalid,
  onSelectPreset,
  onCustomFromChange,
  onCustomToChange,
  onApplyCustom,
  selectedCourseUuid,
  onSelectCourse,
  backToPath,
  progressTitle = 'Динаміка оцінок',
  distributionTitle = 'Розподіл за рівнями',
}: StudentAnalyticsViewProps) {
  const navigate = useNavigate();

  const activeRangeLabel = useMemo(() => {
    if (!appliedRange.from && !appliedRange.to) {
      return 'За весь час';
    }
    if (appliedRange.from && appliedRange.to) {
      return `${formatDisplayDate(appliedRange.from)} — ${formatDisplayDate(appliedRange.to)}`;
    }
    if (appliedRange.from) {
      return `З ${formatDisplayDate(appliedRange.from)}`;
    }
    return `До ${formatDisplayDate(appliedRange.to!)}`;
  }, [appliedRange]);

  // Merge enrolled courses and courses present in test history into a deduplicated dropdown list
  const courseOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const course of data?.student.courses || []) {
      map.set(course.uuid, course.name);
    }
    for (const item of data?.courseBreakdown || []) {
      if (item.courseUuid) {
        map.set(item.courseUuid, item.courseName);
      }
    }
    return Array.from(map.entries())
      .map(([uuid, name]) => ({ uuid, name }))
      .sort((a, b) => a.name.localeCompare(b.name, 'uk'));
  }, [data?.student.courses, data?.courseBreakdown]);

  const hasTestsWithoutCourse = useMemo(
    () =>
      Boolean(
        data?.courseBreakdown.some((item) => item.courseUuid === null) ||
          selectedCourseUuid === 'none',
      ),
    [data?.courseBreakdown, selectedCourseUuid],
  );

  const stats = data?.stats;
  const charts = data?.charts;
  const courseBreakdown = data?.courseBreakdown || [];
  const history = data?.history || [];
  const hasTests = (stats?.totalTests ?? 0) > 0;

  const selectedCourseLabel = useMemo(() => {
    if (!selectedCourseUuid) return activeRangeLabel;
    if (selectedCourseUuid === 'none') return 'Без курсу';
    const match = courseOptions.find((c) => c.uuid === selectedCourseUuid);
    return match?.name || activeRangeLabel;
  }, [selectedCourseUuid, courseOptions, activeRangeLabel]);

  const renderTrendBadge = (trend: number | null | undefined) => {
    if (trend === null || trend === undefined) return null;
    if (trend > 0) {
      return (
        <span className={`${styles.trendBadge} ${styles.trendPositive}`}>
          +{trend}
        </span>
      );
    }
    if (trend < 0) {
      return (
        <span className={`${styles.trendBadge} ${styles.trendNegative}`}>
          {trend}
        </span>
      );
    }
    return (
      <span className={`${styles.trendBadge} ${styles.trendNeutral}`}>
        0.0
      </span>
    );
  };

  return (
    <div className={styles.wrapper}>
      {/* Filters Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.periodControls}>
          <div
            className={styles.presetGroup}
            role="group"
            aria-label="Період аналітики"
          >
            <button
              type="button"
              className={`${styles.presetBtn} ${preset === '7d' ? styles.isActive : ''}`}
              onClick={() => onSelectPreset('7d')}
            >
              7 днів
            </button>
            <button
              type="button"
              className={`${styles.presetBtn} ${preset === '30d' ? styles.isActive : ''}`}
              onClick={() => onSelectPreset('30d')}
            >
              30 днів
            </button>
            <button
              type="button"
              className={`${styles.presetBtn} ${preset === 'all' ? styles.isActive : ''}`}
              onClick={() => onSelectPreset('all')}
            >
              Весь час
            </button>
            <button
              type="button"
              className={`${styles.presetBtn} ${preset === 'custom' ? styles.isActive : ''}`}
              onClick={() => onSelectPreset('custom')}
            >
              Свій період
            </button>
          </div>

          {preset === 'custom' ? (
            <form className={styles.customForm} onSubmit={onApplyCustom}>
              <input
                type="date"
                className={styles.dateInput}
                value={customFrom}
                onChange={(e) => onCustomFromChange(e.target.value)}
                aria-label="Початкова дата"
              />
              <span className={styles.dateSeparator}>—</span>
              <input
                type="date"
                className={styles.dateInput}
                value={customTo}
                onChange={(e) => onCustomToChange(e.target.value)}
                aria-label="Кінцева дата"
              />
              <button
                type="submit"
                className={styles.applyBtn}
                disabled={isCustomInvalid || isFetching}
                title={
                  isCustomInvalid
                    ? 'Початкова дата не може бути пізнішою за кінцеву'
                    : 'Застосувати обраний період'
                }
              >
                Застосувати
              </button>
            </form>
          ) : (
            <span className={styles.rangeLabel}>{activeRangeLabel}</span>
          )}
        </div>

        <div className={styles.courseFilter}>
          <select
            className={styles.courseSelect}
            value={selectedCourseUuid}
            onChange={(e) => onSelectCourse(e.target.value)}
            aria-label="Фільтр за курсом"
          >
            <option value="">Всі курси</option>
            {courseOptions.map((course) => (
              <option key={course.uuid} value={course.uuid}>
                {course.name}
              </option>
            ))}
            {hasTestsWithoutCourse && <option value="none">Без курсу</option>}
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className={styles.stateCard}>Завантаження аналітики успішності</div>
      ) : isError || !data || !stats || !charts ? (
        <div className={styles.errorBanner} role="alert">
          Не вдалося завантажити аналітику успішності — спробуйте оновити сторінку
        </div>
      ) : (
        <div className={`${styles.content} ${isFetching ? styles.isFetching : ''}`}>
          {/* 4 KPI Cards */}
          <section className={styles.metricsGrid} aria-label="Ключові метрики">
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Пройдено тестів</span>
              <span className={styles.metricValue}>{stats.totalTests}</span>
              <span className={styles.metricSub}>{selectedCourseLabel}</span>
            </div>

            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Середній бал</span>
              <div className={styles.metricValueRow}>
                <span className={styles.metricValue}>
                  {hasTests ? `${stats.averageGrade} / 12` : '—'}
                </span>
                {renderTrendBadge(stats.gradeTrend)}
              </div>
              <span className={styles.metricSub}>
                {stats.gradeTrend !== null
                  ? 'відносно попередніх тестів'
                  : '12-бальна шкала'}
              </span>
            </div>

            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Точність відповідей</span>
              <span className={styles.metricValue}>
                {hasTests ? `${stats.accuracyPercentage}%` : '—'}
              </span>
              <span className={styles.metricSub}>
                {hasTests
                  ? `${stats.totalCorrectAnswers} / ${stats.totalQuestions} правильних`
                  : 'немає пройдених тестів'}
              </span>
            </div>

            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Найкращий результат</span>
              <span className={styles.metricValue}>
                {hasTests ? `${stats.bestGrade} / 12` : '—'}
              </span>
              <span className={styles.metricSub}>
                {hasTests ? `мін. ${stats.lowestGrade} / 12` : 'немає даних'}
              </span>
            </div>
          </section>

          {/* Asymmetric 2/3 + 1/3 Charts Grid */}
          <section className={styles.chartsGrid} aria-label="Графіки успішності">
            <StudentProgressChart
              categories={charts.progress.categories}
              dates={charts.progress.dates}
              grades={charts.progress.grades}
              quizTitles={charts.progress.quizTitles}
              accuracies={charts.progress.accuracies}
              courseNames={charts.progress.courseNames}
              title={progressTitle}
            />

            <StudentGradeDistributionChart
              levels={charts.distribution.levels}
              labels={charts.distribution.labels}
              series={charts.distribution.series}
              title={distributionTitle}
            />
          </section>

          {/* Course Breakdown */}
          {courseBreakdown.length > 0 && (
            <section className={styles.card} aria-label="Успішність за курсами">
              <div className={styles.cardHeader}>
                <div className={styles.cardTitleGroup}>
                  <h3 className={styles.cardTitle}>Успішність за курсами</h3>
                  <span className={styles.cardCount}>{courseBreakdown.length}</span>
                </div>
                <span className={styles.cardHint}>
                  Оберіть курс для фільтрації
                </span>
              </div>

              <div className={styles.courseList}>
                {courseBreakdown.map((item) => {
                  const filterKey = item.courseUuid ?? 'none';
                  const isSelected = selectedCourseUuid === filterKey;
                  const ratio = Math.min(1, Math.max(0, item.averageGrade / 12));
                  const testsWord = pluralizeUk(item.testsCount, [
                    'тест',
                    'тести',
                    'тестів',
                  ]);

                  return (
                    <button
                      key={filterKey}
                      type="button"
                      className={`${styles.courseRow} ${isSelected ? styles.courseRowActive : ''}`}
                      onClick={() => onSelectCourse(isSelected ? '' : filterKey)}
                    >
                      <div className={styles.courseInfo}>
                        {isSelected && (
                          <span className={styles.courseActiveDot} aria-hidden="true" />
                        )}
                        <span className={styles.courseName}>{item.courseName}</span>
                      </div>

                      <div className={styles.courseStats}>
                        <span className={styles.courseTests}>
                          {item.testsCount} {testsWord}
                        </span>
                        <div className={styles.barTrack} aria-hidden="true">
                          <div
                            className={styles.barFill}
                            style={{ transform: `scaleX(${ratio})` }}
                          />
                        </div>
                        <span className={styles.courseGrade}>
                          {item.averageGrade} / 12
                        </span>
                        <span className={styles.courseAccuracy}>
                          {item.accuracyPercentage}%
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* History Table */}
          <section className={styles.card} aria-label="Історія проходжень">
            <div className={styles.cardHeader}>
              <div className={styles.cardTitleGroup}>
                <h3 className={styles.cardTitle}>Історія проходжень</h3>
                <span className={styles.cardCount}>{history.length}</span>
              </div>
              <span className={styles.cardHint}>
                Оберіть тест для детального звіту
              </span>
            </div>

            {history.length === 0 ? (
              <div className={styles.emptyHistory}>
                За обраними фільтрами тестувань не знайдено
              </div>
            ) : (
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
                    {history.map((item) => {
                      const targetUuid = item.resultUuid || item.uuid;
                      const reportPath = `/student/results/${targetUuid}`;
                      const reportState = { backTo: backToPath };

                      return (
                        <tr
                          key={item.uuid}
                          className={styles.historyRow}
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
                          <td className={styles.courseCell}>{item.courseName}</td>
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
                            <ArrowRightLineIcon size={16} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
