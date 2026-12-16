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
  SCENE9_AROLL_BG,
  SCENE_9_TIMING,
  VIDEO_FPS,
  computeScene9Motion,
  computeVoiceoverGain,
} from './motionMath';

export interface Scene9CompositionProps {
  renderMode?: 'still' | 'video';
  showGuides?: boolean;
  withBgm?: boolean;
}

/**
 * Glossy 3D Golden Coin SVG matching the bursting gold coin clusters in Video-91771
 * (ref-scene9-3.jpg) upgraded with crisp studio highlights, metallic rim, and drop shadow.
 */
const GoldCoin3DSvg: React.FC<{ size?: number; rotateDeg?: number; skewDeg?: number }> = ({
  size = 96,
  rotateDeg = 0,
  skewDeg = 0,
}) => (
  <svg
    width={size}
    height={size * 0.72}
    viewBox="0 0 110 80"
    fill="none"
    style={{
      transform: `rotate(${rotateDeg}deg) skewX(${skewDeg}deg)`,
      filter: 'drop-shadow(0 12px 18px rgba(0, 0, 0, 0.52)) drop-shadow(0 0 16px rgba(250, 204, 21, 0.45))',
    }}
  >
    <defs>
      <linearGradient id="s9CoinFace" x1="15" y1="8" x2="95" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="45%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#CA8A04" />
      </linearGradient>
      <linearGradient id="s9CoinEdge" x1="0" y1="40" x2="110" y2="75" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#A16207" />
        <stop offset="50%" stopColor="#EAB308" />
        <stop offset="100%" stopColor="#854D0E" />
      </linearGradient>
    </defs>
    {/* 3D Extruded Bottom Rim */}
    <ellipse cx="55" cy="46" rx="46" ry="26" fill="url(#s9CoinEdge)" stroke="#713F12" strokeWidth="2.5" />
    {/* Top Specular Coin Face */}
    <ellipse cx="55" cy="36" rx="46" ry="25" fill="url(#s9CoinFace)" stroke="#FEF9C3" strokeWidth="2.5" />
    <ellipse cx="55" cy="36" rx="34" ry="18" fill="none" stroke="rgba(161, 98, 7, 0.42)" strokeWidth="2.5" />
    {/* Embossed ₹ symbol on coin */}
    <text
      x="55"
      y="43"
      textAnchor="middle"
      fill="#854D0E"
      fontFamily="Outfit, sans-serif"
      fontSize="24"
      fontWeight="900"
    >
      ₹
    </text>
  </svg>
);

const SparkleStarSvg: React.FC<{ size?: number }> = ({ size = 34 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    style={{ filter: 'drop-shadow(0 0 10px rgba(254, 240, 138, 0.9))' }}
  >
    <path
      d="M 18 2 L 21.5 14.5 L 34 18 L 21.5 21.5 L 18 34 L 14.5 21.5 L 2 18 L 14.5 14.5 Z"
      fill="#FEF08A"
    />
  </svg>
);

export const Scene9Composition: React.FC<Scene9CompositionProps> = ({
  renderMode = 'video',
  showGuides = false,
  withBgm = false,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fpsScale = fps / VIDEO_FPS;
  const frame = rawFrame / fpsScale;
  const m = computeScene9Motion(frame);

  const footageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${m.cameraScale}) translateY(${m.cameraOffsetYPercent}%)`,
    transformOrigin: 'center center',
    filter: 'brightness(1.07) contrast(1.06) saturate(1.06)',
  };

  const swooshLen = 840;
  const swooshDashOffset = swooshLen * (1 - m.swooshProgress);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#111114',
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
            startFrom={Math.round(SCENE_9_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_9_TIMING.sourceEndFrame * fpsScale)}
            volume={(f) =>
              computeVoiceoverGain(f / fpsScale, SCENE_9_TIMING.durationInFrames)
            }
          />
          {withBgm && (
            <MasterBgmTrack
              renderMode={renderMode}
              globalFrameOffset={MASTER_SCENE_STARTS_FRAMES[8]}
            />
          )}
          <SceneSfxTrack
            renderMode={renderMode}
            cues={[
              { frame: 4, src: AUDIO_SFX.swooshBright, volume: 0.32, playbackRate: 1.05 },
              { frame: 62, src: AUDIO_SFX.pop, volume: 0.34, playbackRate: 1.0 },
              { frame: 96, src: AUDIO_SFX.coin, volume: 0.38, playbackRate: 1.0 },
              { frame: 100, src: AUDIO_SFX.sparkle, volume: 0.34, playbackRate: 1.0 },
            ]}
          />
        </>
      )}

      {/* Layer 1: A-Roll C9738 footage matched to retake-free 54.80s - 59.53s */}
      <AbsoluteFill>
        {renderMode === 'still' ? (
          <Img src={SCENE9_AROLL_BG} style={footageStyle} />
        ) : (
          <OffthreadVideo
            src={RAW_VIDEO_SRC}
            muted
            startFrom={Math.round(SCENE_9_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_9_TIMING.sourceEndFrame * fpsScale)}
            style={footageStyle}
          />
        )}
      </AbsoluteFill>

      {/* Layer 2: Cinematic lower vignette for sharp foreground pop */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0) 38%, rgba(8,8,12,0.44) 64%, rgba(6,6,10,0.84) 100%)',
        }}
      />

      {/* Signature white thin editorial frame matching ref-scene9-1.jpg .. ref-scene9-3.jpg */}
      <div
        style={{
          position: 'absolute',
          inset: '46px 42px',
          border: '2px solid rgba(255, 255, 255, 0.42)',
          pointerEvents: 'none',
          zIndex: 3,
        }}
      />

      {/* ===================================================================
          PART 1 (0.00s - 2.15s): BOLD "EditoHub" + GLOWING CRIMSON SWOOSH
          + "Professional editing..." (matches ref-scene9-1.jpg in our style!)
          =================================================================== */}
      {m.brandOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: '55.5%',
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: m.brandOpacity,
            transform: `translate3d(0, ${m.brandTranslateY}px, 0) scale(${m.brandScale})`,
            transformOrigin: 'center center',
            pointerEvents: 'none',
            zIndex: 6,
          }}
        >
          {/* Ambient crimson radiance behind "EditoHub" */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              width: '880px',
              height: '180px',
              borderRadius: '9999px',
              background:
                'radial-gradient(ellipse at center, rgba(223, 5, 5, 0.46) 0%, rgba(223, 5, 5, 0) 72%)',
              filter: 'blur(34px)',
            }}
          />

          {/* Animated Glowing Curved Swoosh directly above "EditoHub" (replacing green arc in ref-scene9-1.jpg) */}
          <svg
            width="860"
            height="92"
            viewBox="0 0 860 92"
            fill="none"
            style={{ marginBottom: '-30px', overflow: 'visible', zIndex: 4 }}
          >
            <defs>
              <linearGradient
                id="s9SwooshGrad"
                gradientUnits="userSpaceOnUse"
                x1="20"
                y1="60"
                x2="840"
                y2="14"
              >
                <stop offset="0%" stopColor="#FF3B3B" />
                <stop offset="55%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#FF2A2A" />
              </linearGradient>
              <filter id="s9SwooshGlow" x="-15%" y="-40%" width="130%" height="180%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 28 66 C 240 42, 610 74, 832 14"
              stroke="rgba(223, 5, 5, 0.72)"
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={swooshLen}
              strokeDashoffset={swooshDashOffset}
              filter="url(#s9SwooshGlow)"
            />
            <path
              d="M 28 66 C 240 42, 610 74, 832 14"
              stroke="url(#s9SwooshGrad)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={swooshLen}
              strokeDashoffset={swooshDashOffset}
            />
          </svg>

          {/* Hero Glossy Crimson "EditoHub" */}
          <div style={{ position: 'relative', zIndex: 5 }}>
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                fontSize: '188px',
                fontWeight: 900,
                fontStyle: 'italic',
                letterSpacing: '-0.035em',
                lineHeight: 0.96,
                color: 'transparent',
                textShadow:
                  '0 20px 38px rgba(0, 0, 0, 0.88), 0 4px 12px rgba(0, 0, 0, 0.75), 0 0 36px rgba(223, 5, 5, 0.58)',
              }}
            >
              EditoHub
            </span>
            <span
              style={{
                position: 'relative',
                display: 'inline-block',
                fontSize: '188px',
                fontWeight: 900,
                fontStyle: 'italic',
                letterSpacing: '-0.035em',
                lineHeight: 0.96,
                padding: '0 18px',
                backgroundImage:
                  'linear-gradient(180deg, #FF5C5C 0%, #F01616 44%, #BD0000 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter:
                  'drop-shadow(0 4px 0 rgba(90, 0, 0, 0.88)) drop-shadow(0 0 22px rgba(255, 56, 56, 0.36))',
              }}
            >
              EditoHub
            </span>
          </div>

          {/* Right-Aligned Secondary Line: "Professional editing..." (exact ref-scene9-1.jpg placement) */}
          <div
            style={{
              marginTop: '14px',
              marginLeft: '215px',
              opacity: m.sublineOpacity,
              transform: `translate3d(0, ${m.sublineTranslateY}px, 0)`,
              fontFamily: '"Plus Jakarta Sans", "Outfit", sans-serif',
              fontSize: '58px',
              fontWeight: 600,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              textShadow:
                '0 10px 26px rgba(0, 0, 0, 0.9), 0 2px 6px rgba(0, 0, 0, 0.75)',
              zIndex: 5,
            }}
          >
            Professional editing...
          </div>
        </div>
      )}

      {/* ===================================================================
          PART 2 (2.15s - 4.81s): PREMIUM FROSTED GLASS "₹299" COUNTER PILL
          + BURSTING 3D GOLDEN COINS & SPARKLES (ref-scene9-2.jpg & 3.jpg!)
          =================================================================== */}
      {m.pillVisible && (
        <div
          style={{
            position: 'absolute',
            top: '57.5%',
            left: '50%',
            opacity: m.pillOpacity,
            transform: `translate(-50%, -50%) translate3d(0, ${m.pillTranslateY}px, 0) scale(${m.pillScale})`,
            transformOrigin: 'center center',
            pointerEvents: 'none',
            zIndex: 7,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Ambient crimson + gold radiance behind glass pill */}
          <div
            style={{
              position: 'absolute',
              inset: '-36px',
              borderRadius: '9999px',
              background:
                'radial-gradient(ellipse at center, rgba(223, 5, 5, 0.42) 0%, rgba(250, 204, 21, 0.16) 52%, transparent 74%)',
              filter: 'blur(34px)',
            }}
          />

          {/* Left Bursting 3D Gold Coin Cluster */}
          {m.coinBurstProgress > 0.02 && (
            <div
              style={{
                position: 'absolute',
                left: `${-112 - 36 * m.coinBurstProgress}px`,
                top: `${-46 + m.coinFloatY}px`,
                opacity: Math.min(1, m.coinBurstProgress * 1.4),
                transform: `scale(${m.coinOvershootScale})`,
                zIndex: 8,
              }}
            >
              <div style={{ position: 'relative', width: '190px', height: '165px' }}>
                <div style={{ position: 'absolute', left: '62px', top: '0px' }}>
                  <GoldCoin3DSvg size={92} rotateDeg={-28} />
                </div>
                <div style={{ position: 'absolute', left: '0px', top: '44px' }}>
                  <GoldCoin3DSvg size={100} rotateDeg={18} />
                </div>
                <div style={{ position: 'absolute', left: '78px', top: '68px' }}>
                  <GoldCoin3DSvg size={84} rotateDeg={-12} />
                </div>
                <div style={{ position: 'absolute', left: '36px', top: '12px', opacity: m.sparkleOpacity }}>
                  <SparkleStarSvg size={28} />
                </div>
                <div style={{ position: 'absolute', left: '14px', top: '112px', opacity: m.sparkleOpacity }}>
                  <SparkleStarSvg size={24} />
                </div>
              </div>
            </div>
          )}

          {/* Right Bursting 3D Gold Coin Cluster */}
          {m.coinBurstProgress > 0.02 && (
            <div
              style={{
                position: 'absolute',
                right: `${-128 - 36 * m.coinBurstProgress}px`,
                top: `${-54 - m.coinFloatY}px`,
                opacity: Math.min(1, m.coinBurstProgress * 1.4),
                transform: `scale(${m.coinOvershootScale})`,
                zIndex: 8,
              }}
            >
              <div style={{ position: 'relative', width: '220px', height: '175px' }}>
                <div style={{ position: 'absolute', left: '0px', top: '0px' }}>
                  <GoldCoin3DSvg size={102} rotateDeg={34} />
                </div>
                <div style={{ position: 'absolute', left: '96px', top: '26px' }}>
                  <GoldCoin3DSvg size={106} rotateDeg={-10} />
                </div>
                <div style={{ position: 'absolute', left: '54px', top: '86px' }}>
                  <GoldCoin3DSvg size={96} rotateDeg={8} />
                </div>
                <div style={{ position: 'absolute', left: '94px', top: '-4px', opacity: m.sparkleOpacity }}>
                  <SparkleStarSvg size={32} />
                </div>
                <div style={{ position: 'absolute', left: '18px', top: '96px', opacity: m.sparkleOpacity }}>
                  <SparkleStarSvg size={24} />
                </div>
                <div style={{ position: 'absolute', left: '170px', top: '88px', opacity: m.sparkleOpacity }}>
                  <SparkleStarSvg size={26} />
                </div>
              </div>
            </div>
          )}

          {/* Frosted Translucent Glass Pill ("starting just" + Glossy Crimson ₹299) */}
          <div
            style={{
              position: 'relative',
              minWidth: '670px',
              padding: '22px 68px 26px',
              borderRadius: '9999px',
              background:
                'linear-gradient(155deg, rgba(255, 255, 255, 0.88) 0%, rgba(242, 244, 248, 0.72) 100%)',
              backdropFilter: 'blur(28px) saturate(165%)',
              WebkitBackdropFilter: 'blur(28px) saturate(165%)',
              border: '3px solid rgba(255, 255, 255, 0.96)',
              boxShadow:
                '0 32px 72px rgba(0, 0, 0, 0.56), 0 0 46px rgba(223, 5, 5, 0.34), inset 0 2px 4px rgba(255, 255, 255, 1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              zIndex: 6,
            }}
          >
            {/* Top Specular Glass Rim */}
            <div
              style={{
                position: 'absolute',
                top: '5px',
                left: '74px',
                right: '74px',
                height: '4px',
                borderRadius: '9999px',
                background:
                  'linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)',
              }}
            />
            <span
              style={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontSize: '30px',
                fontWeight: 700,
                color: '#18181B',
                letterSpacing: '0.02em',
                marginBottom: '-10px',
              }}
            >
              starting just
            </span>
            <span
              style={{
                fontFamily: '"Outfit", sans-serif',
                fontSize: '154px',
                fontWeight: 900,
                letterSpacing: '-0.035em',
                lineHeight: 0.96,
                fontVariantNumeric: 'tabular-nums',
                backgroundImage:
                  'linear-gradient(180deg, #FF3333 0%, #DF0505 52%, #9A0000 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter:
                  'drop-shadow(0 10px 20px rgba(160, 0, 0, 0.32)) drop-shadow(0 0 24px rgba(255, 56, 56, 0.25))',
              }}
            >
              ₹{m.priceValue}
            </span>
          </div>
        </div>
      )}

      {/* Bespoke Radial-Bloom Entry & Clean Studio Fade-Out Outro */}
      {frame < 9 && (
        <BespokeTransitionOverlay kind="radial-bloom" direction="in" progress={frame / 9} />
      )}
      {m.exitShadowOpacity > 0.01 && (
        <BespokeTransitionOverlay
          kind="studio-fade-out"
          direction="out"
          progress={(frame - 132) / 10}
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
              top: '57.5%',
              left: '42px',
              right: '42px',
              borderTop: '2px dashed rgba(255, 255, 255, 0.6)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
