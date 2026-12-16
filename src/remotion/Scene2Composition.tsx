import React from 'react';
import { AbsoluteFill, Audio, Img, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AUDIO_SFX,
  BespokeTransitionOverlay,
  MasterBgmTrack,
  SceneSfxTrack,
} from './AudioAndTransitions';
import { EditoHubLogoSvg } from './EditoHubLogoSvg';
import {
  GALAXY_BG_SRC,
  MASTER_SCENE_STARTS_FRAMES,
  RAW_VIDEO_SRC,
  REEL_THUMBS,
  SCENE_2_TIMING,
  VIDEO_FPS,
  computeScene2Motion,
  computeVoiceoverGain,
} from './motionMath';

export interface Scene2CompositionProps {
  renderMode?: 'still' | 'video';
  showGuides?: boolean;
  withBgm?: boolean;
}

const SATELLITE_BADGES = [
  { label: 'Reels', sub: 'Creators', x: -318, y: -395, delay: 0, tint: '#FF2D2D' },
  { label: 'YouTube', sub: 'Channels', x: 320, y: -365, delay: 0.4, tint: '#EF4444' },
  { label: 'D2C', sub: 'Brands', x: -332, y: 318, delay: 0.8, tint: '#F59E0B' },
  { label: 'E-Comm', sub: 'Ads', x: 328, y: 342, delay: 1.2, tint: '#EC4899' },
];

export const Scene2Composition: React.FC<Scene2CompositionProps> = ({
  renderMode = 'video',
  showGuides = false,
  withBgm = false,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fpsScale = fps / VIDEO_FPS;
  const frame = rawFrame / fpsScale;
  const m = computeScene2Motion(frame);
  const idlePhase = (frame / 30) * Math.PI * 1.1;
  const isHero =
    frame === SCENE_2_TIMING.scanHeroFrame || frame === SCENE_2_TIMING.priceHeroFrame;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07060D',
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
            startFrom={Math.round(SCENE_2_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_2_TIMING.sourceEndFrame * fpsScale)}
            volume={(f) =>
              computeVoiceoverGain(f / fpsScale, SCENE_2_TIMING.durationInFrames)
            }
          />
          {withBgm && (
            <MasterBgmTrack
              renderMode={renderMode}
              globalFrameOffset={MASTER_SCENE_STARTS_FRAMES[1]}
            />
          )}
          <SceneSfxTrack
            renderMode={renderMode}
            cues={[
              { frame: 4, src: AUDIO_SFX.swooshBright, volume: 0.34, playbackRate: 0.92 },
              { frame: 34, src: AUDIO_SFX.pop, volume: 0.34, playbackRate: 1.0 },
              { frame: 46, src: AUDIO_SFX.pop, volume: 0.34, playbackRate: 1.12 },
              { frame: 134, src: AUDIO_SFX.whoosh, volume: 0.3, playbackRate: 0.95 },
              { frame: 190, src: AUDIO_SFX.chime, volume: 0.34, playbackRate: 1.04 },
              { frame: 219, src: AUDIO_SFX.glitch, volume: 0.34, playbackRate: 1.0 },
            ]}
          />
        </>
      )}

      {/* ===================================================================
          BACKDROP + 3D GALAXY HUB LAYER (Zooms out & blurs smoothly for ₹299)
          =================================================================== */}
      <AbsoluteFill
        style={{
          filter: m.backdropBlurPx > 0.1 ? `blur(${m.backdropBlurPx.toFixed(1)}px)` : undefined,
          transform: `scale(${1 + m.backdropBlurPx * 0.004})`,
        }}
      >
        {/* Generated Deep-Space Galaxy Nebula Background */}
        <Img
          src={GALAXY_BG_SRC}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${m.galaxyScale}) rotate(${m.galaxyRotateDeg}deg)`,
            transformOrigin: 'center center',
            filter: 'brightness(0.95) contrast(1.12) saturate(1.18)',
          }}
        />

        {/* Cosmic Depth Vignette & Radial Volumetric Glow */}
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(circle at 50% 47%, rgba(223, 5, 5, 0.20) 0%, rgba(18, 10, 32, 0.36) 44%, rgba(5, 4, 10, 0.82) 100%)',
          }}
        />

        {/* 3D Perspective Orbital Grid & Holographic Rings */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '1100px',
            transform: `scale(${m.hubScale})`,
            opacity: m.hubOpacity,
          }}
        >
          {/* Outer Tilted 3D Cosmic Orbit Ring */}
          <div
            style={{
              position: 'absolute',
              width: '820px',
              height: '820px',
              borderRadius: '9999px',
              border: '2px solid rgba(255, 255, 255, 0.16)',
              boxShadow:
                '0 0 60px rgba(223, 5, 5, 0.24), inset 0 0 40px rgba(255, 255, 255, 0.06)',
              transform: `rotateX(62deg) rotateZ(${frame * 0.45}deg)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: '610px',
              height: '610px',
              borderRadius: '9999px',
              border: '1.5px dashed rgba(255, 92, 92, 0.34)',
              transform: `rotateX(62deg) rotateZ(${-frame * 0.65}deg)`,
            }}
          />

          {/* Connecting Luminous Energy Rays from Center Hub to Creators & Brands */}
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{
              position: 'absolute',
              inset: 0,
              opacity: m.creatorsPopOpacity * 0.68,
            }}
          >
            <defs>
              <linearGradient id="rayLeft" x1="540" y1="920" x2="290" y2="560" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF3B3B" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient id="rayRight" x1="540" y1="920" x2="790" y2="560" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF3B3B" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            <line x1="540" y1="920" x2="285" y2="545" stroke="url(#rayLeft)" strokeWidth="3" strokeDasharray="8 8" />
            <line x1="540" y1="920" x2="795" y2="545" stroke="url(#rayRight)" strokeWidth="3" strokeDasharray="8 8" />
            <line x1="540" y1="920" x2="245" y2="1260" stroke="url(#rayLeft)" strokeWidth="2.5" strokeDasharray="6 10" />
            <line x1="540" y1="920" x2="835" y2="1285" stroke="url(#rayRight)" strokeWidth="2.5" strokeDasharray="6 10" />
          </svg>

          {/* ===============================================================
              CREATORS & BRANDS POP-UP 3D ORBITAL CARDS
              =============================================================== */}
          {/* Primary Top-Left Pop-Up: CREATORS */}
          <div
            style={{
              position: 'absolute',
              left: '112px',
              top: '390px',
              width: '348px',
              opacity: m.creatorsPopOpacity,
              transform: `translate3d(0, ${isHero ? 0 : Math.sin(idlePhase) * 8}px, 0) scale(${m.creatorsPopScale})`,
              padding: '22px 24px',
              borderRadius: '30px',
              background:
                'linear-gradient(155deg, rgba(255,255,255,0.18) 0%, rgba(20,16,32,0.72) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '2px solid rgba(255, 255, 255, 0.34)',
              boxShadow:
                '0 28px 54px rgba(0,0,0,0.52), 0 0 34px rgba(223, 5, 5, 0.25), inset 0 2px 3px rgba(255,255,255,0.42)',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            <div
              style={{
                width: '92px',
                height: '92px',
                borderRadius: '9999px',
                overflow: 'hidden',
                border: '3.5px solid #FF3B3B',
                boxShadow: '0 0 24px rgba(255, 45, 45, 0.45)',
                flexShrink: 0,
              }}
            >
              <Img
                src={REEL_THUMBS[0]}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div>
              <div
                style={{
                  fontSize: '36px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                  textShadow: '0 4px 12px rgba(0,0,0,0.45)',
                }}
              >
                Creators
              </div>
              <div
                style={{
                  marginTop: '4px',
                  fontSize: '21px',
                  fontWeight: 600,
                  color: '#FCA5A5',
                  letterSpacing: '0.02em',
                }}
              >
                Reels &amp; Shorts
              </div>
            </div>
          </div>

          {/* Primary Top-Right Pop-Up: BRANDS */}
          <div
            style={{
              position: 'absolute',
              right: '112px',
              top: '390px',
              width: '348px',
              opacity: m.brandsPopOpacity,
              transform: `translate3d(0, ${isHero ? 0 : Math.cos(idlePhase) * 8}px, 0) scale(${m.brandsPopScale})`,
              padding: '22px 24px',
              borderRadius: '30px',
              background:
                'linear-gradient(155deg, rgba(255,255,255,0.18) 0%, rgba(20,16,32,0.72) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '2px solid rgba(255, 255, 255, 0.34)',
              boxShadow:
                '0 28px 54px rgba(0,0,0,0.52), 0 0 34px rgba(255, 200, 90, 0.22), inset 0 2px 3px rgba(255,255,255,0.42)',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            <div
              style={{
                width: '92px',
                height: '92px',
                borderRadius: '9999px',
                overflow: 'hidden',
                border: '3.5px solid #FBBF24',
                boxShadow: '0 0 24px rgba(251, 191, 36, 0.40)',
                flexShrink: 0,
              }}
            >
              <Img
                src={REEL_THUMBS[2]}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div>
              <div
                style={{
                  fontSize: '36px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                  textShadow: '0 4px 12px rgba(0,0,0,0.45)',
                }}
              >
                Brands
              </div>
              <div
                style={{
                  marginTop: '4px',
                  fontSize: '21px',
                  fontWeight: 600,
                  color: '#FDE68A',
                  letterSpacing: '0.02em',
                }}
              >
                D2C &amp; Growth
              </div>
            </div>
          </div>

          {/* 4 Floating Micro-Logo Satellite Pills */}
          {SATELLITE_BADGES.map((sat) => (
            <div
              key={sat.label}
              style={{
                position: 'absolute',
                left: `calc(50% + ${sat.x}px)`,
                top: `calc(50% + ${sat.y}px)`,
                transform: `translate(-50%, -50%) translate3d(0, ${
                  isHero ? 0 : Math.sin(idlePhase + sat.delay * 3) * 9
                }px, 0) scale(${m.brandsPopScale})`,
                opacity: m.satelliteOpacity * 0.92,
                padding: '14px 26px',
                borderRadius: '18px',
                background: 'rgba(18, 16, 28, 0.78)',
                border: `1.5px solid ${sat.tint}77`,
                boxShadow: `0 16px 34px rgba(0,0,0,0.5), 0 0 22px ${sat.tint}33`,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <span
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '9999px',
                  background: sat.tint,
                  boxShadow: `0 0 12px ${sat.tint}`,
                }}
              />
              <span
                style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  letterSpacing: '-0.01em',
                }}
              >
                {sat.label}
              </span>
            </div>
          ))}

          {/* ===============================================================
              CENTRAL 3D EDITOHUB EMBLEM + HOLOGRAPHIC SCANNING EFFECT
              =============================================================== */}
          <div
            style={{
              position: 'relative',
              width: '490px',
              height: '490px',
              borderRadius: '9999px',
              transform: `translate3d(0, ${m.hubFloatY}px, 0) rotateX(${m.hubRotateXDeg}deg) rotateY(${m.hubRotateYDeg}deg)`,
              transformStyle: 'preserve-3d',
              background:
                'radial-gradient(circle at 36% 28%, rgba(255,255,255,0.98) 0%, rgba(242,243,248,0.94) 55%, rgba(212,216,226,0.92) 100%)',
              border: '8px solid rgba(255, 255, 255, 0.82)',
              boxShadow:
                '0 44px 96px rgba(0, 0, 0, 0.72), 0 0 84px rgba(223, 5, 5, 0.42), 0 0 140px rgba(139, 92, 246, 0.28), inset 0 8px 18px rgba(255,255,255,0.96), inset 0 -18px 30px rgba(15,15,24,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {/* Precision Tech Grid Overlay inside 3D Disc */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'linear-gradient(to right, rgba(223,5,5,0.06) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(223,5,5,0.06) 1.5px, transparent 1.5px)',
                backgroundSize: '36px 36px',
              }}
            />

            {/* Real EditoHub Emblem */}
            <div style={{ position: 'relative', zIndex: 2 }}>
              <EditoHubLogoSvg width={366} height={158} darkSurface={false} />
            </div>

            {/* Holographic Scanning Beam + Trail sweeping across Logo */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: `${m.scanBeamPercent}%`,
                opacity: m.scanGlowOpacity,
                transform: 'translateY(-50%)',
                zIndex: 4,
                pointerEvents: 'none',
              }}
            >
              {/* Glowing Trailing Wash */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: '-74px',
                  height: '148px',
                  background:
                    'linear-gradient(180deg, rgba(223,5,5,0) 0%, rgba(255,42,42,0.28) 46%, rgba(255,255,255,0.42) 50%, rgba(255,42,42,0.24) 55%, rgba(223,5,5,0) 100%)',
                }}
              />
              {/* Crisp Laser Scan Line */}
              <div
                style={{
                  width: '100%',
                  height: '6px',
                  background:
                    'linear-gradient(90deg, rgba(255,45,45,0.2) 0%, #FF2A2A 20%, #FFFFFF 50%, #FF2A2A 80%, rgba(255,45,45,0.2) 100%)',
                  boxShadow:
                    '0 0 22px 4px rgba(255, 36, 36, 0.85), 0 0 46px 10px rgba(223, 5, 5, 0.55)',
                }}
              />
            </div>

            {/* 3D Curved Glass Specular Rim Highlight */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '9999px',
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0) 42%, rgba(0,0,0,0.08) 100%)',
                pointerEvents: 'none',
                zIndex: 5,
              }}
            />
          </div>

          {/* Bottom Context Tagline during Scan Phase */}
          <div
            style={{
              position: 'absolute',
              bottom: '220px',
              left: 0,
              right: 0,
              textAlign: 'center',
              opacity: Math.max(0, 1 - m.priceRevealOpacity * 1.4),
            }}
          >
            <div
              style={{
                fontSize: '42px',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.92)',
                letterSpacing: '-0.015em',
                textShadow: '0 6px 24px rgba(0,0,0,0.75)',
              }}
            >
              Creators &amp; Brands trust{' '}
              <span style={{ color: '#FF3333', fontWeight: 800 }}>EditoHub</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* ===================================================================
          FOREGROUND ₹299 INCREASING COUNTER (Sharp focus over zoomed-out blurred galaxy)
          =================================================================== */}
      {m.priceRevealOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 6,
            opacity: m.priceRevealOpacity,
            transform: `translate3d(0, ${m.priceRevealY}px, 0) scale(${m.priceRevealScale})`,
          }}
        >
          {/* Ambient Crimson Halo behind Foreground Price Card */}
          <div
            style={{
              position: 'absolute',
              width: '720px',
              height: '420px',
              borderRadius: '9999px',
              background:
                'radial-gradient(ellipse at center, rgba(223, 5, 5, 0.42) 0%, rgba(223, 5, 5, 0) 72%)',
              filter: 'blur(48px)',
            }}
          />

          <div
            style={{
              position: 'relative',
              padding: '54px 86px 60px 86px',
              borderRadius: '52px',
              background:
                'linear-gradient(155deg, rgba(255,255,255,0.94) 0%, rgba(244,244,248,0.88) 100%)',
              backdropFilter: 'blur(26px)',
              WebkitBackdropFilter: 'blur(26px)',
              border: '3px solid rgba(255, 255, 255, 0.96)',
              boxShadow:
                '0 42px 92px rgba(0, 0, 0, 0.58), 0 0 60px rgba(223, 5, 5, 0.34), inset 0 3px 6px rgba(255,255,255,0.98)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Top Pairing ("starting just" in frame_0111.jpg crisp ink black) */}
            <span
              style={{
                fontFamily: '"Plus Jakarta Sans", "Outfit", sans-serif',
                fontSize: '46px',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: '#111111',
                marginBottom: '-10px',
              }}
            >
              starting just
            </span>

            {/* Huge Glossy Crimson ₹299 Counter (Rupee Symbol + Increasing Number) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '8px',
              }}
            >
              <span
                style={{
                  fontSize: '154px',
                  fontWeight: 800,
                  color: '#111111',
                  lineHeight: 1,
                  textShadow: '0 8px 18px rgba(0,0,0,0.14)',
                }}
              >
                ₹
              </span>
              <span
                style={{
                  fontSize: '216px',
                  fontWeight: 900,
                  letterSpacing: '-0.045em',
                  lineHeight: 0.94,
                  fontVariantNumeric: 'tabular-nums',
                  backgroundImage:
                    'linear-gradient(180deg, #FF3333 0%, #DF0505 52%, #9A0000 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter:
                    'drop-shadow(0 6px 14px rgba(175, 0, 0, 0.34)) drop-shadow(0 0 20px rgba(229, 9, 20, 0.24))',
                }}
              >
                {m.priceValue}
              </span>
            </div>

            {/* Bottom Pairing ("se") */}
            <span
              style={{
                fontFamily: '"Plus Jakarta Sans", "Outfit", sans-serif',
                fontSize: '44px',
                fontWeight: 600,
                letterSpacing: '-0.015em',
                color: '#111111',
                marginTop: '-4px',
              }}
            >
              se · EditoHub
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* Bespoke Light-Flash Entry & Glitch-Snap Exit Transitions */}
      {frame < 9 && (
        <BespokeTransitionOverlay kind="light-flash" direction="in" progress={frame / 9} />
      )}
      {m.exitShadowOpacity > 0.01 && (
        <BespokeTransitionOverlay
          kind="glitch-snap"
          direction="out"
          progress={(frame - 218) / 9}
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
              top: '50%',
              left: 0,
              right: 0,
              height: '2px',
              background: 'rgba(255, 255, 255, 0.35)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
