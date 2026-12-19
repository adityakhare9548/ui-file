import React from 'react';

interface IconProps {
  className?: string;
}

/** Custom minimal geometric brand marks — no generic icon bloat. */
export const ArrowUpRightMark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M4.5 11.5L11.5 4.5" />
    <path d="M6 4.5H11.5V10" />
  </svg>
);

export const ArrowDownMark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M8 3.5V12.5" />
    <path d="M4.5 9L8 12.5L11.5 9" />
  </svg>
);

export const ArrowUpMark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M8 12.5V3.5" />
    <path d="M4.5 7L8 3.5L11.5 7" />
  </svg>
);

export const CloseMark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M3.5 3.5L12.5 12.5" />
    <path d="M12.5 3.5L3.5 12.5" />
  </svg>
);

export const SunMark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="2.8" />
    <path d="M8 1.5V3" />
    <path d="M8 13V14.5" />
    <path d="M1.5 8H3" />
    <path d="M13 8H14.5" />
    <path d="M3.4 3.4L4.45 4.45" />
    <path d="M11.55 11.55L12.6 12.6" />
    <path d="M12.6 3.4L11.55 4.45" />
    <path d="M4.45 11.55L3.4 12.6" />
  </svg>
);

export const MoonMark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M13.2 9.9A5.5 5.5 0 0 1 6.1 2.8a5.5 5.5 0 1 0 7.1 7.1Z" />
  </svg>
);

export const CopyMark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="0.5" />
    <path d="M3 10.5V3H10.5" />
  </svg>
);

export const CheckMark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="square"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 8.5L6.5 12L13 4.5" />
  </svg>
);

export const ASMonogram: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1"
      y="1"
      width="30"
      height="30"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeOpacity="0.35"
    />
    <path
      d="M8.5 22.5L13.5 9.5L16.8 18"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <path d="M10.4 18.2H15.2" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M23.2 12.2C22.4 10.8 21.1 10.2 19.6 10.5C18.1 10.8 17.4 11.9 17.6 13.1C17.8 14.3 18.9 14.8 20.5 15.2C22.1 15.6 23.4 16.3 23.4 18.1C23.4 19.8 21.8 21.1 19.7 21.1C18.2 21.1 16.9 20.5 16.2 19.4"
      stroke="var(--accent)"
      strokeWidth="1.5"
      strokeLinecap="square"
    />
  </svg>
);
