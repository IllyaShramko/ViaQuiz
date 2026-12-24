import { useSearchParams } from 'react-router-dom';
import {
  StudentAnalyticsView,
  useGetStudentAnalyticsQuery,
} from '../../../modules/students';
import { usePerformancePeriodFilter } from '../../../modules/classes';
import styles from './StudentPerformancePage.module.css';

export function StudentPerformancePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const periodFilter = usePerformancePeriodFilter();
  const selectedCourseUuid = searchParams.get('course') || '';

  const { data, isLoading, isFetching, isError } = useGetStudentAnalyticsQuery({
    from: periodFilter.appliedRange.from,
    to: periodFilter.appliedRange.to,
    courseUuid: selectedCourseUuid || undefined,
  });

  const handleSelectCourse = (nextCourseUuid: string) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextCourseUuid) {
      nextParams.set('course', nextCourseUuid);
    } else {
      nextParams.delete('course');
    }
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Аналітика моєї успішності</h2>
        <p className={styles.subtitle}>
          Динаміка оцінок, розподіл за рівнями та статистика за курсами
        </p>
      </div>

      <StudentAnalyticsView
        data={data}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        preset={periodFilter.preset}
        customFrom={periodFilter.customFrom}
        customTo={periodFilter.customTo}
        appliedRange={periodFilter.appliedRange}
        isCustomInvalid={periodFilter.isCustomInvalid}
        onSelectPreset={periodFilter.onSelectPreset}
        onCustomFromChange={periodFilter.onCustomFromChange}
        onCustomToChange={periodFilter.onCustomToChange}
        onApplyCustom={periodFilter.onApplyCustom}
        selectedCourseUuid={selectedCourseUuid}
        onSelectCourse={handleSelectCourse}
        backToPath={
          selectedCourseUuid
            ? `/student/performance?course=${selectedCourseUuid}`
            : '/student/performance'
        }
        progressTitle="Динаміка моїх оцінок"
        distributionTitle="Розподіл за рівнями"
      />
    </div>
  );
}
