import React from 'react';
import { SCENES_MANIFEST, StoryboardScene } from '../remotion/motionMath';

interface SceneSidebarProps {
  selectedSceneIndex: number;
  onSelectScene: (index: number) => void;
}

export const SceneSidebar: React.FC<SceneSidebarProps> = ({
  selectedSceneIndex,
  onSelectScene,
}) => {
  const readyCount = SCENES_MANIFEST.filter((s) => s.status === 'ready').length;

  return (
    <aside
      aria-label="9-Scene Storyboard"
      className="w-full lg:w-[272px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-neutral-200 flex flex-col"
    >
      <div className="px-5 py-4 border-b border-neutral-200 flex items-baseline justify-between gap-2">
        <h2 className="font-display text-sm font-bold text-neutral-950 tracking-tight">
          9-Scene Storyboard
        </h2>
        <span className="text-xs font-mono tabular-nums text-neutral-500">
          {readyCount} / 9 built
        </span>
      </div>

      <div className="flex lg:flex-col overflow-x-auto lg:overflow-y-auto divide-x lg:divide-x-0 lg:divide-y divide-neutral-100">
        {SCENES_MANIFEST.map((scene: StoryboardScene) => {
          const isSelected = scene.index === selectedSceneIndex;
          const isReady = scene.status === 'ready';

          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onSelectScene(scene.index)}
              aria-current={isSelected ? 'true' : undefined}
              className={`text-left px-5 py-3.5 min-w-[200px] lg:min-w-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D90404] ${
                isSelected
                  ? 'bg-neutral-100/90'
                  : 'bg-white hover:bg-neutral-50'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span
                  className={`text-sm font-semibold truncate ${
                    isSelected ? 'text-neutral-950' : isReady ? 'text-neutral-900' : 'text-neutral-500'
                  }`}
                >
                  {String(scene.index).padStart(2, '0')}. {scene.title}
                </span>
                {isReady && (
                  <span className="text-[11px] font-semibold text-[#D90404] shrink-0">
                    Ready
                  </span>
                )}
              </div>

              <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500 font-mono tabular-nums">
                <span>{scene.timeRange}</span>
                {scene.durationSec !== null && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{scene.durationSec.toFixed(2)}s</span>
                  </>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="hidden lg:block mt-auto px-5 py-4 border-t border-neutral-200 bg-neutral-50/70">
        <p className="text-xs leading-relaxed text-neutral-600">
          All 9 scenes (0.00s – 45.30s) are live in the Remotion Master Reel. Open Full Video Preview to watch end-to-end before rendering.
        </p>
      </div>
    </aside>
  );
};
