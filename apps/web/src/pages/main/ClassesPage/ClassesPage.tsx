import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  useGetClassroomsQuery,
  CreateClassModal,
  AssignedCourseCard,
  CourseInvitationsBanner,
  PendingInvitationsModal,
  LeaveCourseModal,
  ArrowRightLineIcon,
  PlusLineIcon,
  UsersLineIcon,
} from '../../../modules/classes';
import { useTeacherHeader } from '../../../shared';
import styles from './ClassesPage.module.css';

export function ClassesPage() {
  useTeacherHeader({ title: 'Мої класи' });
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, isLoading, error } = useGetClassroomsQuery();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isPendingInvitationsOpen, setIsPendingInvitationsOpen] = useState(() =>
    Boolean(searchParams.get('inviteToken')),
  );

  // Leave course state
  const [leaveModalState, setLeaveModalState] = useState<{
    isOpen: boolean;
    classUuid: string;
    courseUuid: string;
    courseName: string;
  }>({
    isOpen: false,
    classUuid: '',
    courseUuid: '',
    courseName: '',
  });

  const classrooms = data?.classrooms || [];
  const assignedCourses = data?.assignedCourses || [];
  const pendingCount = data?.pendingInvitationsCount || 0;

  const limits = data?.limits || {
    maxClasses: 8,
    currentActiveClasses: 0,
    maxTotalCourses: 30,
    currentActiveCourses: 0,
    maxStudentsPerClass: 50,
    maxCoursesPerClass: 15,
    maxStudentsPerCourse: 50,
  };

  // Clean up inviteToken query param after initializing modal visibility
  useEffect(() => {
    if (searchParams.get('inviteToken')) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('inviteToken');
      setSearchParams(nextParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const handleOpenLeaveCourse = (
    classUuid: string,
    courseUuid: string,
    courseName: string,
  ) => {
    setLeaveModalState({
      isOpen: true,
      classUuid,
      courseUuid,
      courseName,
    });
  };

  return (
    <div className={styles.container}>
      <CourseInvitationsBanner
        count={pendingCount}
        onOpenModal={() => setIsPendingInvitationsOpen(true)}
      />

      <div className={styles.toolbar}>
        <div className={styles.headingGroup}>
          <div className={styles.headingRow}>
            <h2 className={styles.sectionTitle}>Класи</h2>
            <span className={styles.capacityMeta}>
              {limits.currentActiveClasses} / {limits.maxClasses}
            </span>
          </div>
          <p className={styles.sectionSubtitle}>
            Керування класами, учнями та навчальними курсами
          </p>
        </div>

        {classrooms.length > 0 && (
          <button
            type="button"
            className={styles.primaryAction}
            onClick={() => setIsCreateModalOpen(true)}
            disabled={limits.currentActiveClasses >= limits.maxClasses}
          >
            <PlusLineIcon size={16} />
            <span>Створити клас</span>
          </button>
        )}
      </div>

      {isLoading ? (
        <div className={styles.loadingState}>Завантаження класів</div>
      ) : error ? (
        <div className={styles.errorBanner} role="alert">
          Помилка завантаження списку класів — спробуйте оновити сторінку
        </div>
      ) : classrooms.length === 0 ? (
        <div className={styles.emptyCard}>
          <div className={styles.emptyIconChip}>
            <UsersLineIcon size={24} className={styles.emptyIcon} />
          </div>
          <h3 className={styles.emptyTitle}>Класів ще не створено</h3>
          <p className={styles.emptySubtitle}>
            Створіть перший клас, додайте учнів та організовуйте курси
          </p>
          <button
            type="button"
            className={styles.primaryAction}
            onClick={() => setIsCreateModalOpen(true)}
          >
            <PlusLineIcon size={16} />
            <span>Створити перший клас</span>
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {classrooms.map((classroom) => {
            const studentCount = classroom._count?.students || 0;
            const coursesCount = classroom._count?.courses || 0;
            const studentRatio = Math.min(
              1,
              Math.max(0, studentCount / limits.maxStudentsPerClass),
            );

            return (
              <Link
                key={classroom.uuid}
                to={`/classes/${classroom.uuid}`}
                className={styles.card}
              >
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>{classroom.name}</h3>
                  <ArrowRightLineIcon size={16} className={styles.cardArrow} />
                </div>

                <div className={styles.cardMeta}>
                  <span>
                    <span className={styles.metaStrong}>{studentCount}</span>{' '}
                    <span className={styles.metaMono}>/ {limits.maxStudentsPerClass}</span> учнів
                  </span>
                  <span className={styles.metaDot} aria-hidden="true">·</span>
                  <span>
                    <span className={styles.metaStrong}>{coursesCount}</span>{' '}
                    <span className={styles.metaMono}>/ {limits.maxCoursesPerClass}</span> курсів
                  </span>
                </div>

                <div
                  className={styles.progressTrack}
                  aria-label={`Заповненість класу: ${studentCount} з ${limits.maxStudentsPerClass}`}
                >
                  <div
                    className={styles.progressFill}
                    style={{ transform: `scaleX(${studentRatio})` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {assignedCourses.length > 0 && (
        <section className={styles.assignedSection}>
          <div className={styles.headingGroup}>
            <div className={styles.headingRow}>
              <h2 className={styles.subsectionTitle}>Курси під моїм керівництвом</h2>
              <span className={styles.capacityMeta}>{assignedCourses.length}</span>
            </div>
            <p className={styles.sectionSubtitle}>
              Курси в інших класах, де вас призначено ведучим викладачем
            </p>
          </div>

          <div className={styles.grid}>
            {assignedCourses.map((course) => (
              <AssignedCourseCard
                key={course.uuid}
                course={course}
                onLeaveCourse={handleOpenLeaveCourse}
              />
            ))}
          </div>
        </section>
      )}

      <CreateClassModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        currentActiveClasses={limits.currentActiveClasses}
        maxClasses={limits.maxClasses}
      />

      <PendingInvitationsModal
        isOpen={isPendingInvitationsOpen}
        onClose={() => setIsPendingInvitationsOpen(false)}
      />

      <LeaveCourseModal
        isOpen={leaveModalState.isOpen}
        onClose={() =>
          setLeaveModalState((prev) => ({
            ...prev,
            isOpen: false,
          }))
        }
        onAfterClose={() =>
          setLeaveModalState({
            isOpen: false,
            classUuid: '',
            courseUuid: '',
            courseName: '',
          })
        }
        classUuid={leaveModalState.classUuid}
        courseUuid={leaveModalState.courseUuid}
        courseName={leaveModalState.courseName}
      />
    </div>
  );
}
