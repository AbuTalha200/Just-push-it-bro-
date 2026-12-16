import React from 'react';
import { AbsoluteFill, Audio, useCurrentFrame, useVideoConfig } from 'remotion';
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
  SCENE_7_TIMING,
  VIDEO_FPS,
  computeScene7Motion,
  computeVoiceoverGain,
} from './motionMath';

export interface Scene7CompositionProps {
  renderMode?: 'still' | 'video';
  showGuides?: boolean;
  withBgm?: boolean;
}

interface TreeNodeLayout {
  x: number;
  y: number;
  path: string;
  pathLength: number;
  subtitle: string;
  iconType: 'creators' | 'businesses' | 'youtube' | 'reels' | 'd2c' | 'growth';
}

const TREE_LAYOUT: Record<string, TreeNodeLayout> = {
  'creators-branch': {
    x: 280,
    y: 740,
    path: 'M 475 430 C 445 555, 310 565, 280 658',
    pathLength: 360,
    subtitle: '120+ Channels',
    iconType: 'creators',
  },
  'brands-branch': {
    x: 800,
    y: 740,
    path: 'M 605 430 C 635 555, 770 565, 800 658',
    pathLength: 360,
    subtitle: '45+ Brands',
    iconType: 'businesses',
  },
  'yt-pro': {
    x: 165,
    y: 1185,
    path: 'M 250 822 C 235 960, 175 990, 165 1095',
    pathLength: 330,
    subtitle: 'Long-Form',
    iconType: 'youtube',
  },
  'reels-hub': {
    x: 410,
    y: 1185,
    path: 'M 310 822 C 330 960, 400 990, 410 1095',
    pathLength: 330,
    subtitle: 'Viral Shorts',
    iconType: 'reels',
  },
  'd2c-scale': {
    x: 670,
    y: 1185,
    path: 'M 770 822 C 750 960, 680 990, 670 1095',
    pathLength: 330,
    subtitle: 'Ad Creatives',
    iconType: 'd2c',
  },
  'saas-media': {
    x: 915,
    y: 1185,
    path: 'M 830 822 C 845 960, 905 990, 915 1095',
    pathLength: 330,
    subtitle: 'Retention',
    iconType: 'growth',
  },
};

const NodeBrandIcon: React.FC<{ type: TreeNodeLayout['iconType']; lit: number }> = ({
  type,
  lit,
}) => {
  const accent = lit > 0.35 ? '#FF3838' : '#71717A';
  const bright = lit > 0.35 ? '#FFFFFF' : '#A1A1AA';

  if (type === 'creators') {
    return (
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
        <rect x="5" y="9" width="36" height="28" rx="8" stroke={bright} strokeWidth="3" />
        <polygon points="19,16 31,23 19,30" fill={accent} />
      </svg>
    );
  }
  if (type === 'businesses') {
    return (
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
        <rect x="8" y="15" width="30" height="24" rx="5" stroke={bright} strokeWidth="3" />
        <path d="M 16 15 V 11 C 16 9, 18 7, 20 7 H 26 C 28 7, 30 9, 30 11 V 15" stroke={accent} strokeWidth="3" />
        <line x1="8" y1="25" x2="38" y2="25" stroke={accent} strokeWidth="2.5" />
      </svg>
    );
  }
  if (type === 'youtube') {
    return (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="4" y="10" width="36" height="24" rx="8" fill={accent} />
        <polygon points="18,16 29,22 18,28" fill="#FFFFFF" />
      </svg>
    );
  }
  if (type === 'reels') {
    return (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <rect x="6" y="7" width="32" height="30" rx="9" stroke={bright} strokeWidth="3" />
        <line x1="6" y1="16" x2="38" y2="16" stroke={bright} strokeWidth="2.5" />
        <line x1="15" y1="7" x2="19" y2="16" stroke={accent} strokeWidth="3" />
        <line x1="25" y1="7" x2="29" y2="16" stroke={accent} strokeWidth="3" />
        <polygon points="19,21 28,26 19,31" fill={accent} />
      </svg>
    );
  }
  if (type === 'd2c') {
    return (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
        <polygon points="22,6 37,17 31,36 13,36 7,17" stroke={bright} strokeWidth="3" fill={lit > 0.35 ? 'rgba(223,5,5,0.24)' : 'none'} />
        <polygon points="22,14 29,22 22,30 15,22" fill={accent} />
      </svg>
    );
  }
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
      <polyline points="7,31 17,21 24,26 36,12" stroke={accent} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="27,12 36,12 36,21" stroke={bright} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const Scene7Composition: React.FC<Scene7CompositionProps> = ({
  renderMode = 'video',
  showGuides = false,
  withBgm = false,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fpsScale = fps / VIDEO_FPS;
  const frame = rawFrame / fpsScale;
  const m = computeScene7Motion(frame);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0B0F',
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
            startFrom={Math.round(SCENE_7_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_7_TIMING.sourceEndFrame * fpsScale)}
            volume={(f) =>
              computeVoiceoverGain(f / fpsScale, SCENE_7_TIMING.durationInFrames)
            }
          />
          {withBgm && (
            <MasterBgmTrack
              renderMode={renderMode}
              globalFrameOffset={MASTER_SCENE_STARTS_FRAMES[6]}
            />
          )}
          <SceneSfxTrack
            renderMode={renderMode}
            cues={[
              { frame: 10, src: AUDIO_SFX.swooshBright, volume: 0.32, playbackRate: 0.9 },
              { frame: 52, src: AUDIO_SFX.chime, volume: 0.26, playbackRate: 1.08 },
              { frame: 94, src: AUDIO_SFX.sparkle, volume: 0.32, playbackRate: 1.05 },
              { frame: 150, src: AUDIO_SFX.shutter, volume: 0.28, playbackRate: 1.0 },
            ]}
          />
        </>
      )}

      {/* Layer 1: Architectural Tech B-Roll Stage with Subtle Grid & Crimson Top Aurora */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 24%, rgba(223, 5, 5, 0.24) 0%, rgba(40, 12, 18, 0.16) 40%, #0A0B0F 76%)',
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.24,
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.42) 1.5px, transparent 1.5px)',
          backgroundSize: '42px 42px',
        }}
      />

      {/* Layer 2: Zooming Tree Stage (starts zoomed-in on EditoHub Root, zooms out to reveal whole Tree) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(0, ${m.stageTranslateY}px, 0) scale(${m.stageScale})`,
          transformOrigin: '540px 330px',
          pointerEvents: 'none',
        }}
      >
        {/* Curved Animated Bezier Tree Lines */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          fill="none"
          style={{ position: 'absolute', inset: 0, zIndex: 2 }}
        >
          <defs>
            <linearGradient id="s7ActiveBeam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#FF3D3D" />
              <stop offset="100%" stopColor="#DF0505" />
            </linearGradient>
            <filter id="s7BeamGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {m.nodes.map((node) => {
            const layout = TREE_LAYOUT[node.id];
            if (!layout) return null;
            const dashOffset = layout.pathLength * (1 - node.lineProgress);
            return (
              <g key={node.id}>
                {/* Subtle dormant guide track */}
                <path
                  d={layout.path}
                  stroke="rgba(255, 255, 255, 0.1)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Luminous growing energy path */}
                {node.lineProgress > 0.01 && (
                  <>
                    <path
                      d={layout.path}
                      stroke="rgba(223, 5, 5, 0.62)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={layout.pathLength}
                      strokeDashoffset={dashOffset}
                      filter="url(#s7BeamGlow)"
                    />
                    <path
                      d={layout.path}
                      stroke="url(#s7ActiveBeam)"
                      strokeWidth="4.8"
                      strokeLinecap="round"
                      strokeDasharray={layout.pathLength}
                      strokeDashoffset={dashOffset}
                    />
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* Root Node: EditoHub Company Logo (matches Video-91771 emblem) */}
        <div
          style={{
            position: 'absolute',
            top: '325px',
            left: '540px',
            transform: 'translate(-50%, -50%)',
            zIndex: 5,
          }}
        >
          {/* Pulsing radiant halo */}
          <div
            style={{
              position: 'absolute',
              inset: '-54px',
              borderRadius: '9999px',
              background: `radial-gradient(circle, rgba(223, 5, 5, ${0.46 * m.rootGlow}) 0%, rgba(223, 5, 5, 0) 70%)`,
              filter: 'blur(30px)',
            }}
          />
          <div
            style={{
              position: 'relative',
              padding: '28px 48px',
              borderRadius: '44px',
              background:
                'linear-gradient(155deg, rgba(255,255,255,0.98) 0%, rgba(242,243,247,0.92) 100%)',
              border: '3px solid rgba(255,255,255,1)',
              boxShadow:
                '0 32px 72px rgba(0,0,0,0.68), 0 0 54px rgba(223, 5, 5, 0.45), inset 0 2px 3px #FFFFFF',
            }}
          >
            <EditoHubLogoSvg width={330} height={140} darkSurface={false} />
          </div>
        </div>

        {/* Tier 1 & Tier 2 Tree Logo Nodes — Light Up Instantly on Line Connect! */}
        {m.nodes.map((node) => {
          const layout = TREE_LAYOUT[node.id];
          if (!layout) return null;
          const isTier1 = node.tier === 1;
          const lit = node.litAmount;

          return (
            <div
              key={node.id}
              style={{
                position: 'absolute',
                left: `${layout.x}px`,
                top: `${layout.y}px`,
                transform: `translate(-50%, -50%) scale(${node.popScale})`,
                zIndex: 4,
              }}
            >
              {/* Expanding Ignition Halo when line connects */}
              {lit > 0.02 && (
                <div
                  style={{
                    position: 'absolute',
                    inset: isTier1 ? '-28px' : '-22px',
                    borderRadius: '38px',
                    background: `radial-gradient(circle, rgba(255, 42, 42, ${0.52 * lit}) 0%, rgba(223, 5, 5, 0) 72%)`,
                    filter: 'blur(22px)',
                  }}
                />
              )}

              <div
                style={{
                  position: 'relative',
                  width: isTier1 ? '310px' : '206px',
                  padding: isTier1 ? '26px 24px' : '22px 16px',
                  borderRadius: isTier1 ? '34px' : '28px',
                  background:
                    lit > 0.25
                      ? `linear-gradient(155deg, rgba(44, 16, 22, ${0.72 + 0.24 * lit}) 0%, rgba(18, 16, 22, 0.94) 100%)`
                      : 'linear-gradient(155deg, rgba(28, 30, 38, 0.64) 0%, rgba(16, 17, 22, 0.72) 100%)',
                  border: `2.5px solid rgba(${Math.round(160 + 95 * lit)}, ${Math.round(160 - 90 * lit)}, ${Math.round(170 - 95 * lit)}, ${0.22 + 0.72 * lit})`,
                  boxShadow:
                    lit > 0.25
                      ? `0 24px 52px rgba(0, 0, 0, 0.65), 0 0 ${Math.round(36 * lit)}px rgba(223, 5, 5, ${0.55 * lit}), inset 0 1.5px 3px rgba(255,255,255,${0.48 * lit})`
                      : '0 16px 34px rgba(0, 0, 0, 0.48)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  opacity: 0.45 + 0.55 * lit,
                }}
              >
                <div
                  style={{
                    width: isTier1 ? '74px' : '64px',
                    height: isTier1 ? '74px' : '64px',
                    borderRadius: '20px',
                    backgroundColor:
                      lit > 0.35
                        ? 'rgba(255, 255, 255, 0.12)'
                        : 'rgba(255, 255, 255, 0.05)',
                    border: `1.5px solid rgba(255, 255, 255, ${0.14 + 0.35 * lit})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <NodeBrandIcon type={layout.iconType} lit={lit} />
                </div>

                <span
                  style={{
                    fontFamily: '"Outfit", sans-serif',
                    fontSize: isTier1 ? '36px' : '27px',
                    fontWeight: 800,
                    color: lit > 0.35 ? '#FFFFFF' : '#A1A1AA',
                    letterSpacing: '-0.02em',
                    textAlign: 'center',
                    lineHeight: 1.05,
                  }}
                >
                  {node.label}
                </span>

                <span
                  style={{
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontSize: isTier1 ? '22px' : '18px',
                    fontWeight: 600,
                    color: lit > 0.35 ? '#FF6B6B' : '#71717A',
                  }}
                >
                  {layout.subtitle}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Layer 3: Crisp Bottom Headline Lockup (frame_0111.jpg glossy crimson + white) */}
      <div
        style={{
          position: 'absolute',
          bottom: '165px',
          left: '64px',
          right: '64px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: m.headlineOpacity,
          transform: `translate3d(0, ${m.headlineY}px, 0)`,
          zIndex: 7,
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: '42px',
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.9)',
            letterSpacing: '-0.015em',
            textAlign: 'center',
          }}
        >
          multiple creators aur businesses
        </span>
        <span
          style={{
            marginTop: '4px',
            fontFamily: '"Outfit", sans-serif',
            fontSize: '96px',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 1.02,
            backgroundImage: 'linear-gradient(180deg, #FF5555 0%, #DF0505 55%, #A60000 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter:
              'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.72)) drop-shadow(0 0 28px rgba(223, 5, 5, 0.38))',
            textAlign: 'center',
          }}
        >
          grow kar rahe hain
        </span>
      </div>

      {/* Bespoke Crimson-Iris Entry & Warm-Leak Exit Transitions */}
      {frame < 9 && (
        <BespokeTransitionOverlay kind="crimson-iris" direction="in" progress={frame / 9} />
      )}
      {m.exitShadowOpacity > 0.01 && (
        <BespokeTransitionOverlay
          kind="warm-leak"
          direction="out"
          progress={(frame - 149) / 9}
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
              top: '740px',
              left: '60px',
              right: '60px',
              borderTop: '2px dashed rgba(255, 255, 255, 0.4)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '1185px',
              left: '60px',
              right: '60px',
              borderTop: '2px dashed rgba(255, 255, 255, 0.4)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
