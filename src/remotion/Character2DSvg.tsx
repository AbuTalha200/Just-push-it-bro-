import React from 'react';
import { Img } from 'remotion';

interface HoodieCharacterProps {
  /** Walk/push cycle angle in radians for crisp bobbing/stepping */
  walkCycle?: number;
  /** Forward torso lean in degrees while pushing */
  leanDeg?: number;
  /** Pose matching attached 01.png (pushing) & 02.png (walking/standing) */
  pose?: 'pushing' | 'walking' | 'standing' | 'shocked';
  /** Horizontal facing direction */
  facing?: 'right' | 'left';
  width?: number;
  height?: number;
}

const PIXEL_PUSH_SRC = '/assets/pixel-char-push.png';
const PIXEL_WALK_SRC = '/assets/pixel-char-walk.png';

/**
 * Authentic 2D Pixelated Hoodie Character directly rendered from the user's attached
 * 01.png (pushing lunge) and 02.png (walking stride) sprites with transparent backgrounds
 * and crisp nearest-neighbor pixel rendering (image-rendering: pixelated).
 */
export const HoodieCharacter2DSvg: React.FC<HoodieCharacterProps> = ({
  walkCycle = 0,
  leanDeg = 0,
  pose = 'pushing',
  facing = 'right',
  width = 250,
  height = 350,
}) => {
  const isPushing = pose === 'pushing';
  // pixel-char-push.png naturally faces RIGHT; pixel-char-walk.png naturally faces LEFT
  const naturalFacing: 'right' | 'left' = isPushing ? 'right' : 'left';
  const flipX = facing === naturalFacing ? 1 : -1;

  // Crisp pixel-art step bounce during active push or walking exit
  const bobY =
    pose === 'pushing' || pose === 'walking'
      ? Math.round(-Math.abs(Math.sin(walkCycle)) * 7)
      : 0;
  const tiltDeg =
    pose === 'pushing'
      ? Math.min(4, Math.max(-2, (leanDeg - 10) * 0.25))
      : pose === 'walking'
        ? Math.sin(walkCycle) * 2.2
        : pose === 'shocked'
          ? -2.5
          : 0;

  return (
    <div
      role="img"
      aria-label="2D Pixelated Hoodie Character"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      {/* Grounded contact shadow ellipse under sneakers */}
      <div
        style={{
          position: 'absolute',
          bottom: '4px',
          left: '50%',
          width: isPushing ? '84%' : '68%',
          height: '18px',
          transform: 'translateX(-50%)',
          borderRadius: '9999px',
          background: 'rgba(10, 10, 14, 0.34)',
          filter: 'blur(6px)',
        }}
      />
      <Img
        src={isPushing ? PIXEL_PUSH_SRC : PIXEL_WALK_SRC}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'center bottom',
          imageRendering: 'pixelated',
          transform: `translate3d(0, ${bobY}px, 0) scaleX(${flipX}) rotate(${tiltDeg}deg)`,
          transformOrigin: 'center bottom',
          filter: 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.34))',
        }}
      />
    </div>
  );
};

/**
 * Matching 16-bit 2D Pixelated Agency Representative character standing opposite
 * the pixelated hoodie character in Scene 4 Part 2 B-roll asking "2000rs for editing".
 * Built on a true integer pixel grid with shapeRendering="crispEdges" and thick #111114
 * pixel outlines to match 01.png & 02.png seamlessly.
 */
export const AgencyRep2DSvg: React.FC<{
  gesturePhase?: number;
  width?: number;
  height?: number;
}> = ({ gesturePhase = 0, width = 264, height = 408 }) => {
  const handOffsetY = Math.round(Math.sin(gesturePhase) * 1.4);

  return (
    <div
      role="img"
      aria-label="2D Pixelated Agency Representative"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      {/* Floor contact shadow */}
      <div
        style={{
          position: 'absolute',
          bottom: '4px',
          left: '50%',
          width: '66%',
          height: '18px',
          transform: 'translateX(-50%)',
          borderRadius: '9999px',
          background: 'rgba(10, 10, 14, 0.32)',
          filter: 'blur(6px)',
        }}
      />
      <svg
        width={width}
        height={height}
        viewBox="0 0 36 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="crispEdges"
        style={{
          imageRendering: 'pixelated',
          filter: 'drop-shadow(0 10px 18px rgba(0, 0, 0, 0.32))',
        }}
      >
        {/* Pixel Hair (sleek combed agency cut, dark outline #111114) */}
        <rect x="13" y="2" width="11" height="2" fill="#111114" />
        <rect x="11" y="4" width="15" height="2" fill="#111114" />
        <rect x="12" y="4" width="12" height="3" fill="#23242D" />
        <rect x="14" y="4" width="6" height="1" fill="#3F4252" />
        <rect x="23" y="6" width="3" height="7" fill="#111114" />
        <rect x="22" y="6" width="2" height="6" fill="#23242D" />

        {/* Pixel Face (facing left toward hoodie guy) */}
        <rect x="11" y="7" width="12" height="9" fill="#111114" />
        <rect x="12" y="7" width="10" height="8" fill="#F2B888" />
        <rect x="12" y="7" width="3" height="8" fill="#FAD0A8" />
        <rect x="19" y="12" width="3" height="3" fill="#D99666" />
        {/* Ear */}
        <rect x="22" y="10" width="2" height="3" fill="#F2B888" />
        <rect x="24" y="10" width="1" height="3" fill="#111114" />

        {/* Pixel Glasses + Eye */}
        <rect x="11" y="9" width="7" height="3" fill="#111114" />
        <rect x="12" y="10" width="4" height="1" fill="#E0F2FE" />
        <rect x="13" y="10" width="1" height="1" fill="#111114" />
        <rect x="18" y="10" width="4" height="1" fill="#111114" />
        {/* Smug Mouth */}
        <rect x="12" y="13" width="3" height="1" fill="#9A5438" />

        {/* Neck & Crisp White Shirt Collar */}
        <rect x="16" y="15" width="5" height="3" fill="#111114" />
        <rect x="17" y="15" width="3" height="2" fill="#E2A476" />
        <rect x="14" y="17" width="9" height="4" fill="#111114" />
        <rect x="15" y="18" width="6" height="4" fill="#FFFFFF" />
        {/* Crimson Agency Tie */}
        <rect x="16" y="19" width="2" height="11" fill="#DF0505" />
        <rect x="16" y="20" width="1" height="9" fill="#FF3B3B" />

        {/* Pixel Tailored Dark Navy/Charcoal Blazer */}
        <rect x="12" y="18" width="14" height="17" fill="#111114" />
        <rect x="13" y="19" width="3" height="14" fill="#2A2D39" />
        <rect x="18" y="19" width="7" height="14" fill="#2A2D39" />
        <rect x="22" y="20" width="3" height="12" fill="#1C1E26" />
        {/* White Shirt V + Crimson Tie foreground */}
        <rect x="15" y="18" width="3" height="6" fill="#FFFFFF" />
        <rect x="16" y="19" width="2" height="10" fill="#DF0505" />
        {/* Pocket square */}
        <rect x="20" y="22" width="3" height="1" fill="#FF3B3B" />

        {/* Extended Left Hand (gesturing price quote to the left!) */}
        <g transform={`translate(0, ${handOffsetY})`}>
          <rect x="5" y="23" width="10" height="5" fill="#111114" />
          <rect x="8" y="24" width="7" height="3" fill="#2A2D39" />
          <rect x="7" y="24" width="1" height="3" fill="#FFFFFF" />
          <rect x="4" y="24" width="3" height="3" fill="#F2B888" />
          <rect x="3" y="24" width="1" height="3" fill="#111114" />
        </g>

        {/* Back Arm holding sleek Pixel Briefcase */}
        <rect x="24" y="22" width="4" height="12" fill="#111114" />
        <rect x="25" y="23" width="2" height="9" fill="#1E2029" />
        <rect x="25" y="32" width="2" height="2" fill="#F2B888" />
        {/* Briefcase */}
        <rect x="24" y="34" width="9" height="8" fill="#111114" />
        <rect x="25" y="35" width="7" height="6" fill="#3F3F46" />
        <rect x="25" y="37" width="7" height="1" fill="#18181B" />
        <rect x="28" y="36" width="2" height="2" fill="#FBBF24" />

        {/* Pixel Suit Trousers */}
        <rect x="13" y="34" width="12" height="16" fill="#111114" />
        <rect x="14" y="35" width="4" height="14" fill="#222530" />
        <rect x="20" y="35" width="4" height="14" fill="#1B1D26" />
        <rect x="18" y="39" width="2" height="11" fill="#111114" />

        {/* Pixel Polished Black Dress Shoes */}
        <rect x="10" y="49" width="8" height="4" fill="#111114" />
        <rect x="11" y="50" width="6" height="2" fill="#27272A" />
        <rect x="12" y="50" width="2" height="1" fill="#52525B" />

        <rect x="19" y="49" width="7" height="4" fill="#111114" />
        <rect x="20" y="50" width="5" height="2" fill="#27272A" />
      </svg>
    </div>
  );
};
