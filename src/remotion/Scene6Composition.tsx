import React from 'react';
import { AbsoluteFill, Audio, Img, OffthreadVideo, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AUDIO_SFX,
  BespokeTransitionOverlay,
  MasterBgmTrack,
  SceneSfxTrack,
} from './AudioAndTransitions';
import {
  MASTER_SCENE_STARTS_FRAMES,
  RAW_VIDEO_SRC,
  SCENE6_AROLL_BG,
  SCENE_6_TIMING,
  VIDEO_FPS,
  computeScene6Motion,
  computeVoiceoverGain,
} from './motionMath';

export interface Scene6CompositionProps {
  renderMode?: 'still' | 'video';
  showGuides?: boolean;
  withBgm?: boolean;
}

interface InstagramDmCardProps {
  message: string;
  timeText: string;
  scale: number;
  opacity: number;
  translateY: number;
  topPx: number;
  alignOffsetPx: number;
}

/**
 * Authentic Instagram Direct Message pop-up card styled with glass sheen,
 * Instagram gradient ring avatar, verified badge, and crimson/ink typography.
 */
const InstagramDmCard: React.FC<InstagramDmCardProps> = ({
  message,
  timeText,
  scale,
  opacity,
  translateY,
  topPx,
  alignOffsetPx,
}) => {
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: `${topPx}px`,
        left: '50%',
        opacity,
        transform: `translateX(calc(-50% + ${alignOffsetPx}px)) translate3d(0, ${translateY}px, 0) scale(${scale})`,
        transformOrigin: 'center center',
        zIndex: 8,
        pointerEvents: 'none',
      }}
    >
      {/* Subtle radiant IG / crimson shadow aura */}
      <div
        style={{
          position: 'absolute',
          inset: '-14px',
          borderRadius: '44px',
          background:
            'radial-gradient(ellipse at center, rgba(223, 5, 5, 0.28) 0%, rgba(225, 48, 108, 0.16) 45%, transparent 74%)',
          filter: 'blur(20px)',
        }}
      />

      <div
        style={{
          position: 'relative',
          minWidth: '640px',
          maxWidth: '820px',
          padding: '22px 34px 24px 26px',
          borderRadius: '34px',
          background:
            'linear-gradient(155deg, rgba(255, 255, 255, 0.94) 0%, rgba(246, 246, 250, 0.88) 100%)',
          backdropFilter: 'blur(26px) saturate(165%)',
          WebkitBackdropFilter: 'blur(26px) saturate(165%)',
          border: '2.5px solid rgba(255, 255, 255, 0.98)',
          boxShadow:
            '0 28px 64px rgba(0, 0, 0, 0.5), 0 6px 18px rgba(0, 0, 0, 0.28), inset 0 2px 3px rgba(255, 255, 255, 1)',
          display: 'flex',
          alignItems: 'center',
          gap: '22px',
        }}
      >
        {/* Instagram Gradient Ring Avatar + Mini IG Icon */}
        <div
          style={{
            position: 'relative',
            width: '86px',
            height: '86px',
            borderRadius: '9999px',
            padding: '4.5px',
            background:
              'linear-gradient(135deg, #F58529 0%, #DD2A7B 48%, #8134AF 82%, #515BD4 100%)',
            boxShadow: '0 8px 18px rgba(221, 42, 123, 0.34)',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '9999px',
              backgroundColor: '#121318',
              border: '3px solid #FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: '"Outfit", sans-serif',
              fontWeight: 900,
              fontSize: '28px',
              color: '#FFFFFF',
              letterSpacing: '-0.04em',
            }}
          >
            E<span style={{ color: '#FF2A2A' }}>H</span>
          </div>
          {/* Tiny Instagram Camera Badge Bottom-Right */}
          <div
            style={{
              position: 'absolute',
              right: '-3px',
              bottom: '-3px',
              width: '30px',
              height: '30px',
              borderRadius: '9px',
              background:
                'linear-gradient(135deg, #F58529 0%, #DD2A7B 55%, #8134AF 100%)',
              border: '2.5px solid #FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="#FFFFFF" strokeWidth="2.4" />
              <circle cx="12" cy="12" r="4" stroke="#FFFFFF" strokeWidth="2.4" />
              <circle cx="17.5" cy="6.5" r="1.4" fill="#FFFFFF" />
            </svg>
          </div>
        </div>

        {/* DM Header + Message Text */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontSize: '25px',
                  fontWeight: 700,
                  color: '#52525B',
                  letterSpacing: '-0.01em',
                }}
              >
                editohub.studio
              </span>
              {/* Verified Blue Tick */}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#0095F6" />
                <path
                  d="M 8 12.2 L 10.8 15 L 16.5 9.2"
                  stroke="#FFFFFF"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span
              style={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontSize: '21px',
                fontWeight: 600,
                color: '#71717A',
              }}
            >
              {timeText}
            </span>
          </div>

          <div
            style={{
              marginTop: '4px',
              fontFamily: '"Outfit", "Plus Jakarta Sans", sans-serif',
              fontSize: '46px',
              fontWeight: 800,
              color: '#111111',
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
            }}
          >
            {message}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Scene6Composition: React.FC<Scene6CompositionProps> = ({
  renderMode = 'video',
  showGuides = false,
  withBgm = false,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fpsScale = fps / VIDEO_FPS;
  const frame = rawFrame / fpsScale;
  const m = computeScene6Motion(frame);

  const footageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${m.cameraScale}) translateY(${m.cameraOffsetYPercent}%)`,
    transformOrigin: 'center center',
    filter: 'brightness(1.07) contrast(1.06) saturate(1.06)',
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F4F3F1',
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
            startFrom={Math.round(SCENE_6_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_6_TIMING.sourceEndFrame * fpsScale)}
            volume={(f) =>
              computeVoiceoverGain(f / fpsScale, SCENE_6_TIMING.durationInFrames)
            }
          />
          {withBgm && (
            <MasterBgmTrack
              renderMode={renderMode}
              globalFrameOffset={MASTER_SCENE_STARTS_FRAMES[5]}
            />
          )}
          <SceneSfxTrack
            renderMode={renderMode}
            cues={[
              { frame: 4, src: AUDIO_SFX.swooshBright, volume: 0.3, playbackRate: 1.05 },
              { frame: 92, src: AUDIO_SFX.pop, volume: 0.36, playbackRate: 1.0 },
              { frame: 112, src: AUDIO_SFX.pop, volume: 0.36, playbackRate: 1.12 },
              { frame: 184, src: AUDIO_SFX.whoosh, volume: 0.34, playbackRate: 0.95 },
            ]}
          />
        </>
      )}

      {/* Layer 1: A-Roll C9738 footage pushed slightly lower for headroom (retake-free 28.83s - 35.23s) */}
      <AbsoluteFill>
        {renderMode === 'still' ? (
          <Img src={SCENE6_AROLL_BG} style={footageStyle} />
        ) : (
          <OffthreadVideo
            src={RAW_VIDEO_SRC}
            muted
            startFrom={Math.round(SCENE_6_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_6_TIMING.sourceEndFrame * fpsScale)}
            style={footageStyle}
          />
        )}
      </AbsoluteFill>

      {/* Layer 2: Soft studio overhead wash + subtle lower contrast band */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(246, 246, 245, 0.88) 0%, rgba(246, 246, 245, 0.58) 28%, rgba(246, 246, 245, 0) 48%, rgba(8, 8, 12, 0.14) 72%, rgba(8, 8, 12, 0.56) 100%)',
        }}
      />

      {/* Layer 3: Subtle 3D Elliptical Orbit Guide Ring behind her head */}
      <div
        style={{
          position: 'absolute',
          top: '390px',
          left: '50%',
          width: '780px',
          height: '330px',
          transform: 'translate(-50%, -50%)',
          borderRadius: '9999px',
          border: '2px dashed rgba(223, 5, 5, 0.22)',
          boxShadow: '0 0 60px rgba(223, 5, 5, 0.12)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Layer 4: 4 Rounded Video Cards Orbiting in 3D Around/Behind Her Head (frame_0443.jpg) */}
      <div
        style={{
          position: 'absolute',
          top: '415px',
          left: '50%',
          width: 0,
          height: 0,
          perspective: '1200px',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      >
        {m.orbitCards.map((card) => (
          <div
            key={card.id}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              opacity: card.opacity,
              zIndex: card.zIndex,
              transform: `translate3d(${card.x}px, ${card.y}px, 0) translate(-50%, -50%) rotateY(${card.rotateYDeg}deg) scale(${card.scale})`,
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              style={{
                width: '234px',
                height: '364px',
                borderRadius: '28px',
                overflow: 'hidden',
                backgroundColor: '#111116',
                border: '3px solid rgba(255, 255, 255, 0.92)',
                boxShadow:
                  '0 28px 56px rgba(10, 10, 16, 0.44), 0 6px 18px rgba(0, 0, 0, 0.26), 0 0 28px rgba(223, 5, 5, 0.16)',
                position: 'relative',
              }}
            >
              <Img
                src={card.thumb}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              {/* Top specular sheen + crimson format tag */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 34%, rgba(0,0,0,0.72) 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '14px',
                  left: '14px',
                  padding: '5px 12px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(223, 5, 5, 0.92)',
                  color: '#FFFFFF',
                  fontSize: '18px',
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  boxShadow: '0 4px 12px rgba(223, 5, 5, 0.4)',
                }}
              >
                {card.label}
              </div>
              {/* Bottom mini play bar */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px',
                  right: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255, 255, 255, 0.92)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <polygon points="3,1.5 10.5,6 3,10.5" fill="#DF0505" />
                  </svg>
                </div>
                <div
                  style={{
                    flex: 1,
                    height: '5px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255,255,255,0.34)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: '62%',
                      height: '100%',
                      backgroundColor: '#FFFFFF',
                      borderRadius: '9999px',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Layer 5: Two Instagram DM Message Pop-Ups Around Her Chest (Screenshot_2026-12-15_171544.png) */}
      <InstagramDmCard
        message="fast delivery"
        timeText="Instagram · now"
        scale={m.ig1Scale}
        opacity={m.ig1Opacity}
        translateY={m.ig1Y}
        topPx={1235}
        alignOffsetPx={-24}
      />

      <InstagramDmCard
        message="proper project management"
        timeText="Instagram · just now"
        scale={m.ig2Scale}
        opacity={m.ig2Opacity}
        translateY={m.ig2Y}
        topPx={1418}
        alignOffsetPx={24}
      />

      {/* Bespoke Vertical-Lift Entry & Crimson-Iris Exit Transitions */}
      {frame < 9 && (
        <BespokeTransitionOverlay kind="vertical-lift" direction="in" progress={frame / 9} />
      )}
      {m.exitShadowOpacity > 0.01 && (
        <BespokeTransitionOverlay
          kind="crimson-iris"
          direction="out"
          progress={(frame - 183) / 9}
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
              top: '415px',
              left: '60px',
              right: '60px',
              borderTop: '2px dashed rgba(223, 5, 5, 0.55)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '1235px',
              left: '60px',
              right: '60px',
              borderTop: '2px dashed rgba(255, 255, 255, 0.65)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
