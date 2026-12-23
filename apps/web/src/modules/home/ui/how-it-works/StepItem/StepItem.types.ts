import type { ReactNode } from 'react';

export interface StepItemProps {
  number: number;
  title: string;
  description: string;
  meta?: ReactNode;
}
