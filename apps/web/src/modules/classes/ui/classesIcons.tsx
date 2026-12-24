import type { SVGProps } from 'react';

interface ClassesIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

function baseProps(size: number, props: SVGProps<SVGSVGElement>): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    ...props,
  };
}

export function PlusLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function ArrowLeftLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </svg>
  );
}

export function ArrowRightLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </svg>
  );
}

export function ChevronRightLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

export function CopyLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function CheckLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function LockLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function TrashLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v5" />
      <path d="M14 11v5" />
    </svg>
  );
}

export function MoreHorizontalLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="5" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BarChartLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M18 20V10" />
      <path d="M12 20V4" />
      <path d="M6 20v-6" />
    </svg>
  );
}

export function UserPlusLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="8.5" cy="7" r="4" />
      <path d="M20 8v6" />
      <path d="M23 11h-6" />
    </svg>
  );
}

export function HourglassLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M5 22h14" />
      <path d="M5 2h14" />
      <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
      <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
    </svg>
  );
}

export function BellLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

export function MailLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 6L2 7" />
    </svg>
  );
}

export function WarningLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export function RefreshLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v6h-6" />
    </svg>
  );
}

export function UsersLineIcon({ size = 16, ...props }: ClassesIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
