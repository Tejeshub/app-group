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
          className="h-full w-auto max-h-9 sm:max-h-10 object-contain block"
          loading="eager"
        />
      </div>

      {showTagline && (
        <div className="hidden sm:flex flex-col justify-center leading-none pl-2.5 border-l border-white/25">
          <span
            className={`font-display font-bold text-xs sm:text-sm tracking-wide ${
              isLight ? 'text-white' : 'text-[#102A43]'
            }`}
          >
            APP – BEST SERVICES ASSURED
          </span>
          <span
            className={`text-[9px] uppercase tracking-wider font-mono mt-0.5 font-medium ${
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
