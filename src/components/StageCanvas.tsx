import React, { useRef, useState } from 'react';
import { Player, PlayerRef, Thumbnail } from '@remotion/player';
import { Columns2, Download, Film, Play, Square } from 'lucide-react';
import { Scene1Composition } from '../remotion/Scene1Composition';
import { Scene2Composition } from '../remotion/Scene2Composition';
import { Scene3Composition } from '../remotion/Scene3Composition';
import { Scene4Composition } from '../remotion/Scene4Composition';
import { Scene5Composition } from '../remotion/Scene5Composition';
import { Scene6Composition } from '../remotion/Scene6Composition';
import { Scene7Composition } from '../remotion/Scene7Composition';
import { Scene8Composition } from '../remotion/Scene8Composition';
import { Scene9Composition } from '../remotion/Scene9Composition';
import { EditoHubMasterReel } from '../remotion/Root';
import {
  MASTER_REEL_DURATION_FRAMES,
  SCENE_1_TIMING,
  SCENE_2_TIMING,
  SCENE_3_TIMING,
  SCENE_4_TIMING,
  SCENE_5_TIMING,
  SCENE_6_TIMING,
  SCENE_7_TIMING,
  SCENE_8_TIMING,
  SCENE_9_TIMING,
  SCENES_MANIFEST,
  Scene1Params,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  formatSeconds,
  getBeatsForScene,
  getDurationFramesForScene,
} from '../remotion/motionMath';
import { StudioView } from './TopBar';

interface StageCanvasProps {
  activeView: StudioView;
  selectedSceneIndex: number;
  selectedFrame: number;
  onSelectFrame: (frame: number) => void;
  stillLayout: 'single' | 'dual';
  onChangeStillLayout: (layout: 'single' | 'dual') => void;
  params: Scene1Params;
  onSwitchToPlayer: () => void;
  onReturnToScene1: () => void;
}

interface DualStillConfig {
  part1Title: string;
  part1Range: string;
  part1DefaultFrame: number;
  part1Caption: string;
  part2Title: string;
  part2Range: string;
  part2DefaultFrame: number;
  part2Caption: string;
  splitFrame: number;
}

function getDualStillConfig(sceneIndex: number, params: Scene1Params): DualStillConfig | null {
  if (sceneIndex === 1) {
    return {
      part1Title: 'Part 1 · Sirf & Gold $ Pill',
      part1Range: `0.00s – 1.47s (f${SCENE_1_TIMING.heroStillFrame})`,
      part1DefaultFrame: SCENE_1_TIMING.heroStillFrame,
      part1Caption: `Crimson "Sirf" + frosted pill "rupees 299" + twin ${params.dollarOvershootPercent.toFixed(1)}% overshooting gold $ icons`,
      part2Title: 'Part 2 · Phone Cards & Text',
      part2Range: `1.47s – 3.77s (f${SCENE_1_TIMING.showcaseStillFrame})`,
      part2DefaultFrame: SCENE_1_TIMING.showcaseStillFrame,
      part2Caption: 'Phone-proportioned tilted glass frames + near-head "mein professional / video editing / chahiye?"',
      splitFrame: SCENE_1_TIMING.phase2StartFrame,
    };
  }
  if (sceneIndex === 2) {
    return {
      part1Title: 'Part 1 · 3D Galaxy Hub Scan',
      part1Range: `3.77s – 8.23s (f${SCENE_2_TIMING.scanHeroFrame})`,
      part1DefaultFrame: SCENE_2_TIMING.scanHeroFrame,
      part1Caption: '3D EditoHub emblem scanning in Galaxy B-roll with Creators & Brands orbital pop-up badges',
      part2Title: 'Part 2 · Zoom-Out Blur + ₹299',
      part2Range: `8.23s – 11.33s (f${SCENE_2_TIMING.priceHeroFrame})`,
      part2DefaultFrame: SCENE_2_TIMING.priceHeroFrame,
      part2Caption: 'Background zooms out & blurs smoothly while foreground ₹299 counter climbs into focus',
      splitFrame: SCENE_2_TIMING.priceZoomStartFrame,
    };
  }
  if (sceneIndex === 4) {
    return {
      part1Title: 'Part 1 · Pixel Push & Exit',
      part1Range: `13.13s – 15.13s (f${SCENE_4_TIMING.pushMidFrame})`,
      part1DefaultFrame: SCENE_4_TIMING.pushMidFrame,
      part1Caption: '2D pixelated character (01.png/02.png) pushes "Quality" left → center then turns & exits off-screen left',
      part2Title: 'Part 2 · Pixel Agency 2000rs',
      part2Range: `15.13s – 17.73s (f${SCENE_4_TIMING.brollHeroFrame})`,
      part2DefaultFrame: SCENE_4_TIMING.brollHeroFrame,
      part2Caption: 'Pixelated hoodie character with compact thought bubble facing pixel agency rep "2000rs for editing"',
      splitFrame: SCENE_4_TIMING.brollStartFrame,
    };
  }
  if (sceneIndex === 6) {
    return {
      part1Title: 'Part 1 · 3D 4-Video Orbit',
      part1Range: `21.63s – 24.70s (f${SCENE_6_TIMING.orbitHeroFrame})`,
      part1DefaultFrame: SCENE_6_TIMING.orbitHeroFrame,
      part1Caption: '4 rounded video cards orbiting smoothly in 3D space behind her head (frame_0443.jpg)',
      part2Title: 'Part 2 · IG DM Chest Pop-Ups',
      part2Range: `24.70s – 28.03s (f${SCENE_6_TIMING.igHeroFrame})`,
      part2DefaultFrame: SCENE_6_TIMING.igHeroFrame,
      part2Caption: '2 bouncing Instagram DMs ("fast delivery" & "proper project management") around her chest',
      splitFrame: SCENE_6_TIMING.igPopStartFrame,
    };
  }
  if (sceneIndex === 8) {
    return {
      part1Title: 'Part 1 · Centered Drag & PC Cursor',
      part1Range: `33.30s – 37.57s (f${SCENE_8_TIMING.typingHeroFrame})`,
      part1DefaultFrame: SCENE_8_TIMING.typingHeroFrame,
      part1Caption: 'Centered drag scales "Editing" → glowing PC cursor types "Affordable & Professional" → ball arc',
      part2Title: 'Part 2 · 3D Mobile Mockup CTA',
      part2Range: `37.57s – 40.57s (f${SCENE_8_TIMING.phoneHeroFrame})`,
      part2DefaultFrame: SCENE_8_TIMING.phoneHeroFrame,
      part2Caption: 'Glowing ball fills background revealing 3D smartphone EditoHub Application Form & Apply Now',
      splitFrame: SCENE_8_TIMING.phoneStartFrame,
    };
  }
  if (sceneIndex === 9) {
    return {
      part1Title: 'Part 1 · EditoHub Swoosh Outro',
      part1Range: `40.57s – 42.70s (f${SCENE_9_TIMING.brandHeroFrame})`,
      part1DefaultFrame: SCENE_9_TIMING.brandHeroFrame,
      part1Caption: 'Reference finale in our style: bold crimson "EditoHub" + glowing curved swoosh + "Professional editing..."',
      part2Title: 'Part 2 · ₹299 Pill & Gold Coins',
      part2Range: `42.70s – 45.30s (f${SCENE_9_TIMING.priceHeroFrame})`,
      part2DefaultFrame: SCENE_9_TIMING.priceHeroFrame,
      part2Caption: 'Frosted glass "₹299" counter pill with twin bursting 3D golden coins & sparkle stars',
      splitFrame: SCENE_9_TIMING.priceStartFrame,
    };
  }
  return null;
}

/** Exact start frame offsets for all 9 scenes inside the 1359-frame Full Master Reel */
const MASTER_SCENE_STARTS: Array<{ index: number; shortLabel: string; startFrame: number; time: string }> = (() => {
  const durations = [
    SCENE_1_TIMING.durationInFrames,
    SCENE_2_TIMING.durationInFrames,
    SCENE_3_TIMING.durationInFrames,
    SCENE_4_TIMING.durationInFrames,
    SCENE_5_TIMING.durationInFrames,
    SCENE_6_TIMING.durationInFrames,
    SCENE_7_TIMING.durationInFrames,
    SCENE_8_TIMING.durationInFrames,
    SCENE_9_TIMING.durationInFrames,
  ];
  const labels = [
    '01. Hook',
    '02. Galaxy',
    '03. Delay',
    '04. Pixel Push',
    '05. 3-Branch',
    '06. Orbit/IG',
    '07. Tree',
    '08. Drag/Phone',
    '09. Outro ₹299',
  ];
  const times = ['0.00s', '3.77s', '11.33s', '13.13s', '17.73s', '21.63s', '28.03s', '33.30s', '40.57s'];
  let offset = 0;
  return durations.map((dur, idx) => {
    const item = { index: idx + 1, shortLabel: labels[idx], startFrame: offset, time: times[idx] };
    offset += dur;
    return item;
  });
})();

export const StageCanvas: React.FC<StageCanvasProps> = ({
  activeView,
  selectedSceneIndex,
  selectedFrame,
  onSelectFrame,
  stillLayout,
  onChangeStillLayout,
  params,
  onSwitchToPlayer,
  onReturnToScene1,
}) => {
  // Default Full Video Preview to the complete 9-scene 45.43s Master Reel!
  const [playerScope, setPlayerScope] = useState<'scene' | 'full'>('full');
  const fullPlayerRef = useRef<PlayerRef>(null);
  const currentScene = SCENES_MANIFEST[selectedSceneIndex - 1];

  if (currentScene.status !== 'ready') {
    return (
      <section className="flex-1 min-w-0 flex flex-col items-center justify-center p-6 md:p-10 bg-[#F6F6F5]">
        <div className="w-full max-w-md bg-white border border-neutral-200 rounded-xl p-8 text-center">
          <p className="text-xs font-mono tabular-nums text-neutral-500">
            Scene {String(currentScene.index).padStart(2, '0')} of 09 · Queued
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950">
            Ready for Scene {currentScene.index} Brief
          </h1>
          <button
            type="button"
            onClick={onReturnToScene1}
            className="mt-6 inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#111111] hover:bg-[#D90404] rounded-lg transition-colors cursor-pointer"
          >
            Back to Scene 1 Still
          </button>
        </div>
      </section>
    );
  }

  const beats = getBeatsForScene(selectedSceneIndex);
  const durationInFrames = getDurationFramesForScene(selectedSceneIndex);
  const dualConfig = getDualStillConfig(selectedSceneIndex, params);
  const showDual = stillLayout === 'dual' && dualConfig !== null;
  const activeBeat =
    beats.find((b) => b.frame === selectedFrame) ?? beats[beats.length - 1];

  const renderThumbnailForScene = (frameToDisplay: number) => {
    const common = {
      compositionWidth: VIDEO_WIDTH,
      compositionHeight: VIDEO_HEIGHT,
      frameToDisplay,
      fps: VIDEO_FPS,
      style: { width: '100%', height: '100%' },
    };
    switch (selectedSceneIndex) {
      case 1:
        return (
          <Thumbnail
            {...common}
            component={Scene1Composition}
            durationInFrames={SCENE_1_TIMING.durationInFrames}
            inputProps={{ renderMode: 'still' as const, params }}
          />
        );
      case 2:
        return (
          <Thumbnail
            {...common}
            component={Scene2Composition}
            durationInFrames={SCENE_2_TIMING.durationInFrames}
            inputProps={{ renderMode: 'still' as const, showGuides: params.showGuides }}
          />
        );
      case 3:
        return (
          <Thumbnail
            {...common}
            component={Scene3Composition}
            durationInFrames={SCENE_3_TIMING.durationInFrames}
            inputProps={{ renderMode: 'still' as const, showGuides: params.showGuides }}
          />
        );
      case 4:
        return (
          <Thumbnail
            {...common}
            component={Scene4Composition}
            durationInFrames={SCENE_4_TIMING.durationInFrames}
            inputProps={{ renderMode: 'still' as const, showGuides: params.showGuides }}
          />
        );
      case 5:
        return (
          <Thumbnail
            {...common}
            component={Scene5Composition}
            durationInFrames={SCENE_5_TIMING.durationInFrames}
            inputProps={{ renderMode: 'still' as const, showGuides: params.showGuides }}
          />
        );
      case 6:
        return (
          <Thumbnail
            {...common}
            component={Scene6Composition}
            durationInFrames={SCENE_6_TIMING.durationInFrames}
            inputProps={{ renderMode: 'still' as const, showGuides: params.showGuides }}
          />
        );
      case 7:
        return (
          <Thumbnail
            {...common}
            component={Scene7Composition}
            durationInFrames={SCENE_7_TIMING.durationInFrames}
            inputProps={{ renderMode: 'still' as const, showGuides: params.showGuides }}
          />
        );
      case 8:
        return (
          <Thumbnail
            {...common}
            component={Scene8Composition}
            durationInFrames={SCENE_8_TIMING.durationInFrames}
            inputProps={{ renderMode: 'still' as const, showGuides: params.showGuides }}
          />
        );
      default:
        return (
          <Thumbnail
            {...common}
            component={Scene9Composition}
            durationInFrames={SCENE_9_TIMING.durationInFrames}
            inputProps={{ renderMode: 'still' as const, showGuides: params.showGuides }}
          />
        );
    }
  };

  const renderActivePlayer = () => {
    const common = {
      fps: VIDEO_FPS,
      compositionWidth: VIDEO_WIDTH,
      compositionHeight: VIDEO_HEIGHT,
      style: { width: '100%', height: '100%' },
      controls: true,
      loop: true,
      autoPlay: true,
      numberOfSharedAudioTags: 16,
      acknowledgeRemotionLicense: true,
    };

    if (playerScope === 'full') {
      return (
        <Player
          ref={fullPlayerRef}
          key="master-full-reel-9"
          component={EditoHubMasterReel}
          inputProps={{ renderMode: 'video' as const, params }}
          durationInFrames={MASTER_REEL_DURATION_FRAMES}
          {...common}
        />
      );
    }

    switch (selectedSceneIndex) {
      case 1:
        return (
          <Player
            key="scene-1-player"
            component={Scene1Composition}
            inputProps={{ renderMode: 'video' as const, params, withBgm: true }}
            durationInFrames={SCENE_1_TIMING.durationInFrames}
            {...common}
          />
        );
      case 2:
        return (
          <Player
            key="scene-2-player"
            component={Scene2Composition}
            inputProps={{ renderMode: 'video' as const, showGuides: params.showGuides, withBgm: true }}
            durationInFrames={SCENE_2_TIMING.durationInFrames}
            {...common}
          />
        );
      case 3:
        return (
          <Player
            key="scene-3-player"
            component={Scene3Composition}
            inputProps={{ renderMode: 'video' as const, showGuides: params.showGuides, withBgm: true }}
            durationInFrames={SCENE_3_TIMING.durationInFrames}
            {...common}
          />
        );
      case 4:
        return (
          <Player
            key="scene-4-player"
            component={Scene4Composition}
            inputProps={{ renderMode: 'video' as const, showGuides: params.showGuides, withBgm: true }}
            durationInFrames={SCENE_4_TIMING.durationInFrames}
            {...common}
          />
        );
      case 5:
        return (
          <Player
            key="scene-5-player"
            component={Scene5Composition}
            inputProps={{ renderMode: 'video' as const, showGuides: params.showGuides, withBgm: true }}
            durationInFrames={SCENE_5_TIMING.durationInFrames}
            {...common}
          />
        );
      case 6:
        return (
          <Player
            key="scene-6-player"
            component={Scene6Composition}
            inputProps={{ renderMode: 'video' as const, showGuides: params.showGuides, withBgm: true }}
            durationInFrames={SCENE_6_TIMING.durationInFrames}
            {...common}
          />
        );
      case 7:
        return (
          <Player
            key="scene-7-player"
            component={Scene7Composition}
            inputProps={{ renderMode: 'video' as const, showGuides: params.showGuides, withBgm: true }}
            durationInFrames={SCENE_7_TIMING.durationInFrames}
            {...common}
          />
        );
      case 8:
        return (
          <Player
            key="scene-8-player"
            component={Scene8Composition}
            inputProps={{ renderMode: 'video' as const, showGuides: params.showGuides, withBgm: true }}
            durationInFrames={SCENE_8_TIMING.durationInFrames}
            {...common}
          />
        );
      default:
        return (
          <Player
            key="scene-9-player"
            component={Scene9Composition}
            inputProps={{ renderMode: 'video' as const, showGuides: params.showGuides, withBgm: true }}
            durationInFrames={SCENE_9_TIMING.durationInFrames}
            {...common}
          />
        );
    }
  };

  return (
    <section
      aria-label={`Scene ${currentScene.index} Storyboard Stage`}
      className="flex-1 min-w-0 flex flex-col bg-[#F6F6F5] overflow-y-auto"
    >
      {/* Compact Context Header */}
      <div className="px-5 md:px-7 py-4 bg-white border-b border-neutral-200 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 font-mono tabular-nums">
            <span className="font-semibold text-neutral-900">
              {activeView === 'player' && playerScope === 'full'
                ? 'Full Master Reel (Scenes 01–09)'
                : `Scene ${String(currentScene.index).padStart(2, '0')}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {activeView === 'player' && playerScope === 'full'
                ? '0.00s – 45.30s (45.30s · Retake-Free)'
                : `${currentScene.timeRange} (${currentScene.durationSec?.toFixed(2)}s)`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {activeView === 'player' && playerScope === 'full'
                ? `${MASTER_REEL_DURATION_FRAMES} frames @ 30fps`
                : `${durationInFrames} frames @ 30fps`}
            </span>
            <span aria-hidden="true">·</span>
            <span>1080×1920</span>
          </div>
          <p className="mt-1 text-sm font-medium text-neutral-900 truncate">
            {activeView === 'player' && playerScope === 'full'
              ? 'Complete 9-Scene EditoHub Remotion Video Preview — Ready for Final Review Before Render'
              : currentScene.script}
          </p>
        </div>

        {/* Layout / Player Scope Switch Controls */}
        {activeView === 'still' && dualConfig && (
          <div className="flex items-center gap-1 p-1 bg-neutral-100 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => onChangeStillLayout('dual')}
              aria-pressed={stillLayout === 'dual'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stillLayout === 'dual'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Part 1 + Part 2 Stills</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeStillLayout('single')}
              aria-pressed={stillLayout === 'single'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stillLayout === 'single'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <Square className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Focused Still</span>
            </button>
          </div>
        )}

        {activeView === 'player' && (
          <div className="flex items-center gap-1 p-1 bg-neutral-100 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setPlayerScope('full')}
              aria-pressed={playerScope === 'full'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                playerScope === 'full'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Full Reel (1–9 · 45.3s)</span>
            </button>
            <button
              type="button"
              onClick={() => setPlayerScope('scene')}
              aria-pressed={playerScope === 'scene'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                playerScope === 'scene'
                  ? 'bg-white text-neutral-950 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Scene {String(currentScene.index).padStart(2, '0')} Only</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col items-center justify-start px-5 md:px-7 py-5">
        {activeView === 'still' ? (
          <>
            {showDual && dualConfig ? (
              <div className="w-full max-w-[660px] grid grid-cols-1 md:grid-cols-2 gap-6 items-start justify-items-center">
                {/* Part 1 Hero Still */}
                <div className="w-full max-w-[300px] flex flex-col items-center">
                  <div className="w-full flex items-baseline justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-neutral-900 whitespace-nowrap truncate">
                      {dualConfig.part1Title}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-neutral-500 whitespace-nowrap shrink-0">
                      {dualConfig.part1Range}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFrame(dualConfig.part1DefaultFrame);
                      onChangeStillLayout('single');
                    }}
                    aria-label={`Inspect ${dualConfig.part1Title} in Focused View`}
                    className={`w-full aspect-[9/16] rounded-xl overflow-hidden bg-neutral-900 border transition-all cursor-pointer ${
                      selectedFrame < dualConfig.splitFrame
                        ? 'border-[#D90404] ring-2 ring-[#D90404]/20'
                        : 'border-neutral-300 hover:border-neutral-500'
                    }`}
                  >
                    {renderThumbnailForScene(
                      selectedFrame < dualConfig.splitFrame
                        ? selectedFrame
                        : dualConfig.part1DefaultFrame
                    )}
                  </button>
                  <p className="mt-2 text-xs text-neutral-600 text-center leading-snug">
                    {dualConfig.part1Caption}
                  </p>
                </div>

                {/* Part 2 Hero Still */}
                <div className="w-full max-w-[300px] flex flex-col items-center">
                  <div className="w-full flex items-baseline justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-neutral-900 whitespace-nowrap truncate">
                      {dualConfig.part2Title}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-neutral-500 whitespace-nowrap shrink-0">
                      {dualConfig.part2Range}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFrame(dualConfig.part2DefaultFrame);
                      onChangeStillLayout('single');
                    }}
                    aria-label={`Inspect ${dualConfig.part2Title} in Focused View`}
                    className={`w-full aspect-[9/16] rounded-xl overflow-hidden bg-neutral-900 border transition-all cursor-pointer ${
                      selectedFrame >= dualConfig.splitFrame
                        ? 'border-[#D90404] ring-2 ring-[#D90404]/20'
                        : 'border-neutral-300 hover:border-neutral-500'
                    }`}
                  >
                    {renderThumbnailForScene(
                      selectedFrame >= dualConfig.splitFrame
                        ? selectedFrame
                        : dualConfig.part2DefaultFrame
                    )}
                  </button>
                  <p className="mt-2 text-xs text-neutral-600 text-center leading-snug">
                    {dualConfig.part2Caption}
                  </p>
                </div>
              </div>
            ) : (
              /* Single Focused Large Still Canvas */
              <div className="flex flex-col items-center w-full max-w-[336px]">
                <div
                  data-testid={`scene${selectedSceneIndex}-focused-still`}
                  className="w-full aspect-[9/16] rounded-xl overflow-hidden bg-neutral-900 border border-neutral-300 shadow-sm"
                >
                  {renderThumbnailForScene(selectedFrame)}
                </div>
                <div className="mt-3 w-full flex items-center justify-between text-xs text-neutral-600">
                  <span className="font-semibold text-neutral-900 truncate">
                    {activeBeat.label}
                  </span>
                  <span className="font-mono tabular-nums text-neutral-500 whitespace-nowrap shrink-0">
                    {formatSeconds(selectedFrame)} · f{selectedFrame} / {durationInFrames}
                  </span>
                </div>
                <p className="mt-1 w-full text-xs text-neutral-500 leading-relaxed">
                  {activeBeat.summary}
                </p>
              </div>
            )}

            {/* Dynamic Keyframe Beats Selector Strip */}
            <div className="mt-5 w-full max-w-[740px] bg-white border border-neutral-200 rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="text-xs font-semibold text-neutral-900">
                  Scene {String(currentScene.index).padStart(2, '0')} Keyframe Beats (Remotion Deterministic Stills)
                </h2>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setPlayerScope('scene');
                      onSwitchToPlayer();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-neutral-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>Play Scene {String(currentScene.index).padStart(2, '0')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPlayerScope('full');
                      onSwitchToPlayer();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D90404] hover:text-[#A60000] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Film className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Watch Full 9-Scene Preview (45.3s)</span>
                  </button>
                </div>
              </div>

              <div
                className={`grid gap-2 ${
                  beats.length === 5
                    ? 'grid-cols-2 sm:grid-cols-5'
                    : beats.length === 4
                      ? 'grid-cols-2 sm:grid-cols-4'
                      : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                {beats.map((beat) => {
                  const isActive = beat.frame === selectedFrame;
                  return (
                    <button
                      key={beat.id}
                      type="button"
                      onClick={() => onSelectFrame(beat.frame)}
                      aria-pressed={isActive}
                      className={`text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-neutral-950 text-white border-neutral-950'
                          : 'bg-neutral-50 text-neutral-800 border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      <div className="text-xs font-semibold truncate">
                        {beat.label}
                      </div>
                      <div
                        className={`mt-0.5 text-[11px] font-mono tabular-nums ${
                          isActive ? 'text-neutral-300' : 'text-neutral-500'
                        }`}
                      >
                        {beat.timeLabel} · f{beat.frame}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          /* Live Full 9-Scene @remotion/player Video Preview + Chapter Jump Bar */
          <div className="flex flex-col items-center w-full max-w-[740px]">
            <div
              data-testid="scene-remotion-player"
              className="w-full max-w-[336px] aspect-[9/16] rounded-xl overflow-hidden bg-neutral-950 border border-neutral-300 shadow-sm"
            >
              {renderActivePlayer()}
            </div>

            {playerScope === 'full' && (
              <div className="mt-4 w-full bg-white border border-neutral-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs font-semibold text-neutral-900">
                    Full Video Preview Chapter Jumps (0.00s – 45.30s · 9 Scenes)
                  </h2>
                  <a
                    href="/renders/editohub-final-video.mp4"
                    download="editohub-final-video.mp4"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#D90404] hover:bg-[#B80000] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download Rendered MP4 (1080×1920 · 30fps)</span>
                  </a>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-9 gap-1.5">
                  {MASTER_SCENE_STARTS.map((ch) => (
                    <button
                      key={ch.index}
                      type="button"
                      onClick={() => {
                        fullPlayerRef.current?.seekTo(ch.startFrame);
                        fullPlayerRef.current?.play();
                      }}
                      className="text-left px-2 py-1.5 rounded-lg border border-neutral-200 bg-neutral-50 hover:bg-neutral-950 hover:text-white hover:border-neutral-950 transition-colors cursor-pointer group"
                    >
                      <div className="text-[11px] font-semibold truncate">
                        {ch.shortLabel}
                      </div>
                      <div className="text-[10px] font-mono tabular-nums text-neutral-500 group-hover:text-neutral-300">
                        {ch.time}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-3 text-xs text-neutral-600 text-center leading-relaxed max-w-[540px]">
              {playerScope === 'full'
                ? 'Live Remotion Master Reel chaining all 9 retake-free scenes (0.00s – 45.30s) with ducked Openverse music, SFX, varied transitions, and tight jump cuts.'
                : `Live Remotion Player rendering Scene ${String(currentScene.index).padStart(2, '0')} (${currentScene.timeRange}) with eased motion, Openverse BGM & SFX, and bespoke transitions.`}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
