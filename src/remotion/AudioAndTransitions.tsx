import React from 'react';
import { AbsoluteFill, Audio, Sequence, useVideoConfig } from 'remotion';
import {
  AUDIO_BGM_SRC,
  AUDIO_SFX,
  VIDEO_FPS,
  clamp,
  computeBgmVolume,
  easeInOutCubic,
  easeOutCubic,
} from './motionMath';

export interface SfxCue {
  frame: number;
  src: string;
  volume?: number;
  playbackRate?: number;
  durationFrames?: number;
}

const SFX_DEFAULT_DURATION_FRAMES: Record<string, number> = {
  [AUDIO_SFX.pop]: 9,
  [AUDIO_SFX.click]: 9,
  [AUDIO_SFX.coin]: 12,
  [AUDIO_SFX.shutter]: 14,
  [AUDIO_SFX.chime]: 14,
  [AUDIO_SFX.glitch]: 15,
  [AUDIO_SFX.whoosh]: 18,
  [AUDIO_SFX.swooshBright]: 36,
  [AUDIO_SFX.sparkle]: 52,
  [AUDIO_SFX.typing]: 70,
};

export const SceneSfxTrack: React.FC<{
  cues: SfxCue[];
  renderMode?: 'still' | 'video';
}> = ({ cues, renderMode = 'video' }) => {
  const { fps } = useVideoConfig();
  if (renderMode !== 'video') return null;
  const fpsScale = fps / VIDEO_FPS;

  return (
    <>
      {cues.map((cue, idx) => {
        const rawDur =
          cue.durationFrames ?? SFX_DEFAULT_DURATION_FRAMES[cue.src] ?? 24;
        const scaledDur = Math.max(4, Math.round(rawDur * fpsScale));
        return (
          <Sequence
            key={`${cue.frame}-${cue.src}-${idx}`}
            from={Math.max(0, Math.round(cue.frame * fpsScale))}
            durationInFrames={scaledDur}
          >
            <Audio
              src={cue.src}
              volume={cue.volume ?? 0.34}
              playbackRate={cue.playbackRate ?? 1}
            />
          </Sequence>
        );
      })}
    </>
  );
};

/**
 * Full-reel Openverse BGM track with smooth loudness ducking when voiceover is active
 * and expressive swells during scene transitions, morphs, and visual beats.
 */
export const MasterBgmTrack: React.FC<{
  renderMode?: 'still' | 'video';
  globalFrameOffset?: number;
}> = ({ renderMode = 'video', globalFrameOffset = 0 }) => {
  const { fps } = useVideoConfig();
  if (renderMode !== 'video') return null;
  const fpsScale = fps / VIDEO_FPS;

  return (
    <Audio
      src={AUDIO_BGM_SRC}
      startFrom={Math.round(globalFrameOffset * fpsScale)}
      volume={(rawFrame) => {
        const masterFrame30 = globalFrameOffset + rawFrame / fpsScale;
        return computeBgmVolume(masterFrame30);
      }}
    />
  );
};

export type TransitionKind =
  | 'soft-open'
  | 'light-flash'
  | 'glitch-snap'
  | 'whip-pan-right'
  | 'whip-pan-left'
  | 'warm-leak'
  | 'vertical-lift'
  | 'crimson-iris'
  | 'radial-bloom'
  | 'studio-fade-out';

interface BespokeTransitionProps {
  kind: TransitionKind;
  /** 0 -> 1 progress across the transition window */
  progress: number;
  direction: 'in' | 'out';
}

/**
 * Distinct, scene-motivated transitions inspired by Video-91771_a9787fed.mp4
 * (white flash wipes, warm light leaks, horizontal whip pans, glitch micro-cuts, crimson iris, radial bloom).
 * Eliminates repetitive dark curtain fades between scenes.
 */
export const BespokeTransitionOverlay: React.FC<BespokeTransitionProps> = ({
  kind,
  progress,
  direction,
}) => {
  const p = clamp(progress, 0, 1);
  if (p <= 0.005 || p >= 0.995) {
    if (direction === 'in' && p >= 0.995) return null;
    if (direction === 'out' && p <= 0.005) return null;
  }

  // Normalize so peak impact is at 1 when hitting the cut boundary
  const impact = direction === 'in' ? 1 - easeOutCubic(p) : easeInOutCubic(p);
  if (impact <= 0.005) return null;

  if (kind === 'light-flash') {
    const flash = Math.pow(impact, 1.35);
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          zIndex: 12,
          opacity: flash,
          background:
            'radial-gradient(circle at 50% 44%, rgba(255,255,255,0.98) 0%, rgba(255,220,220,0.88) 45%, rgba(223,5,5,0.32) 100%)',
          mixBlendMode: 'screen',
        }}
      />
    );
  }

  if (kind === 'warm-leak') {
    const shift = direction === 'out' ? (1 - p) * 28 : -p * 28;
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          zIndex: 12,
          opacity: impact * 0.92,
          background: `linear-gradient(${115 + shift}deg, rgba(255, 245, 225, 0.94) 0%, rgba(255, 110, 64, 0.56) 44%, rgba(223, 5, 5, 0.25) 100%)`,
        }}
      />
    );
  }

  if (kind === 'glitch-snap') {
    const barShift = Math.sin(p * 42) * 34 * impact;
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 12, opacity: impact }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(255,40,40,0.22) 0%, rgba(12,10,20,0.68) 50%, rgba(56,189,248,0.22) 100%)',
          }}
        />
        {[18, 42, 66, 82].map((topPct, idx) => (
          <div
            key={topPct}
            style={{
              position: 'absolute',
              top: `${topPct}%`,
              left: 0,
              right: 0,
              height: idx % 2 === 0 ? '42px' : '24px',
              transform: `translateX(${idx % 2 === 0 ? barShift : -barShift}px)`,
              background:
                idx % 2 === 0
                  ? 'rgba(255, 42, 42, 0.58)'
                  : 'rgba(255, 255, 255, 0.52)',
            }}
          />
        ))}
      </AbsoluteFill>
    );
  }

  if (kind === 'whip-pan-right' || kind === 'whip-pan-left') {
    const sign = kind === 'whip-pan-right' ? 1 : -1;
    const xPct =
      direction === 'out'
        ? sign * (1 - easeInOutCubic(p)) * 100
        : -sign * easeOutCubic(p) * 100;
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          zIndex: 12,
          transform: `translateX(${xPct}%)`,
          background:
            'linear-gradient(90deg, rgba(16,16,22,0) 0%, rgba(223,5,5,0.42) 22%, rgba(255,255,255,0.88) 50%, rgba(223,5,5,0.42) 78%, rgba(16,16,22,0) 100%)',
          opacity: Math.min(1, impact * 1.15),
        }}
      />
    );
  }

  if (kind === 'vertical-lift') {
    const yPct =
      direction === 'out'
        ? (1 - easeInOutCubic(p)) * 100
        : -easeOutCubic(p) * 100;
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          zIndex: 12,
          transform: `translateY(${yPct}%)`,
          background:
            'linear-gradient(180deg, rgba(246,246,245,0) 0%, rgba(255,255,255,0.85) 35%, rgba(246,246,245,0.96) 65%, rgba(246,246,245,0) 100%)',
          opacity: impact * 0.9,
        }}
      />
    );
  }

  if (kind === 'crimson-iris') {
    const hole = direction === 'out' ? Math.max(0, 100 - impact * 105) : Math.max(0, (1 - impact) * 105);
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          zIndex: 12,
          background: `radial-gradient(circle at 50% 42%, rgba(223,5,5,0) ${hole * 0.65}%, rgba(180,8,16,0.68) ${hole + 12}%, #09090D ${hole + 28}%)`,
          opacity: impact,
        }}
      />
    );
  }

  if (kind === 'radial-bloom') {
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          zIndex: 12,
          opacity: impact * 0.92,
          background:
            'radial-gradient(circle at 50% 46%, rgba(255,255,255,0.96) 0%, rgba(255,212,212,0.78) 42%, rgba(223,5,5,0.34) 100%)',
        }}
      />
    );
  }

  // soft-open / studio-fade-out
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        zIndex: 12,
        backgroundColor: '#0A0A0E',
        opacity: impact * 0.85,
      }}
    />
  );
};

export { AUDIO_SFX };
