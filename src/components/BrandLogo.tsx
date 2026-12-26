import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light' | 'mark';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill={isLight ? '#10243D' : '#091629'}
          stroke={isLight ? '#274770' : 'none'}
          strokeWidth={isLight ? '1' : undefined}
        />
        <path
          d="M11 10.5L20 21.5V31"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29 10.5L20 21.5"
          stroke="#3478F6"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="29" cy="10.5" r="2.75" fill="#53C9ED" />
      </svg>

      {variant !== 'mark' && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-heading text-[1.08rem] font-extrabold tracking-[-0.02em] ${
              isLight ? 'text-white' : 'text-navy-900'
            }`}
          >
            Yukti
          </span>
          <span
            className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] ${
              isLight ? 'text-slate-300' : 'text-brand-muted'
            }`}
          >
            Intelligence
          </span>
        </span>
      )}
    </span>
  );
}
