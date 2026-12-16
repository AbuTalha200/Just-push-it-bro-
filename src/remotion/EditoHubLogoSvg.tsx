import React from 'react';

interface EditoHubLogoProps {
  width?: number;
  height?: number;
  darkSurface?: boolean;
}

/**
 * High-resolution vector recreation of the EditoHub emblem from Video-91771 (ref-scene2.jpg):
 * sleek curved play-ribbon pen-nib mark paired with stacked bold "EDITO / HUB".
 */
export const EditoHubLogoSvg: React.FC<EditoHubLogoProps> = ({
  width = 340,
  height = 148,
  darkSurface = false,
}) => {
  const textColor = darkSurface ? '#FFFFFF' : '#18181B';
  const dividerColor = darkSurface ? 'rgba(255,255,255,0.22)' : 'rgba(17,17,20,0.18)';

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 340 148"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="EditoHub Logo"
    >
      <defs>
        <linearGradient id="ehRibbon" x1="20" y1="18" x2="110" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="32%" stopColor="#D4D4D8" />
          <stop offset="68%" stopColor="#52525B" />
          <stop offset="100%" stopColor="#18181B" />
        </linearGradient>
        <linearGradient id="ehCrimson" x1="56" y1="26" x2="112" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF3B3B" />
          <stop offset="52%" stopColor="#DF0505" />
          <stop offset="100%" stopColor="#8F0000" />
        </linearGradient>
        <filter id="ehMarkShadow" x="-15%" y="-15%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#000000" floodOpacity="0.32" />
        </filter>
      </defs>

      {/* Curved Play-Ribbon Pen-Nib Mark */}
      <g filter="url(#ehMarkShadow)">
        {/* Left vertical ribbon sweep */}
        <path
          d="M 28 36 C 28 24, 44 20, 52 28 L 52 96 C 52 108, 36 112, 28 102 Z"
          fill="url(#ehRibbon)"
        />
        {/* Dynamic Crimson/Metallic Play Loop */}
        <path
          d="M 52 28 C 60 20, 74 22, 84 32 L 108 58 C 118 68, 116 84, 102 92 L 62 112 C 54 116, 48 110, 48 102 L 48 82 L 86 72 L 52 46 Z"
          fill="url(#ehCrimson)"
        />
        {/* Crisp Play-Arrow Specular Inner Cut */}
        <path
          d="M 56 49 L 86 71 L 56 85 Z"
          fill={darkSurface ? '#12121A' : '#FFFFFF'}
          fillOpacity={darkSurface ? 0.85 : 0.92}
        />
        {/* Pen-nib downward anchor tip */}
        <path
          d="M 24 108 L 56 108 L 40 132 Z"
          fill={darkSurface ? '#F4F4F5' : '#18181B'}
        />
      </g>

      {/* Subtle Vertical Divider */}
      <line x1="138" y1="30" x2="138" y2="118" stroke={dividerColor} strokeWidth="2.5" strokeLinecap="round" />

      {/* Stacked Bold "EDITO / HUB" Wordmark */}
      <text
        x="156"
        y="71"
        fill={textColor}
        fontFamily="Outfit, Plus Jakarta Sans, sans-serif"
        fontSize="48"
        fontWeight="900"
        letterSpacing="0.03em"
      >
        EDITO
      </text>
      <text
        x="156"
        y="116"
        fill="#EF1D1D"
        fontFamily="Outfit, Plus Jakarta Sans, sans-serif"
        fontSize="48"
        fontWeight="900"
        letterSpacing="0.04em"
      >
        HUB
      </text>
    </svg>
  );
};

/**
 * Crisp transparent-background editorial graphic representing a delayed Freelancer
 * (open laptop + stalled render bar + overdue alarm clock) designed to tuck behind
 * Scene 3's "Freelancers" display text with 3-4% overshoot and rich depth shadow.
 */
export const FreelancerVisualSvg: React.FC<{ width?: number; height?: number }> = ({
  width = 420,
  height = 290,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 420 290"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Delayed Freelancer Laptop and Overdue Clock Illustration"
    >
      <defs>
        <linearGradient id="flScreen" x1="62" y1="54" x2="292" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E2028" />
          <stop offset="100%" stopColor="#0E1015" />
        </linearGradient>
        <linearGradient id="flBody" x1="32" y1="210" x2="328" y2="244" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E4E6EC" />
          <stop offset="50%" stopColor="#B8BDC8" />
          <stop offset="100%" stopColor="#7A808E" />
        </linearGradient>
        <linearGradient id="flClock" x1="256" y1="24" x2="386" y2="154" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF3838" />
          <stop offset="55%" stopColor="#DF0505" />
          <stop offset="100%" stopColor="#8E0000" />
        </linearGradient>
        <filter id="flShadow" x="-16%" y="-16%" width="136%" height="142%">
          <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#000000" floodOpacity="0.48" />
        </filter>
      </defs>

      <g filter="url(#flShadow)">
        {/* Laptop Lid / Frame */}
        <rect
          x="56"
          y="58"
          width="244"
          height="156"
          rx="18"
          fill="#2B2E38"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="3"
        />
        <rect x="68" y="70" width="220" height="132" rx="10" fill="url(#flScreen)" />

        {/* Video Editor Timeline UI inside Laptop Screen */}
        <rect x="84" y="84" width="114" height="58" rx="6" fill="#272A36" />
        <polygon points="134,102 154,113 134,124" fill="#FF3838" />
        <rect x="208" y="84" width="64" height="12" rx="4" fill="#3B3F50" />
        <rect x="208" y="104" width="48" height="10" rx="4" fill="#323644" />
        <rect x="208" y="122" width="56" height="10" rx="4" fill="#DF0505" fillOpacity="0.65" />

        {/* Stalled Timeline Tracks + "DELAYED" Bar */}
        <rect x="84" y="154" width="188" height="12" rx="6" fill="#232631" />
        <rect x="84" y="154" width="76" height="12" rx="6" fill="#FF3838" />
        <rect x="84" y="174" width="188" height="12" rx="6" fill="#232631" />
        <rect x="116" y="174" width="96" height="12" rx="6" fill="#F59E0B" />

        {/* Laptop Base Deck */}
        <path
          d="M 28 214 L 328 214 L 310 238 C 306 244, 298 246, 288 246 L 68 246 C 58 246, 50 244, 46 238 Z"
          fill="url(#flBody)"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="2"
        />
        <rect x="148" y="218" width="60" height="7" rx="3.5" fill="#646976" />

        {/* Overdue Red Alarm / Deadline Clock Popping Top-Right */}
        <g transform="translate(318, 92) rotate(10)">
          {/* Twin Alarm Bells */}
          <path d="M -46 -42 C -54 -56, -34 -68, -20 -58 Z" fill="#B91C1C" stroke="#FFF" strokeWidth="2" />
          <path d="M 46 -42 C 54 -56, 34 -68, 20 -58 Z" fill="#B91C1C" stroke="#FFF" strokeWidth="2" />
          {/* Clock Rim */}
          <circle cx="0" cy="0" r="56" fill="url(#flClock)" stroke="rgba(255,255,255,0.75)" strokeWidth="3.5" />
          <circle cx="0" cy="0" r="44" fill="#FAFAFA" />
          {/* Clock Ticks */}
          <line x1="0" y1="-36" x2="0" y2="-28" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="36" y1="0" x2="28" y2="0" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="0" y1="36" x2="0" y2="28" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="-36" y1="0" x2="-28" y2="0" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
          {/* Overdue Crimson Sector */}
          <path d="M 0 0 L 0 -36 A 36 36 0 0 1 32 16 Z" fill="#DF0505" fillOpacity="0.22" />
          {/* Clock Hands */}
          <line x1="0" y1="0" x2="0" y2="-26" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
          <line x1="0" y1="0" x2="22" y2="11" stroke="#DF0505" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="0" cy="0" r="5.5" fill="#18181B" />
        </g>

        {/* Small "LATE" Floating Tag */}
        <g transform="translate(54, 42) rotate(-8)">
          <rect
            x="0"
            y="0"
            width="104"
            height="38"
            rx="10"
            fill="#DF0505"
            stroke="rgba(255,255,255,0.72)"
            strokeWidth="2.5"
          />
          <text
            x="52"
            y="26"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Outfit, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="0.06em"
          >
            LATE
          </text>
        </g>
      </g>
    </svg>
  );
};
