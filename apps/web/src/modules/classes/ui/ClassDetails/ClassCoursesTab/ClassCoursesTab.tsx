import { Link } from 'react-router-dom';
import { pluralizeUk } from '../../../../../shared';
import { ArrowRightLineIcon, PlusLineIcon } from '../../classesIcons';
import type { ClassCoursesTabProps } from './ClassCoursesTab.types';
import styles from './ClassCoursesTab.module.css';

export function ClassCoursesTab({
  classUuid,
  courses,
  maxStudentsPerCourse = 50,
  onOpenCreateCourse,
}: ClassCoursesTabProps) {
  if (courses.length === 0) {
    return (
      <div className={styles.emptyCard}>
        <h3 className={styles.emptyTitle}>Курсів ще не створено</h3>
        <p className={styles.emptySubtitle}>
          Створюйте окремі курси та зараховуйте учнів із цього класу
        </p>
        <button
          type="button"
          className={styles.emptyAction}
          onClick={onOpenCreateCourse}
        >
          <PlusLineIcon size={16} />
          <span>Створити курс</span>
        </button>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {courses.map((course) => {
        const enrolledCount = course._count?.students ?? 0;
        const roomsCount = course._count?.rooms ?? 0;
        const enrollmentRatio = Math.min(
          1,
          Math.max(0, enrolledCount / maxStudentsPerCourse),
        );
        const sessionsWord = pluralizeUk(roomsCount, ['сесія', 'сесії', 'сесій']);

        return (
          <Link
            key={course.uuid}
            to={`/classes/${classUuid}/courses/${course.uuid}`}
            className={styles.card}
          >
            <div className={styles.header}>
              <h3 className={styles.title}>{course.name}</h3>
              <ArrowRightLineIcon size={16} className={styles.arrow} />
            </div>

            <div className={styles.meta}>
              <span>
                <span className={styles.metaStrong}>{enrolledCount}</span>{' '}
                <span className={styles.metaMono}>/ {maxStudentsPerCourse}</span> учнів
              </span>
              <span className={styles.metaDot} aria-hidden="true">·</span>
              <span>
                <span className={styles.metaStrong}>{roomsCount}</span> {sessionsWord}
              </span>
            </div>

            <div
              className={styles.progressTrack}
              aria-label={`Заповненість курсу: ${enrolledCount} з ${maxStudentsPerCourse}`}
            >
              <div
                className={styles.progressFill}
                style={{ transform: `scaleX(${enrollmentRatio})` }}
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
