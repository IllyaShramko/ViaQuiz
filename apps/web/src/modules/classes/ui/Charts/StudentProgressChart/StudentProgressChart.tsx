import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { BarChartLineIcon } from '../../classesIcons';
import type { StudentProgressChartProps } from './StudentProgressChart.types';
import styles from './StudentProgressChart.module.css';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function StudentProgressChart({
  categories,
  dates,
  grades,
  quizTitles = [],
  accuracies = [],
  courseNames = [],
  title = 'Прогрес успішності',
}: StudentProgressChartProps) {
  const axisCategories =
    dates && dates.length === grades.length ? dates : categories;

  if (!axisCategories || axisCategories.length === 0 || !grades || grades.length === 0) {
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
          <p>Немає даних для побудови графіка прогресу</p>
        </div>
      </div>
    );
  }

  // ApexCharts requires concrete hex/rgba colors rather than CSS custom properties
  const options: ApexOptions = {
    chart: {
      type: 'area',
      height: 280,
      width: '100%',
      background: 'transparent',
      redrawOnParentResize: true,
      redrawOnWindowResize: true,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      animations: {
        enabled: true,
        speed: 450,
      },
    },
    colors: ['#863bff'],
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.16,
        opacityTo: 0,
        stops: [0, 100],
      },
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    markers: {
      size: grades.length === 1 ? 6 : 4,
      colors: ['#863bff'],
      strokeColors: '#19191b',
      strokeWidth: 2,
      hover: {
        size: 6,
      },
    },
    dataLabels: {
      enabled: false,
    },
    grid: {
      borderColor: 'rgba(237, 237, 237, 0.06)',
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 8,
        right: 12,
        bottom: 0,
        left: 8,
      },
    },
    xaxis: {
      categories: axisCategories,
      labels: {
        style: {
          colors: '#85858b',
          fontSize: '11px',
          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        },
        rotate: -25,
        rotateAlways: false,
        hideOverlappingLabels: true,
      },
      axisBorder: {
        color: 'rgba(237, 237, 237, 0.08)',
      },
      axisTicks: {
        color: 'rgba(237, 237, 237, 0.08)',
      },
      tooltip: {
        enabled: false,
      },
    },
    yaxis: {
      min: 0,
      max: 12,
      tickAmount: 6,
      labels: {
        style: {
          colors: '#85858b',
          fontSize: '11px',
          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        },
        formatter: (val) => `${Math.round(val)}`,
      },
    },
    tooltip: {
      theme: 'dark',
      custom: ({ series, seriesIndex, dataPointIndex }) => {
        const grade = series[seriesIndex]?.[dataPointIndex] ?? 0;
        const dateLabel = escapeHtml(axisCategories[dataPointIndex] || '');
        const quizName = escapeHtml(quizTitles[dataPointIndex] || 'Тестування');
        const courseName = courseNames[dataPointIndex]
          ? escapeHtml(courseNames[dataPointIndex])
          : '';
        const accuracy = accuracies[dataPointIndex];

        return `
          <div style="background: var(--color-bg-surface, #232325); border: 1px solid var(--vq-hairline-strong, rgba(237, 237, 237, 0.14)); padding: 12px; border-radius: 8px; font-family: var(--font-family, Inter, sans-serif); min-width: 176px;">
            <div style="font-weight: 500; color: var(--color-text-primary, #ededed); font-size: 13px; margin-bottom: 4px;">${quizName}</div>
            ${courseName ? `<div style="color: var(--color-text-secondary, #a1a1a6); font-size: 12px; margin-bottom: 8px;">${courseName} · <span style="font-family: 'JetBrains Mono', ui-monospace, monospace;">${dateLabel}</span></div>` : `<div style="color: var(--color-text-secondary, #a1a1a6); font-size: 12px; font-family: 'JetBrains Mono', ui-monospace, monospace; margin-bottom: 8px;">${dateLabel}</div>`}
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-top: 8px; border-top: 1px solid rgba(237, 237, 237, 0.08); font-family: 'JetBrains Mono', ui-monospace, monospace; font-variant-numeric: tabular-nums;">
              <span style="color: var(--color-text-primary, #ededed); font-weight: 500; font-size: 13px;">${grade} / 12</span>
              ${typeof accuracy === 'number' ? `<span style="color: var(--color-text-secondary, #a1a1a6); font-size: 12px;">${accuracy}%</span>` : ''}
            </div>
          </div>
        `;
      },
    },
    theme: {
      mode: 'dark',
    },
  };

  const series = [
    {
      name: 'Оцінка',
      data: grades,
    },
  ];

  return (
    <div className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div>
          <h3 className={styles.chartTitle}>{title}</h3>
          <span className={styles.chartSubtitle}>12-бальна шкала</span>
        </div>
      </div>
      <div className={styles.chartBody}>
        <Chart options={options} series={series} type="area" height={280} width="100%" />
      </div>
    </div>
  );
}
