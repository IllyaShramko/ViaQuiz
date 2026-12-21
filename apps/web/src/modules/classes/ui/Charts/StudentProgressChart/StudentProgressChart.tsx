import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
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
            <span className={styles.chartSubtitle}>Динаміка оцінок за 12-бальною шкалою</span>
          </div>
        </div>
        <div className={styles.emptyChart}>
          <svg className={styles.emptyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
          </svg>
          <p>Немає даних для побудови графіка прогресу</p>
        </div>
      </div>
    );
  }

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
        opacityFrom: 0.24,
        opacityTo: 0.01,
        stops: [0, 95, 100],
      },
    },
    stroke: {
      curve: 'smooth',
      width: 2.5,
    },
    markers: {
      size: grades.length === 1 ? 6 : 4,
      colors: ['#863bff'],
      strokeColors: '#12121a',
      strokeWidth: 2,
      hover: {
        size: 6,
      },
    },
    dataLabels: {
      enabled: false,
    },
    grid: {
      borderColor: 'rgba(255, 255, 255, 0.06)',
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
        top: 6,
        right: 12,
        bottom: 0,
        left: 6,
      },
    },
    xaxis: {
      categories: axisCategories,
      labels: {
        style: {
          colors: '#9090a8',
          fontSize: '11px',
          fontFamily: 'inherit',
        },
        rotate: -25,
        rotateAlways: false,
        hideOverlappingLabels: true,
      },
      axisBorder: {
        color: 'rgba(255, 255, 255, 0.08)',
      },
      axisTicks: {
        color: 'rgba(255, 255, 255, 0.08)',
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
          colors: '#9090a8',
          fontSize: '11px',
          fontFamily: 'inherit',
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
          <div style="background: #1a1a26; border: 1px solid #2a2a3a; padding: 10px 12px; border-radius: 8px; font-family: inherit; min-width: 170px;">
            <div style="font-weight: 600; color: #f0f0f5; font-size: 13px; margin-bottom: 3px;">${quizName}</div>
            ${courseName ? `<div style="color: #9090a8; font-size: 11px; margin-bottom: 4px;">${courseName} · ${dateLabel}</div>` : `<div style="color: #9090a8; font-size: 11px; margin-bottom: 4px;">${dateLabel}</div>`}
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 6px; padding-top: 6px; border-top: 1px solid rgba(255,255,255,0.06);">
              <span style="color: #f0f0f5; font-weight: 600; font-size: 13px;">Оцінка: ${grade} / 12</span>
              ${typeof accuracy === 'number' ? `<span style="color: #9090a8; font-size: 12px;">${accuracy}%</span>` : ''}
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
          <span className={styles.chartSubtitle}>Динаміка оцінок за 12-бальною шкалою</span>
        </div>
      </div>
      <div className={styles.chartBody}>
        <Chart options={options} series={series} type="area" height={280} width="100%" />
      </div>
    </div>
  );
}
