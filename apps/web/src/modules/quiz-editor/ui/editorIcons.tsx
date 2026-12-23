import type { SVGProps } from 'react';

interface EditorIconProps extends SVGProps<SVGSVGElement> {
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

export function ArrowLeftLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </svg>
  );
}

export function ArrowRightLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </svg>
  );
}

export function PlusLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function SortAscLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 19V5" />
      <path d="M6 11l6-6 6 6" />
    </svg>
  );
}

export function SortDescLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 5v14" />
      <path d="M6 13l6 6 6-6" />
    </svg>
  );
}

export function ClockLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function CalendarLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4" />
      <path d="M8 3v4" />
      <path d="M3 10h18" />
    </svg>
  );
}

export function PublishLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 16V4" />
      <path d="M7 9l5-5 5 5" />
      <path d="M5 20h14" />
    </svg>
  );
}

export function EditLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function TrashLineIcon({ size = 16, ...props }: EditorIconProps) {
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

export function CopyLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function CheckLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function CloseLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}

export function WarningLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export function MoreHorizontalLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="5" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function UploadLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M17 8l-5-5-5 5" />
      <path d="M12 3v12" />
    </svg>
  );
}

export function GripLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="9" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="6" r="1" fill="currentColor" stroke="none" />
      <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="9" cy="18" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="18" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function HelpLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export function QuestionCircleLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5" />
      <path d="M12 16.5h.01" />
    </svg>
  );
}

export function SingleChoiceLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function MultiChoiceLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8.5 12.2l2.3 2.3 4.7-5" />
    </svg>
  );
}

export function TypeWordLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M8 9.5v5" />
      <path d="M12 14h4" />
    </svg>
  );
}

export function TypeLettersLineIcon({ size = 16, ...props }: EditorIconProps) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="2.5" y="7" width="5.5" height="10" rx="1.5" />
      <rect x="9.25" y="7" width="5.5" height="10" rx="1.5" />
      <rect x="16" y="7" width="5.5" height="10" rx="1.5" />
    </svg>
  );
}
