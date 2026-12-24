import { useLocale } from '../../../../../shared/i18n/useLocale';
import styles from './HeroPreview.module.css';

interface PreviewOption {
  index: number;
  labelKey: string;
  count: number;
  share: number;
  isCorrect?: boolean;
}

interface PreviewStudent {
  id: string;
  nameKey: string;
  timeSec: string;
  grade: number;
  isCorrect: boolean;
}

const PREVIEW_OPTIONS: readonly PreviewOption[] = [
  { index: 1, labelKey: 'hero.preview.option1', count: 3, share: 12 },
  {
    index: 2,
    labelKey: 'hero.preview.option2',
    count: 20,
    share: 80,
    isCorrect: true,
  },
  { index: 3, labelKey: 'hero.preview.option3', count: 2, share: 8 },
  { index: 4, labelKey: 'hero.preview.option4', count: 0, share: 0 },
];

const PREVIEW_STUDENTS: readonly PreviewStudent[] = [
  { id: 's1', nameKey: 'hero.preview.student1', timeSec: '3.1', grade: 12, isCorrect: true },
  { id: 's2', nameKey: 'hero.preview.student2', timeSec: '4.4', grade: 11, isCorrect: true },
  { id: 's3', nameKey: 'hero.preview.student3', timeSec: '5.2', grade: 10, isCorrect: true },
  { id: 's4', nameKey: 'hero.preview.student4', timeSec: '8.4', grade: 7, isCorrect: false },
];

/** Static product preview mirroring the ViaQuiz host question review stage. */
export function HeroPreview() {
  const { t } = useLocale();
  const timeUnit = t('hero.preview.timeUnit');

  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.topBar}>
        <div className={styles.sessionMeta}>
          <span className={styles.status}>
            <span className={styles.liveDot} />
            {t('hero.preview.status')}
          </span>
          <span className={styles.separator}>·</span>
          <span className={styles.quizTitle}>{t('hero.preview.quizTitle')}</span>
        </div>

        <div className={styles.roomMeta}>
          <span className={styles.pinPlate}>PIN 482 915</span>
          <span className={styles.monoMeta}>03 / 10</span>
        </div>
      </div>

      <div className={styles.progressTrack}>
        <div className={styles.progressFill} />
      </div>

      <div className={styles.body}>
        <div className={styles.questionCol}>
          <div className={styles.modeLabel}>{t('hero.preview.modeLabel')}</div>
          <p className={styles.question}>{t('hero.preview.question')}</p>

          <div className={styles.optionsList}>
            {PREVIEW_OPTIONS.map((option) => (
              <div
                key={option.index}
                className={`${styles.optionRow} ${option.isCorrect ? styles.optionRowCorrect : ''}`}
              >
                {option.share > 0 && (
                  <div
                    className={`${styles.optionFill} ${
                      option.isCorrect ? styles.optionFillCorrect : ''
                    }`}
                    style={{ width: `${option.share}%` }}
                  />
                )}

                <div className={styles.optionLeft}>
                  <span
                    className={`${styles.optionIndex} ${
                      option.isCorrect ? styles.optionIndexCorrect : ''
                    }`}
                  >
                    {option.index}
                  </span>
                  <span className={styles.optionText}>{t(option.labelKey)}</span>
                </div>

                <div
                  className={`${styles.optionMeta} ${
                    option.count === 0 ? styles.optionMetaMuted : ''
                  }`}
                >
                  {option.isCorrect && (
                    <svg
                      className={styles.checkIcon}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  )}
                  <span>
                    {option.count > 0 ? `${option.count} · ${option.share}%` : '0'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className={styles.studentsCol}>
          <div className={styles.studentsHeader}>
            <span className={styles.studentsTitle}>{t('hero.preview.studentsTitle')}</span>
            <span className={styles.answeredMeta}>{t('hero.preview.answeredCount')}</span>
          </div>

          <div className={styles.studentsList}>
            {PREVIEW_STUDENTS.map((student) => (
              <div key={student.id} className={styles.studentRow}>
                {student.isCorrect ? (
                  <svg
                    className={styles.studentCheck}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                ) : (
                  <svg
                    className={styles.studentCross}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 6l12 12" />
                    <path d="M18 6L6 18" />
                  </svg>
                )}
                <span className={styles.studentName}>{t(student.nameKey)}</span>
                <span className={styles.studentTime}>
                  {student.timeSec} {timeUnit}
                </span>
                <span
                  className={`${styles.studentGrade} ${
                    !student.isCorrect ? styles.studentGradeMuted : ''
                  }`}
                >
                  {student.grade}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.statsRow}>
            <div className={styles.statBlock}>
              <span className={styles.statLabel}>{t('hero.preview.accuracyLabel')}</span>
              <span className={styles.statValue}>80%</span>
            </div>
            <div className={styles.statBlock}>
              <span className={styles.statLabel}>{t('hero.preview.gradeLabel')}</span>
              <span className={styles.statValue}>
                10.2
                <span className={styles.statUnit}> / 12</span>
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
