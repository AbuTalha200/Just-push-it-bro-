import { useState } from 'react';
import { TopBar, StudioView } from './components/TopBar';
import { SceneSidebar } from './components/SceneSidebar';
import { StageCanvas } from './components/StageCanvas';
import { SceneInspector } from './components/SceneInspector';
import { ReferenceCompare } from './components/ReferenceCompare';
import {
  DEFAULT_SCENE1_PARAMS,
  SCENE_1_TIMING,
  SCENES_MANIFEST,
  Scene1Params,
  getDefaultHeroFrame,
} from './remotion/motionMath';
import { exportSceneStillPng } from './utils/exportStillPng';

export default function App() {
  const [activeView, setActiveView] = useState<StudioView>('still');
  const [selectedSceneIndex, setSelectedSceneIndex] = useState<number>(1);
  const [selectedFrame, setSelectedFrame] = useState<number>(
    SCENE_1_TIMING.heroStillFrame
  );
  const [stillLayout, setStillLayout] = useState<'single' | 'dual'>('dual');
  const [params, setParams] = useState<Scene1Params>(DEFAULT_SCENE1_PARAMS);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const selectedScene = SCENES_MANIFEST[selectedSceneIndex - 1];
  const isReadyScene = selectedScene?.status === 'ready';

  const handleSelectScene = (index: number) => {
    setSelectedSceneIndex(index);
    setSelectedFrame(getDefaultHeroFrame(index));
    const target = SCENES_MANIFEST[index - 1];
    if (target?.hasDualParts) {
      setStillLayout('dual');
    } else {
      setStillLayout('single');
    }
  };

  const handleDownloadStill = async () => {
    if (!isReadyScene || isExporting) return;
    setIsExporting(true);
    try {
      await exportSceneStillPng(selectedSceneIndex, selectedFrame, params);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F5] text-[#111111]">
      <TopBar
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          if (!isReadyScene) {
            handleSelectScene(1);
          }
        }}
        onDownloadStill={handleDownloadStill}
        isExporting={isExporting}
        canExport={isReadyScene}
      />

      <main className="flex-1 flex flex-col lg:flex-row min-h-0">
        <SceneSidebar
          selectedSceneIndex={selectedSceneIndex}
          onSelectScene={handleSelectScene}
        />

        {activeView === 'compare' && isReadyScene ? (
          <ReferenceCompare
            selectedSceneIndex={selectedSceneIndex}
            selectedFrame={selectedFrame}
            onSelectFrame={setSelectedFrame}
            params={params}
          />
        ) : (
          <StageCanvas
            activeView={activeView}
            selectedSceneIndex={selectedSceneIndex}
            selectedFrame={selectedFrame}
            onSelectFrame={setSelectedFrame}
            stillLayout={stillLayout}
            onChangeStillLayout={setStillLayout}
            params={params}
            onSwitchToPlayer={() => setActiveView('player')}
            onReturnToScene1={() => handleSelectScene(1)}
          />
        )}

        <SceneInspector
          selectedSceneIndex={selectedSceneIndex}
          params={params}
          onChange={setParams}
          disabled={!isReadyScene}
        />
      </main>
    </div>
  );
}
