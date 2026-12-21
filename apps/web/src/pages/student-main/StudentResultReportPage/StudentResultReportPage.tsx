import { useParams, Link, useLocation } from 'react-router-dom';
import { useGetResultReportByUuidQuery } from '../../../modules/game-session';
import { StudentResultReport } from '../../../modules/students';
import { useUserContext, isTeacher } from '../../../modules/auth';
import { NotFoundHeader } from '../../../modules/not-found/ui/NotFoundHeader';
import styles from '../../../modules/students/ui/StudentResultReport/StudentResultReport.module.css';
import { getAuthToken } from '../../../shared/api/headers';

export function StudentResultReportPage() {
  const { uuid } = useParams<{ uuid: string }>();
  const location = useLocation();
  const { user } = useUserContext();
  const token = getAuthToken();

  const stateBackTo = (location.state as { backTo?: string } | null)?.backTo;
  const fallbackHomePath = isTeacher(user)
    ? '/classes'
    : token
    ? '/student/dashboard'
    : '/';
  const homePath = stateBackTo || fallbackHomePath;

  const { data: report, isLoading, isError } = useGetResultReportByUuidQuery(uuid || '', {
    skip: !uuid,
    refetchOnMountOrArgChange: true,
  });

  if (isLoading) {
    return (
      <div className={styles['report-container']}>
        <NotFoundHeader homePath={homePath} />
        <div className={styles['state-container']}>
          <div className={styles['state-spinner']} />
          <h2 className={styles['state-title']}>Завантаження результатів...</h2>
          <p className={styles['state-description']}>Будь ласка, зачекайте, формуємо звіт проходження тесту.</p>
        </div>
      </div>
    );
  }

  if (isError || !report) {
    return (
      <div className={styles['report-container']}>
        <NotFoundHeader homePath={homePath} />
        <div className={styles['state-container']}>
          <h2 className={styles['state-title']}>Звіт не знайдено</h2>
          <p className={styles['state-description']}>
            Не вдалося знайти результати за цим посиланням або сталася помилка.
          </p>
          <Link to={homePath} className={styles['state-button']}>
            Повернутися назад
          </Link>
        </div>
      </div>
    );
  }

  return <StudentResultReport report={report} homePath={homePath} />;
}
