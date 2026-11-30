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
    Official APP Group Logo:
    - Direct asset imported from client: /app-group-logo.webp
    - Features the official stylized diagonal "A" with cyan & yellow bars, 
      dimensional "PP" in dual blue tones, and "POST SUPPLIES & SERVICES" text.
    - When on dark backgrounds (Hero, Footer), a soft contrast-optimized pill/container
      ensures maximum clarity and legibility of the blue & cyan tones without distorting the mark.
  */

  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex items-center justify-center rounded-xl transition-all duration-200 ${
          isLight
            ? 'bg-white/95 p-1.5 shadow-sm border border-white/80'
            : 'p-0.5'
        }`}
      >
        <img
          src="/app-group-logo.webp"
          alt="APP Group — Precision Scientific & Laboratory Equipment"
          className="h-full w-auto max-h-10 sm:max-h-12 object-contain block"
          loading="eager"
        />
      </div>

      {showTagline && (
        <div className="hidden sm:flex flex-col justify-center leading-none pl-1 border-l border-white/20">
          <span
            className={`font-bold text-sm tracking-wide ${
              isLight ? 'text-white' : 'text-[#102A43]'
            }`}
          >
            APP GROUP
          </span>
          <span
            className={`text-[9px] uppercase tracking-wider font-mono mt-0.5 font-medium ${
              isLight ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Scientific & Laboratory Equipment
          </span>
        </div>
      )}
    </div>
  );
};
