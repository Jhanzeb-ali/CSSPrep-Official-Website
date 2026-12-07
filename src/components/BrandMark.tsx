import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'light', size = 'md' }) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 38 : 32;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  const markColor = variant === 'dark' ? '#FFFFFF' : '#1E40AF';
  const diamondColor = variant === 'dark' ? '#3B82F6' : '#1E40AF';
  const cssTextColor = variant === 'dark' ? 'text-white' : 'text-[#0F172A]';
  const prepTextColor = variant === 'dark' ? 'text-blue-300' : 'text-[#1E40AF]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top floating diamond */}
        <path d="M32 4L39 11L32 18L25 11L32 4Z" fill={diamondColor} />
        {/* Hexagon framing upward arrow */}
        <path
          d="M24 17.2L10 25.3V45.7L32 58.5L54 45.7V25.3L40 17.2V24.6L47.5 29V42L35.2 49.1V32.5H42L32 21.5L22 32.5H28.8V49.1L16.5 42V29L24 24.6V17.2Z"
          fill={markColor}
        />
      </svg>
      <span className={`${textSize} tracking-tight leading-none whitespace-nowrap shrink-0`}>
        <span className={`font-extrabold ${cssTextColor}`}>CSS</span>
        <span className={`font-semibold ${prepTextColor}`}>Prep</span>
      </span>
    </span>
  );
};
