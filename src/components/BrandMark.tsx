import React from 'react';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
}

export function BrandMark({ variant = 'dark' }: BrandMarkProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#171717]';
  const markBg = variant === 'light' ? '#FFFFFF' : '#171717';
  const markFg = variant === 'light' ? '#171717' : '#FFFFFF';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${textColor}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="10" fill={markBg} />
        <path d="M16 16H24V28H40V16H48V48H40V35H24V48H16V16Z" fill={markFg} />
        <rect x="40" y="16" width="8" height="8" fill="#F26A21" />
        <rect x="16" y="40" width="8" height="8" fill="#F26A21" />
      </svg>
      <span className="font-[var(--font-display)] text-lg font-bold tracking-tight">
        HaTu Labs
      </span>
    </span>
  );
}
