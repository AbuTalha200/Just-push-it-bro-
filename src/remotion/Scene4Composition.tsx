import React from 'react';
import { AbsoluteFill, Audio, Img, OffthreadVideo, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AUDIO_SFX,
  BespokeTransitionOverlay,
  MasterBgmTrack,
  SceneSfxTrack,
} from './AudioAndTransitions';
import { AgencyRep2DSvg, HoodieCharacter2DSvg } from './Character2DSvg';
import {
  MASTER_SCENE_STARTS_FRAMES,
  RAW_VIDEO_SRC,
  SCENE4_AROLL_BG,
  SCENE_4_TIMING,
  VIDEO_FPS,
  computeScene4Motion,
  computeVoiceoverGain,
} from './motionMath';

export interface Scene4CompositionProps {
  renderMode?: 'still' | 'video';
  showGuides?: boolean;
  withBgm?: boolean;
}

export const Scene4Composition: React.FC<Scene4CompositionProps> = ({
  renderMode = 'video',
  showGuides = false,
  withBgm = false,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fpsScale = fps / VIDEO_FPS;
  const frame = rawFrame / fpsScale;
  const m = computeScene4Motion(frame);
  const idlePhase = (frame / 30) * Math.PI * 1.25;
  const isBrollHero = frame === SCENE_4_TIMING.brollHeroFrame;

  const footageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${m.cameraScale}) translateY(${m.cameraOffsetYPercent}%)`,
    transformOrigin: 'center center',
    filter: 'brightness(1.06) contrast(1.06) saturate(1.05)',
  };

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
            startFrom={Math.round(SCENE_4_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_4_TIMING.sourceEndFrame * fpsScale)}
            volume={(f) =>
              computeVoiceoverGain(f / fpsScale, SCENE_4_TIMING.durationInFrames)
            }
          />
          {withBgm && (
            <MasterBgmTrack
              renderMode={renderMode}
              globalFrameOffset={MASTER_SCENE_STARTS_FRAMES[3]}
            />
          )}
          <SceneSfxTrack
            renderMode={renderMode}
            cues={[
              { frame: 4, src: AUDIO_SFX.whoosh, volume: 0.3, playbackRate: 1.1 },
              { frame: 32, src: AUDIO_SFX.click, volume: 0.26, playbackRate: 0.95 },
              { frame: 57, src: AUDIO_SFX.swooshBright, volume: 0.34, playbackRate: 1.1 },
              { frame: 74, src: AUDIO_SFX.pop, volume: 0.34, playbackRate: 1.0 },
              { frame: 84, src: AUDIO_SFX.pop, volume: 0.32, playbackRate: 1.18 },
              { frame: 130, src: AUDIO_SFX.shutter, volume: 0.28, playbackRate: 1.05 },
            ]}
          />
        </>
      )}

      {/* ===================================================================
          PART 1 (0.00s - 2.20s): A-Roll + 01.png/02.png 2D Hoodie Character
          Pushes "Quality" left -> center, then turns left & exits off-screen!
          =================================================================== */}
      {m.brollWipeProgress < 1 && (
        <AbsoluteFill style={{ opacity: 1 - m.brollWipeProgress }}>
          {renderMode === 'still' ? (
            <Img src={SCENE4_AROLL_BG} style={footageStyle} />
          ) : (
            <OffthreadVideo
              src={RAW_VIDEO_SRC}
              muted
              startFrom={Math.round(SCENE_4_TIMING.sourceStartFrame * fpsScale)}
              endAt={Math.round(SCENE_4_TIMING.sourceEndFrame * fpsScale)}
              style={footageStyle}
            />
          )}

          {/* Lower torso contrast gradient for crisp legibility */}
          <AbsoluteFill
            style={{
              pointerEvents: 'none',
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0) 38%, rgba(8,8,12,0.48) 65%, rgba(6,6,10,0.84) 100%)',
            }}
          />

          {/* Subtle editorial inner frame matching typography.png */}
          <div
            style={{
              position: 'absolute',
              inset: '46px 42px',
              border: '2px solid rgba(255, 255, 255, 0.34)',
              pointerEvents: 'none',
            }}
          />

          {/* Push + Left-Exit Stage across Lower Torso */}
          <div
            style={{
              position: 'absolute',
              top: '56.5%',
              left: 0,
              right: 0,
              height: '440px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            {/* 01.png/02.png Pixelated Character pushing "Quality" in, then turning left & walking out off-screen */}
            {m.characterOpacity > 0.01 && (
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '-104px',
                  opacity: m.characterOpacity,
                  transform: `translateX(-50%) translate3d(${m.characterX}px, 0, 0)`,
                  zIndex: 5,
                }}
              >
                <HoodieCharacter2DSvg
                  walkCycle={m.characterWalkCycle}
                  leanDeg={m.characterLeanDeg}
                  pose={m.characterPose}
                  facing={m.characterFacing}
                  width={266}
                  height={316}
                />
              </div>
            )}

            {/* Push Kinetic Motion Streak Accent behind "Quality" during active push */}
            {m.qualityMotionBlurPx > 0.4 && (
              <div
                style={{
                  position: 'absolute',
                  top: '54px',
                  left: '50%',
                  width: '540px',
                  height: '92px',
                  transform: `translateX(-50%) translate3d(${m.qualityTranslateX - 36}px, 0, 0)`,
                  background:
                    'linear-gradient(90deg, rgba(255,56,56,0) 0%, rgba(255,56,56,0.28) 60%, rgba(255,255,255,0.18) 100%)',
                  filter: 'blur(18px)',
                  opacity: m.qualityMotionBlurPx / 3.4,
                  zIndex: 2,
                }}
              />
            )}

            {/* Glossy Crimson Hero Word: "Quality" pushed smoothly from left into center */}
            <div
              style={{
                position: 'relative',
                zIndex: 4,
                transform: `translate3d(${m.qualityTranslateX}px, 0, 0)`,
                filter:
                  m.qualityMotionBlurPx > 0.3
                    ? `blur(${(m.qualityMotionBlurPx * 0.45).toFixed(1)}px)`
                    : undefined,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  fontSize: '176px',
                  fontWeight: 900,
                  fontStyle: 'italic',
                  letterSpacing: '-0.03em',
                  lineHeight: 0.96,
                  color: 'transparent',
                  textShadow:
                    '0 18px 36px rgba(0, 0, 0, 0.85), 0 4px 12px rgba(0, 0, 0, 0.72), 0 0 34px rgba(223, 5, 5, 0.55)',
                }}
              >
                Quality
              </span>
              <span
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  fontSize: '176px',
                  fontWeight: 900,
                  fontStyle: 'italic',
                  letterSpacing: '-0.03em',
                  lineHeight: 0.96,
                  padding: '0 18px',
                  backgroundImage:
                    'linear-gradient(180deg, #FF5C5C 0%, #F01616 44%, #BD0000 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter:
                    'drop-shadow(0 3px 0 rgba(90, 0, 0, 0.85)) drop-shadow(0 0 20px rgba(255, 56, 56, 0.35))',
                }}
              >
                Quality
              </span>
            </div>

            {/* Staggered Fade-Up Secondary Text: "consistent nahi hoti" (matching typography.png) */}
            <div
              style={{
                position: 'relative',
                zIndex: 4,
                marginTop: '12px',
                marginLeft: '140px',
                display: 'flex',
                alignItems: 'baseline',
                gap: '16px',
              }}
            >
              {m.part1SubWords.map((sw) => (
                <span
                  key={sw.word}
                  style={{
                    display: 'inline-block',
                    opacity: sw.opacity,
                    transform: `translate3d(0, ${sw.translateY}px, 0)`,
                    fontFamily: '"Plus Jakarta Sans", "Outfit", sans-serif',
                    fontSize: '58px',
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                    color: '#FFFFFF',
                    textShadow:
                      '0 8px 24px rgba(0, 0, 0, 0.88), 0 2px 6px rgba(0, 0, 0, 0.72)',
                  }}
                >
                  {sw.word}
                </span>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================
          PART 2 (2.20s - 4.34s): B-Roll Stage — 01.png/02.png 2D Character
          with Tightly-Fitted, Perfectly Aligned Thought Bubble + Agency Rep
          =================================================================== */}
      {m.brollVisible && (
        <AbsoluteFill
          style={{
            opacity: m.brollWipeProgress,
            background:
              'radial-gradient(circle at 50% 34%, #FFFFFF 0%, #F4F3F1 58%, #E5E3DF 100%)',
          }}
        >
          {/* Architectural Studio Grid Backdrop */}
          <AbsoluteFill
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(17,17,20,0.065) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(17,17,20,0.065) 1.5px, transparent 1.5px)',
              backgroundSize: '72px 72px',
            }}
          />

          {/* Soft Studio Floor Plane */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '71%',
              bottom: 0,
              background:
                'linear-gradient(180deg, rgba(225,222,218,0.85) 0%, rgba(208,205,200,0.92) 100%)',
              borderTop: '2.5px solid rgba(17, 17, 20, 0.14)',
            }}
          />

          {/* Top Editorial Context Headline */}
          <div
            style={{
              position: 'absolute',
              top: '7.2%',
              left: 0,
              right: 0,
              textAlign: 'center',
              opacity: m.brollCaptionOpacity,
              transform: `translate3d(0, ${m.brollCaptionY}px, 0)`,
            }}
          >
            <div
              style={{
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontSize: '38px',
                fontWeight: 600,
                color: '#111111',
                letterSpacing: '-0.015em',
                marginBottom: '-12px',
              }}
            >
              aur agencies bohot
            </div>
            <div
              style={{
                fontSize: '122px',
                fontWeight: 900,
                letterSpacing: '-0.045em',
                lineHeight: 0.98,
                backgroundImage:
                  'linear-gradient(180deg, #FF2D2D 0%, #DF0505 54%, #9C0000 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter:
                  'drop-shadow(0 10px 22px rgba(175, 0, 0, 0.24)) drop-shadow(0 2px 0 rgba(110, 0, 0, 0.42))',
              }}
            >
              expensive
            </div>
          </div>

          {/* ===============================================================
              TIGHTLY-PADDED THOUGHT BUBBLE DIRECTLY ABOVE LEFT HOODIE HEAD
              =============================================================== */}
          <div
            style={{
              position: 'absolute',
              left: '116px',
              top: '36.8%',
              width: '316px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              pointerEvents: 'none',
              zIndex: 6,
            }}
          >
            <div
              style={{
                opacity: m.thoughtBubbleOpacity,
                transform: `translate3d(0, ${
                  isBrollHero ? 0 : Math.sin(idlePhase) * 5
                }px, 0) scale(${m.thoughtBubbleScale})`,
                transformOrigin: 'center bottom',
                padding: '18px 26px',
                borderRadius: '40px',
                background:
                  'linear-gradient(160deg, rgba(255,255,255,0.99) 0%, rgba(246,247,250,0.95) 100%)',
                border: '4px solid #141212',
                boxShadow:
                  '0 22px 42px rgba(15, 15, 22, 0.20), 0 0 24px rgba(223, 5, 5, 0.12)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: '54px',
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.02,
                  color: '#DF0505',
                }}
              >
                ₹2,000?!
              </div>
              <div
                style={{
                  marginTop: '2px',
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontSize: '26px',
                  fontWeight: 700,
                  color: '#111111',
                  lineHeight: 1.15,
                }}
              >
                Itna mehenga!
              </div>
            </div>

            {/* Compact Thought Dots aligned directly down to his head crown */}
            <div
              style={{
                marginTop: '8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '7px',
                opacity: m.thoughtDotProgress,
              }}
            >
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '9999px',
                  background: '#FFFFFF',
                  border: '3.5px solid #141212',
                  boxShadow: '0 6px 12px rgba(0,0,0,0.14)',
                }}
              />
              <div
                style={{
                  width: '14px',
                  height: '14px',
                  marginLeft: '14px',
                  borderRadius: '9999px',
                  background: '#FFFFFF',
                  border: '3px solid #141212',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
                }}
              />
            </div>
          </div>

          {/* ===============================================================
              TIGHT TALKING SPEECH BUBBLE DIRECTLY ABOVE AGENCY REP
              =============================================================== */}
          <div
            style={{
              position: 'absolute',
              right: '78px',
              top: '36.2%',
              width: '388px',
              pointerEvents: 'none',
              zIndex: 7,
              opacity: m.talkingBubbleOpacity,
              transform: `translate3d(0, ${
                isBrollHero ? 0 : Math.cos(idlePhase) * 4.5
              }px, 0) scale(${m.talkingBubbleScale})`,
              transformOrigin: 'center bottom',
            }}
          >
            <div
              style={{
                position: 'relative',
                padding: '22px 28px',
                borderRadius: '32px',
                background:
                  'linear-gradient(155deg, rgba(255,255,255,0.99) 0%, rgba(250,250,252,0.96) 100%)',
                border: '4.5px solid #141212',
                boxShadow:
                  '0 28px 52px rgba(12, 12, 18, 0.24), 0 0 30px rgba(223, 5, 5, 0.14)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: '68px',
                  fontWeight: 900,
                  letterSpacing: '-0.035em',
                  lineHeight: 0.96,
                  backgroundImage:
                    'linear-gradient(180deg, #FF2D2D 0%, #DF0505 55%, #9B0000 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                2000rs
              </div>
              <div
                style={{
                  marginTop: '4px',
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontSize: '38px',
                  fontWeight: 700,
                  color: '#111111',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.08,
                }}
              >
                for editing
              </div>

              {/* Speech Bubble Pointer Tail aligned directly to Agency Rep */}
              <svg
                width="52"
                height="36"
                viewBox="0 0 52 36"
                style={{
                  position: 'absolute',
                  bottom: '-32px',
                  right: '116px',
                  overflow: 'visible',
                }}
              >
                <path
                  d="M 6 0 L 44 0 L 34 32 Z"
                  fill="#FFFFFF"
                  stroke="#141212"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                />
                <rect x="4" y="-6" width="42" height="10" fill="#FFFFFF" />
              </svg>
            </div>
          </div>

          {/* ===============================================================
              TWO 2D CHARACTERS STANDING FACE-TO-FACE ON STUDIO FLOOR
              =============================================================== */}
          <div
            style={{
              position: 'absolute',
              left: '142px',
              top: '50.8%',
              opacity: m.hoodieCharOpacity,
              transform: `translate3d(${m.hoodieCharX}px, ${
                isBrollHero ? 0 : Math.sin(idlePhase * 0.9) * 3
              }px, 0)`,
              zIndex: 5,
            }}
          >
            <HoodieCharacter2DSvg
              pose="shocked"
              facing="right"
              leanDeg={-2}
              width={276}
              height={422}
            />
          </div>

          <div
            style={{
              position: 'absolute',
              right: '132px',
              top: '50.8%',
              opacity: m.agencyCharOpacity,
              transform: `translate3d(${m.agencyCharX}px, 0, 0)`,
              zIndex: 5,
            }}
          >
            <AgencyRep2DSvg
              gesturePhase={isBrollHero ? 0.6 : idlePhase * 1.4}
              width={276}
              height={422}
            />
          </div>

          {/* Bottom Caption Anchor */}
          <div
            style={{
              position: 'absolute',
              bottom: '8.2%',
              left: '64px',
              right: '64px',
              textAlign: 'center',
              opacity: m.brollCaptionOpacity,
              transform: `translate3d(0, ${m.brollCaptionY}px, 0)`,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '16px 38px',
                borderRadius: '9999px',
                background: 'rgba(17, 17, 20, 0.92)',
                color: '#FFFFFF',
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontSize: '34px',
                fontWeight: 600,
                letterSpacing: '-0.015em',
                boxShadow: '0 20px 44px rgba(0, 0, 0, 0.24)',
              }}
            >
              “aur agencies bohot expensive hote hain.”
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* Sleek Upward Wipe between Part 1 A-Roll & Part 2 B-Roll */}
      {frame >= 54 && frame <= 70 && (
        <BespokeTransitionOverlay
          kind="vertical-lift"
          direction={frame < 62 ? 'out' : 'in'}
          progress={frame < 62 ? (frame - 54) / 8 : (frame - 62) / 8}
        />
      )}

      {/* Bespoke Whip-Pan Entry & Warm-Leak Exit Transitions */}
      {frame < 8 && (
        <BespokeTransitionOverlay kind="whip-pan-right" direction="in" progress={frame / 8} />
      )}
      {m.exitShadowOpacity > 0.01 && (
        <BespokeTransitionOverlay
          kind="warm-leak"
          direction="out"
          progress={(frame - 129) / 9}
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
              background: 'rgba(217, 4, 4, 0.42)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '71%',
              left: 0,
              right: 0,
              borderTop: '2px dashed rgba(17, 17, 17, 0.5)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
