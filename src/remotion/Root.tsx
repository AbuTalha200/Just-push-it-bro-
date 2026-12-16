import React from 'react';
import { Composition, Series, useVideoConfig } from 'remotion';
import { MasterBgmTrack } from './AudioAndTransitions';
import { Scene1Composition, Scene1CompositionProps } from './Scene1Composition';
import { Scene2Composition } from './Scene2Composition';
import { Scene3Composition } from './Scene3Composition';
import { Scene4Composition } from './Scene4Composition';
import { Scene5Composition } from './Scene5Composition';
import { Scene6Composition } from './Scene6Composition';
import { Scene7Composition } from './Scene7Composition';
import { Scene8Composition } from './Scene8Composition';
import { Scene9Composition } from './Scene9Composition';
import {
  DEFAULT_SCENE1_PARAMS,
  MASTER_REEL_DURATION_FRAMES,
  RENDER_FPS,
  SCENE_1_TIMING,
  SCENE_2_TIMING,
  SCENE_3_TIMING,
  SCENE_4_TIMING,
  SCENE_5_TIMING,
  SCENE_6_TIMING,
  SCENE_7_TIMING,
  SCENE_8_TIMING,
  SCENE_9_TIMING,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './motionMath';

/**
 * Master 9-Scene EditoHub Reel Composition (Complete Retake-Free 0.00s - 45.30s).
 * Adapts to 30fps preview/export (1359 frames) and 60fps render (2718 frames) with ducked Openverse BGM.
 */
export const EditoHubMasterReel: React.FC<Scene1CompositionProps> = ({
  renderMode = 'video',
  params = DEFAULT_SCENE1_PARAMS,
}) => {
  const { fps } = useVideoConfig();
  const fpsScale = fps / VIDEO_FPS;

  return (
    <>
      <MasterBgmTrack renderMode={renderMode} globalFrameOffset={0} />
      <Series>
        <Series.Sequence durationInFrames={Math.round(SCENE_1_TIMING.durationInFrames * fpsScale)}>
          <Scene1Composition renderMode={renderMode} params={params} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={Math.round(SCENE_2_TIMING.durationInFrames * fpsScale)}>
          <Scene2Composition renderMode={renderMode} showGuides={params.showGuides} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={Math.round(SCENE_3_TIMING.durationInFrames * fpsScale)}>
          <Scene3Composition renderMode={renderMode} showGuides={params.showGuides} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={Math.round(SCENE_4_TIMING.durationInFrames * fpsScale)}>
          <Scene4Composition renderMode={renderMode} showGuides={params.showGuides} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={Math.round(SCENE_5_TIMING.durationInFrames * fpsScale)}>
          <Scene5Composition renderMode={renderMode} showGuides={params.showGuides} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={Math.round(SCENE_6_TIMING.durationInFrames * fpsScale)}>
          <Scene6Composition renderMode={renderMode} showGuides={params.showGuides} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={Math.round(SCENE_7_TIMING.durationInFrames * fpsScale)}>
          <Scene7Composition renderMode={renderMode} showGuides={params.showGuides} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={Math.round(SCENE_8_TIMING.durationInFrames * fpsScale)}>
          <Scene8Composition renderMode={renderMode} showGuides={params.showGuides} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={Math.round(SCENE_9_TIMING.durationInFrames * fpsScale)}>
          <Scene9Composition renderMode={renderMode} showGuides={params.showGuides} />
        </Series.Sequence>
      </Series>
    </>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Scene1"
        component={Scene1Composition}
        durationInFrames={SCENE_1_TIMING.durationInFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          params: DEFAULT_SCENE1_PARAMS,
        }}
      />
      <Composition
        id="Scene2"
        component={Scene2Composition}
        durationInFrames={SCENE_2_TIMING.durationInFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          showGuides: false,
        }}
      />
      <Composition
        id="Scene3"
        component={Scene3Composition}
        durationInFrames={SCENE_3_TIMING.durationInFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          showGuides: false,
        }}
      />
      <Composition
        id="Scene4"
        component={Scene4Composition}
        durationInFrames={SCENE_4_TIMING.durationInFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          showGuides: false,
        }}
      />
      <Composition
        id="Scene5"
        component={Scene5Composition}
        durationInFrames={SCENE_5_TIMING.durationInFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          showGuides: false,
        }}
      />
      <Composition
        id="Scene6"
        component={Scene6Composition}
        durationInFrames={SCENE_6_TIMING.durationInFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          showGuides: false,
        }}
      />
      <Composition
        id="Scene7"
        component={Scene7Composition}
        durationInFrames={SCENE_7_TIMING.durationInFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          showGuides: false,
        }}
      />
      <Composition
        id="Scene8"
        component={Scene8Composition}
        durationInFrames={SCENE_8_TIMING.durationInFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          showGuides: false,
        }}
      />
      <Composition
        id="Scene9"
        component={Scene9Composition}
        durationInFrames={SCENE_9_TIMING.durationInFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          showGuides: false,
        }}
      />
      <Composition
        id="EditoHubFullReel"
        component={EditoHubMasterReel}
        durationInFrames={MASTER_REEL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          params: DEFAULT_SCENE1_PARAMS,
        }}
      />
      <Composition
        id="EditoHubFullReel60"
        component={EditoHubMasterReel}
        durationInFrames={MASTER_REEL_DURATION_FRAMES * (RENDER_FPS / VIDEO_FPS)}
        fps={RENDER_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          renderMode: 'video',
          params: DEFAULT_SCENE1_PARAMS,
        }}
      />
    </>
  );
};
