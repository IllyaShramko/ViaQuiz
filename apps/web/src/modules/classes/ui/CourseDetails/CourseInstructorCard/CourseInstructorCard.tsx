import { useCancelInvitationMutation } from '../../../api/classesApi';
import { HourglassLineIcon, UserPlusLineIcon } from '../../classesIcons';
import type { CourseInstructorCardProps } from './CourseInstructorCard.types';
import styles from './CourseInstructorCard.module.css';

export function CourseInstructorCard({
  course,
  classUuid,
  isCreator,
  onOpenInviteModal,
}: CourseInstructorCardProps) {
  const [cancelInvitation, { isLoading: isCanceling }] = useCancelInvitationMutation();

  const isDelegatedTeacher = Boolean(
    course.teacher && course.creator && course.teacher.id !== course.creator.id,
  );

  const currentTeacher = isDelegatedTeacher ? course.teacher : course.creator;

  const teacherDisplayName = currentTeacher
    ? currentTeacher.firstName && currentTeacher.lastName
      ? `${currentTeacher.firstName} ${currentTeacher.lastName}`
      : `@${currentTeacher.login}`
    : 'Не призначено';

  const curatorDisplayName = course.creator
    ? course.creator.firstName && course.creator.lastName
      ? `${course.creator.firstName} ${course.creator.lastName}`
      : course.creator.firstName || course.creator.lastName || `@${course.creator.login}`
    : '';

  const pendingInvitation = course.invitations?.find((i) => i.status === 'PENDING');

  const handleCancelInvite = async (inviteUuid: string) => {
    try {
      await cancelInvitation({
        classUuid,
        courseUuid: course.uuid,
        inviteUuid,
      }).unwrap();
    } catch {
      // Handled by RTK Query mutation state
    }
  };

  const avatarLetter = teacherDisplayName.replace(/^@/, '').charAt(0) || '?';

  return (
    <div className={styles.bar}>
      <div className={styles.mainRow}>
        <div className={styles.teacherInfo}>
          <span className={styles.avatar} aria-hidden="true">
            {avatarLetter}
          </span>
          <span className={styles.label}>Викладач</span>
          <span className={styles.teacherName}>{teacherDisplayName}</span>
          {currentTeacher?.login && (
            <span className={styles.teacherLogin}>@{currentTeacher.login}</span>
          )}
          <span className={styles.roleTag}>
            {isDelegatedTeacher && (
              <span className={styles.roleDot} aria-hidden="true" />
            )}
            <span>{isDelegatedTeacher ? 'Ведучий викладач' : 'Куратор курсу'}</span>
          </span>
          {isDelegatedTeacher && curatorDisplayName && (
            <span className={styles.curatorHint}>Куратор класу: {curatorDisplayName}</span>
          )}
        </div>

        {isCreator && (
          <button
            type="button"
            className={styles.inviteButton}
            onClick={onOpenInviteModal}
          >
            <UserPlusLineIcon size={16} />
            <span>{isDelegatedTeacher ? 'Змінити викладача' : 'Призначити викладача'}</span>
          </button>
        )}
      </div>

      {pendingInvitation && (
        <div className={styles.pendingRow}>
          <div className={styles.pendingText}>
            <HourglassLineIcon size={16} />
            <span>
              Очікує підтвердження від{' '}
              <strong className={styles.pendingHandle}>
                {pendingInvitation.invitedLogin
                  ? `@${pendingInvitation.invitedLogin}`
                  : pendingInvitation.invitedEmail}
              </strong>
            </span>
          </div>

          {isCreator && (
            <button
              type="button"
              className={styles.cancelInviteBtn}
              onClick={() => handleCancelInvite(pendingInvitation.uuid)}
              disabled={isCanceling}
            >
              {isCanceling ? 'Скасування' : 'Скасувати'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
