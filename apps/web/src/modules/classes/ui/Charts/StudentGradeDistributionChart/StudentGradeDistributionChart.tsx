import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import type { GradeLevelKey } from '@viaquiz/shared-types';
import { pluralizeUk } from '../../../../../shared';
import { BarChartLineIcon } from '../../classesIcons';
import type { StudentGradeDistributionChartProps } from './StudentGradeDistributionChart.types';
import styles from './StudentGradeDistributionChart.module.css';

const LEVEL_COLORS: Record<GradeLevelKey, string> = {
  high: '#4cc38a',
  sufficient: '#863bff',
  medium: '#e5a93c',
  initial: '#e5484d',
};

const FALLBACK_PALETTE = ['#4cc38a', '#863bff', '#e5a93c', '#e5484d', '#60a5fa'];

export function StudentGradeDistributionChart({
  levels,
  labels = [],
  series = [],
  title = 'Розподіл за рівнями',
}: StudentGradeDistributionChartProps) {
  const hasLevels = Boolean(levels && levels.length > 0);
  const totalFromLevels = levels
    ? levels.reduce((sum, level) => sum + level.count, 0)
    : 0;

  const isEmpty = hasLevels
    ? totalFromLevels === 0
    : !labels || labels.length === 0 || !series || series.length === 0 || series.every((s) => s === 0);

  if (isEmpty) {
    return (
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div>
            <h3 className={styles.chartTitle}>{title}</h3>
            <span className={styles.chartSubtitle}>12-бальна шкала</span>
          </div>
        </div>
        <div className={styles.emptyChart}>
          <div className={styles.emptyIconChip}>
            <BarChartLineIcon size={24} className={styles.emptyIcon} />
          </div>
          <p>Немає даних про оцінки для розподілу</p>
        </div>
      </div>
    );
  }

  if (hasLevels && levels) {
    const activeLevels = levels.filter((level) => level.count > 0);
    const totalWord = pluralizeUk(totalFromLevels, ['тест', 'тести', 'тестів']);

    return (
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div>
            <h3 className={styles.chartTitle}>{title}</h3>
            <span className={styles.chartSubtitle}>12-бальна шкала</span>
          </div>
          <span className={styles.totalMeta}>
            {totalFromLevels} {totalWord}
          </span>
        </div>

        <div className={styles.breakdownBody}>
          {/* Single stacked share bar showing level proportions */}
          <div
            className={styles.stackedBar}
            role="img"
            aria-label={`Розподіл ${totalFromLevels} ${totalWord} за рівнями`}
          >
            {activeLevels.map((level) => (
              <div
                key={level.key}
                className={styles.stackedSegment}
                style={{
                  flexGrow: level.count,
                  backgroundColor: LEVEL_COLORS[level.key],
                }}
                title={`${level.label} (${level.range}): ${level.count} (${level.percentage}%)`}
              />
            ))}
          </div>

          <div className={styles.levelsList}>
            {levels.map((level) => {
              const color = LEVEL_COLORS[level.key];
              const isZero = level.count === 0;
              const ratio = Math.min(1, Math.max(0, level.percentage / 100));

              return (
                <div key={level.key} className={styles.levelRow}>
                  <div className={styles.levelTop}>
                    <div className={styles.levelMeta}>
                      <span
                        className={styles.levelDot}
                        style={{ backgroundColor: color }}
                        aria-hidden="true"
                      />
                      <span className={styles.levelLabel}>{level.label}</span>
                      <span className={styles.levelRange}>{level.range}</span>
                    </div>

                    <div className={styles.levelStats}>
                      <span
                        className={`${styles.levelCount} ${isZero ? styles.levelCountMuted : ''}`}
                      >
                        {level.count}
                      </span>
                      <span className={styles.levelPct}>{level.percentage}%</span>
                    </div>
                  </div>

                  <div className={styles.levelTrack} aria-hidden="true">
                    <div
                      className={styles.levelFill}
                      style={{
                        transform: `scaleX(${ratio})`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Fallback donut chart for legacy callers passing raw labels/series
  const fallbackOptions: ApexOptions = {
    chart: {
      type: 'donut',
      height: 260,
      width: '100%',
      background: 'transparent',
    },
    colors: FALLBACK_PALETTE.slice(0, labels.length),
    labels,
    stroke: {
      colors: ['#19191b'],
      width: 2,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      position: 'bottom',
      fontSize: '12px',
      fontFamily: "'JetBrains Mono', ui-monospace, monospace",
      labels: {
        colors: '#a1a1a6',
      },
    },
    theme: {
      mode: 'dark',
    },
  };

  return (
    <div className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div>
          <h3 className={styles.chartTitle}>{title}</h3>
          <span className={styles.chartSubtitle}>Співвідношення отриманих балів</span>
        </div>
      </div>
      <div className={styles.chartBody}>
        <Chart
          className={styles.chartInner}
          options={fallbackOptions}
          series={series}
          type="donut"
          height={260}
          width="100%"
        />
      </div>
    </div>
  );
}
