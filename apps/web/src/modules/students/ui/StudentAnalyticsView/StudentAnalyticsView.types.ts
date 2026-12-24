import type { FormEvent } from 'react';
import type { StudentAnalyticsDto } from '@viaquiz/shared-types';
import type {
  PerformanceDateRange,
  PerformancePeriodPreset,
} from '../../../classes';

export interface StudentAnalyticsViewProps {
  data?: StudentAnalyticsDto | undefined;
  isLoading: boolean;
  isFetching?: boolean;
  isError?: boolean;
  preset: PerformancePeriodPreset;
  customFrom: string;
  customTo: string;
  appliedRange: PerformanceDateRange;
  isCustomInvalid: boolean;
  onSelectPreset: (preset: PerformancePeriodPreset) => void;
  onCustomFromChange: (value: string) => void;
  onCustomToChange: (value: string) => void;
  onApplyCustom: (event: FormEvent) => void;
  selectedCourseUuid: string;
  onSelectCourse: (courseUuid: string) => void;
  backToPath: string;
  progressTitle?: string;
  distributionTitle?: string;
}
