import React from 'react';

interface KianyLogoProps {
  variant?: 'light-bg' | 'dark-bg';
  size?: 'navbar' | 'footer';
  className?: string;
}

/**
 * High-resolution vector rendering of the Kiany Construction brand mark:
 * - Electric Construction Yellow (#F1D329) circular emblem
 * - Distinctive architectural house roofline with white structural detailing
 * - Teal (#147F80) & Deep Teal (#105C61) house body and framing square symbol
 * - Bold Barlow architectural wordmark
 */
export const KianyLogo: React.FC<KianyLogoProps> = ({
  variant = 'light-bg',
  size = 'navbar',
  className = '',
}) => {
  const isDarkBg = variant === 'dark-bg';
  const emblemSize =
    size === 'footer'
      ? 'h-16 w-16 sm:h-[72px] sm:w-[72px]'
      : 'h-12 w-12 sm:h-14 sm:w-14 lg:h-[62px] lg:w-[62px]';

  const primaryWordColor = isDarkBg ? 'text-white' : 'text-[#105C61]';
  const subWordColor = isDarkBg ? 'text-[#F1D329]' : 'text-[#147F80]';

  return (
    <span className={`inline-flex items-center gap-3 sm:gap-3.5 select-none ${className}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${emblemSize} shrink-0 drop-shadow-sm`}
        aria-hidden="true"
      >
        {/* Electric Yellow Circular Backdrop */}
        <circle cx="60" cy="60" r="57" fill="#F1D329" />
        <circle cx="60" cy="60" r="53" stroke="#105C61" strokeWidth="3" />

        {/* Architectural Roofline */}
        <path
          d="M25 58L60 25L95 58"
          stroke="#105C61"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M31 56L60 29L89 56"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Teal House Structure */}
        <path
          d="M35 55V88H85V55"
          fill="#147F80"
          stroke="#105C61"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* White Architectural Window & Entryway */}
        <rect x="43" y="62" width="13" height="13" rx="1.5" fill="#FFFFFF" />
        <path d="M49.5 62V75M43 68.5H56" stroke="#147F80" strokeWidth="1.8" />
        <rect x="63" y="62" width="14" height="26" rx="1.5" fill="#FFFFFF" />
        <circle cx="66.5" cy="75" r="1.4" fill="#105C61" />

        {/* Construction Framing Square Symbol */}
        <path
          d="M78 30H89V43"
          stroke="#105C61"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M28 88H92"
          stroke="#105C61"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none whitespace-nowrap">
        <span
          className={`font-display font-black tracking-tight transition-colors duration-200 ${primaryWordColor} ${
            size === 'footer' ? 'text-2xl sm:text-[28px]' : 'text-xl sm:text-2xl lg:text-[27px]'
          }`}
        >
          KIANY
        </span>
        <span
          className={`font-display font-extrabold tracking-[0.12em] uppercase transition-colors duration-200 ${subWordColor} ${
            size === 'footer' ? 'text-xs sm:text-sm mt-0.5' : 'text-[11px] sm:text-xs mt-0.5'
          }`}
        >
          CONSTRUCTION
        </span>
      </span>
    </span>
  );
};
