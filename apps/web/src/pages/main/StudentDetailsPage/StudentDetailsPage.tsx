import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  useGetClassroomStudentAnalyticsQuery,
  useGetClassroomQuery,
  usePerformancePeriodFilter,
  ResetPasswordModal,
  ArrowLeftLineIcon,
  CheckLineIcon,
  CopyLineIcon,
  LockLineIcon,
} from '../../../modules/classes';
import { StudentAnalyticsView } from '../../../modules/students';
import {
  copyToClipboard,
  getUserInitials,
  useTeacherHeader,
} from '../../../shared';
import styles from './StudentDetailsPage.module.css';

export function StudentDetailsPage() {
  const { classUuid, studentUuid } = useParams<{ classUuid: string; studentUuid: string }>();
  const navigate = useNavigate();

  const periodFilter = usePerformancePeriodFilter();
  const [selectedCourseUuid, setSelectedCourseUuid] = useState('');
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [copiedLogin, setCopiedLogin] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const { data, isLoading, isFetching, isError } = useGetClassroomStudentAnalyticsQuery(
    {
      classUuid: classUuid || '',
      studentUuid: studentUuid || '',
      from: periodFilter.appliedRange.from,
      to: periodFilter.appliedRange.to,
      courseUuid: selectedCourseUuid || undefined,
    },
    { skip: !classUuid || !studentUuid },
  );

  const { data: classroom } = useGetClassroomQuery(classUuid || '', {
    skip: !classUuid,
  });

  useTeacherHeader(
    {
      title: classroom?.name || data?.student.classroomName || 'Клас',
      showBack: true,
      backTo: `/classes/${classUuid}`,
      backLabel: 'Назад до класу',
    },
    [classroom?.name, data?.student.classroomName, classUuid],
  );

  const handleCopyLogin = async (login: string) => {
    const ok = await copyToClipboard(login);
    if (!ok) return;
    setCopiedLogin(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedLogin(false);
      copyTimerRef.current = null;
    }, 1500);
  };

  if (isLoading && !data) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingState}>Завантаження аналітики учня</div>
      </div>
    );
  }

  if ((isError || !data) && !isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.errorBanner} role="alert">
          <span>Не вдалося завантажити дані учня</span>
          <button
            type="button"
            onClick={() => navigate(classUuid ? `/classes/${classUuid}` : '/classes')}
            className={styles.backLinkBtn}
          >
            <ArrowLeftLineIcon size={16} />
            <span>Повернутися до класу</span>
          </button>
        </div>
      </div>
    );
  }

  const student = data?.student;
  const initials = getUserInitials(student);

  return (
    <div className={styles.container}>
      {student && (
        <section className={styles.studentBar} aria-label="Дані учня">
          <div className={styles.studentIdentity}>
            <span className={styles.avatarChip} aria-hidden="true">
              {initials}
            </span>
            <h2 className={styles.studentName}>
              {student.lastName} {student.firstName}
            </h2>
            <span className={styles.metaDot} aria-hidden="true">·</span>
            <span className={styles.classroomLabel}>{student.classroomName}</span>
            <button
              type="button"
              className={`${styles.copyLoginBtn} ${copiedLogin ? styles.isCopied : ''}`}
              onClick={() => handleCopyLogin(student.login)}
              title={copiedLogin ? 'Скопійовано' : 'Копіювати логін'}
            >
              <span>{student.login}</span>
              {copiedLogin ? (
                <CheckLineIcon size={16} className={styles.copyIconSuccess} />
              ) : (
                <CopyLineIcon size={16} className={styles.copyIconDefault} />
              )}
            </button>
          </div>

          <button
            type="button"
            className={styles.resetPasswordBtn}
            onClick={() => setIsResetModalOpen(true)}
          >
            <LockLineIcon size={16} className={styles.btnIcon} />
            <span>Скинути пароль</span>
          </button>
        </section>
      )}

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
        onSelectCourse={setSelectedCourseUuid}
        backToPath={`/classes/${classUuid}/students/${studentUuid}`}
        progressTitle="Динаміка оцінок"
        distributionTitle="Розподіл за рівнями"
      />

      {student && classUuid && (
        <ResetPasswordModal
          classUuid={classUuid}
          studentUuid={student.uuid}
          studentName={`${student.lastName} ${student.firstName}`}
          isOpen={isResetModalOpen}
          onClose={() => setIsResetModalOpen(false)}
        />
      )}
    </div>
  );
}
