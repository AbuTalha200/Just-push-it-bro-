import React from 'react';
import { Download } from 'lucide-react';

export type StudioView = 'still' | 'player' | 'compare';

interface TopBarProps {
  activeView: StudioView;
  onChangeView: (view: StudioView) => void;
  onDownloadStill: () => void;
  isExporting: boolean;
  canExport: boolean;
}

const NAV_ITEMS: { id: StudioView; label: string }[] = [
  { id: 'still', label: 'Still Image' },
  { id: 'player', label: 'Full Video Preview' },
  { id: 'compare', label: 'Reference Compare' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onChangeView,
  onDownloadStill,
  isExporting,
  canExport,
}) => {
  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-neutral-200 px-4 md:px-6 flex items-center justify-between gap-4 md:gap-8">
      {/* Zone 1: Single-line Brand Wordmark */}
      <span className="font-display text-lg font-extrabold tracking-tight text-neutral-950 whitespace-nowrap shrink-0">
        EditoHub Storyboard
      </span>

      {/* Zone 2: Clean single-line text navigation links */}
      <nav
        aria-label="Workspace views"
        className="flex items-center gap-4 md:gap-7 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeView(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D90404] ${
                isActive
                  ? 'text-neutral-950 font-semibold'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {item.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#D90404]"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Export Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <a
          href="/renders/editohub-final-video.mp4"
          download="editohub-final-video.mp4"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs md:text-sm font-semibold text-white bg-[#D90404] hover:bg-[#B80000] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D90404]"
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Download MP4 (30fps)</span>
        </a>
        <button
          type="button"
          onClick={onDownloadStill}
          disabled={isExporting || !canExport}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs md:text-sm font-semibold text-white bg-[#111111] hover:bg-neutral-800 disabled:opacity-45 disabled:hover:bg-[#111111] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D90404]"
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isExporting ? 'Exporting…' : 'Still PNG'}</span>
        </button>
      </div>
    </header>
  );
};
