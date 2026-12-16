import React from 'react';
import { AbsoluteFill, Audio, Img, OffthreadVideo, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AUDIO_SFX,
  BespokeTransitionOverlay,
  MasterBgmTrack,
  SceneSfxTrack,
} from './AudioAndTransitions';
import {
  DEFAULT_SCENE1_PARAMS,
  DOLLAR_PNG_SRC,
  MASTER_SCENE_STARTS_FRAMES,
  RAW_VIDEO_SRC,
  REEL_THUMBS,
  SCENE1_PHASE2_BG,
  SCENE1_STILL_BG,
  SCENE_1_TIMING,
  Scene1Params,
  VIDEO_FPS,
  VIDEO_WIDTH,
  computeCameraMotion,
  computeDollarOvershoot,
  computePhase2Showcase,
  computePillPrice,
  computePillTransform,
  computeSirfTransform,
  computeVoiceoverGain,
} from './motionMath';

export interface Scene1CompositionProps {
  /** 'still' uses crisp extracted frames from C9738 for instant storyboard still inspection */
  renderMode?: 'still' | 'video';
  params?: Scene1Params;
  withBgm?: boolean;
}

const REEL_CARDS = [
  { src: REEL_THUMBS[1], caption: 'Creators' },
  { src: REEL_THUMBS[2], caption: 'EditoHub' },
  { src: REEL_THUMBS[3], caption: 'Reels' },
  { src: REEL_THUMBS[0], caption: '₹299 Pro' },
];

export const Scene1Composition: React.FC<Scene1CompositionProps> = ({
  renderMode = 'video',
  params = DEFAULT_SCENE1_PARAMS,
  withBgm = false,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fpsScale = fps / VIDEO_FPS;
  const frame = rawFrame / fpsScale;

  const cam = computeCameraMotion(frame, params);
  const sirf = computeSirfTransform(frame);
  const pill = computePillTransform(frame);
  const dollar = computeDollarOvershoot(
    frame,
    params.dollarSpreadPx,
    params.dollarOvershootPercent
  );
  const pillPrice = computePillPrice(frame);
  const phase2 = computePhase2Showcase(frame);

  const maxOvershootPx = (params.dollarOvershootPercent / 100) * VIDEO_WIDTH;
  const stillSrc =
    frame >= SCENE_1_TIMING.phase2StartFrame
      ? SCENE1_PHASE2_BG
      : SCENE1_STILL_BG;

  const footageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${cam.scale}) translateY(${cam.offsetYPercent}%)`,
    transformOrigin: 'center center',
    filter: 'brightness(1.07) contrast(1.06) saturate(1.06)',
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F3F3F1',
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
            startFrom={Math.round(SCENE_1_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_1_TIMING.sourceEndFrame * fpsScale)}
            volume={(f) =>
              computeVoiceoverGain(f / fpsScale, SCENE_1_TIMING.durationInFrames)
            }
          />
          {withBgm && (
            <MasterBgmTrack
              renderMode={renderMode}
              globalFrameOffset={MASTER_SCENE_STARTS_FRAMES[0]}
            />
          )}
          <SceneSfxTrack
            renderMode={renderMode}
            cues={[
              { frame: 2, src: AUDIO_SFX.whoosh, volume: 0.28, playbackRate: 1.1 },
              { frame: 10, src: AUDIO_SFX.pop, volume: 0.34, playbackRate: 1.05 },
              { frame: 13, src: AUDIO_SFX.coin, volume: 0.36, playbackRate: 1.05 },
              { frame: 44, src: AUDIO_SFX.swooshBright, volume: 0.32, playbackRate: 1.0 },
              { frame: 105, src: AUDIO_SFX.shutter, volume: 0.3, playbackRate: 1.1 },
            ]}
          />
        </>
      )}

      {/* Layer 1: Raw C9738 footage trimmed (retake-free 1.83s - 5.60s) with smooth chest-up camera zoom */}
      <AbsoluteFill>
        {renderMode === 'still' ? (
          <Img src={stillSrc} style={footageStyle} />
        ) : (
          <OffthreadVideo
            src={RAW_VIDEO_SRC}
            muted
            startFrom={Math.round(SCENE_1_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_1_TIMING.sourceEndFrame * fpsScale)}
            style={footageStyle}
          />
        )}
      </AbsoluteFill>

      {/* Layer 2: Base studio grade bloom + subtle bottom vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.04) 26%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.40) 100%)',
        }}
      />

      {/* Layer 2B: Smooth Phase 2 bright clean studio headroom wash (fades cleanly above her hair crown) */}
      {cam.phase2WashOpacity > 0.005 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: cam.phase2WashOpacity,
            background:
              'linear-gradient(180deg, rgba(246,246,245,0.97) 0%, rgba(246,246,245,0.94) 37%, rgba(246,246,245,0.48) 47%, rgba(246,246,245,0) 53%)',
          }}
        />
      )}

      {/* =====================================================================
          PHASE 1 (0.00s - 1.85s): "Sirf" + Glass Pill "rupees 299" + Twin 3D Gold $ (pngegg.png)
          ===================================================================== */}
      {(sirf.opacity > 0.005 || pill.opacity > 0.005 || dollar.opacity > 0.005) && (
        <div
          style={{
            position: 'absolute',
            top: `${params.lockupTopPercent}%`,
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            pointerEvents: 'none',
            zIndex: 4,
          }}
        >
          {/* Ambient soft crimson glow behind "Sirf" */}
          <div
            style={{
              position: 'absolute',
              top: '18px',
              width: '540px',
              height: '200px',
              borderRadius: '9999px',
              opacity: sirf.opacity * 0.42,
              background:
                'radial-gradient(ellipse at center, rgba(229, 9, 20, 0.28) 0%, rgba(229, 9, 20, 0) 70%)',
              filter: 'blur(26px)',
            }}
          />

          {/* "Sirf" — Glossy crimson hero display matching frame_0111.jpg */}
          <div
            style={{
              position: 'relative',
              opacity: sirf.opacity,
              transform: `translateY(${sirf.translateY}px) scale(${sirf.scale})`,
              transformOrigin: 'center bottom',
              filter: sirf.blurPx > 0.2 ? `blur(${sirf.blurPx.toFixed(1)}px)` : undefined,
              zIndex: 2,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                fontSize: `${params.sirfFontSize}px`,
                fontWeight: 800,
                letterSpacing: '-0.045em',
                lineHeight: 0.92,
                color: 'transparent',
                textShadow:
                  '0 18px 34px rgba(135, 0, 0, 0.34), 0 6px 14px rgba(0, 0, 0, 0.20)',
                userSelect: 'none',
              }}
            >
              Sirf
            </span>
            <span
              style={{
                position: 'relative',
                display: 'inline-block',
                fontSize: `${params.sirfFontSize}px`,
                fontWeight: 800,
                letterSpacing: '-0.045em',
                lineHeight: 0.92,
                backgroundImage:
                  'linear-gradient(180deg, #FF3333 0%, #DF0505 50%, #9E0000 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter:
                  'drop-shadow(0 2px 0 rgba(120, 0, 0, 0.5)) drop-shadow(0 0 18px rgba(229, 9, 20, 0.22))',
              }}
            >
              Sirf
            </span>
          </div>

          {/* Premium Frosted Translucent Glass Pill ("rupees 299") + Overshooting Twin 3D Gold $ (pngegg.png) */}
          <div
            style={{
              position: 'relative',
              marginTop: '-2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '164px',
              zIndex: 3,
            }}
          >
            {/* Left 3D Gold Dollar (pngegg.png) — overshoots 3-4% left before settling */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                opacity: dollar.opacity,
                transform: `translate(-50%, -50%) translate3d(${-dollar.distancePx}px, ${-6 + dollar.floatY}px, 0) rotate(${-15 - dollar.rotationDeltaDeg}deg) scale(${dollar.scale * params.pillScale})`,
                transformOrigin: 'center center',
                zIndex: 2,
              }}
            >
              <Img
                src={DOLLAR_PNG_SRC}
                style={{
                  width: '148px',
                  height: '192px',
                  objectFit: 'contain',
                  filter:
                    'drop-shadow(0 16px 24px rgba(15, 10, 0, 0.34)) drop-shadow(0 0 18px rgba(255, 204, 51, 0.28))',
                }}
              />
            </div>

            {/* Right 3D Gold Dollar (pngegg.png) — overshoots 3-4% right before settling */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                opacity: dollar.opacity,
                transform: `translate(-50%, -50%) translate3d(${dollar.distancePx}px, ${-4 - dollar.floatY}px, 0) rotate(${15 + dollar.rotationDeltaDeg}deg) scale(${dollar.scale * params.pillScale})`,
                transformOrigin: 'center center',
                zIndex: 2,
              }}
            >
              <Img
                src={DOLLAR_PNG_SRC}
                style={{
                  width: '148px',
                  height: '192px',
                  objectFit: 'contain',
                  filter:
                    'drop-shadow(0 16px 24px rgba(15, 10, 0, 0.34)) drop-shadow(0 0 18px rgba(255, 204, 51, 0.28))',
                }}
              />
            </div>

            {/* Premium Translucent Frosted Glass Pill with slight glow, specular highlight & soft depth shadow */}
            <div
              style={{
                position: 'relative',
                zIndex: 3,
                opacity: pill.opacity,
                transform: `translateY(${pill.translateY}px) scale(${pill.scale * params.pillScale})`,
                transformOrigin: 'center center',
                filter: pill.blurPx > 0.2 ? `blur(${pill.blurPx.toFixed(1)}px)` : undefined,
                display: 'inline-flex',
                alignItems: 'baseline',
                justifyContent: 'center',
                gap: '16px',
                padding: '24px 62px 26px 62px',
                borderRadius: '9999px',
                overflow: 'hidden',
                background: `linear-gradient(165deg, rgba(255, 255, 255, ${Math.min(
                  0.9,
                  params.glassOpacity + 0.16
                )}) 0%, rgba(246, 247, 250, ${params.glassOpacity}) 55%, rgba(236, 238, 242, ${Math.max(
                  0.32,
                  params.glassOpacity - 0.08
                )}) 100%)`,
                backdropFilter: 'blur(28px) saturate(190%)',
                WebkitBackdropFilter: 'blur(28px) saturate(190%)',
                border: '2.5px solid rgba(255, 255, 255, 0.92)',
                boxShadow:
                  '0 28px 56px rgba(12, 12, 16, 0.28), 0 8px 20px rgba(12, 12, 16, 0.16), 0 0 36px rgba(255, 255, 255, 0.55), 0 0 28px rgba(217, 4, 4, 0.16), inset 0 2.5px 4px rgba(255, 255, 255, 0.96), inset 0 -3px 8px rgba(15, 15, 20, 0.09)',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(120deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.12) 38%, rgba(255,255,255,0) 62%, rgba(255,255,255,0.28) 100%)',
                  pointerEvents: 'none',
                }}
              />

              <span
                style={{
                  position: 'relative',
                  fontFamily: '"Plus Jakarta Sans", "Outfit", sans-serif',
                  fontSize: '64px',
                  fontWeight: 600,
                  letterSpacing: '-0.025em',
                  color: '#111111',
                  lineHeight: 1,
                }}
              >
                rupees
              </span>

              <span
                style={{
                  position: 'relative',
                  fontFamily: '"Outfit", "Plus Jakarta Sans", sans-serif',
                  fontSize: '84px',
                  fontWeight: 800,
                  letterSpacing: '-0.035em',
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 0.95,
                  backgroundImage:
                    'linear-gradient(180deg, #FF2A2A 0%, #D90404 54%, #9E0000 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter:
                    'drop-shadow(0 3px 8px rgba(185, 0, 0, 0.28)) drop-shadow(0 0 12px rgba(229, 9, 20, 0.18))',
                }}
              >
                {pillPrice}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          PHASE 2 (1.85s - 4.18s): Sleek Phone-Proportioned Tilted Glass Cards + Near-Head Lockup
          - Taller vertical phone-shaped tilted glass showcase rectangles with scrolling reels
          - Text tightened right near her head crown so upper showcase has generous room
          ===================================================================== */}
      {phase2.visible && (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 5 }}>
          {/* Upper Showcase Stage: Taller Phone-Proportioned Tilted Glass Cards */}
          <div
            style={{
              position: 'absolute',
              top: '2.4%',
              left: 0,
              right: 0,
              height: '760px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Soft ambient studio cast shadow beneath the phone showcase */}
            <div
              style={{
                position: 'absolute',
                width: '680px',
                height: '620px',
                borderRadius: '72px',
                opacity: phase2.frontCardOpacity * 0.44,
                background:
                  'radial-gradient(ellipse at 56% 58%, rgba(17,17,20,0.34) 0%, rgba(17,17,20,0.10) 48%, rgba(17,17,20,0) 76%)',
                filter: 'blur(34px)',
                transform: 'translate(22px, 38px)',
              }}
            />

            {/* BACK LEFT PHONE-PROPORTIONED GLASS CARD */}
            <div
              style={{
                position: 'absolute',
                left: '16.5%',
                top: '120px',
                width: '296px',
                height: '532px',
                borderRadius: '44px',
                opacity: phase2.backCardOpacity,
                transform: `translate3d(0, ${phase2.backCardTranslateY}px, 0) rotate(${phase2.backCardRotateDeg}deg) scale(${phase2.backCardScale})`,
                background:
                  'linear-gradient(155deg, rgba(255,255,255,0.95) 0%, rgba(242,243,245,0.88) 100%)',
                border: '10px solid rgba(90, 94, 102, 0.68)',
                boxShadow:
                  '0 34px 68px rgba(15,15,20,0.28), 0 8px 20px rgba(15,15,20,0.16), inset 0 0 0 2px rgba(255,255,255,0.92)',
                overflow: 'hidden',
              }}
            >
              {/* Subtle phone speaker/island pill */}
              <div
                style={{
                  position: 'relative',
                  margin: '12px auto 0 auto',
                  width: '74px',
                  height: '12px',
                  borderRadius: '9999px',
                  background: 'rgba(20, 20, 24, 0.78)',
                  zIndex: 2,
                }}
              />
              {/* Subtle architectural grid lines */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'linear-gradient(to right, rgba(17,17,17,0.08) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(17,17,17,0.08) 1.5px, transparent 1.5px)',
                  backgroundSize: '52px 52px',
                }}
              />
              <div
                style={{
                  position: 'relative',
                  paddingTop: '14px',
                  textAlign: 'center',
                  fontSize: '24px',
                  fontWeight: 800,
                  letterSpacing: '0.03em',
                  color: '#19191B',
                }}
              >
                FIRST EDIT
              </div>
              {/* Tall vertical 9:16 phone reel preview inside back phone */}
              <div
                style={{
                  position: 'relative',
                  margin: '18px 24px 0 24px',
                  height: '392px',
                  borderRadius: '26px',
                  overflow: 'hidden',
                  boxShadow: '0 18px 34px rgba(0, 0, 0, 0.28)',
                  border: '2px solid rgba(255,255,255,0.75)',
                }}
              >
                <Img
                  src={REEL_THUMBS[0]}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: 'scale(1.06)',
                  }}
                />
              </div>
            </div>

            {/* FRONT RIGHT TALL PHONE-PROPORTIONED GLASS CARD (Scrolling Reel Feed) */}
            <div
              style={{
                position: 'relative',
                marginLeft: '172px',
                marginTop: '-16px',
                width: '356px',
                height: '648px',
                borderRadius: '50px',
                opacity: phase2.frontCardOpacity,
                transform: `translate3d(0, ${phase2.frontCardTranslateY}px, 0) rotate(${phase2.frontCardRotateDeg}deg) scale(${phase2.frontCardScale})`,
                background:
                  'linear-gradient(155deg, rgba(255,255,255,0.97) 0%, rgba(244,245,247,0.92) 100%)',
                border: '11px solid rgba(82, 86, 94, 0.72)',
                boxShadow:
                  '0 42px 86px rgba(10,10,14,0.34), 0 12px 26px rgba(10,10,14,0.20), 0 0 42px rgba(255,255,255,0.55), inset 0 0 0 2.5px rgba(255,255,255,0.95)',
                overflow: 'hidden',
              }}
            >
              {/* Phone Dynamic Island Notch */}
              <div
                style={{
                  position: 'absolute',
                  top: '14px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '96px',
                  height: '18px',
                  borderRadius: '9999px',
                  background: '#141418',
                  zIndex: 8,
                  boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                }}
              />

              {/* Subtle perspective grid inside phone frame */}
              <div
                style={{
                  position: 'absolute',
                  inset: '-40px',
                  backgroundImage:
                    'linear-gradient(to right, rgba(17,17,17,0.11) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(17,17,17,0.11) 1.5px, transparent 1.5px)',
                  backgroundSize: '58px 58px',
                  transform: 'perspective(620px) rotateX(8deg)',
                  transformOrigin: 'center center',
                }}
              />

              {/* Smoothly scrolling vertical column of vertical phone reel clips */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  paddingTop: '46px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '24px',
                  transform: `translate3d(0, ${phase2.reelScrollY}px, 0)`,
                }}
              >
                {REEL_CARDS.map((card, i) => (
                  <div
                    key={card.caption}
                    style={{
                      position: 'relative',
                      width: i === 1 ? '234px' : '212px',
                      height: i === 1 ? '314px' : '268px',
                      borderRadius: '28px',
                      overflow: 'hidden',
                      boxShadow:
                        '0 22px 38px rgba(10, 10, 14, 0.34), 0 4px 10px rgba(10, 10, 14, 0.2)',
                      border: '2px solid rgba(255,255,255,0.78)',
                      flexShrink: 0,
                    }}
                  >
                    <Img
                      src={card.src}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(180deg, rgba(0,0,0,0) 58%, rgba(0,0,0,0.56) 100%)',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '12px',
                        left: '14px',
                        right: '14px',
                        textAlign: 'center',
                        color: '#FFFFFF',
                        fontSize: '22px',
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                        textShadow: '0 2px 8px rgba(0,0,0,0.6)',
                      }}
                    >
                      {card.caption}
                    </span>
                  </div>
                ))}
              </div>

              {/* Phone bottom home indicator bar */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '116px',
                  height: '6px',
                  borderRadius: '9999px',
                  background: 'rgba(20, 20, 24, 0.42)',
                  zIndex: 8,
                }}
              />

              {/* Glass top specular reflection across front phone */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.40) 0%, rgba(255,255,255,0) 42%, rgba(255,255,255,0.12) 100%)',
                  pointerEvents: 'none',
                  zIndex: 7,
                }}
              />
            </div>

            {/* FLOATING GLOSSY 3D CRIMSON BADGE 1 ("EDITO HUB") */}
            <div
              style={{
                position: 'absolute',
                top: '76px',
                left: '36%',
                opacity: phase2.badgeOpacity,
                transform: `translate3d(0, ${phase2.badgeFloatY}px, 0) rotate(3deg) scale(${phase2.badgeScale})`,
                padding: '10px 26px',
                borderRadius: '14px',
                background:
                  'linear-gradient(180deg, #F51D1D 0%, #D90404 52%, #9C0000 100%)',
                border: '2px solid rgba(255, 255, 255, 0.55)',
                boxShadow:
                  '0 18px 34px rgba(145, 0, 0, 0.36), 0 0 24px rgba(229, 9, 20, 0.35), inset 0 2px 3px rgba(255,255,255,0.52)',
                zIndex: 6,
              }}
            >
              <span
                style={{
                  fontFamily: '"Outfit", sans-serif',
                  fontSize: '26px',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  color: '#FFFFFF',
                  textShadow: '0 2px 4px rgba(90, 0, 0, 0.5)',
                }}
              >
                EDITO HUB
              </span>
            </div>

            {/* FLOATING GLOSSY 3D CRIMSON BADGE 2 ("? / chahiye") */}
            <div
              style={{
                position: 'absolute',
                top: '416px',
                right: '14.5%',
                width: '142px',
                height: '142px',
                borderRadius: '22px',
                opacity: phase2.badgeOpacity,
                transform: `translate3d(0, ${-phase2.badgeFloatY}px, 0) rotate(7deg) scale(${phase2.badgeScale})`,
                background:
                  'linear-gradient(180deg, #FF2828 0%, #D90404 54%, #9B0000 100%)',
                border: '2.5px solid rgba(255, 255, 255, 0.55)',
                boxShadow:
                  '0 24px 44px rgba(140, 0, 0, 0.42), 0 0 32px rgba(229, 9, 20, 0.32), inset 0 3px 5px rgba(255,255,255,0.55)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '2px',
                zIndex: 6,
              }}
            >
              <span
                style={{
                  fontFamily: '"Outfit", sans-serif',
                  fontSize: '72px',
                  fontWeight: 900,
                  lineHeight: 0.9,
                  color: '#FFFFFF',
                  textShadow: '0 4px 10px rgba(90, 0, 0, 0.45)',
                }}
              >
                ?
              </span>
              <span
                style={{
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontSize: '24px',
                  fontWeight: 800,
                  letterSpacing: '-0.01em',
                  color: '#FFFFFF',
                  lineHeight: 1,
                }}
              >
                chahiye
              </span>
            </div>
          </div>

          {/* 3-Tier frame_0111.jpg Typographic Lockup tightened right near her head crown for extra upper room */}
          <div
            style={{
              position: 'absolute',
              top: '43.4%',
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              opacity: phase2.titleOpacity,
              transform: `translate3d(0, ${phase2.titleTranslateY}px, 0) scale(${phase2.titleScale})`,
            }}
          >
            <div style={{ position: 'relative', display: 'inline-flex', flexDirection: 'column' }}>
              <span
                style={{
                  opacity: phase2.subTopOpacity,
                  alignSelf: 'flex-start',
                  marginLeft: '12px',
                  marginBottom: '-12px',
                  fontFamily: '"Plus Jakarta Sans", "Outfit", sans-serif',
                  fontSize: '34px',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  color: '#111111',
                  textShadow: '0 2px 12px rgba(255,255,255,0.92)',
                }}
              >
                mein professional
              </span>

              <div style={{ position: 'relative' }}>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    fontSize: '110px',
                    fontWeight: 800,
                    letterSpacing: '-0.045em',
                    lineHeight: 0.96,
                    color: 'transparent',
                    textShadow:
                      '0 14px 28px rgba(140, 0, 0, 0.30), 0 4px 10px rgba(0, 0, 0, 0.16)',
                  }}
                >
                  video editing
                </span>
                <span
                  style={{
                    position: 'relative',
                    display: 'inline-block',
                    fontSize: '110px',
                    fontWeight: 800,
                    letterSpacing: '-0.045em',
                    lineHeight: 0.96,
                    backgroundImage:
                      'linear-gradient(180deg, #FF2D2D 0%, #DF0505 52%, #A20000 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 2px 0 rgba(120, 0, 0, 0.45))',
                  }}
                >
                  video editing
                </span>
              </div>

              <span
                style={{
                  opacity: phase2.subBottomOpacity,
                  alignSelf: 'flex-end',
                  marginRight: '10px',
                  marginTop: '-8px',
                  fontFamily: '"Plus Jakarta Sans", "Outfit", sans-serif',
                  fontSize: '38px',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  color: '#111111',
                  textShadow: '0 2px 12px rgba(255,255,255,0.92)',
                }}
              >
                chahiye?
              </span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Bespoke Soft Intro & White Light-Flash Transition into Scene 2 Galaxy */}
      {frame < 8 && (
        <BespokeTransitionOverlay kind="soft-open" direction="in" progress={frame / 8} />
      )}
      {cam.exitWhipProgress > 0.01 && (
        <BespokeTransitionOverlay
          kind="light-flash"
          direction="out"
          progress={cam.exitWhipProgress}
        />
      )}

      {/* Optional Placement & Overshoot Engineering Guides */}
      {params.showGuides && (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 10 }}>
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '50%',
              width: '2px',
              background: 'rgba(217, 4, 4, 0.35)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: frame >= SCENE_1_TIMING.phase2StartFrame ? '52.5%' : '27.5%',
              left: '48px',
              right: '48px',
              borderTop: '2px dashed rgba(17, 17, 17, 0.6)',
            }}
          >
            <span
              style={{
                position: 'absolute',
                right: 0,
                top: '8px',
                background: 'rgba(17, 17, 17, 0.88)',
                color: '#FFFFFF',
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '20px',
                padding: '4px 10px',
                borderRadius: '6px',
              }}
            >
              {frame >= SCENE_1_TIMING.phase2StartFrame
                ? 'NEAR-HEAD CROWN LINE 52.5%'
                : 'CROWN CLEARANCE 27.5%'}
            </span>
          </div>
          {frame < SCENE_1_TIMING.phase2StartFrame && (
            <>
              <div
                style={{
                  position: 'absolute',
                  top: `calc(${params.lockupTopPercent}% + 195px)`,
                  left: `calc(50% - ${params.dollarSpreadPx + maxOvershootPx}px)`,
                  width: `${maxOvershootPx}px`,
                  height: '92px',
                  borderLeft: '3px solid #D90404',
                  borderRight: '2px dashed #111111',
                  background: 'rgba(217, 4, 4, 0.14)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: `calc(${params.lockupTopPercent}% + 195px)`,
                  left: `calc(50% + ${params.dollarSpreadPx}px)`,
                  width: `${maxOvershootPx}px`,
                  height: '92px',
                  borderRight: '3px solid #D90404',
                  borderLeft: '2px dashed #111111',
                  background: 'rgba(217, 4, 4, 0.14)',
                }}
              />
            </>
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
