import { pluralize } from '../../../../shared';
import { BellLineIcon, ChevronRightLineIcon } from '../classesIcons';
import type { CourseInvitationsBannerProps } from './CourseInvitationsBanner.types';
import styles from './CourseInvitationsBanner.module.css';

export function CourseInvitationsBanner({
  count,
  onOpenModal,
}: CourseInvitationsBannerProps) {
  if (count <= 0) return null;

  return (
    <div className={styles.banner}>
      <div className={styles.leftSection}>
        <div className={styles.iconWrapper}>
          <BellLineIcon size={16} />
        </div>
        <div className={styles.textContent}>
          <h4 className={styles.title}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>
              {count}{' '}
              {pluralize(count, {
                uk: ['нове запрошення', 'нові запрошення', 'нових запрошень'],
                en: ['new invitation', 'new invitations'],
              })}{' '}
              на керівництво {count === 1 ? 'курсом' : 'курсами'}
            </span>
          </h4>
          <p className={styles.subtitle}>
            Куратори запросили вас вести курси в їхніх класах
          </p>
        </div>
      </div>

      <button type="button" className={styles.viewBtn} onClick={onOpenModal}>
        <span>Переглянути</span>
        <span className={styles.countMeta}>{count}</span>
        <ChevronRightLineIcon size={16} />
      </button>
    </div>
  );
}
