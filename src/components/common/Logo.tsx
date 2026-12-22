import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'auto';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = 'h-9',
  variant = 'auto',
  showTagline = false,
}) => {
  /*
    Official APP – BEST SERVICES ASSURED Logo:
    - Direct asset: /fevicon.webp (2624 x 1626)
    - Preserves original proportions and colours without distortion or recolouring.
  */

  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex items-center justify-center rounded-lg transition-all duration-200 ${
          isLight
            ? 'bg-white/95 px-2 py-1 shadow-xs border border-white/80'
            : 'p-0.5'
        }`}
      >
        <img
          src="/fevicon.webp"
          alt="APP – BEST SERVICES ASSURED"
          className="h-full w-auto max-h-[52px] sm:max-h-[58px] object-contain block"
          loading="eager"
        />
      </div>

      {showTagline && (
        <div className="flex flex-col justify-center leading-none pl-2.5 sm:pl-3 border-l border-white/25 min-w-0">
          <span
            className={`font-display font-bold text-[13px] sm:text-[15px] tracking-wide truncate ${
              isLight ? 'text-white' : 'text-[#102A43]'
            }`}
          >
            APP – BEST SERVICES ASSURED
          </span>
          <span
            className={`text-[9px] sm:text-[10px] uppercase tracking-wider font-sans font-medium mt-1 truncate ${
              isLight ? 'text-blue-100/90' : 'text-slate-500'
            }`}
          >
            Analytical Laboratory Equipment
          </span>
        </div>
      )}
    </div>
  );
};
