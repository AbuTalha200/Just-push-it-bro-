import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  DEFAULT_SCENE1_PARAMS,
  SCENES_MANIFEST,
  Scene1Params,
} from '../remotion/motionMath';

interface SceneInspectorProps {
  selectedSceneIndex: number;
  params: Scene1Params;
  onChange: (next: Scene1Params) => void;
  disabled?: boolean;
}

interface SliderRowProps {
  id: string;
  label: string;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (val: number) => void;
  disabled?: boolean;
}

const SliderRow: React.FC<SliderRowProps> = ({
  id,
  label,
  valueLabel,
  min,
  max,
  step,
  value,
  onChange,
  disabled,
}) => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between gap-2">
      <label htmlFor={id} className="text-xs font-medium text-neutral-700">
        {label}
      </label>
      <span className="text-xs font-mono tabular-nums text-neutral-950 font-semibold">
        {valueLabel}
      </span>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full studio-slider disabled:opacity-40"
    />
  </div>
);

const SCENE_MOTION_SPECS: Record<
  number,
  Array<{ label: string; value: string; detail: string }>
> = {
  2: [
    {
      label: 'Background',
      value: '3D Galaxy B-Roll',
      detail: 'Deep-space nebula with continuous rotation, depth-of-field blur (0 → 7.5px) & gentle zoom-out.',
    },
    {
      label: 'Center Hub',
      value: 'EditoHub + Laser Scan',
      detail: '3D tilted glossy EditoHub emblem with continuous ease-in-out vertical scanning beam & glow.',
    },
    {
      label: 'Orbital Pop-Ups',
      value: 'Creators & Brands',
      detail: 'Staggered 3.8% ease-out overshoot cards with luminous connecting energy rays.',
    },
    {
      label: 'Price Counter',
      value: '₹0 → ₹299',
      detail: 'Smooth eased counter with Indian Rupee symbol (₹) rising cleanly into sharp foreground focus.',
    },
  ],
  3: [
    {
      label: 'A-Roll Framing',
      value: '11.38s – 13.86s',
      detail: 'Tight chest-up framing matched to typography.png with gentle ease-in-out push.',
    },
    {
      label: 'Hero Headline',
      value: 'Freelancers (Anchored)',
      detail: 'Big glossy crimson display stays anchored with layered drop shadow & subtle float.',
    },
    {
      label: 'Behind-Text Visual',
      value: '+3.8% Overshoot',
      detail: 'Laptop & overdue alarm clock peeks behind text, overshooting 3.8% before settling smoothly.',
    },
    {
      label: 'Secondary Words',
      value: 'Fade-Up Stagger',
      detail: '"delay karte hain..." rises word by word with quintic ease-out motion.',
    },
  ],
  4: [
    {
      label: 'Part 1 Push & Exit',
      value: 'Pixel 01 → 02',
      detail: '2D pixelated hoodie character from 01.png pushes "Quality" left → center, then turns & walks off-screen left (02.png).',
    },
    {
      label: 'Secondary Fade-Up',
      value: 'consistent nahi hoti',
      detail: 'Staggered fade-up beneath centered "Quality" matching typography.png scale & contrast.',
    },
    {
      label: 'Transition',
      value: 'Shadow Curtain Wipe',
      detail: 'Smooth eased dark shadow sweep bridging A-roll seamlessly into Part 2 B-roll.',
    },
    {
      label: 'Part 2 B-Roll',
      value: 'Tight Bubbles + 2000rs',
      detail: 'Compact thought bubble anchored directly over hoodie head facing agency rep asking "2000rs for editing".',
    },
  ],
  5: [
    {
      label: 'Chest Hub Pop',
      value: 'EditoHub Emblem',
      detail: 'Frosted glass EditoHub emblem pops onto her chest area with 4% ease-out overshoot & crimson glow.',
    },
    {
      label: 'Curved Connectors',
      value: '3 Glowing Branches',
      detail: 'Animated SVG Bezier beams extend outward symmetrically with smooth cubic ease-in-out.',
    },
    {
      label: 'Studio Cards',
      value: 'Laptop · Camera · Cans',
      detail: 'Three custom frosted glass equipment cards pop in with layered shadows and subtle float.',
    },
  ],
  6: [
    {
      label: '3D Video Orbit',
      value: '4 Cards (frame_0443)',
      detail: 'Four rounded vertical video cards orbit continuously in 3D space behind/around her head.',
    },
    {
      label: 'Chest IG Pop-Up 1',
      value: '"fast delivery"',
      detail: 'Instagram DM card pops around her chest with elastic bounce & slow damped settle.',
    },
    {
      label: 'Chest IG Pop-Up 2',
      value: '"proper project mgmt"',
      detail: 'Second staggered Instagram DM card with verified EditoHub avatar & crisp frosted depth.',
    },
  ],
  7: [
    {
      label: 'Zoom-Out Reveal',
      value: '1.62× → 1.00×',
      detail: 'Starts zoomed-in on EditoHub company logo and zooms out smoothly to reveal the full growth tree.',
    },
    {
      label: 'Tree Pattern',
      value: 'Root → 2 → 4 Nodes',
      detail: 'Symmetrical tree hierarchy branching from EditoHub into Creators & Businesses and 4 leaf brands.',
    },
    {
      label: 'Contact Ignition',
      value: 'Light-Up on Connect',
      detail: 'Each dim node lights up with a crimson halo & pop scale the exact frame its curved line connects.',
    },
  ],
  8: [
    {
      label: 'Cursor Drag Scale',
      value: 'Top-Left → Bottom-Right',
      detail: 'Mouse pointer clicks & drags a transform box on A-roll scaling "Editing" smoothly larger.',
    },
    {
      label: 'PC Typing Cursor',
      value: 'Affordable & Pro',
      detail: 'Morphs into a glowing blinking PC text cursor writing "Affordable & Professional".',
    },
    {
      label: 'Ball Arc & BG Fill',
      value: 'Curved Bezier Morph',
      detail: 'Text morphs into a glowing crimson energy sphere curving to center & expanding to fill backdrop.',
    },
    {
      label: '3D Mobile Mockup',
      value: 'Application Form CTA',
      detail: '3D tilted smartphone over a bold crimson halo presenting EditoHub Application Form & Apply Now.',
    },
  ],
  9: [
    {
      label: 'Part 1 Swoosh',
      value: 'EditoHub + Arc',
      detail: 'Bold italic crimson "EditoHub" with glowing animated top swoosh and right-aligned "Professional editing...".',
    },
    {
      label: 'Part 2 Glass Pill',
      value: '₹180 → ₹299',
      detail: 'Frosted translucent glass pill pops across chest while glossy crimson price climbs smoothly to ₹299.',
    },
    {
      label: 'Coin Burst',
      value: '3D Gold Coins +4%',
      detail: 'Twin clusters of 3D gold coins and sparkle stars burst outward left & right with 4% overshoot.',
    },
  ],
};

export const SceneInspector: React.FC<SceneInspectorProps> = ({
  selectedSceneIndex,
  params,
  onChange,
  disabled = false,
}) => {
  const update = <K extends keyof Scene1Params>(key: K, val: Scene1Params[K]) => {
    onChange({ ...params, [key]: val });
  };

  const scene = SCENES_MANIFEST[selectedSceneIndex - 1];
  const specs = SCENE_MOTION_SPECS[selectedSceneIndex];

  return (
    <aside
      aria-label="Scene Placement and Motion Inspector"
      className="w-full lg:w-[310px] shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-neutral-200 flex flex-col"
    >
      <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between gap-2">
        <h2 className="font-display text-sm font-bold text-neutral-950 tracking-tight">
          Placement &amp; Motion
        </h2>
        {selectedSceneIndex === 1 && (
          <button
            type="button"
            onClick={() => onChange(DEFAULT_SCENE1_PARAMS)}
            disabled={disabled}
            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-[#D90404] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="p-5 space-y-6 overflow-y-auto">
        {selectedSceneIndex === 1 ? (
          <>
            {/* Group 1: Part 1 Typography & Glass Pill */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-semibold text-neutral-950">
                01. Sirf &amp; Frosted Glass Pill
              </h3>
              <SliderRow
                id="sirf-size"
                label="Sirf Font Size"
                valueLabel={`${params.sirfFontSize}px`}
                min={160}
                max={260}
                step={2}
                value={params.sirfFontSize}
                onChange={(v) => update('sirfFontSize', v)}
                disabled={disabled}
              />
              <SliderRow
                id="lockup-top"
                label="Headroom Position"
                valueLabel={`${params.lockupTopPercent.toFixed(1)}%`}
                min={3}
                max={13}
                step={0.2}
                value={params.lockupTopPercent}
                onChange={(v) => update('lockupTopPercent', v)}
                disabled={disabled}
              />
              <SliderRow
                id="pill-scale"
                label="Glass Pill Scale"
                valueLabel={`${params.pillScale.toFixed(2)}×`}
                min={0.8}
                max={1.2}
                step={0.02}
                value={params.pillScale}
                onChange={(v) => update('pillScale', v)}
                disabled={disabled}
              />
              <SliderRow
                id="glass-opacity"
                label="Glass Frost Opacity"
                valueLabel={`${Math.round(params.glassOpacity * 100)}%`}
                min={0.35}
                max={0.85}
                step={0.02}
                value={params.glassOpacity}
                onChange={(v) => update('glassOpacity', v)}
                disabled={disabled}
              />
            </div>

            <hr className="border-neutral-200" />

            {/* Group 2: Twin 3D Gold $ Overshoot Physics */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-semibold text-neutral-950">
                02. Twin Gold $ Overshoot (pngegg)
              </h3>
              <SliderRow
                id="dollar-overshoot"
                label="Lateral Overshoot"
                valueLabel={`+${params.dollarOvershootPercent.toFixed(1)}%`}
                min={3.0}
                max={4.5}
                step={0.1}
                value={params.dollarOvershootPercent}
                onChange={(v) => update('dollarOvershootPercent', v)}
                disabled={disabled}
              />
              <SliderRow
                id="dollar-spread"
                label="Resting Spread"
                valueLabel={`${params.dollarSpreadPx}px`}
                min={230}
                max={345}
                step={2}
                value={params.dollarSpreadPx}
                onChange={(v) => update('dollarSpreadPx', v)}
                disabled={disabled}
              />
            </div>

            <hr className="border-neutral-200" />

            {/* Group 3: Camera Framing & Chest-Up Zoom */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-semibold text-neutral-950">
                03. Chest-Up Zoom &amp; Phone Room
              </h3>
              <SliderRow
                id="phase1-zoom"
                label="Part 1 Zoom (Cut Match)"
                valueLabel={`${params.footageZoom.toFixed(2)}×`}
                min={1.0}
                max={1.32}
                step={0.01}
                value={params.footageZoom}
                onChange={(v) => update('footageZoom', v)}
                disabled={disabled}
              />
              <SliderRow
                id="phase2-zoom"
                label="Part 2 Chest-Up Zoom"
                valueLabel={`${params.phase2Zoom.toFixed(2)}×`}
                min={1.2}
                max={1.55}
                step={0.01}
                value={params.phase2Zoom}
                onChange={(v) => update('phase2Zoom', v)}
                disabled={disabled}
              />
              <SliderRow
                id="phase2-y"
                label="Part 2 Headroom Shift"
                valueLabel={`+${params.phase2OffsetYPercent.toFixed(1)}%`}
                min={4}
                max={18}
                step={0.2}
                value={params.phase2OffsetYPercent}
                onChange={(v) => update('phase2OffsetYPercent', v)}
                disabled={disabled}
              />
            </div>
          </>
        ) : specs ? (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-mono text-neutral-500">
                Scene {String(scene.index).padStart(2, '0')} · {scene.timeRange}
              </p>
              <h3 className="mt-1 text-sm font-bold text-neutral-950">
                {scene.title}
              </h3>
            </div>
            <div className="space-y-3">
              {specs.map((item) => (
                <div
                  key={item.label}
                  className="p-3 rounded-lg bg-neutral-50 border border-neutral-200/80 space-y-1"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[11px] font-semibold text-neutral-600">
                      {item.label}
                    </span>
                    <span className="text-[11px] font-mono font-semibold text-[#D90404] whitespace-nowrap">
                      {item.value}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-snug">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-xs text-neutral-500 leading-relaxed">
            Select Scenes 1–9 to inspect active motion curves, placement guides, and Remotion choreography.
          </p>
        )}

        <hr className="border-neutral-200" />

        {/* Overlay Guides Toggle + Typography Reference Summary */}
        <div className="space-y-4">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-xs font-medium text-neutral-800">
              Show Placement &amp; Center Guides
            </span>
            <input
              type="checkbox"
              checked={params.showGuides}
              disabled={disabled}
              onChange={(e) => update('showGuides', e.target.checked)}
              className="w-4 h-4 accent-[#D90404] rounded cursor-pointer"
            />
          </label>

          <div className="pt-2 border-t border-neutral-100 space-y-2">
            <p className="text-xs font-semibold text-neutral-900">
              frame_0111.jpg Style Lock
            </p>
            <div className="flex items-center gap-3 text-xs text-neutral-600">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-xs bg-[#DF0505] border border-black/10"
                />
                <span className="font-mono">#DF0505</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-xs bg-[#111111] border border-black/10"
                />
                <span className="font-mono">#111111</span>
              </span>
            </div>
            <p className="text-xs text-neutral-500">
              Outfit ExtraBold (Hero) · Plus Jakarta Sans SemiBold (Pairing)
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
