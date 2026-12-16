import React from 'react';

interface DollarBillSvgProps {
  /** 'left' tilts counter-clockwise with curved right-to-left flutter; 'right' mirrors cleanly */
  variant: 'left' | 'right';
  width?: number;
  height?: number;
  className?: string;
}

/**
 * High-resolution transparent-background illustrated US Dollar banknote
 * styled after fluttering currency cutouts (pngegg png-ysmmy reference).
 * Pure inline SVG for instant 1080x1920 sharpness in Remotion & browser preview.
 */
export const DollarBillSvg: React.FC<DollarBillSvgProps> = ({
  variant,
  width = 230,
  height = 128,
  className,
}) => {
  const uid = variant === 'left' ? 'dl' : 'dr';
  const flipTransform = variant === 'right' ? 'translate(260, 0) scale(-1, 1)' : undefined;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 260 144"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-paper`} x1="12" y1="16" x2="248" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DCE6CF" />
          <stop offset="32%" stopColor="#C3D5AF" />
          <stop offset="56%" stopColor="#E4ECDA" />
          <stop offset="82%" stopColor="#AEC496" />
          <stop offset="100%" stopColor="#94AE79" />
        </linearGradient>

        <linearGradient id={`${uid}-fold`} x1="95" y1="8" x2="178" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="45%" stopColor="#26401E" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
        </linearGradient>

        <linearGradient id={`${uid}-ink`} x1="20" y1="20" x2="240" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2C4924" />
          <stop offset="50%" stopColor="#1E3618" />
          <stop offset="100%" stopColor="#2E4D25" />
        </linearGradient>

        <filter id={`${uid}-shadow`} x="-10%" y="-15%" width="125%" height="145%">
          <feDropShadow dx="0" dy="9" stdDeviation="7" floodColor="#0A1408" floodOpacity="0.34" />
        </filter>
      </defs>

      <g transform={flipTransform} filter={`url(#${uid}-shadow)`}>
        {/* Curved fluttering banknote silhouette */}
        <path
          d="M 22 36 C 72 16, 152 10, 232 28 C 240 58, 245 84, 242 114 C 176 98, 96 104, 28 126 C 18 96, 15 66, 22 36 Z"
          fill={`url(#${uid}-paper)`}
          stroke="#2E4A25"
          strokeWidth="2.4"
        />

        {/* Subtle 3D paper wave shading */}
        <path
          d="M 22 36 C 72 16, 152 10, 232 28 C 240 58, 245 84, 242 114 C 176 98, 96 104, 28 126 C 18 96, 15 66, 22 36 Z"
          fill={`url(#${uid}-fold)`}
        />

        {/* Inner engraved guilloche frame */}
        <path
          d="M 32 43 C 78 25, 150 20, 222 36 C 229 61, 233 82, 231 104 C 170 90, 98 95, 38 114 C 30 89, 27 65, 32 43 Z"
          fill="none"
          stroke={`url(#${uid}-ink)`}
          strokeWidth="2.2"
        />
        <path
          d="M 38 48 C 82 32, 148 27, 215 42 C 221 63, 225 81, 223 98 C 166 85, 100 90, 44 107 C 37 86, 34 66, 38 48 Z"
          fill="none"
          stroke="#3D6132"
          strokeWidth="1"
          strokeDasharray="3 2.5"
        />

        {/* Subtle engraving lines across bill face */}
        <path d="M 46 66 C 95 52, 155 49, 214 60" stroke="#365A2B" strokeOpacity="0.22" strokeWidth="1" />
        <path d="M 48 80 C 98 67, 156 64, 215 74" stroke="#365A2B" strokeOpacity="0.22" strokeWidth="1" />
        <path d="M 50 93 C 102 81, 158 78, 216 88" stroke="#365A2B" strokeOpacity="0.22" strokeWidth="1" />

        {/* Left Federal Reserve Seal */}
        <circle cx="72" cy="75" r="14" fill="#D5E3C5" stroke="#25421D" strokeWidth="1.6" />
        <circle cx="72" cy="75" r="10.5" fill="none" stroke="#25421D" strokeWidth="0.9" strokeDasharray="2 1.6" />
        <text
          x="72"
          y="80"
          textAnchor="middle"
          fill="#1F3918"
          fontSize="13"
          fontWeight="800"
          fontFamily="Georgia, serif"
        >
          $
        </text>

        {/* Center engraved oval portrait medallion */}
        <ellipse
          cx="132"
          cy="68"
          rx="27"
          ry="31"
          transform="rotate(-4 132 68)"
          fill="#EBF2E2"
          stroke="#233E1C"
          strokeWidth="2.4"
        />
        <ellipse
          cx="132"
          cy="68"
          rx="22"
          ry="26"
          transform="rotate(-4 132 68)"
          fill="#D4E2C4"
          stroke="#3A5D2F"
          strokeWidth="1.2"
        />

        {/* Crisp bold Dollar symbol centerpiece inside medallion */}
        <text
          x="132"
          y="80"
          textAnchor="middle"
          fill="#1B3515"
          fontSize="35"
          fontWeight="900"
          fontFamily="Georgia, serif"
          transform="rotate(-4 132 68)"
        >
          $
        </text>

        {/* Right Treasury Seal & serial accent */}
        <circle cx="190" cy="72" r="12.5" fill="#70A358" fillOpacity="0.28" stroke="#2E6B24" strokeWidth="1.6" />
        <circle cx="190" cy="72" r="8" fill="none" stroke="#2E6B24" strokeWidth="1" strokeDasharray="2 1.5" />
        <path d="M 185 72 L 195 72 M 190 67 L 190 77" stroke="#23571A" strokeWidth="1.4" />

        {/* Corner denominations ("100") */}
        <text
          x="45"
          y="58"
          fill="#1F3B18"
          fontSize="13"
          fontWeight="800"
          fontFamily="Georgia, serif"
          transform="rotate(-8 45 58)"
        >
          100
        </text>
        <text
          x="196"
          y="53"
          fill="#1F3B18"
          fontSize="13"
          fontWeight="800"
          fontFamily="Georgia, serif"
          transform="rotate(6 196 53)"
        >
          100
        </text>
        <text
          x="48"
          y="101"
          fill="#1F3B18"
          fontSize="12"
          fontWeight="800"
          fontFamily="Georgia, serif"
          transform="rotate(-8 48 101)"
        >
          100
        </text>
        <text
          x="196"
          y="94"
          fill="#1F3B18"
          fontSize="12"
          fontWeight="800"
          fontFamily="Georgia, serif"
          transform="rotate(5 196 94)"
        >
          100
        </text>

        {/* Subtle serial code */}
        <text
          x="64"
          y="46"
          fill="#2E6822"
          fontSize="6.5"
          fontWeight="700"
          letterSpacing="0.8"
          fontFamily="monospace"
          transform="rotate(-6 64 46)"
        >
          B 29901482 A
        </text>

        {/* Top paper edge specular glint */}
        <path
          d="M 28 38 C 76 19, 152 14, 228 30"
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};
