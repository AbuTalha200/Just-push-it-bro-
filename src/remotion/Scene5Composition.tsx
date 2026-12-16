import React from 'react';
import { AbsoluteFill, Audio, Img, OffthreadVideo, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AUDIO_SFX,
  BespokeTransitionOverlay,
  MasterBgmTrack,
  SceneSfxTrack,
} from './AudioAndTransitions';
import { EditoHubLogoSvg } from './EditoHubLogoSvg';
import {
  MASTER_SCENE_STARTS_FRAMES,
  RAW_VIDEO_SRC,
  SCENE5_AROLL_BG,
  SCENE_5_TIMING,
  VIDEO_FPS,
  computeScene5Motion,
  computeVoiceoverGain,
} from './motionMath';

export interface Scene5CompositionProps {
  renderMode?: 'still' | 'video';
  showGuides?: boolean;
  withBgm?: boolean;
}

const StudioLaptopSvg: React.FC = () => (
  <svg width="118" height="90" viewBox="0 0 118 90" fill="none" role="img" aria-label="Editing Laptop">
    <defs>
      <linearGradient id="s5LapScreen" x1="16" y1="10" x2="102" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1D202A" />
        <stop offset="100%" stopColor="#0D0E14" />
      </linearGradient>
      <linearGradient id="s5LapBase" x1="6" y1="68" x2="112" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F4F4F6" />
        <stop offset="55%" stopColor="#C4C7D0" />
        <stop offset="100%" stopColor="#858A96" />
      </linearGradient>
    </defs>
    <rect x="14" y="10" width="90" height="58" rx="8" fill="#272A34" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
    <rect x="20" y="16" width="78" height="46" rx="4" fill="url(#s5LapScreen)" />
    {/* Timeline tracks inside laptop */}
    <rect x="26" y="22" width="40" height="19" rx="3" fill="#2B2F3D" />
    <polygon points="43,27 52,31.5 43,36" fill="#FF3B3B" />
    <rect x="70" y="22" width="22" height="5" rx="2" fill="#52586B" />
    <rect x="70" y="30" width="16" height="5" rx="2" fill="#DF0505" />
    <rect x="26" y="45" width="66" height="5" rx="2.5" fill="#262936" />
    <rect x="26" y="45" width="44" height="5" rx="2.5" fill="#FF3B3B" />
    <rect x="26" y="53" width="66" height="5" rx="2.5" fill="#262936" />
    <rect x="38" y="53" width="38" height="5" rx="2.5" fill="#F59E0B" />
    {/* Playhead */}
    <line x1="62" y1="42" x2="62" y2="60" stroke="#FFFFFF" strokeWidth="1.8" />
    {/* Metallic Deck */}
    <path d="M 6 68 L 112 68 L 104 79 C 102 82, 98 83, 94 83 L 24 83 C 20 83, 16 82, 14 79 Z" fill="url(#s5LapBase)" />
    <rect x="46" y="70" width="26" height="3.5" rx="1.75" fill="#737885" />
  </svg>
);

const StudioCameraSvg: React.FC = () => (
  <svg width="114" height="90" viewBox="0 0 114 90" fill="none" role="img" aria-label="Cinema Camera">
    <defs>
      <linearGradient id="s5CamBody" x1="16" y1="22" x2="98" y2="76" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#353844" />
        <stop offset="100%" stopColor="#14161D" />
      </linearGradient>
      <radialGradient id="s5LensGlass" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="42%" stopColor="#1E3A8A" />
        <stop offset="85%" stopColor="#090D1A" />
        <stop offset="100%" stopColor="#05060B" />
      </radialGradient>
    </defs>
    {/* Top handle + viewfinder */}
    <rect x="34" y="12" width="40" height="12" rx="4" fill="#232630" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
    <rect x="78" y="16" width="16" height="8" rx="3" fill="#DF0505" />
    {/* Main cinema body */}
    <rect x="14" y="24" width="86" height="54" rx="14" fill="url(#s5CamBody)" stroke="rgba(255,255,255,0.52)" strokeWidth="2.2" />
    {/* REC indicator */}
    <circle cx="86" cy="36" r="4.5" fill="#FF2E2E" />
    <rect x="24" y="33" width="14" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
    {/* Multi-element lens ring */}
    <circle cx="57" cy="52" r="21" fill="#181A22" stroke="#D4D4D8" strokeWidth="3" />
    <circle cx="57" cy="52" r="15" fill="url(#s5LensGlass)" stroke="#DF0505" strokeWidth="1.8" />
    {/* Specular lens glint */}
    <ellipse cx="51" cy="46" rx="4.5" ry="2.8" transform="rotate(-28 51 46)" fill="rgba(255,255,255,0.75)" />
    <circle cx="63" cy="57" r="2" fill="rgba(147,197,253,0.65)" />
  </svg>
);

const StudioHeadphonesSvg: React.FC = () => (
  <svg width="110" height="90" viewBox="0 0 110 90" fill="none" role="img" aria-label="Studio Headphones">
    <defs>
      <linearGradient id="s5Band" x1="20" y1="10" x2="90" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F4F4F5" />
        <stop offset="50%" stopColor="#A1A1AA" />
        <stop offset="100%" stopColor="#3F3F46" />
      </linearGradient>
      <linearGradient id="s5Cup" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FF3B3B" />
        <stop offset="100%" stopColor="#9E0000" />
      </linearGradient>
    </defs>
    {/* Cushioned headband arc */}
    <path
      d="M 22 50 C 22 22, 88 22, 88 50"
      stroke="url(#s5Band)"
      strokeWidth="9"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M 32 28 C 44 21, 66 21, 78 28"
      stroke="#18181B"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />
    {/* Left Earcup */}
    <rect x="13" y="45" width="16" height="33" rx="8" fill="url(#s5Cup)" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
    <rect x="27" y="47" width="8" height="29" rx="4" fill="#18181B" />
    {/* Right Earcup */}
    <rect x="81" y="45" width="16" height="33" rx="8" fill="url(#s5Cup)" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
    <rect x="75" y="47" width="8" height="29" rx="4" fill="#18181B" />
    {/* Soundwave equalizer bars in center */}
    <rect x="43" y="54" width="4.5" height="16" rx="2.25" fill="#FFFFFF" fillOpacity="0.9" />
    <rect x="52.5" y="46" width="4.5" height="28" rx="2.25" fill="#FF3B3B" />
    <rect x="62" y="52" width="4.5" height="18" rx="2.25" fill="#FFFFFF" fillOpacity="0.9" />
  </svg>
);

const BRANCH_COORDS: Record<
  'laptop' | 'camera' | 'headphones',
  { x: number; y: number; path: string; pathLength: number }
> = {
  laptop: {
    x: 215,
    y: 1475,
    path: 'M 470 1165 C 330 1205, 225 1290, 215 1375',
    pathLength: 390,
  },
  camera: {
    x: 540,
    y: 1525,
    path: 'M 540 1165 C 540 1265, 540.5 1355, 540 1465',
    pathLength: 310,
  },
  headphones: {
    x: 865,
    y: 1475,
    path: 'M 610 1165 C 750 1205, 855 1290, 865 1375',
    pathLength: 390,
  },
};

export const Scene5Composition: React.FC<Scene5CompositionProps> = ({
  renderMode = 'video',
  showGuides = false,
  withBgm = false,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fpsScale = fps / VIDEO_FPS;
  const frame = rawFrame / fpsScale;
  const m = computeScene5Motion(frame);

  const footageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${m.cameraScale}) translateY(${m.cameraOffsetYPercent}%)`,
    transformOrigin: 'center center',
    filter: 'brightness(1.06) contrast(1.06) saturate(1.06)',
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#101014',
        overflow: 'hidden',
        fontFamily:
          '"Outfit", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      {/* De-clicked Voiceover Track + Optional Standalone BGM + Synced Openverse SFX */}
      {renderMode === 'video' && (
        <>
          <Audio
            src={RAW_VIDEO_SRC}
            startFrom={Math.round(SCENE_5_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_5_TIMING.sourceEndFrame * fpsScale)}
            volume={(f) =>
              computeVoiceoverGain(f / fpsScale, SCENE_5_TIMING.durationInFrames)
            }
          />
          {withBgm && (
            <MasterBgmTrack
              renderMode={renderMode}
              globalFrameOffset={MASTER_SCENE_STARTS_FRAMES[4]}
            />
          )}
          <SceneSfxTrack
            renderMode={renderMode}
            cues={[
              { frame: 4, src: AUDIO_SFX.pop, volume: 0.34, playbackRate: 1.02 },
              { frame: 30, src: AUDIO_SFX.click, volume: 0.26, playbackRate: 1.12 },
              { frame: 42, src: AUDIO_SFX.click, volume: 0.26, playbackRate: 1.02 },
              { frame: 52, src: AUDIO_SFX.pop, volume: 0.32, playbackRate: 1.08 },
              { frame: 109, src: AUDIO_SFX.whoosh, volume: 0.34, playbackRate: 1.15 },
            ]}
          />
        </>
      )}

      {/* Layer 1: A-Roll C9738 footage matched to retake-free 23.77s - 27.67s */}
      <AbsoluteFill>
        {renderMode === 'still' ? (
          <Img src={SCENE5_AROLL_BG} style={footageStyle} />
        ) : (
          <OffthreadVideo
            src={RAW_VIDEO_SRC}
            muted
            startFrom={Math.round(SCENE_5_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_5_TIMING.sourceEndFrame * fpsScale)}
            style={footageStyle}
          />
        )}
      </AbsoluteFill>

      {/* Layer 2: Soft lower vignette so chest EditoHub hub + 3 branches pop with studio depth */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0) 36%, rgba(8,8,12,0.48) 64%, rgba(6,6,10,0.88) 100%)',
        }}
      />

      {/* Layer 3: Animated Glowing Bezier Branch Connectors (1080x1920 SVG overlay) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        fill="none"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 4,
        }}
      >
        <defs>
          <linearGradient
            id="s5BranchGrad"
            gradientUnits="userSpaceOnUse"
            x1="540"
            y1="1155"
            x2="540"
            y2="1475"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#FF4242" />
            <stop offset="100%" stopColor="#DF0505" />
          </linearGradient>
          <filter id="s5LineGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {m.nodes.map((node) => {
          const cfg = BRANCH_COORDS[node.id];
          const dashOffset = cfg.pathLength * (1 - node.lineProgress);
          return (
            <g key={node.id} opacity={node.lineProgress > 0.01 ? 1 : 0}>
              {/* Outer soft crimson energy halo */}
              <path
                d={cfg.path}
                stroke="rgba(223, 5, 5, 0.52)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={cfg.pathLength}
                strokeDashoffset={dashOffset}
                filter="url(#s5LineGlow)"
              />
              {/* Crisp specular core line */}
              <path
                d={cfg.path}
                stroke="url(#s5BranchGrad)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={cfg.pathLength}
                strokeDashoffset={dashOffset}
              />
            </g>
          );
        })}
      </svg>

      {/* Layer 4: EditoHub Frosted Glass Emblem Popped Directly Over Her Chest Area */}
      <div
        style={{
          position: 'absolute',
          top: '1045px',
          left: '50%',
          opacity: m.logoOpacity,
          transform: `translateX(-50%) translate3d(0, ${m.logoFloatY}px, 0) scale(${m.logoScale})`,
          transformOrigin: 'center center',
          zIndex: 6,
          pointerEvents: 'none',
        }}
      >
        {/* Ambient crimson radial aura */}
        <div
          style={{
            position: 'absolute',
            inset: '-30px',
            borderRadius: '9999px',
            background:
              'radial-gradient(circle, rgba(223, 5, 5, 0.44) 0%, rgba(223, 5, 5, 0) 70%)',
            filter: 'blur(26px)',
          }}
        />
        <div
          style={{
            position: 'relative',
            padding: '22px 42px',
            borderRadius: '44px',
            background:
              'linear-gradient(160deg, rgba(255,255,255,0.92) 0%, rgba(242,243,247,0.82) 100%)',
            backdropFilter: 'blur(24px) saturate(160%)',
            WebkitBackdropFilter: 'blur(24px) saturate(160%)',
            border: '2.5px solid rgba(255, 255, 255, 0.96)',
            boxShadow:
              '0 28px 64px rgba(0, 0, 0, 0.56), 0 0 42px rgba(223, 5, 5, 0.34), inset 0 2px 3px rgba(255,255,255,1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <EditoHubLogoSvg width={290} height={124} darkSurface={false} />
        </div>
      </div>

      {/* Layer 5: 3 Branched Studio Icon Glass Cards (Laptop · Camera · Headphones) */}
      {m.nodes.map((node) => {
        const cfg = BRANCH_COORDS[node.id];
        return (
          <div
            key={node.id}
            style={{
              position: 'absolute',
              left: `${cfg.x}px`,
              top: `${cfg.y}px`,
              opacity: node.opacity,
              transform: `translate(-50%, -50%) translate3d(0, ${node.floatY}px, 0) scale(${node.scale})`,
              transformOrigin: 'center center',
              zIndex: 7,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                width: '240px',
                padding: '24px 20px 20px',
                borderRadius: '34px',
                background:
                  'linear-gradient(155deg, rgba(26, 28, 36, 0.86) 0%, rgba(12, 13, 18, 0.92) 100%)',
                backdropFilter: 'blur(22px) saturate(150%)',
                WebkitBackdropFilter: 'blur(22px) saturate(150%)',
                border: '2.5px solid rgba(255, 255, 255, 0.28)',
                boxShadow:
                  '0 26px 56px rgba(0, 0, 0, 0.62), 0 0 32px rgba(223, 5, 5, 0.26), inset 0 1.5px 2px rgba(255,255,255,0.42)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              {/* Top glass specular highlight */}
              <div
                style={{
                  position: 'absolute',
                  top: '4px',
                  left: '28px',
                  right: '28px',
                  height: '3px',
                  borderRadius: '9999px',
                  background:
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
                }}
              />
              {node.id === 'laptop' && <StudioLaptopSvg />}
              {node.id === 'camera' && <StudioCameraSvg />}
              {node.id === 'headphones' && <StudioHeadphonesSvg />}
              <span
                style={{
                  fontFamily: '"Plus Jakarta Sans", "Outfit", sans-serif',
                  fontSize: '30px',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  letterSpacing: '-0.01em',
                  textShadow: '0 4px 12px rgba(0,0,0,0.65)',
                }}
              >
                {node.label}
              </span>
            </div>
          </div>
        );
      })}

      {/* Layer 6: Bottom Script Lockup (frame_0111.jpg crimson + crisp white pairing) */}
      <div
        style={{
          position: 'absolute',
          bottom: '112px',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: m.captionOpacity,
          transform: `translate3d(0, ${m.captionY}px, 0)`,
          zIndex: 8,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '16px',
          }}
        >
          <span
            style={{
              fontFamily: '"Outfit", sans-serif',
              fontSize: '74px',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              backgroundImage: 'linear-gradient(180deg, #FF5555 0%, #DF0505 55%, #A60000 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 8px 18px rgba(0, 0, 0, 0.85))',
            }}
          >
            expert editors
          </span>
          <span
            style={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontSize: '50px',
              fontWeight: 600,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              textShadow: '0 8px 20px rgba(0, 0, 0, 0.85)',
            }}
          >
            ki team
          </span>
        </div>
      </div>

      {/* Bespoke Warm-Leak Entry & Vertical-Lift Exit Transitions */}
      {frame < 8 && (
        <BespokeTransitionOverlay kind="warm-leak" direction="in" progress={frame / 8} />
      )}
      {m.exitShadowOpacity > 0.01 && (
        <BespokeTransitionOverlay
          kind="vertical-lift"
          direction="out"
          progress={(frame - 108) / 9}
        />
      )}

      {showGuides && (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 10 }}>
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '50%',
              width: '2px',
              background: 'rgba(255, 60, 60, 0.45)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '1130px',
              left: '60px',
              right: '60px',
              borderTop: '2px dashed rgba(255, 255, 255, 0.6)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
