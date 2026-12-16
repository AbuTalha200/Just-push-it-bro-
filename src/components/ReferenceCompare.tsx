import React from 'react';
import { Thumbnail } from '@remotion/player';
import { Scene1Composition } from '../remotion/Scene1Composition';
import { Scene2Composition } from '../remotion/Scene2Composition';
import { Scene3Composition } from '../remotion/Scene3Composition';
import { Scene4Composition } from '../remotion/Scene4Composition';
import { Scene5Composition } from '../remotion/Scene5Composition';
import { Scene6Composition } from '../remotion/Scene6Composition';
import { Scene7Composition } from '../remotion/Scene7Composition';
import { Scene8Composition } from '../remotion/Scene8Composition';
import { Scene9Composition } from '../remotion/Scene9Composition';
import {
  CHEST_IG_REF_IMG,
  DOLLAR_PNG_SRC,
  ORBIT_REF_IMG,
  PUSH_REF_IMGS,
  SCENE2_REF_IMG,
  SCENE4_REF_IMG,
  SCENE7_REF_IMG,
  SCENE8_PHONE_REF_IMG,
  SCENE9_REF_BRAND_IMG,
  SCENE9_REF_PRICE_IMG,
  SCENE_1_TIMING,
  SCENE_2_TIMING,
  SCENE_3_TIMING,
  SCENE_4_TIMING,
  SCENE_5_TIMING,
  SCENE_6_TIMING,
  SCENE_7_TIMING,
  SCENE_8_TIMING,
  SCENE_9_TIMING,
  SHOWCASE_REF_IMG,
  STYLE_REF_IMG,
  Scene1Params,
  TYPOGRAPHY_REF_IMG,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from '../remotion/motionMath';

interface ReferenceCompareProps {
  selectedSceneIndex: number;
  selectedFrame: number;
  onSelectFrame: (frame: number) => void;
  params: Scene1Params;
}

export const ReferenceCompare: React.FC<ReferenceCompareProps> = ({
  selectedSceneIndex,
  selectedFrame,
  onSelectFrame,
  params,
}) => {
  const renderLiveThumb = () => {
    const common = {
      compositionWidth: VIDEO_WIDTH,
      compositionHeight: VIDEO_HEIGHT,
      frameToDisplay: selectedFrame,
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

  const isScene1Part2 =
    selectedSceneIndex === 1 && selectedFrame >= SCENE_1_TIMING.phase2StartFrame;
  const isScene2Part2 =
    selectedSceneIndex === 2 && selectedFrame >= SCENE_2_TIMING.priceZoomStartFrame;
  const isScene4Part2 =
    selectedSceneIndex === 4 && selectedFrame >= SCENE_4_TIMING.brollStartFrame;
  const isScene6Part2 =
    selectedSceneIndex === 6 && selectedFrame >= SCENE_6_TIMING.igPopStartFrame;
  const isScene8Part2 =
    selectedSceneIndex === 8 && selectedFrame >= SCENE_8_TIMING.phoneStartFrame;
  const isScene9Part2 =
    selectedSceneIndex === 9 && selectedFrame >= SCENE_9_TIMING.priceStartFrame;

  const getPrimaryRefInfo = () => {
    switch (selectedSceneIndex) {
      case 1:
        return isScene1Part2
          ? {
              title: '02. Reference Frame 0145',
              tag: 'Frames 125–170',
              src: SHOWCASE_REF_IMG,
              contain: false,
              desc: 'Phone-proportioned tilted glass frames with tighter near-head headline for extra upper room.',
            }
          : {
              title: '02. Attached Dollar PNG',
              tag: 'pngegg.png',
              src: DOLLAR_PNG_SRC,
              contain: true,
              desc: 'Attached 3D gold $ PNG embedded directly beside the frosted glass pill with 3–4% overshoot.',
            };
      case 2:
        return {
          title: '02. EditoHub Ref Cut',
          tag: 'Video-91771',
          src: SCENE2_REF_IMG,
          contain: false,
          desc: 'Real EditoHub logo & Creators/Brands pairing upgraded into a 3D Galaxy scanning B-roll with ₹299 counter.',
        };
      case 3:
        return {
          title: '02. typography.png Ref',
          tag: '11.38s – 13.86s',
          src: TYPOGRAPHY_REF_IMG,
          contain: false,
          desc: 'Torso typography placement matched to typography.png with big Freelancers hero text + fade-up delay karte hain.',
        };
      case 5:
        return {
          title: '02. EditoHub Brand Ref',
          tag: 'Video-91771',
          src: SCENE2_REF_IMG,
          contain: false,
          desc: 'EditoHub company logo popped on chest area branching into Laptop, Camera & Headphones studio cards.',
        };
      case 6:
        return isScene6Part2
          ? {
              title: '02. Chest IG Placement Ref',
              tag: 'Screenshot 171544',
              src: CHEST_IG_REF_IMG,
              contain: true,
              desc: 'Two Instagram DM pop-ups ("fast delivery" & "proper project management") placed right over her chest zone.',
            }
          : {
              title: '02. 3D Video Orbit Ref',
              tag: 'frame_0443.jpg',
              src: ORBIT_REF_IMG,
              contain: false,
              desc: 'Four rounded vertical video cards orbiting in 3D space behind/around her head with layered drop shadows.',
            };
      case 7:
        return {
          title: '02. Growth Tree Cut Ref',
          tag: 'Video-91771 @ 31.8s',
          src: SCENE7_REF_IMG,
          contain: false,
          desc: 'EditoHub company logo zooming out into a glowing tree with curved Bezier lines illuminating Creator & Brand logos.',
        };
      case 8:
        return {
          title: '02. 3D Phone CTA Ref',
          tag: 'Video-91771 @ 37.5s',
          src: SCENE8_PHONE_REF_IMG,
          contain: false,
          desc: '3D tilted smartphone displaying EditoHub Application Form over a bold crimson circular halo after ball-morph fill.',
        };
      case 9:
        return isScene9Part2
          ? {
              title: '02. Finale ₹299 Coins Ref',
              tag: 'Video-91771 @ 44.0s',
              src: SCENE9_REF_PRICE_IMG,
              contain: false,
              desc: 'Reference video finale ₹299 coin burst adapted into our frosted glass pill + glossy crimson palette.',
            }
          : {
              title: '02. Finale EditoHub Swoosh Ref',
              tag: 'Video-91771 @ 41.0s',
              src: SCENE9_REF_BRAND_IMG,
              contain: false,
              desc: 'Reference video EditoHub + swoosh + "Professional editing..." restyled in our glossy crimson lock.',
            };
      default:
        return {
          title: '02. Style Reference',
          tag: 'frame_0111.jpg',
          src: STYLE_REF_IMG,
          contain: false,
          desc: 'Consistent font pairing & color lock across every scene.',
        };
    }
  };

  const primaryRef = getPrimaryRefInfo();

  const renderPhaseToggle = (
    part1Label: string,
    part1Frame: number,
    part2Label: string,
    part2Frame: number,
    isPart2: boolean
  ) => (
    <div className="flex items-center gap-1 p-1 bg-white border border-neutral-200 rounded-lg">
      <button
        type="button"
        onClick={() => onSelectFrame(part1Frame)}
        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
          !isPart2 ? 'bg-neutral-950 text-white' : 'text-neutral-600 hover:text-neutral-950'
        }`}
      >
        {part1Label}
      </button>
      <button
        type="button"
        onClick={() => onSelectFrame(part2Frame)}
        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
          isPart2 ? 'bg-neutral-950 text-white' : 'text-neutral-600 hover:text-neutral-950'
        }`}
      >
        {part2Label}
      </button>
    </div>
  );

  return (
    <section
      aria-label="Reference Comparison"
      className="flex-1 min-w-0 bg-[#F6F6F5] overflow-y-auto p-5 md:p-7"
    >
      <div className="max-w-[1040px] mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-lg font-bold tracking-tight text-neutral-950">
              Scene {String(selectedSceneIndex).padStart(2, '0')} vs. Reference Assets
            </h1>
            <p className="mt-0.5 text-xs text-neutral-600">
              Side-by-side verification against your attached references, typography lock, and motion keyframes.
            </p>
          </div>

          {selectedSceneIndex === 1 &&
            renderPhaseToggle(
              'Part 1 (Gold $ Pill)',
              SCENE_1_TIMING.heroStillFrame,
              'Part 2 (Phone Cards)',
              SCENE_1_TIMING.showcaseStillFrame,
              isScene1Part2
            )}
          {selectedSceneIndex === 2 &&
            renderPhaseToggle(
              'Part 1 (3D Scan)',
              SCENE_2_TIMING.scanHeroFrame,
              'Part 2 (₹299 Blur)',
              SCENE_2_TIMING.priceHeroFrame,
              isScene2Part2
            )}
          {selectedSceneIndex === 4 &&
            renderPhaseToggle(
              'Part 1 (Push & Exit)',
              SCENE_4_TIMING.pushMidFrame,
              'Part 2 (Agency B-Roll)',
              SCENE_4_TIMING.brollHeroFrame,
              isScene4Part2
            )}
          {selectedSceneIndex === 6 &&
            renderPhaseToggle(
              'Part 1 (3D Orbit)',
              SCENE_6_TIMING.orbitHeroFrame,
              'Part 2 (IG DMs)',
              SCENE_6_TIMING.igHeroFrame,
              isScene6Part2
            )}
          {selectedSceneIndex === 8 &&
            renderPhaseToggle(
              'Part 1 (PC Cursor)',
              SCENE_8_TIMING.typingHeroFrame,
              'Part 2 (3D Phone)',
              SCENE_8_TIMING.phoneHeroFrame,
              isScene8Part2
            )}
          {selectedSceneIndex === 9 &&
            renderPhaseToggle(
              'Part 1 (EditoHub Swoosh)',
              SCENE_9_TIMING.brandHeroFrame,
              'Part 2 (₹299 Coins)',
              SCENE_9_TIMING.priceHeroFrame,
              isScene9Part2
            )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Col 1: Live Remotion Scene Still */}
          <div className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col">
            <div className="flex items-baseline justify-between gap-2 mb-3">
              <h2 className="text-xs font-bold text-neutral-950 truncate">
                01. Remotion Scene {String(selectedSceneIndex).padStart(2, '0')}
              </h2>
              <span className="text-[11px] font-mono tabular-nums text-[#D90404] font-semibold whitespace-nowrap shrink-0">
                Frame f{selectedFrame}
              </span>
            </div>
            <div className="w-full aspect-[9/16] rounded-lg overflow-hidden bg-neutral-900 border border-neutral-200">
              {renderLiveThumb()}
            </div>
            <p className="mt-3 text-xs text-neutral-600 leading-relaxed">
              Deterministic Remotion composition frame rendered at 1080×1920 @ 30fps with eased kinematics and depth shadows.
            </p>
          </div>

          {/* Col 2: Scene-Specific Primary Reference */}
          <div className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col">
            <div className="flex items-baseline justify-between gap-2 mb-3">
              <h2 className="text-xs font-bold text-neutral-950 truncate">
                {selectedSceneIndex === 4 ? '02. 01.png & 02.png Char Refs' : primaryRef.title}
              </h2>
              <span className="text-[11px] font-mono tabular-nums text-neutral-500 whitespace-nowrap shrink-0">
                {selectedSceneIndex === 4 ? '01.png / 02.png' : primaryRef.tag}
              </span>
            </div>

            {selectedSceneIndex === 4 ? (
              <div className="w-full aspect-[9/16] rounded-lg overflow-hidden bg-[#F5F5F4] border border-neutral-200 p-3 flex flex-col justify-center gap-3">
                {PUSH_REF_IMGS.map((src, i) => (
                  <div
                    key={src}
                    className="rounded-md overflow-hidden border border-neutral-200 bg-white p-1"
                  >
                    <img
                      src={src}
                      alt={`2D Character Reference ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full max-h-[120px] object-contain"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full aspect-[9/16] rounded-lg overflow-hidden bg-neutral-100 border border-neutral-200 flex items-center justify-center">
                <img
                  src={primaryRef.src}
                  alt={primaryRef.title}
                  referrerPolicy="no-referrer"
                  className={
                    primaryRef.contain
                      ? 'w-4/5 h-4/5 object-contain'
                      : 'w-full h-full object-cover'
                  }
                />
              </div>
            )}

            <p className="mt-3 text-xs text-neutral-600 leading-relaxed">
              {selectedSceneIndex === 4
                ? 'High-detail 2D hoodie character styled after 01.png (push lunge) and 02.png (walking stride left exit) with compact aligned bubbles.'
                : primaryRef.desc}
            </p>
          </div>

          {/* Col 3: Secondary / Style Reference */}
          <div className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col">
            <div className="flex items-baseline justify-between gap-2 mb-3">
              <h2 className="text-xs font-bold text-neutral-950 truncate">
                {selectedSceneIndex === 4
                  ? '03. Scene 4 Timing Ref'
                  : selectedSceneIndex === 6
                    ? '03. Chest IG Zone Ref'
                    : '03. Type & Color Ref'}
              </h2>
              <span className="text-[11px] font-mono text-neutral-500 whitespace-nowrap shrink-0">
                {selectedSceneIndex === 4
                  ? 'Video-91771 @ 14.2s'
                  : selectedSceneIndex === 6
                    ? 'Screenshot 171544'
                    : 'frame_0111.jpg'}
              </span>
            </div>
            <div className="w-full aspect-[9/16] rounded-lg overflow-hidden bg-neutral-100 border border-neutral-200 flex items-center justify-center">
              <img
                src={
                  selectedSceneIndex === 4
                    ? SCENE4_REF_IMG
                    : selectedSceneIndex === 6
                      ? CHEST_IG_REF_IMG
                      : STYLE_REF_IMG
                }
                alt="Secondary visual reference"
                referrerPolicy="no-referrer"
                className={
                  selectedSceneIndex === 6
                    ? 'w-full h-auto object-contain'
                    : 'w-full h-full object-cover'
                }
              />
            </div>
            <p className="mt-3 text-xs text-neutral-600 leading-relaxed">
              {selectedSceneIndex === 4
                ? 'Reference A-roll framing for "Quality consistent nahi hoti" before shadow transition into Agency B-roll.'
                : selectedSceneIndex === 6
                  ? 'Exact chest anchor zone where "fast delivery" and "proper project management" Instagram DMs bounce in.'
                  : 'Glossy crimson display (#DF0505) paired with crisp ink-black/white sans (#111111) locked across Scenes 1–8.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
