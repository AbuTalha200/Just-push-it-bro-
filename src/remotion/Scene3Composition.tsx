import React from 'react';
import { AbsoluteFill, Audio, Img, OffthreadVideo, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AUDIO_SFX,
  BespokeTransitionOverlay,
  MasterBgmTrack,
  SceneSfxTrack,
} from './AudioAndTransitions';
import { FreelancerVisualSvg } from './EditoHubLogoSvg';
import {
  MASTER_SCENE_STARTS_FRAMES,
  RAW_VIDEO_SRC,
  SCENE3_AROLL_BG,
  SCENE_3_TIMING,
  VIDEO_FPS,
  computeScene3Motion,
  computeVoiceoverGain,
} from './motionMath';

export interface Scene3CompositionProps {
  renderMode?: 'still' | 'video';
  showGuides?: boolean;
  withBgm?: boolean;
}

export const Scene3Composition: React.FC<Scene3CompositionProps> = ({
  renderMode = 'video',
  showGuides = false,
  withBgm = false,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fpsScale = fps / VIDEO_FPS;
  const frame = rawFrame / fpsScale;
  const m = computeScene3Motion(frame);

  const footageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${m.cameraScale}) translateY(${m.cameraOffsetYPercent}%)`,
    transformOrigin: 'center center',
    filter: 'brightness(1.06) contrast(1.07) saturate(1.05)',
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
            startFrom={Math.round(SCENE_3_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_3_TIMING.sourceEndFrame * fpsScale)}
            volume={(f) =>
              computeVoiceoverGain(f / fpsScale, SCENE_3_TIMING.durationInFrames)
            }
          />
          {withBgm && (
            <MasterBgmTrack
              renderMode={renderMode}
              globalFrameOffset={MASTER_SCENE_STARTS_FRAMES[2]}
            />
          )}
          <SceneSfxTrack
            renderMode={renderMode}
            cues={[
              { frame: 4, src: AUDIO_SFX.pop, volume: 0.34, playbackRate: 1.05 },
              { frame: 20, src: AUDIO_SFX.click, volume: 0.24, playbackRate: 1.0 },
              { frame: 46, src: AUDIO_SFX.whoosh, volume: 0.36, playbackRate: 1.22 },
            ]}
          />
        </>
      )}

      {/* Layer 1: A-Roll C9738 footage matched to retake-free 13.73s - 15.53s */}
      <AbsoluteFill>
        {renderMode === 'still' ? (
          <Img src={SCENE3_AROLL_BG} style={footageStyle} />
        ) : (
          <OffthreadVideo
            src={RAW_VIDEO_SRC}
            muted
            startFrom={Math.round(SCENE_3_TIMING.sourceStartFrame * fpsScale)}
            endAt={Math.round(SCENE_3_TIMING.sourceEndFrame * fpsScale)}
            style={footageStyle}
          />
        )}
      </AbsoluteFill>

      {/* Layer 2: Cinematic contrast vignette over lower torso so typography pops cleanly */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0) 36%, rgba(8,8,12,0.44) 64%, rgba(6,6,10,0.82) 100%)',
        }}
      />

      {/* Subtle refined editorial inner border matching typography.png reference */}
      <div
        style={{
          position: 'absolute',
          inset: '46px 42px',
          border: '2px solid rgba(255, 255, 255, 0.36)',
          pointerEvents: 'none',
          zIndex: 3,
        }}
      />

      {/* ===================================================================
          TYPOGRAPHY + BEHIND-TEXT FREELANCER GRAPHIC (matched to typography.png)
          - Small Freelancer graphic behind "Freelancers" with 3-4% overshoot & shadow
          - Big bold "Freelancers" anchored across torso in frame_0111.jpg glossy crimson
          - "delay karte hain..." rises smoothly below with staggered fade-up animation
          =================================================================== */}
      <div
        style={{
          position: 'absolute',
          top: '57.5%',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      >
        {/* Behind-text Freelancer Graphic (Laptop + Overdue Clock) with 3.8% overshoot */}
        <div
          style={{
            position: 'absolute',
            top: '-148px',
            left: '50%',
            opacity: m.graphicOpacity * 0.94,
            transform: `translateX(-50%) translate3d(0, ${m.graphicOffsetY}px, 0) rotate(${m.graphicRotateDeg}deg) scale(${m.graphicOvershootScale})`,
            transformOrigin: 'center bottom',
            zIndex: 1,
          }}
        >
          <FreelancerVisualSvg width={380} height={262} />
        </div>

        {/* Soft ambient crimson glow behind "Freelancers" */}
        <div
          style={{
            position: 'absolute',
            top: '6px',
            width: '860px',
            height: '160px',
            borderRadius: '9999px',
            background:
              'radial-gradient(ellipse at center, rgba(223, 5, 5, 0.42) 0%, rgba(223, 5, 5, 0) 72%)',
            filter: 'blur(34px)',
            zIndex: 1,
          }}
        />

        {/* Anchored Big Hero Word: "Freelancers" */}
        <div
          style={{
            position: 'relative',
            zIndex: 3,
            transform: `translate3d(0, ${m.heroFloatY}px, 0) scale(${m.heroScale})`,
            transformOrigin: 'center center',
          }}
        >
          {/* Deep drop-shadow layer for dark A-roll separation */}
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              fontSize: '154px',
              fontWeight: 900,
              fontStyle: 'italic',
              letterSpacing: '-0.03em',
              lineHeight: 0.96,
              color: 'transparent',
              textShadow:
                '0 18px 36px rgba(0, 0, 0, 0.85), 0 4px 12px rgba(0, 0, 0, 0.72), 0 0 32px rgba(223, 5, 5, 0.55)',
            }}
          >
            Freelancers
          </span>

          {/* Crisp glossy crimson gradient display (frame_0111.jpg palette lock) */}
          <span
            style={{
              position: 'relative',
              display: 'inline-block',
              fontSize: '154px',
              fontWeight: 900,
              fontStyle: 'italic',
              letterSpacing: '-0.03em',
              lineHeight: 0.96,
              padding: '0 14px',
              backgroundImage:
                'linear-gradient(180deg, #FF5C5C 0%, #F01616 42%, #C40000 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter:
                'drop-shadow(0 3px 0 rgba(90, 0, 0, 0.85)) drop-shadow(0 0 18px rgba(255, 56, 56, 0.35))',
            }}
          >
            Freelancers
          </span>
        </div>

        {/* Staggered Fade-Up Secondary Line: "delay karte hain..." (right-aligned under hero just like typography.png) */}
        <div
          style={{
            position: 'relative',
            zIndex: 4,
            marginTop: '10px',
            marginLeft: '190px',
            display: 'flex',
            alignItems: 'baseline',
            gap: '18px',
          }}
        >
          {m.wordTransforms.map((wt) => (
            <span
              key={wt.word}
              style={{
                display: 'inline-block',
                opacity: wt.opacity,
                transform: `translate3d(0, ${wt.translateY}px, 0)`,
                fontFamily: '"Plus Jakarta Sans", "Outfit", sans-serif',
                fontSize: '64px',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: '#FFFFFF',
                textShadow:
                  '0 8px 24px rgba(0, 0, 0, 0.88), 0 2px 6px rgba(0, 0, 0, 0.72)',
              }}
            >
              {wt.word}
            </span>
          ))}
        </div>
      </div>

      {/* Bespoke Glitch-Snap Entry & Horizontal Whip-Pan Transition into Scene 4 */}
      {frame < 7 && (
        <BespokeTransitionOverlay kind="glitch-snap" direction="in" progress={frame / 7} />
      )}
      {m.exitShadowOpacity > 0.01 && (
        <BespokeTransitionOverlay
          kind="whip-pan-right"
          direction="out"
          progress={(frame - 46) / 8}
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
