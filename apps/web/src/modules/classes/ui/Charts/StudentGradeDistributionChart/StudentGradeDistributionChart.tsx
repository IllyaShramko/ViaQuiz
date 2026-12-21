import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import type { GradeLevelKey } from '@viaquiz/shared-types';
import type { StudentGradeDistributionChartProps } from './StudentGradeDistributionChart.types';
import styles from './StudentGradeDistributionChart.module.css';

const LEVEL_COLORS: Record<GradeLevelKey, string> = {
  high: '#22c55e',
  sufficient: '#863bff',
  medium: '#f59e0b',
  initial: '#ef4444',
};

const FALLBACK_PALETTE = ['#22c55e', '#863bff', '#f59e0b', '#ef4444', '#38bdf8'];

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
            <span className={styles.chartSubtitle}>Рівні 12-бальної шкали оцінювання</span>
          </div>
        </div>
        <div className={styles.emptyChart}>
          <svg className={styles.emptyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
          </svg>
          <p>Немає даних про оцінки для розподілу</p>
        </div>
      </div>
    );
  }

  if (hasLevels && levels) {
    const activeLevels = levels.filter((level) => level.count > 0);
    const activeSeries = activeLevels.map((level) => level.count);
    const activeLabels = activeLevels.map((level) => `${level.label} (${level.range})`);
    const activeColors = activeLevels.map((level) => LEVEL_COLORS[level.key]);

    const options: ApexOptions = {
      chart: {
        type: 'donut',
        height: 200,
        width: 190,
        background: 'transparent',
        animations: {
          enabled: true,
          speed: 450,
        },
      },
      colors: activeColors,
      labels: activeLabels,
      stroke: {
        colors: ['#12121a'],
        width: 2,
      },
      plotOptions: {
        pie: {
          donut: {
            size: '70%',
            background: 'transparent',
            labels: {
              show: true,
              name: {
                show: true,
                fontSize: '11px',
                fontFamily: 'inherit',
                fontWeight: 500,
                color: '#9090a8',
                offsetY: -4,
              },
              value: {
                show: true,
                fontSize: '20px',
                fontFamily: 'inherit',
                fontWeight: '700',
                color: '#f0f0f5',
                offsetY: 4,
                formatter: (val) => `${val}`,
              },
              total: {
                show: true,
                label: 'Тестів',
                color: '#9090a8',
                fontFamily: 'inherit',
                fontSize: '12px',
                fontWeight: 500,
                formatter: (w) => {
                  const total = w.globals.seriesTotals.reduce(
                    (a: number, b: number) => a + b,
                    0,
                  );
                  return `${total}`;
                },
              },
            },
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        show: false,
      },
      tooltip: {
        theme: 'dark',
        y: {
          formatter: (val) => `${val} тест.`,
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
            <span className={styles.chartSubtitle}>Рівні 12-бальної шкали оцінювання</span>
          </div>
        </div>

        <div className={styles.levelsLayout}>
          <div className={styles.donutSlot}>
            <Chart
              options={options}
              series={activeSeries}
              type="donut"
              height={200}
              width={190}
            />
          </div>

          <div className={styles.levelsList}>
            {levels.map((level) => {
              const color = LEVEL_COLORS[level.key];
              const isZero = level.count === 0;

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
                        width: `${level.percentage}%`,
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
      colors: ['#12121a'],
      width: 2,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      position: 'bottom',
      fontSize: '12px',
      labels: {
        colors: '#9090a8',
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
