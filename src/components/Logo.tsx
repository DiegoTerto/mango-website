import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSlogan?: boolean;
  variant?: 'light' | 'dark' | 'sticker';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showSlogan = true,
  variant = 'sticker',
  className = ''
}) => {
  const sizeMap = {
    sm: {
      text: 'text-xl sm:text-2xl',
      slogan: 'text-[8px] sm:text-[9px]',
      leafM: 'absolute -top-1.5 -left-1 w-2.5 h-2.5 text-[#227B38] transform -rotate-12 pointer-events-none',
      leafO: 'absolute -top-1.5 -right-0.5 w-2.5 h-2.5 text-[#227B38] transform rotate-45 pointer-events-none',
      padding: 'p-1 px-2.5 rounded-xl'
    },
    md: {
      text: 'text-2xl sm:text-3xl',
      slogan: 'text-[9px] sm:text-[10px]',
      leafM: 'absolute -top-1.5 -left-1.5 w-3 h-3 text-[#227B38] transform -rotate-12 pointer-events-none',
      leafO: 'absolute -top-2 -right-1 w-3 h-3 text-[#227B38] transform rotate-45 pointer-events-none',
      padding: 'p-1.5 px-3 rounded-2xl'
    },
    lg: {
      text: 'text-3xl sm:text-4xl',
      slogan: 'text-[10px] sm:text-[11px]',
      leafM: 'absolute -top-2 -left-1.5 w-3.5 h-3.5 text-[#227B38] transform -rotate-12 pointer-events-none',
      leafO: 'absolute -top-2.5 -right-1 w-3.5 h-3.5 text-[#227B38] transform rotate-45 pointer-events-none',
      padding: 'p-2 px-3.5 rounded-2xl'
    },
    xl: {
      text: 'text-4xl sm:text-5xl',
      slogan: 'text-xs sm:text-sm',
      leafM: 'absolute -top-2.5 -left-2 w-4 h-4 text-[#227B38] transform -rotate-12 pointer-events-none',
      leafO: 'absolute -top-3 -right-1.5 w-4 h-4 text-[#227B38] transform rotate-45 pointer-events-none',
      padding: 'p-3 px-4 rounded-3xl'
    }
  };

  const { text, slogan, leafM, leafO, padding } = sizeMap[size];
  const isSticker = variant === 'sticker';

  return (
    <div className={`inline-flex items-center justify-center transition-transform hover:scale-105 ${className}`}>
      <div className={`relative flex flex-col items-center justify-center ${padding} ${
        isSticker ? 'bg-[#FFF5EA] shadow-xs border border-amber-200/60' : ''
      }`}>
        {/* Slogan */}
        {showSlogan && (
          <span className={`font-fredoka font-semibold text-[#227B38] tracking-[0.2em] uppercase mb-1 drop-shadow-xs ${slogan}`}>
            TEMPEROU, VIROU
          </span>
        )}

        {/* Brand Name Text: ManGo */}
        <div className="flex items-center font-fredoka leading-none select-none">
          {/* Man - Golden Yellow */}
          <div className="relative flex items-center text-[#F59E0B] font-bold tracking-tight">
            {/* Green Leaf on top left of M */}
            <svg
              className={leafM}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M17 3C10 3 4 8 4 15C4 18.3 6.7 21 10 21C17 21 21 13 21 5C21 3.9 20.1 3 19 3H17ZM10 19C7.8 19 6 17.2 6 15C6 10.3 10.3 6.6 15.5 5.3C13 8.8 11.8 13.1 12 17.5C11.3 18.5 10.4 19 10 19Z" />
            </svg>
            <span className={`${text} text-[#F39C12] font-black drop-shadow-xs`}>M</span>
            <span className={`${text} text-[#F39C12] font-black drop-shadow-xs`}>a</span>
            <span className={`${text} text-[#F39C12] font-black drop-shadow-xs`}>n</span>
          </div>

          {/* Go - Vibrant Orange */}
          <div className="relative flex items-center text-[#EA580C] font-bold tracking-tight ml-0.5">
            <span className={`${text} text-[#E65100] font-black drop-shadow-xs`}>G</span>
            <div className="relative inline-flex items-center">
              <span className={`${text} text-[#E65100] font-black drop-shadow-xs`}>o</span>
              {/* Green Leaf on top right of o */}
              <svg
                className={leafO}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17 3C10 3 4 8 4 15C4 18.3 6.7 21 10 21C17 21 21 13 21 5C21 3.9 20.1 3 19 3H17ZM10 19C7.8 19 6 17.2 6 15C6 10.3 10.3 6.6 15.5 5.3C13 8.8 11.8 13.1 12 17.5C11.3 18.5 10.4 19 10 19Z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
