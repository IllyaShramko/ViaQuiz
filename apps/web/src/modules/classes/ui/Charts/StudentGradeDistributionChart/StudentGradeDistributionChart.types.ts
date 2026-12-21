import type { StudentGradeLevelDto } from '@viaquiz/shared-types';

export interface StudentGradeDistributionChartProps {
  levels?: StudentGradeLevelDto[];
  labels?: string[];
  series?: number[];
  title?: string;
}
