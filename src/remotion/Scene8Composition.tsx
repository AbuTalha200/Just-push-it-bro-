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
  SCENE8_AROLL_BG,
  SCENE_8_TIMING,
  VIDEO_FPS,
  computeScene8Motion,
  computeVoiceoverGain,
} from './motionMath';

export interface Scene8CompositionProps {
  renderMode?: 'still' | 'video';
  showGuides?: boolean;
  withBgm?: boolean;
}

const DesktopMousePointerSvg: React.FC<{ clickPulse: number }> = ({ clickPulse }) => (
  <svg width="68" height="76" viewBox="0 0 68 76" fill="none" role="img" aria-label="Mouse Cursor">
    <defs>
      <filter id="s8CursorShadow" x="-25%" y="-25%" width="160%" height="160%">
        <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.58" />
      </filter>
    </defs>
    {clickPulse > 0.05 && (
      <circle
        cx="14"
        cy="12"
        r={10 + clickPulse * 24}
        stroke="#FF3838"
        strokeWidth="4"
        strokeOpacity={1 - clickPulse * 0.65}
        fill="rgba(223, 5, 5, 0.18)"
      />
    )}
    <g filter="url(#s8CursorShadow)">
      <path
        d="M 12 8 L 12 58 L 25 46 L 35 66 L 44 61 L 34 42 L 52 40 Z"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

export const Scene8Composition: React.FC<Scene8CompositionProps> = ({
  renderMode = 'video',
  showGuides = false,
  withBgm = false,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fpsScale = fps / VIDEO_FPS;
  const frame = rawFrame / fpsScale;
  const m = computeScene8Motion(frame);

  const footageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${m.cameraScale}) translateY(-8.5%)`,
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
            startFrom={Math.round(SCENE_8_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_8_TIMING.sourceEndFrame * fpsScale)}
            volume={(f) =>
              computeVoiceoverGain(f / fpsScale, SCENE_8_TIMING.durationInFrames)
            }
          />
          {withBgm && (
            <MasterBgmTrack
              renderMode={renderMode}
              globalFrameOffset={MASTER_SCENE_STARTS_FRAMES[7]}
            />
          )}
          <SceneSfxTrack
            renderMode={renderMode}
            cues={[
              { frame: 8, src: AUDIO_SFX.click, volume: 0.38, playbackRate: 1.0 },
              { frame: 50, src: AUDIO_SFX.typing, volume: 0.32, playbackRate: 1.0 },
              { frame: 104, src: AUDIO_SFX.swooshBright, volume: 0.36, playbackRate: 1.1 },
              { frame: 128, src: AUDIO_SFX.pop, volume: 0.34, playbackRate: 0.95 },
              { frame: 210, src: AUDIO_SFX.sparkle, volume: 0.32, playbackRate: 1.12 },
            ]}
          />
        </>
      )}

      {/* Layer 1: A-Roll C9738 footage (unmounts cleanly once opaque Part 2 phone stage fills screen) */}
      {m.bgFillProgress < 0.98 && (
        <AbsoluteFill>
          {renderMode === 'still' ? (
            <Img src={SCENE8_AROLL_BG} style={footageStyle} />
          ) : (
            <OffthreadVideo
              src={RAW_VIDEO_SRC}
              muted
              startFrom={Math.round(SCENE_8_TIMING.sourceStartFrame * fpsScale)}
              endAt={Math.round(SCENE_8_TIMING.sourceEndFrame * fpsScale)}
              style={footageStyle}
            />
          )}
        </AbsoluteFill>
      )}

      {/* Dark cinematic lower contrast wash for Part 1 */}
      {m.bgFillProgress < 0.98 && (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            opacity: 1 - m.bgFillProgress,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0) 35%, rgba(8,8,12,0.52) 62%, rgba(6,6,10,0.88) 100%)',
          }}
        />
      )}

      {/* ===================================================================
          PART 1 (A-ROLL): MOUSE CURSOR DRAG SCALING "EDITING"
          -> GLOWING PC TYPING CURSOR WRITING "Affordable & Professional"
          =================================================================== */}
      {m.part1Opacity > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: m.part1Opacity,
            pointerEvents: 'none',
            zIndex: 4,
          }}
        >
          {/* Phase 1A: Click & Drag Selection Bounding Box + Scaling "Editing" */}
          {m.editingBoxOpacity > 0.01 && (
            <div
              style={{
                position: 'absolute',
                top: '1160px',
                left: '50%',
                opacity: m.editingBoxOpacity,
                transform: 'translate(-50%, -50%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Transform Bounding Box centered cleanly with 4 corner resize handles */}
              <div
                style={{
                  position: 'relative',
                  padding: '28px 66px',
                  borderRadius: '26px',
                  border: '3px dashed rgba(255, 255, 255, 0.88)',
                  background:
                    'linear-gradient(155deg, rgba(20, 20, 28, 0.56) 0%, rgba(223, 5, 5, 0.16) 100%)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  boxShadow:
                    '0 28px 64px rgba(0, 0, 0, 0.54), 0 0 38px rgba(223, 5, 5, 0.34)',
                  transform: `scale(${m.editingScale})`,
                  transformOrigin: 'center center',
                }}
              >
                {/* 4 White/Crimson Selection Handles */}
                {[
                  { top: '-11px', left: '-11px' },
                  { top: '-11px', right: '-11px' },
                  { bottom: '-11px', left: '-11px' },
                  { bottom: '-11px', right: '-11px' },
                ].map((pos, idx) => (
                  <div
                    key={idx}
                    style={{
                      position: 'absolute',
                      ...pos,
                      width: '20px',
                      height: '20px',
                      borderRadius: '5px',
                      backgroundColor: '#FFFFFF',
                      border: '3px solid #DF0505',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.45)',
                    }}
                  />
                ))}

                <span
                  style={{
                    fontFamily: '"Outfit", sans-serif',
                    fontSize: '126px',
                    fontWeight: 900,
                    letterSpacing: '-0.03em',
                    lineHeight: 0.98,
                    backgroundImage:
                      'linear-gradient(180deg, #FF5555 0%, #DF0505 55%, #A60000 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 10px 22px rgba(0, 0, 0, 0.72))',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Editing
                </span>
              </div>

              {/* Animated Mouse Pointer Dragging Top-Left -> Bottom-Right */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: `translate(${m.cursorX}px, ${m.cursorY}px)`,
                }}
              >
                <DesktopMousePointerSvg clickPulse={m.cursorClickPulse} />
              </div>
            </div>
          )}

          {/* Phase 1B: Glowing PC Texting Cursor Typing "Affordable & Professional" */}
          {m.isTypingCursor && (
            <div
              style={{
                position: 'absolute',
                top: '1165px',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '18px',
              }}
            >
              {/* Frosted Glass PC Text Editor Command Pill */}
              <div
                style={{
                  minWidth: '860px',
                  padding: '32px 44px',
                  borderRadius: '34px',
                  background:
                    'linear-gradient(155deg, rgba(16, 17, 23, 0.88) 0%, rgba(28, 16, 20, 0.92) 100%)',
                  backdropFilter: 'blur(24px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(24px) saturate(160%)',
                  border: '2.5px solid rgba(255, 255, 255, 0.34)',
                  boxShadow:
                    '0 30px 70px rgba(0, 0, 0, 0.65), 0 0 48px rgba(223, 5, 5, 0.38), inset 0 1.5px 3px rgba(255,255,255,0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: '"Outfit", "Plus Jakarta Sans", sans-serif',
                    fontSize: '64px',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    color: '#FFFFFF',
                    textShadow:
                      '0 6px 20px rgba(0, 0, 0, 0.72), 0 0 24px rgba(255, 65, 65, 0.45)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {m.typedText}
                </span>

                {/* Glowing PC Text I-Beam Caret */}
                <span
                  style={{
                    display: 'inline-block',
                    marginLeft: '10px',
                    width: '8px',
                    height: '72px',
                    borderRadius: '4px',
                    backgroundColor: '#FF3838',
                    opacity: m.caretBlinkOn ? 1 : 0.25,
                    boxShadow:
                      '0 0 16px #FF3838, 0 0 34px rgba(255, 56, 56, 0.9), 0 0 56px rgba(255, 255, 255, 0.75)',
                  }}
                />
              </div>

              <span
                style={{
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontSize: '36px',
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.92)',
                  textShadow: '0 6px 18px rgba(0, 0, 0, 0.85)',
                }}
              >
                editing chahte ho?
              </span>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ===================================================================
          TRANSITION: GLOWING BALL CURVING TO CENTER & EXPANDING TO FILL BG
          =================================================================== */}
      {m.bgFillProgress > 0.01 && (
        <AbsoluteFill
          style={{
            opacity: m.bgFillProgress,
            background:
              'radial-gradient(circle at 50% 44%, #FFFFFF 0%, #F7F5F2 56%, #ECE8E4 100%)',
            zIndex: 5,
            pointerEvents: 'none',
          }}
        />
      )}

      {m.ballVisible && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: '78px',
            height: '78px',
            borderRadius: '9999px',
            transform: `translate(-50%, -50%) translate3d(${m.ballX}px, ${m.ballY}px, 0) scale(${m.ballScale})`,
            background:
              'radial-gradient(circle at 38% 35%, #FFFFFF 0%, #FF5252 38%, #DF0505 78%, #A30000 100%)',
            boxShadow:
              '0 0 42px rgba(255, 56, 56, 0.92), 0 0 92px rgba(223, 5, 5, 0.65)',
            opacity: 1 - Math.max(0, (m.bgFillProgress - 0.72) / 0.28),
            zIndex: 6,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* ===================================================================
          PART 2: 3D MOBILE MOCKUP — EDITOHUB APPLICATION FORM CTA
          (Faithfully inspired by ref-scene8-phone.jpg with bold crimson halo!)
          =================================================================== */}
      {m.phoneVisible && (
        <AbsoluteFill
          style={{
            opacity: m.phoneOpacity,
            zIndex: 7,
            pointerEvents: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Bold Glowing Crimson Circle Halo behind the 3D Phone (ref-scene8-phone.jpg signature) */}
          <div
            style={{
              position: 'absolute',
              top: '44%',
              left: '50%',
              width: '780px',
              height: '780px',
              borderRadius: '9999px',
              transform: `translate(-50%, -50%) scale(${0.86 + 0.14 * m.phoneScale})`,
              background:
                'radial-gradient(circle at 46% 42%, #FF4C4C 0%, #DF0505 64%, #9E0000 100%)',
              boxShadow:
                '0 34px 90px rgba(223, 5, 5, 0.34), inset 0 8px 24px rgba(255, 255, 255, 0.32)',
            }}
          />

          {/* 3D Perspective Smartphone Container */}
          <div
            style={{
              position: 'relative',
              perspective: '1400px',
              marginTop: '-120px',
              transform: `translate3d(0, ${m.phoneTranslateY}px, 0) scale(${m.phoneScale})`,
            }}
          >
            {/* Layered Ground Shadow */}
            <div
              style={{
                position: 'absolute',
                bottom: '-48px',
                left: '50%',
                width: '440px',
                height: '62px',
                transform: 'translateX(-50%)',
                borderRadius: '9999px',
                background: 'rgba(15, 10, 12, 0.34)',
                filter: 'blur(24px)',
              }}
            />

            {/* 3D Tilted Metallic Smartphone Chassis */}
            <div
              style={{
                width: '510px',
                height: '1010px',
                borderRadius: '72px',
                padding: '18px',
                background:
                  'linear-gradient(145deg, #3A3D47 0%, #15171E 45%, #272932 100%)',
                border: '3px solid rgba(255, 255, 255, 0.45)',
                boxShadow:
                  '26px 40px 84px rgba(0, 0, 0, 0.48), -10px -8px 28px rgba(255, 255, 255, 0.45), inset 0 0 6px rgba(255,255,255,0.35)',
                transform: `rotateY(${m.phoneRotateYDeg}deg) rotateX(${m.phoneRotateXDeg}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Clean White Glass Smartphone Screen */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '56px',
                  backgroundColor: '#FFFFFF',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '28px 32px 34px',
                  position: 'relative',
                }}
              >
                {/* Dynamic Island Notch */}
                <div
                  style={{
                    alignSelf: 'center',
                    width: '148px',
                    height: '32px',
                    borderRadius: '9999px',
                    backgroundColor: '#0F1014',
                    marginBottom: '22px',
                  }}
                />

                {/* EditoHub Brand Header inside Phone */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    marginBottom: '18px',
                  }}
                >
                  <EditoHubLogoSvg width={186} height={78} darkSurface={false} />
                  <div
                    style={{
                      marginTop: '10px',
                      fontFamily: '"Outfit", sans-serif',
                      fontSize: '34px',
                      fontWeight: 900,
                      color: '#DF0505',
                      letterSpacing: '0.02em',
                      textAlign: 'center',
                    }}
                  >
                    APPLICATION FORM
                  </div>
                  <div
                    style={{
                      marginTop: '4px',
                      fontFamily: '"Plus Jakarta Sans", sans-serif',
                      fontSize: '18px',
                      fontWeight: 600,
                      color: '#71717A',
                    }}
                  >
                    Start your editing project from ₹299
                  </div>
                </div>

                {/* Form Fields (matching ref-scene8-phone.jpg structure) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '13px', flex: 1 }}>
                  {[
                    { label: 'Name', value: 'Aarav Creations', threshold: 0.12 },
                    { label: 'Email', value: 'team@aaravstudio.in', threshold: 0.34 },
                    { label: 'Phone No.', value: '+91 98765 43210', threshold: 0.56 },
                    { label: 'Project', value: 'Reels + YouTube Edit', threshold: 0.78 },
                  ].map((field) => {
                    const filled = m.formFillProgress >= field.threshold;
                    return (
                      <div key={field.label}>
                        <div
                          style={{
                            fontFamily: '"Plus Jakarta Sans", sans-serif',
                            fontSize: '20px',
                            fontWeight: 700,
                            color: '#18181B',
                            marginBottom: '5px',
                          }}
                        >
                          {field.label}
                        </div>
                        <div
                          style={{
                            height: '58px',
                            borderRadius: '14px',
                            padding: '0 18px',
                            backgroundColor: filled ? '#FFF5F5' : '#F4F4F5',
                            border: filled
                              ? '2.5px solid rgba(223, 5, 5, 0.5)'
                              : '2px solid #E4E4E7',
                            display: 'flex',
                            alignItems: 'center',
                            fontFamily: '"Plus Jakarta Sans", sans-serif',
                            fontSize: '24px',
                            fontWeight: 700,
                            color: filled ? '#111111' : '#A1A1AA',
                          }}
                        >
                          {filled ? field.value : `Enter ${field.label.toLowerCase()}...`}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Pulsing Glossy Crimson APPLY NOW Button */}
                <div
                  style={{
                    marginTop: '20px',
                    height: '76px',
                    borderRadius: '20px',
                    background:
                      'linear-gradient(180deg, #FF3B3B 0%, #DF0505 58%, #A60000 100%)',
                    boxShadow:
                      '0 14px 28px rgba(223, 5, 5, 0.42), inset 0 2px 3px rgba(255,255,255,0.45)',
                    transform: `scale(${m.ctaPulse})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    color: '#FFFFFF',
                    fontFamily: '"Outfit", sans-serif',
                    fontSize: '28px',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                  }}
                >
                  <span>APPLY NOW</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Script Lockup ("toh abhi apply karo aur apna project start karo.") */}
          <div
            style={{
              position: 'absolute',
              bottom: '108px',
              left: '56px',
              right: '56px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px' }}>
              <span
                style={{
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontSize: '42px',
                  fontWeight: 700,
                  color: '#111111',
                }}
              >
                toh abhi
              </span>
              <span
                style={{
                  fontFamily: '"Outfit", sans-serif',
                  fontSize: '82px',
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  backgroundImage:
                    'linear-gradient(180deg, #FF3838 0%, #DF0505 54%, #9E0000 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 8px 16px rgba(140, 0, 0, 0.25))',
                }}
              >
                apply karo
              </span>
            </div>
            <span
              style={{
                marginTop: '2px',
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontSize: '38px',
                fontWeight: 600,
                color: '#27272A',
              }}
            >
              aur apna project start karo.
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* Bespoke Warm-Leak Entry & Radial-Bloom Exit Transitions */}
      {frame < 9 && (
        <BespokeTransitionOverlay kind="warm-leak" direction="in" progress={frame / 9} />
      )}
      {m.exitShadowOpacity > 0.01 && (
        <BespokeTransitionOverlay
          kind="radial-bloom"
          direction="out"
          progress={(frame - 209) / 9}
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
              left: '60px',
              right: '60px',
              borderTop: '2px dashed rgba(223, 5, 5, 0.5)',
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
