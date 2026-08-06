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
      padding: 'p-1 px-2.5 rounded-xl'
    },
    md: {
      text: 'text-2xl sm:text-3xl',
      slogan: 'text-[9px] sm:text-[10px]',
      padding: 'p-1.5 px-3 rounded-2xl'
    },
    lg: {
      text: 'text-3xl sm:text-4xl',
      slogan: 'text-[10px] sm:text-[11px]',
      padding: 'p-2 px-3.5 rounded-2xl'
    },
    xl: {
      text: 'text-4xl sm:text-5xl',
      slogan: 'text-xs sm:text-sm',
      padding: 'p-3 px-4 rounded-3xl'
    }
  };

  const { text, slogan, padding } = sizeMap[size];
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
            <span className={`${text} text-[#F39C12] font-black drop-shadow-xs`}>M</span>
            <span className={`${text} text-[#F39C12] font-black drop-shadow-xs`}>a</span>
            <span className={`${text} text-[#F39C12] font-black drop-shadow-xs`}>n</span>
          </div>

          {/* Go - Vibrant Orange */}
          <div className="relative flex items-center text-[#EA580C] font-bold tracking-tight ml-0.5">
            <span className={`${text} text-[#E65100] font-black drop-shadow-xs`}>G</span>
            <span className={`${text} text-[#E65100] font-black drop-shadow-xs`}>o</span>
          </div>
        </div>
      </div>
    </div>
  );
};
