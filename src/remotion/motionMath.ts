export const VIDEO_FPS = 30;
export const RENDER_FPS = 60;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const RAW_VIDEO_SRC = '/assets/aistudio/C9738_40mb_35f4a455.mp4';
export const REF_VIDEO_SRC = '/assets/aistudio/Video-91771_a9787fed.mp4';
export const STYLE_REF_IMG = '/assets/aistudio/frame_0111_605cc638.jpg';
export const SHOWCASE_REF_IMG = '/assets/aistudio/frame_0145_771cd1ca.jpg';
export const DOLLAR_PNG_SRC = '/assets/aistudio/pngegg_ea3fb7e3.png';
export const TYPOGRAPHY_REF_IMG = '/assets/aistudio/typography_58cf6f7a.png';
export const PUSH_REF_IMGS = [
  '/assets/aistudio/01_74c7acaf.png',
  '/assets/aistudio/02_e861177a.png',
  '/assets/aistudio/1_c4fde1da.png',
] as const;
export const ORBIT_REF_IMG = '/assets/aistudio/frame_0443_d9fdcbbb.jpg';
export const CHEST_IG_REF_IMG = '/assets/aistudio/Screenshot_2026-12-15_171544_be551bac.png';

export const GALAXY_BG_SRC = '/assets/galaxy-broll-bg.jpg';
export const AUDIO_BGM_SRC = '/assets/audio/bgm-editohub.mp3';
export const AUDIO_SFX = {
  whoosh: '/assets/audio/sfx-whoosh.mp3',
  swooshBright: '/assets/audio/sfx-swoosh-bright.mp3',
  pop: '/assets/audio/sfx-pop.mp3',
  coin: '/assets/audio/sfx-coin.mp3',
  chime: '/assets/audio/sfx-chime.mp3',
  click: '/assets/audio/sfx-click.mp3',
  glitch: '/assets/audio/sfx-glitch.mp3',
  shutter: '/assets/audio/sfx-shutter.mp3',
  sparkle: '/assets/audio/sfx-sparkle.mp3',
  typing: '/assets/audio/sfx-typing.mp3',
} as const;
export const SCENE1_STILL_BG = '/assets/scene1-hero-still.jpg';
export const SCENE1_PHASE2_BG = '/assets/scene1-phase2-still.jpg';
export const SCENE2_REF_IMG = '/assets/ref-scene2.jpg';
export const SCENE3_AROLL_BG = '/assets/scene3-aroll-still.jpg';
export const SCENE4_AROLL_BG = '/assets/scene4-aroll-still.jpg';
export const SCENE4_REF_IMG = '/assets/ref-scene4.jpg';
export const SCENE5_AROLL_BG = '/assets/scene5-aroll-still.jpg';
export const SCENE6_AROLL_BG = '/assets/scene6-aroll-still.jpg';
export const SCENE7_REF_IMG = '/assets/ref-scene7-2.jpg';
export const SCENE8_AROLL_BG = '/assets/scene8-aroll-still.jpg';
export const SCENE8_PHONE_REF_IMG = '/assets/ref-scene8-phone.jpg';
export const SCENE9_AROLL_BG = '/assets/scene9-aroll-still.jpg';
export const SCENE9_REF_BRAND_IMG = '/assets/ref-scene9-1.jpg';
export const SCENE9_REF_PRICE_IMG = '/assets/ref-scene9-3.jpg';

export const REEL_THUMBS = [
  '/assets/reel-thumb-1.jpg',
  '/assets/reel-thumb-2.jpg',
  '/assets/reel-thumb-3.jpg',
  '/assets/reel-thumb-4.jpg',
] as const;

export interface Scene1Params {
  sirfFontSize: number;
  lockupTopPercent: number;
  pillScale: number;
  glassOpacity: number;
  dollarOvershootPercent: number;
  dollarSpreadPx: number;
  footageZoom: number;
  footageOffsetYPercent: number;
  phase2Zoom: number;
  phase2OffsetYPercent: number;
  showGuides: boolean;
}

export const DEFAULT_SCENE1_PARAMS: Scene1Params = {
  sirfFontSize: 210,
  lockupTopPercent: 6.2,
  pillScale: 1,
  glassOpacity: 0.62,
  dollarOvershootPercent: 3.8,
  dollarSpreadPx: 306,
  footageZoom: 1.18,
  footageOffsetYPercent: -6.8,
  phase2Zoom: 1.38,
  phase2OffsetYPercent: 14.0,
  showGuides: false,
};

export interface Scene1Timing {
  startSec: number;
  endSec: number;
  durationSec: number;
  durationInFrames: number;
  sourceStartSec: number;
  sourceEndSec: number;
  sourceStartFrame: number;
  sourceEndFrame: number;
  overshootPeakFrame: number;
  heroStillFrame: number;
  phase2StartFrame: number;
  showcaseStillFrame: number;
}

export const SCENE_1_TIMING: Scene1Timing = {
  startSec: 0,
  endSec: 3.77,
  durationSec: 3.77,
  durationInFrames: 113, // raw 1.83s - 5.60s (cuts 1.8s dead lead-in)
  sourceStartSec: 1.83,
  sourceEndSec: 5.6,
  sourceStartFrame: 55,
  sourceEndFrame: 168,
  overshootPeakFrame: 20,
  heroStillFrame: 36,
  phase2StartFrame: 44,
  showcaseStillFrame: 86,
};

export const SCENE_2_TIMING = {
  startSec: 3.77,
  endSec: 11.33,
  durationSec: 7.57,
  durationInFrames: 227, // raw 5.83s - 13.40s
  sourceStartSec: 5.83,
  sourceEndSec: 13.4,
  sourceStartFrame: 175,
  sourceEndFrame: 402,
  scanHeroFrame: 84,
  priceZoomStartFrame: 134,
  priceHeroFrame: 196,
} as const;

export const SCENE_3_TIMING = {
  startSec: 11.33,
  endSec: 13.13,
  durationSec: 1.8,
  durationInFrames: 54, // raw 13.73s - 15.53s (clean before Quality retake)
  sourceStartSec: 13.73,
  sourceEndSec: 15.53,
  sourceStartFrame: 412,
  sourceEndFrame: 466,
  overshootPeakFrame: 13,
  heroStillFrame: 40,
} as const;

export const SCENE_4_TIMING = {
  startSec: 13.13,
  endSec: 17.73,
  durationSec: 4.6,
  durationInFrames: 138, // raw 17.70s - 22.30s (skips Quality consistency retake!)
  sourceStartSec: 17.7,
  sourceEndSec: 22.3,
  sourceStartFrame: 531,
  sourceEndFrame: 669,
  pushMidFrame: 20,
  retreatFrame: 40,
  pushSettledFrame: 50,
  brollStartFrame: 60,
  brollHeroFrame: 112,
} as const;

export const SCENE_5_TIMING = {
  startSec: 17.73,
  endSec: 21.63,
  durationSec: 3.9,
  durationInFrames: 117, // raw 23.77s - 27.67s (skips dead pause & ends before Reels retake!)
  sourceStartSec: 23.77,
  sourceEndSec: 27.67,
  sourceStartFrame: 713,
  sourceEndFrame: 830,
  logoPopFrame: 18,
  branchHeroFrame: 74,
} as const;

export const SCENE_6_TIMING = {
  startSec: 21.63,
  endSec: 28.03,
  durationSec: 6.4,
  durationInFrames: 192, // raw 28.83s - 35.23s (skips Reels, ads retake!)
  sourceStartSec: 28.83,
  sourceEndSec: 35.23,
  sourceStartFrame: 865,
  sourceEndFrame: 1057,
  orbitHeroFrame: 66,
  igPopStartFrame: 92,
  igHeroFrame: 152,
} as const;

export const SCENE_7_TIMING = {
  startSec: 28.03,
  endSec: 33.3,
  durationSec: 5.27,
  durationInFrames: 158, // raw 35.40s - 40.67s
  sourceStartSec: 35.4,
  sourceEndSec: 40.67,
  sourceStartFrame: 1062,
  sourceEndFrame: 1220,
  rootZoomFrame: 24,
  midBranchFrame: 80,
  treeLitHeroFrame: 134,
} as const;

export const SCENE_8_TIMING = {
  startSec: 33.3,
  endSec: 40.57,
  durationSec: 7.27,
  durationInFrames: 218, // raw 43.97s - 51.23s (skips 3.3s dead pause!)
  sourceStartSec: 43.97,
  sourceEndSec: 51.23,
  sourceStartFrame: 1319,
  sourceEndFrame: 1537,
  dragScaleFrame: 32,
  typingHeroFrame: 98,
  ballMorphFrame: 120,
  phoneStartFrame: 128,
  phoneHeroFrame: 184,
} as const;

export const SCENE_9_TIMING = {
  startSec: 40.57,
  endSec: 45.3,
  durationSec: 4.73,
  durationInFrames: 142, // raw 54.80s - 59.53s (skips Wait wait wait & Correct!)
  sourceStartSec: 54.8,
  sourceEndSec: 59.53,
  sourceStartFrame: 1644,
  sourceEndFrame: 1786,
  brandHeroFrame: 34,
  priceStartFrame: 64,
  priceClimbFrame: 86,
  priceHeroFrame: 116,
} as const;

export const MASTER_REEL_DURATION_FRAMES =
  SCENE_1_TIMING.durationInFrames +
  SCENE_2_TIMING.durationInFrames +
  SCENE_3_TIMING.durationInFrames +
  SCENE_4_TIMING.durationInFrames +
  SCENE_5_TIMING.durationInFrames +
  SCENE_6_TIMING.durationInFrames +
  SCENE_7_TIMING.durationInFrames +
  SCENE_8_TIMING.durationInFrames +
  SCENE_9_TIMING.durationInFrames; // 1359 frames (45.30s retake-free)

export interface KeyframeBeat {
  id: string;
  label: string;
  timeLabel: string;
  frame: number;
  phase: 1 | 2;
  summary: string;
}

export const SCENE_1_BEATS: KeyframeBeat[] = [
  {
    id: 'sirf-enter',
    label: '01. Sirf Reveal',
    timeLabel: '0.23s',
    frame: 7,
    phase: 1,
    summary: 'Crimson display "Sirf" eases in above head with soft glow & shadow',
  },
  {
    id: 'dollar-overshoot',
    label: '02. Gold $ Overshoot',
    timeLabel: '0.67s',
    frame: SCENE_1_TIMING.overshootPeakFrame,
    phase: 1,
    summary: 'Twin 3D gold $ icons (pngegg.png) overshoot 3–4% laterally before settling',
  },
  {
    id: 'hero-still',
    label: '03. Pill Settled Still',
    timeLabel: '1.20s',
    frame: SCENE_1_TIMING.heroStillFrame,
    phase: 1,
    summary: 'Part 1 Hero Still: "Sirf" + frosted glass "rupees 299" pill + settled gold $ icons',
  },
  {
    id: 'chest-zoom',
    label: '04. Chest-Up Zoom',
    timeLabel: '1.73s',
    frame: 52,
    phase: 2,
    summary: 'Smooth ease-in-out camera zoom pushing talking head down for generous headroom',
  },
  {
    id: 'showcase-still',
    label: '05. Phone Cards & Near-Head Text',
    timeLabel: '2.87s',
    frame: SCENE_1_TIMING.showcaseStillFrame,
    phase: 2,
    summary: 'Part 2 Hero Still: Taller phone-proportioned glass reel frames + text tightened near head',
  },
];

export const SCENE_2_BEATS: KeyframeBeat[] = [
  {
    id: 's2-scan',
    label: '01. 3D Hub Scan',
    timeLabel: '5.17s',
    frame: 42,
    phase: 1,
    summary: '3D EditoHub emblem floating in deep Galaxy B-roll with holographic laser scan beam',
  },
  {
    id: 's2-orbit',
    label: '02. Creators & Brands Pop',
    timeLabel: '6.57s',
    frame: SCENE_2_TIMING.scanHeroFrame,
    phase: 1,
    summary: 'Part 1 Hero Still: EditoHub scanning hub + Creators & Brands 3D badges popped with glow',
  },
  {
    id: 's2-blur',
    label: '03. Zoom Out + Blur',
    timeLabel: '8.77s',
    frame: 150,
    phase: 2,
    summary: 'Galaxy & 3D hub smoothly zoom out with depth blur while ₹ counter climbs upward',
  },
  {
    id: 's2-price',
    label: '04. ₹299 Counter Peak',
    timeLabel: '10.30s',
    frame: SCENE_2_TIMING.priceHeroFrame,
    phase: 2,
    summary: 'Part 2 Hero Still: Blurred galaxy backdrop with crisp foreground "starting just ₹299 se"',
  },
];

export const SCENE_3_BEATS: KeyframeBeat[] = [
  {
    id: 's3-overshoot',
    label: '01. Graphic Overshoot (+3.8%)',
    timeLabel: '11.77s',
    frame: SCENE_3_TIMING.overshootPeakFrame,
    phase: 1,
    summary: 'Freelancer desk & late-clock visual peeks behind "Freelancers" with 3–4% overshoot',
  },
  {
    id: 's3-fadeup',
    label: '02. Delay Fade-Up',
    timeLabel: '12.23s',
    frame: 27,
    phase: 1,
    summary: 'Graphic settles cleanly behind hero type as "delay karte" eases up word by word',
  },
  {
    id: 's3-hero',
    label: '03. Full Line Settled',
    timeLabel: '12.67s',
    frame: SCENE_3_TIMING.heroStillFrame,
    phase: 1,
    summary: 'Hero Still: Bold "Freelancers" + behind-text visual + "delay karte hain..." matching typography.png',
  },
];

export const SCENE_4_BEATS: KeyframeBeat[] = [
  {
    id: 's4-push-mid',
    label: '01. Push Lunge (01.png)',
    timeLabel: '13.80s',
    frame: SCENE_4_TIMING.pushMidFrame,
    phase: 1,
    summary: '2D hoodie character in 01.png lunge pushing "Quality" from left toward center on A-roll',
  },
  {
    id: 's4-retreat',
    label: '02. Walk Back Out Left (02.png)',
    timeLabel: '14.47s',
    frame: SCENE_4_TIMING.retreatFrame,
    phase: 1,
    summary: 'Character turns left (02.png stride) & exits off-screen as "consistent nahi hoti" fades up',
  },
  {
    id: 's4-settled',
    label: '03. Clean A-Roll Settled',
    timeLabel: '14.80s',
    frame: SCENE_4_TIMING.pushSettledFrame,
    phase: 1,
    summary: 'Character fully exited left leaving centered "Quality / consistent nahi hoti" crisp on A-roll',
  },
  {
    id: 's4-broll',
    label: '04. Tight Thought & 2000rs B-Roll',
    timeLabel: '16.87s',
    frame: SCENE_4_TIMING.brollHeroFrame,
    phase: 2,
    summary: 'Part 2 Hero Still: Tightly-fitted thought bubble right over head + agency rep "2000rs for editing"',
  },
];

export const SCENE_5_BEATS: KeyframeBeat[] = [
  {
    id: 's5-logo',
    label: '01. EditoHub Chest Pop',
    timeLabel: '18.33s',
    frame: SCENE_5_TIMING.logoPopFrame,
    phase: 1,
    summary: 'EditoHub glass emblem pops onto her chest area with smooth ease-out overshoot & glow',
  },
  {
    id: 's5-branch',
    label: '02. 3-Branch Reveal',
    timeLabel: '19.13s',
    frame: 42,
    phase: 1,
    summary: 'Glowing curved branches extend outward from EditoHub emblem toward 3 studio nodes',
  },
  {
    id: 's5-hero',
    label: '03. Laptop · Camera · Headphones',
    timeLabel: '20.20s',
    frame: SCENE_5_TIMING.branchHeroFrame,
    phase: 1,
    summary: 'Hero Still: EditoHub emblem branched cleanly into Laptop, Camera & Headphones with shadows',
  },
];

export const SCENE_6_BEATS: KeyframeBeat[] = [
  {
    id: 's6-orbit',
    label: '01. 3D 4-Video Orbit',
    timeLabel: '23.83s',
    frame: SCENE_6_TIMING.orbitHeroFrame,
    phase: 1,
    summary: 'Part 1 Hero Still: 4 rounded video cards orbiting smoothly in 3D behind her head (frame_0443.jpg)',
  },
  {
    id: 's6-ig1',
    label: '02. IG Pop: Fast Delivery',
    timeLabel: '25.23s',
    frame: 108,
    phase: 2,
    summary: 'First Instagram DM message pops up on chest with elastic bounce & slow settle',
  },
  {
    id: 's6-ig2',
    label: '03. Both IG Messages Settled',
    timeLabel: '26.70s',
    frame: SCENE_6_TIMING.igHeroFrame,
    phase: 2,
    summary: 'Part 2 Hero Still: 3D orbiting video cards + "fast delivery" & "proper project management" IG DMs',
  },
];

export const SCENE_7_BEATS: KeyframeBeat[] = [
  {
    id: 's7-root',
    label: '01. EditoHub Root Zoom-Out',
    timeLabel: '28.83s',
    frame: SCENE_7_TIMING.rootZoomFrame,
    phase: 1,
    summary: 'Company logo zooms out smoothly to reveal the upper root of the creator/business tree',
  },
  {
    id: 's7-curves',
    label: '02. Curved Lines Connecting',
    timeLabel: '30.70s',
    frame: SCENE_7_TIMING.midBranchFrame,
    phase: 1,
    summary: 'Glowing Bezier curves draw downward into tree branches lighting up tier-1 nodes on touch',
  },
  {
    id: 's7-lit',
    label: '03. Full Tree Illuminated',
    timeLabel: '32.50s',
    frame: SCENE_7_TIMING.treeLitHeroFrame,
    phase: 1,
    summary: 'Hero Still: Full glowing EditoHub growth tree with every Creator & Business logo lit up',
  },
];

export const SCENE_8_BEATS: KeyframeBeat[] = [
  {
    id: 's8-drag',
    label: '01. Mouse Drag Scaling "Editing"',
    timeLabel: '34.37s',
    frame: SCENE_8_TIMING.dragScaleFrame,
    phase: 1,
    summary: 'A-roll mouse cursor drags top-left → bottom-right scaling "Editing" bigger inside selection box',
  },
  {
    id: 's8-type',
    label: '02. PC Cursor Typing',
    timeLabel: '36.57s',
    frame: SCENE_8_TIMING.typingHeroFrame,
    phase: 1,
    summary: 'Part 1 Hero Still: Glowing PC text cursor typing "Affordable & Professional" cleanly on A-roll',
  },
  {
    id: 's8-ball',
    label: '03. Ball Arc & BG Fill',
    timeLabel: '37.30s',
    frame: SCENE_8_TIMING.ballMorphFrame,
    phase: 2,
    summary: 'Text morphs into glowing crimson ball flying along curved path to center & expanding background',
  },
  {
    id: 's8-phone',
    label: '04. 3D Mobile Mockup CTA',
    timeLabel: '39.43s',
    frame: SCENE_8_TIMING.phoneHeroFrame,
    phase: 2,
    summary: 'Part 2 Hero Still: 3D tilted smartphone showing EditoHub Application Form & Apply Now CTA',
  },
];

export const SCENE_9_BEATS: KeyframeBeat[] = [
  {
    id: 's9-brand',
    label: '01. EditoHub Swoosh Lockup',
    timeLabel: '41.70s',
    frame: SCENE_9_TIMING.brandHeroFrame,
    phase: 1,
    summary: 'Part 1 Hero Still: Bold crimson "EditoHub" + glowing curved swoosh + "Professional editing..."',
  },
  {
    id: 's9-climb',
    label: '02. ₹ Counter Climbing',
    timeLabel: '43.43s',
    frame: SCENE_9_TIMING.priceClimbFrame,
    phase: 2,
    summary: 'Frosted glass pill pops on chest as crimson ₹ counter climbs smoothly upward toward 299',
  },
  {
    id: 's9-coins',
    label: '03. ₹299 Pill & Gold Coins',
    timeLabel: '44.43s',
    frame: SCENE_9_TIMING.priceHeroFrame,
    phase: 2,
    summary: 'Part 2 Hero Still: Frosted glass "₹299" pill with twin bursting 3D golden coins & sparkles',
  },
];

export function getBeatsForScene(sceneIndex: number): KeyframeBeat[] {
  switch (sceneIndex) {
    case 1:
      return SCENE_1_BEATS;
    case 2:
      return SCENE_2_BEATS;
    case 3:
      return SCENE_3_BEATS;
    case 4:
      return SCENE_4_BEATS;
    case 5:
      return SCENE_5_BEATS;
    case 6:
      return SCENE_6_BEATS;
    case 7:
      return SCENE_7_BEATS;
    case 8:
      return SCENE_8_BEATS;
    case 9:
      return SCENE_9_BEATS;
    default:
      return SCENE_1_BEATS;
  }
}

export function getDefaultHeroFrame(sceneIndex: number): number {
  switch (sceneIndex) {
    case 1:
      return SCENE_1_TIMING.heroStillFrame;
    case 2:
      return SCENE_2_TIMING.scanHeroFrame;
    case 3:
      return SCENE_3_TIMING.heroStillFrame;
    case 4:
      return SCENE_4_TIMING.pushMidFrame;
    case 5:
      return SCENE_5_TIMING.branchHeroFrame;
    case 6:
      return SCENE_6_TIMING.orbitHeroFrame;
    case 7:
      return SCENE_7_TIMING.treeLitHeroFrame;
    case 8:
      return SCENE_8_TIMING.typingHeroFrame;
    case 9:
      return SCENE_9_TIMING.brandHeroFrame;
    default:
      return 0;
  }
}

export function getDurationFramesForScene(sceneIndex: number): number {
  switch (sceneIndex) {
    case 1:
      return SCENE_1_TIMING.durationInFrames;
    case 2:
      return SCENE_2_TIMING.durationInFrames;
    case 3:
      return SCENE_3_TIMING.durationInFrames;
    case 4:
      return SCENE_4_TIMING.durationInFrames;
    case 5:
      return SCENE_5_TIMING.durationInFrames;
    case 6:
      return SCENE_6_TIMING.durationInFrames;
    case 7:
      return SCENE_7_TIMING.durationInFrames;
    case 8:
      return SCENE_8_TIMING.durationInFrames;
    case 9:
      return SCENE_9_TIMING.durationInFrames;
    default:
      return SCENE_1_TIMING.durationInFrames;
  }
}

export interface StoryboardScene {
  index: number;
  id: string;
  title: string;
  timeRange: string;
  durationSec: number | null;
  status: 'ready' | 'queued';
  script: string;
  visualBrief: string;
  hasDualParts?: boolean;
}

export const SCENES_MANIFEST: StoryboardScene[] = [
  {
    index: 1,
    id: 'scene-1',
    title: 'Hook — Price & Phone Showcase',
    timeRange: '0.00s – 3.77s',
    durationSec: 3.77,
    status: 'ready',
    hasDualParts: true,
    script: '“Sirf rupees 299 mein professional video editing chahiye?”',
    visualBrief:
      'Part 1: Crimson "Sirf" + frosted glass pill "rupees 299" + twin 3D gold $ icons (pngegg.png) with 3–4% overshoot. Part 2: Smooth chest-up zoom + phone-proportioned tilted glass reel frames + tighter near-head headline.',
  },
  {
    index: 2,
    id: 'scene-2',
    title: '3D Galaxy Scan & ₹299 Counter',
    timeRange: '3.77s – 11.33s',
    durationSec: 7.57,
    status: 'ready',
    hasDualParts: true,
    script:
      '“Haan, ab creators aur brands EditoHub ke saath editing karwa rahe hain, starting just rupees 299 se.”',
    visualBrief:
      '3D Galaxy B-roll with central EditoHub logo + holographic scanning beam + Creators & Brands pop-up orbital badges, then smooth zoom-out & depth blur as ₹299 counter climbs in sharp focus.',
  },
  {
    index: 3,
    id: 'scene-3',
    title: 'Freelancers Delay Typography',
    timeRange: '11.33s – 13.13s',
    durationSec: 1.8,
    status: 'ready',
    hasDualParts: false,
    script: '“Freelancers delay karte hain,”',
    visualBrief:
      'A-roll matched to typography.png: big anchored "Freelancers" headline + behind-text freelancer graphic overshooting 3–4% before settling + staggered fade-up "delay karte hain...".',
  },
  {
    index: 4,
    id: 'scene-4',
    title: '2D Push Exit & Agency B-Roll',
    timeRange: '13.13s – 17.73s',
    durationSec: 4.6,
    status: 'ready',
    hasDualParts: true,
    script:
      '“Quality consistent nahi hoti, aur agencies bohot expensive hote hain.”',
    visualBrief:
      'Part 1 (A-roll): 01.png/02.png 2D character pushes "Quality" left → center then turns & walks off-screen left as "consistent nahi hoti" fades up. Part 2 (B-roll): Tightly-aligned thought bubble right over head + agency rep "2000rs for editing".',
  },
  {
    index: 5,
    id: 'scene-5',
    title: 'EditoHub 3-Branch Team Icons',
    timeRange: '17.73s – 21.63s',
    durationSec: 3.9,
    status: 'ready',
    hasDualParts: false,
    script: '“EditoHub par milti hai expert editors ki team.”',
    visualBrief:
      'A-roll: EditoHub logo pops onto her chest area, then smoothly branches along 3 glowing curves into Laptop, Camera, and Headphones studio icons.',
  },
  {
    index: 6,
    id: 'scene-6',
    title: '3D Video Orbit & IG DM Pop-Ups',
    timeRange: '21.63s – 28.03s',
    durationSec: 6.4,
    status: 'ready',
    hasDualParts: true,
    script:
      '“Reels, ad videos, YouTube editing, fast delivery aur proper project management ke saath.”',
    visualBrief:
      '4 rounded video cards orbiting in 3D behind her head (frame_0443.jpg) + 2 Instagram DM pop-ups around her chest ("fast delivery" & "proper project management") with elastic bounce & slow settle.',
  },
  {
    index: 7,
    id: 'scene-7',
    title: 'EditoHub Growth Logo Tree',
    timeRange: '28.03s – 33.30s',
    durationSec: 5.27,
    status: 'ready',
    hasDualParts: false,
    script:
      '“Already multiple creators aur businesses EditoHub ke saath grow kar rahe hain.”',
    visualBrief:
      'B-roll: EditoHub company logo zooms out to reveal a tree structure where glowing curved Bezier lines connect to Creator & Business logos, lighting each node up on contact.',
  },
  {
    index: 8,
    id: 'scene-8',
    title: 'Cursor Drag, Ball Morph & 3D Phone',
    timeRange: '33.30s – 40.57s',
    durationSec: 7.27,
    status: 'ready',
    hasDualParts: true,
    script:
      '“Agar aap bhi affordable professional editing chahte ho, toh abhi apply karo aur apna project start karo.”',
    visualBrief:
      'Part 1 (A-roll): Mouse drag top-left → bottom-right scales "Editing" → glowing PC cursor types "Affordable & Professional" → morphs into glowing ball arcing to center & filling background. Part 2: 3D mobile mockup Application Form CTA.',
  },
  {
    index: 9,
    id: 'scene-9',
    title: 'EditoHub Outro & ₹299 Coins',
    timeRange: '40.57s – 45.30s',
    durationSec: 4.73,
    status: 'ready',
    hasDualParts: true,
    script: '“EditoHub — professional editing starting just rupees 299.”',
    visualBrief:
      'Matches Video-91771 finale upgraded to our glossy crimson + frosted glass style: Part 1 bold "EditoHub" + glowing curved swoosh + "Professional editing...", Part 2 frosted glass ₹299 counter pill with bursting 3D gold coins & sparkles.',
  },
];

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

export function easeInOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

export function easeOutQuint(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 5);
}

export function easeInOutSine(t: number): number {
  const u = clamp(t, 0, 1);
  return -(Math.cos(Math.PI * u) - 1) / 2;
}

export function easeOutBackOvershoot(t: number, overshoot = 0.038): number {
  const u = clamp(t, 0, 1);
  if (u >= 1) return 1;
  if (u <= 0) return 0;
  const peakU = 0.62;
  if (u <= peakU) {
    return (1 + overshoot) * easeOutCubic(u / peakU);
  }
  const settleU = easeInOutSine((u - peakU) / (1 - peakU));
  return 1 + overshoot * (1 - settleU);
}

/**
 * Elastic bounce with slow damped settle (ideal for Instagram DM notification pop-ups in Scene 6).
 */
export function easeOutBounceSlowSettle(t: number): number {
  const u = clamp(t, 0, 1);
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  if (u < 0.38) {
    return 1.12 * easeOutCubic(u / 0.38);
  }
  if (u < 0.64) {
    const p = easeInOutSine((u - 0.38) / 0.26);
    return 1.12 - 0.16 * p; // dips gently to 0.96
  }
  const settle = easeOutCubic((u - 0.64) / 0.36);
  return 0.96 + 0.04 * settle; // slow graceful settle to 1.00
}

/* ============================================================================
   SCENE 1 KINEMATICS
   ============================================================================ */

export interface CameraMotionState {
  scale: number;
  offsetYPercent: number;
  phase2WashOpacity: number;
  exitWhipProgress: number;
}

export function computeCameraMotion(
  frame: number,
  params: Scene1Params
): CameraMotionState {
  const introPush = easeOutCubic(clamp(frame / 14, 0, 1));
  const phase1Breath = easeInOutSine(clamp(frame / 42, 0, 1)) * 0.045;
  const basePhase1Zoom = params.footageZoom - 0.04 * (1 - introPush) + phase1Breath;
  const basePhase1Y = params.footageOffsetYPercent;

  const zoomT = easeInOutCubic(clamp((frame - 42) / 16, 0, 1));
  const phase2Breath = easeInOutSine(clamp((frame - 58) / 48, 0, 1)) * 0.055;

  const targetPhase2Zoom = params.phase2Zoom + phase2Breath;
  const scale = basePhase1Zoom + (targetPhase2Zoom - basePhase1Zoom) * zoomT;
  const offsetYPercent =
    basePhase1Y + (params.phase2OffsetYPercent - basePhase1Y) * zoomT;

  const phase2WashOpacity = easeInOutCubic(clamp((frame - 44) / 14, 0, 1));
  const exitWhipProgress = easeInOutCubic(clamp((frame - 104) / 9, 0, 1));

  return {
    scale: scale + exitWhipProgress * 0.09,
    offsetYPercent: offsetYPercent - exitWhipProgress * 3.5,
    phase2WashOpacity,
    exitWhipProgress,
  };
}

export interface ElementTransform {
  opacity: number;
  scale: number;
  translateY: number;
  blurPx: number;
}

export function computeSirfTransform(frame: number): ElementTransform {
  if (frame <= 0) {
    return { opacity: 0, scale: 0.76, translateY: 40, blurPx: 8 };
  }

  const exitT = easeInOutCubic(clamp((frame - 39) / 10, 0, 1));
  if (exitT >= 1) {
    return { opacity: 0, scale: 0.88, translateY: -80, blurPx: 8 };
  }

  const riseT = easeOutCubic(clamp(frame / 9, 0, 1));
  const settleT = easeInOutSine(clamp((frame - 9) / 8, 0, 1));
  const enterOpacity = easeOutCubic(clamp(frame / 6, 0, 1));

  const baseScale =
    frame <= 9
      ? 0.76 + 0.285 * riseT
      : settleT >= 1
        ? 1
        : 1.045 - 0.045 * settleT;
  const baseY = frame <= 9 ? 40 - 46 * riseT : settleT >= 1 ? 0 : -6 + 6 * settleT;

  const idleFloat =
    frame === SCENE_1_TIMING.heroStillFrame
      ? 0
      : Math.sin((frame / VIDEO_FPS) * Math.PI * 1.4) * 3.2;

  return {
    opacity: enterOpacity * (1 - exitT),
    scale: exitT === 0 ? baseScale : baseScale * (1 - 0.1 * exitT),
    translateY: baseY + idleFloat - exitT * 78,
    blurPx: (1 - enterOpacity) * 6 + exitT * 8,
  };
}

export function computePillTransform(frame: number): ElementTransform {
  const start = 7;
  if (frame <= start) {
    return { opacity: 0, scale: 0.72, translateY: 32, blurPx: 6 };
  }

  const exitT = easeInOutCubic(clamp((frame - 40) / 10, 0, 1));
  if (exitT >= 1) {
    return { opacity: 0, scale: 0.86, translateY: -72, blurPx: 8 };
  }

  const local = frame - start;
  const riseT = easeOutCubic(clamp(local / 9, 0, 1));
  const settleT = easeInOutSine(clamp((local - 9) / 8, 0, 1));
  const enterOpacity = easeOutCubic(clamp(local / 5, 0, 1));

  const baseScale =
    local <= 9
      ? 0.72 + 0.315 * riseT
      : settleT >= 1
        ? 1
        : 1.035 - 0.035 * settleT;
  const baseY = local <= 9 ? 32 - 36 * riseT : settleT >= 1 ? 0 : -4 + 4 * settleT;
  const idleFloat =
    frame === SCENE_1_TIMING.heroStillFrame
      ? 0
      : Math.sin(((frame - 4) / VIDEO_FPS) * Math.PI * 1.4) * 2.8;

  return {
    opacity: enterOpacity * (1 - exitT),
    scale: exitT === 0 ? baseScale : baseScale * (1 - 0.12 * exitT),
    translateY: baseY + idleFloat - exitT * 72,
    blurPx: (1 - enterOpacity) * 5 + exitT * 7,
  };
}

export interface DollarMotionState {
  opacity: number;
  lateralProgress: number;
  overshootPx: number;
  distancePx: number;
  rotationDeltaDeg: number;
  scale: number;
  floatY: number;
}

export function computeDollarOvershoot(
  frame: number,
  restingSpreadPx: number,
  overshootPercent: number
): DollarMotionState {
  const launchStart = 11;
  const peakFrame = SCENE_1_TIMING.overshootPeakFrame;
  const settleFrame = 34;
  const maxOvershootPx = (clamp(overshootPercent, 0, 10) / 100) * VIDEO_WIDTH;

  if (frame <= launchStart) {
    return {
      opacity: 0,
      lateralProgress: 0,
      overshootPx: 0,
      distancePx: 0,
      rotationDeltaDeg: -10,
      scale: 0.65,
      floatY: 0,
    };
  }

  const exitT = easeInOutCubic(clamp((frame - 40) / 9, 0, 1));
  if (exitT >= 1) {
    return {
      opacity: 0,
      lateralProgress: 1.1,
      overshootPx: 0,
      distancePx: restingSpreadPx + 40,
      rotationDeltaDeg: 8,
      scale: 0.85,
      floatY: -65,
    };
  }

  const enterOpacity = easeOutCubic(clamp((frame - launchStart) / 5, 0, 1));

  if (frame <= peakFrame) {
    const t = easeOutCubic((frame - launchStart) / (peakFrame - launchStart));
    const targetPeakPx = restingSpreadPx + maxOvershootPx;
    const distancePx = targetPeakPx * t;
    const overshootPx = Math.max(0, distancePx - restingSpreadPx);
    return {
      opacity: enterOpacity,
      lateralProgress: restingSpreadPx > 0 ? distancePx / restingSpreadPx : 1,
      overshootPx,
      distancePx,
      rotationDeltaDeg: -10 + 15 * t,
      scale: 0.65 + 0.4 * t,
      floatY: 0,
    };
  }

  if (frame < settleFrame) {
    const settleT = easeInOutCubic(
      (frame - peakFrame) / (settleFrame - peakFrame)
    );
    const overshootPx = maxOvershootPx * (1 - settleT);
    const distancePx = restingSpreadPx + overshootPx;
    return {
      opacity: 1,
      lateralProgress: restingSpreadPx > 0 ? distancePx / restingSpreadPx : 1,
      overshootPx,
      distancePx,
      rotationDeltaDeg: 5 * (1 - settleT),
      scale: 1.05 - 0.05 * settleT,
      floatY: 0,
    };
  }

  const postFrames = frame - settleFrame;
  const phase = (postFrames / VIDEO_FPS) * Math.PI * 1.25;
  const floatY =
    frame === SCENE_1_TIMING.heroStillFrame
      ? 0
      : Math.sin(phase) * 4 - exitT * 65;

  return {
    opacity: 1 - exitT,
    lateralProgress: 1,
    overshootPx: 0,
    distancePx: restingSpreadPx + exitT * 36,
    rotationDeltaDeg: exitT * 8,
    scale: 1 - exitT * 0.14,
    floatY,
  };
}

export function computePillPrice(frame: number): number {
  const start = 11;
  const end = 29;
  if (frame <= start) return 275;
  if (frame >= end) return 299;
  const t = easeOutCubic((frame - start) / (end - start));
  return Math.round(275 + (299 - 275) * t);
}

export interface Phase2ShowcaseState {
  visible: boolean;
  titleOpacity: number;
  titleTranslateY: number;
  titleScale: number;
  subTopOpacity: number;
  subBottomOpacity: number;
  backCardOpacity: number;
  backCardTranslateY: number;
  backCardRotateDeg: number;
  backCardScale: number;
  frontCardOpacity: number;
  frontCardTranslateY: number;
  frontCardRotateDeg: number;
  frontCardScale: number;
  reelScrollY: number;
  badgeScale: number;
  badgeOpacity: number;
  badgeFloatY: number;
}

export function computePhase2Showcase(frame: number): Phase2ShowcaseState {
  const start = 46;
  if (frame < start) {
    return {
      visible: false,
      titleOpacity: 0,
      titleTranslateY: 50,
      titleScale: 0.88,
      subTopOpacity: 0,
      subBottomOpacity: 0,
      backCardOpacity: 0,
      backCardTranslateY: -120,
      backCardRotateDeg: -9,
      backCardScale: 0.86,
      frontCardOpacity: 0,
      frontCardTranslateY: -140,
      frontCardRotateDeg: 10,
      frontCardScale: 0.84,
      reelScrollY: 0,
      badgeScale: 0.6,
      badgeOpacity: 0,
      badgeFloatY: 0,
    };
  }

  const local = frame - start;
  const exitT = easeInOutCubic(clamp((frame - 104) / 9, 0, 1));

  const titleT = easeOutQuint(clamp(local / 14, 0, 1));
  const subTopT = easeOutCubic(clamp((local - 3) / 11, 0, 1));
  const subBottomT = easeOutCubic(clamp((local - 6) / 11, 0, 1));

  const backT = easeOutQuint(clamp((local - 4) / 18, 0, 1));
  const frontT = easeOutQuint(clamp((local - 7) / 19, 0, 1));

  const driftPhase = ((frame - 62) / VIDEO_FPS) * Math.PI * 1.15;
  const isHeroStill = frame === SCENE_1_TIMING.showcaseStillFrame;
  const floatBack = isHeroStill ? 0 : Math.sin(driftPhase) * 6;
  const floatFront = isHeroStill ? 0 : Math.cos(driftPhase * 0.9) * 7;
  const rotDrift = isHeroStill ? 0 : Math.sin(driftPhase * 0.8) * 0.65;

  const scrollProgress = easeInOutCubic(clamp((frame - 54) / 48, 0, 1));
  const reelScrollY = -20 - scrollProgress * 220;

  const badgeLocal = local - 10;
  const badgeRise = easeOutCubic(clamp(badgeLocal / 9, 0, 1));
  const badgeSettle = easeInOutSine(clamp((badgeLocal - 9) / 7, 0, 1));
  const badgeScale =
    badgeLocal <= 0
      ? 0.6
      : badgeLocal <= 9
        ? 0.6 + 0.45 * badgeRise
        : 1.05 - 0.05 * badgeSettle;
  const badgeOpacity = badgeLocal <= 0 ? 0 : easeOutCubic(clamp(badgeLocal / 5, 0, 1));
  const badgeFloatY = isHeroStill ? 0 : Math.sin(driftPhase * 1.3 + 0.8) * 4.5;

  return {
    visible: true,
    titleOpacity: easeOutCubic(clamp(local / 8, 0, 1)) * (1 - exitT),
    titleTranslateY: 46 * (1 - titleT) - exitT * 65,
    titleScale: 0.9 + 0.1 * titleT - exitT * 0.06,
    subTopOpacity: subTopT * (1 - exitT),
    subBottomOpacity: subBottomT * (1 - exitT),
    backCardOpacity: easeOutCubic(clamp((local - 4) / 9, 0, 1)) * (1 - exitT),
    backCardTranslateY: -120 * (1 - backT) + floatBack - exitT * 140,
    backCardRotateDeg: -9.5 + 4.8 * backT + rotDrift,
    backCardScale: 0.86 + 0.14 * backT,
    frontCardOpacity: easeOutCubic(clamp((local - 7) / 9, 0, 1)) * (1 - exitT),
    frontCardTranslateY: -145 * (1 - frontT) + floatFront - exitT * 165,
    frontCardRotateDeg: 10.2 - 5.6 * frontT - rotDrift,
    frontCardScale: 0.84 + 0.16 * frontT,
    reelScrollY,
    badgeScale: badgeScale * (1 - exitT * 0.18),
    badgeOpacity: badgeOpacity * (1 - exitT),
    badgeFloatY,
  };
}

/* ============================================================================
   SCENE 2 KINEMATICS (4.18s - 11.38s · 216 frames)
   ============================================================================ */

export interface Scene2MotionState {
  entryShadowOpacity: number;
  exitShadowOpacity: number;
  galaxyScale: number;
  galaxyRotateDeg: number;
  backdropBlurPx: number;
  hubScale: number;
  hubRotateXDeg: number;
  hubRotateYDeg: number;
  hubFloatY: number;
  hubOpacity: number;
  scanBeamPercent: number;
  scanGlowOpacity: number;
  creatorsPopScale: number;
  creatorsPopOpacity: number;
  brandsPopScale: number;
  brandsPopOpacity: number;
  satelliteOpacity: number;
  priceRevealOpacity: number;
  priceRevealScale: number;
  priceRevealY: number;
  priceValue: number;
}

export function computeScene2Motion(frame: number): Scene2MotionState {
  const entryShadowOpacity = 1 - easeOutCubic(clamp(frame / 10, 0, 1));
  const exitShadowOpacity = easeInOutCubic(clamp((frame - 218) / 9, 0, 1));

  const zoomOutT = easeInOutCubic(clamp((frame - 128) / 42, 0, 1));
  const introZoom = easeOutCubic(clamp(frame / 28, 0, 1));
  const galaxyScale = 1.2 - 0.09 * introZoom - 0.15 * zoomOutT;
  const galaxyRotateDeg = -2.2 + (frame / SCENE_2_TIMING.durationInFrames) * 5.2;
  const backdropBlurPx = zoomOutT * 7.5;

  const hubEnter = easeOutBackOvershoot(clamp((frame - 4) / 24, 0, 1), 0.036);
  const hubPhase = (frame / VIDEO_FPS) * Math.PI * 0.9;
  const isHeroFrame =
    frame === SCENE_2_TIMING.scanHeroFrame || frame === SCENE_2_TIMING.priceHeroFrame;

  const hubScale = (0.72 + 0.28 * hubEnter) * (1 - 0.18 * zoomOutT);
  const hubRotateXDeg = isHeroFrame ? 8 : 8 + Math.sin(hubPhase * 0.7) * 5;
  const hubRotateYDeg = isHeroFrame ? -6 : Math.cos(hubPhase * 0.85) * 9;
  const hubFloatY = isHeroFrame ? 0 : Math.sin(hubPhase) * 9;
  const hubOpacity = easeOutCubic(clamp(frame / 12, 0, 1)) * (1 - 0.42 * zoomOutT);

  const scanCycle = ((((frame - 14) % 52) + 52) % 52) / 52;
  const pingPong = scanCycle < 0.5 ? scanCycle * 2 : (1 - scanCycle) * 2;
  const scanBeamPercent =
    frame === SCENE_2_TIMING.scanHeroFrame
      ? 48
      : 8 + easeInOutSine(pingPong) * 84;
  const scanGlowOpacity =
    easeOutCubic(clamp((frame - 14) / 10, 0, 1)) * (1 - 0.65 * zoomOutT);

  const creatorsT = clamp((frame - 34) / 24, 0, 1);
  const brandsT = clamp((frame - 46) / 24, 0, 1);
  const creatorsPopScale = easeOutBackOvershoot(creatorsT, 0.038);
  const creatorsPopOpacity = easeOutCubic(clamp((frame - 34) / 9, 0, 1));
  const brandsPopScale = easeOutBackOvershoot(brandsT, 0.038);
  const brandsPopOpacity = easeOutCubic(clamp((frame - 46) / 9, 0, 1));
  const satelliteOpacity = easeOutCubic(clamp((frame - 54) / 14, 0, 1));

  const priceT = clamp((frame - 134) / 24, 0, 1);
  const priceRevealOpacity = easeOutCubic(clamp((frame - 134) / 11, 0, 1));
  const priceRevealScale = 0.82 + 0.18 * easeOutBackOvershoot(priceT, 0.035);
  const priceRevealY = 54 * (1 - easeOutQuint(priceT));

  const countT = easeOutCubic(clamp((frame - 138) / 52, 0, 1));
  const priceValue = Math.round(299 * countT);

  return {
    entryShadowOpacity,
    exitShadowOpacity,
    galaxyScale,
    galaxyRotateDeg,
    backdropBlurPx,
    hubScale,
    hubRotateXDeg,
    hubRotateYDeg,
    hubFloatY,
    hubOpacity,
    scanBeamPercent,
    scanGlowOpacity,
    creatorsPopScale,
    creatorsPopOpacity,
    brandsPopScale,
    brandsPopOpacity,
    satelliteOpacity,
    priceRevealOpacity,
    priceRevealScale,
    priceRevealY,
    priceValue,
  };
}

/* ============================================================================
   SCENE 3 KINEMATICS (11.33s - 13.13s · 54 frames)
   ============================================================================ */

export interface Scene3MotionState {
  entryShadowOpacity: number;
  exitShadowOpacity: number;
  cameraScale: number;
  cameraOffsetYPercent: number;
  heroScale: number;
  heroFloatY: number;
  graphicOpacity: number;
  graphicOvershootScale: number;
  graphicOffsetY: number;
  graphicRotateDeg: number;
  wordTransforms: Array<{ word: string; opacity: number; translateY: number }>;
}

const SCENE3_WORDS = ['delay', 'karte', 'hain...'] as const;

export function computeScene3Motion(frame: number): Scene3MotionState {
  const entryShadowOpacity = 1 - easeOutCubic(clamp(frame / 7, 0, 1));
  const exitShadowOpacity = easeInOutCubic(clamp((frame - 46) / 8, 0, 1));

  const cameraProgress = easeInOutSine(clamp(frame / SCENE_3_TIMING.durationInFrames, 0, 1));
  const cameraScale = 1.5 + cameraProgress * 0.12;
  const cameraOffsetYPercent = -9.5 - cameraProgress * 1.8;

  const isHeroStill = frame === SCENE_3_TIMING.heroStillFrame;
  const heroSettle = easeOutCubic(clamp(frame / 9, 0, 1));
  const heroScale = 0.95 + 0.05 * heroSettle;
  const heroFloatY = isHeroStill ? 0 : Math.sin((frame / VIDEO_FPS) * Math.PI * 1.4) * 3;

  const gStart = 3;
  const gPeak = SCENE_3_TIMING.overshootPeakFrame;
  const gSettle = 24;
  const overshootAmount = 0.038;

  let graphicOvershootScale = 0.72;
  let graphicOffsetY = 58;
  if (frame > gStart && frame <= gPeak) {
    const t = easeOutCubic((frame - gStart) / (gPeak - gStart));
    graphicOvershootScale = 0.72 + (1 + overshootAmount - 0.72) * t;
    graphicOffsetY = 58 - (58 + 12) * t;
  } else if (frame > gPeak && frame < gSettle) {
    const s = easeInOutCubic((frame - gPeak) / (gSettle - gPeak));
    graphicOvershootScale = 1 + overshootAmount * (1 - s);
    graphicOffsetY = -12 * (1 - s);
  } else if (frame >= gSettle) {
    graphicOvershootScale = 1;
    graphicOffsetY = isHeroStill ? 0 : Math.sin(((frame - gSettle) / VIDEO_FPS) * Math.PI * 1.2) * 3.5;
  }

  const graphicOpacity = easeOutCubic(clamp((frame - gStart) / 6, 0, 1));
  const graphicRotateDeg =
    frame <= gPeak
      ? -6 + 9 * easeOutCubic(clamp((frame - gStart) / (gPeak - gStart), 0, 1))
      : frame < gSettle
        ? 3 * (1 - easeInOutCubic((frame - gPeak) / (gSettle - gPeak)))
        : isHeroStill
          ? 0
          : Math.sin((frame / VIDEO_FPS) * Math.PI) * 1.2;

  const wordStarts = [10, 18, 26];
  const wordTransforms = SCENE3_WORDS.map((word, idx) => {
    const local = clamp((frame - wordStarts[idx]) / 10, 0, 1);
    const eased = easeOutQuint(local);
    return {
      word,
      opacity: easeOutCubic(clamp((frame - wordStarts[idx]) / 7, 0, 1)),
      translateY: 34 * (1 - eased),
    };
  });

  return {
    entryShadowOpacity,
    exitShadowOpacity,
    cameraScale,
    cameraOffsetYPercent,
    heroScale,
    heroFloatY,
    graphicOpacity,
    graphicOvershootScale,
    graphicOffsetY,
    graphicRotateDeg,
    wordTransforms,
  };
}

/* ============================================================================
   SCENE 4 KINEMATICS (13.86s - 18.20s · 130 frames)
   Updated: 01.png/02.png Character pushes "Quality" left -> center, then TURNS LEFT
   and walks/slides completely back out of the left edge of the screen!
   ============================================================================ */

export interface Scene4MotionState {
  entryShadowOpacity: number;
  exitShadowOpacity: number;
  brollWipeProgress: number;
  shadowCurtainOpacity: number;
  cameraScale: number;
  cameraOffsetYPercent: number;
  pushProgress: number;
  retreatProgress: number;
  qualityTranslateX: number;
  qualityMotionBlurPx: number;
  characterX: number;
  characterOpacity: number;
  characterWalkCycle: number;
  characterLeanDeg: number;
  characterPose: 'pushing' | 'walking' | 'standing';
  characterFacing: 'right' | 'left';
  part1SubWords: Array<{ word: string; opacity: number; translateY: number }>;
  brollVisible: boolean;
  hoodieCharX: number;
  hoodieCharOpacity: number;
  agencyCharX: number;
  agencyCharOpacity: number;
  talkingBubbleScale: number;
  talkingBubbleOpacity: number;
  thoughtBubbleScale: number;
  thoughtBubbleOpacity: number;
  thoughtDotProgress: number;
  brollCaptionOpacity: number;
  brollCaptionY: number;
}

const SCENE4_SUBWORDS = ['consistent', 'nahi', 'hoti'] as const;

export function computeScene4Motion(frame: number): Scene4MotionState {
  const entryShadowOpacity = 1 - easeOutCubic(clamp(frame / 8, 0, 1));
  const exitShadowOpacity = easeInOutCubic(clamp((frame - 129) / 9, 0, 1));

  const p1CamT = easeInOutSine(clamp(frame / 58, 0, 1));
  const cameraScale = 1.54 + p1CamT * 0.1;
  const cameraOffsetYPercent = -9.6 - p1CamT * 1.5;

  // Push Phase: frames 2 -> 28 (character lunges & pushes "Quality" left -> dead center)
  const pushStart = 2;
  const pushEnd = 28;
  const rawPushT = clamp((frame - pushStart) / (pushEnd - pushStart), 0, 1);
  const pushProgress = easeInOutCubic(rawPushT);
  const qualityTranslateX = pushProgress >= 1 ? 0 : -580 * (1 - pushProgress);

  const pushVelocity = rawPushT > 0 && rawPushT < 1 ? Math.sin(rawPushT * Math.PI) : 0;
  const qualityMotionBlurPx = pushVelocity * 3.4;

  // Retreat Phase: frames 31 -> 49 (character turns around facing left & slides/walks completely off-screen left!)
  const retreatStart = 31;
  const retreatEnd = 49;
  const rawRetreatT = clamp((frame - retreatStart) / (retreatEnd - retreatStart), 0, 1);
  const retreatProgress = easeInOutCubic(rawRetreatT);

  const settledPushX = -325;
  const exitOffscreenLeftX = -760;

  const characterX =
    frame < retreatStart
      ? qualityTranslateX + settledPushX
      : settledPushX + (exitOffscreenLeftX - settledPushX) * retreatProgress;
  const characterOpacity = frame >= retreatEnd ? 0 : 1 - easeInOutCubic(clamp((frame - 43) / 6, 0, 1));

  const characterFacing: 'right' | 'left' = frame < retreatStart ? 'right' : 'left';
  const characterPose: 'pushing' | 'walking' | 'standing' =
    frame < pushEnd ? 'pushing' : frame < retreatStart ? 'standing' : 'walking';
  const characterWalkCycle =
    frame < retreatStart
      ? rawPushT * Math.PI * 4.5
      : rawRetreatT * Math.PI * 4.0;
  const characterLeanDeg =
    frame < pushEnd
      ? 7 + pushVelocity * 11
      : frame < retreatStart
        ? 0
        : 4;

  // "consistent nahi hoti" fades up cleanly underneath "Quality"
  const subStarts = [24, 31, 38];
  const part1SubWords = SCENE4_SUBWORDS.map((word, idx) => {
    const local = clamp((frame - subStarts[idx]) / 10, 0, 1);
    return {
      word,
      opacity: easeOutCubic(clamp((frame - subStarts[idx]) / 7, 0, 1)),
      translateY: 30 * (1 - easeOutQuint(local)),
    };
  });

  // Upward curtain wipe transition into Part 2 B-roll
  const brollWipeProgress = easeInOutCubic(clamp((frame - 58) / 9, 0, 1));
  const curtainBell =
    frame >= 54 && frame <= 72
      ? Math.sin(clamp((frame - 54) / 18, 0, 1) * Math.PI)
      : 0;
  const shadowCurtainOpacity = curtainBell * 0.88;
  const brollVisible = frame >= 58;

  const bLocal = Math.max(0, frame - 62);
  const hoodieEnter = easeOutQuint(clamp(bLocal / 14, 0, 1));
  const agencyEnter = easeOutQuint(clamp((bLocal - 4) / 14, 0, 1));

  const hoodieCharX = -120 * (1 - hoodieEnter);
  const hoodieCharOpacity = easeOutCubic(clamp(bLocal / 9, 0, 1));
  const agencyCharX = 140 * (1 - agencyEnter);
  const agencyCharOpacity = easeOutCubic(clamp((bLocal - 4) / 9, 0, 1));

  const talkT = clamp((frame - 74) / 15, 0, 1);
  const talkingBubbleScale = easeOutBackOvershoot(talkT, 0.04);
  const talkingBubbleOpacity = easeOutCubic(clamp((frame - 74) / 8, 0, 1));

  const thoughtDotProgress = easeOutCubic(clamp((frame - 80) / 10, 0, 1));
  const thoughtT = clamp((frame - 84) / 15, 0, 1);
  const thoughtBubbleScale = easeOutBackOvershoot(thoughtT, 0.04);
  const thoughtBubbleOpacity = easeOutCubic(clamp((frame - 84) / 8, 0, 1));

  const capT = clamp((frame - 68) / 14, 0, 1);
  const brollCaptionOpacity = easeOutCubic(clamp((frame - 68) / 9, 0, 1));
  const brollCaptionY = 28 * (1 - easeOutQuint(capT));

  return {
    entryShadowOpacity,
    exitShadowOpacity,
    brollWipeProgress,
    shadowCurtainOpacity,
    cameraScale,
    cameraOffsetYPercent,
    pushProgress,
    retreatProgress,
    qualityTranslateX,
    qualityMotionBlurPx,
    characterX,
    characterOpacity,
    characterWalkCycle,
    characterLeanDeg,
    characterPose,
    characterFacing,
    part1SubWords,
    brollVisible,
    hoodieCharX,
    hoodieCharOpacity,
    agencyCharX,
    agencyCharOpacity,
    talkingBubbleScale,
    talkingBubbleOpacity,
    thoughtBubbleScale,
    thoughtBubbleOpacity,
    thoughtDotProgress,
    brollCaptionOpacity,
    brollCaptionY,
  };
}

/* ============================================================================
   SCENE 5 KINEMATICS (18.20s - 21.52s · 100 frames)
   A-Roll: EditoHub chest pop-up -> 3 curved branches -> Laptop, Camera, Headphones
   ============================================================================ */

export interface Scene5BranchNodeState {
  id: 'laptop' | 'camera' | 'headphones';
  label: string;
  lineProgress: number;
  scale: number;
  opacity: number;
  floatY: number;
}

export interface Scene5MotionState {
  entryShadowOpacity: number;
  exitShadowOpacity: number;
  cameraScale: number;
  cameraOffsetYPercent: number;
  logoScale: number;
  logoOpacity: number;
  logoFloatY: number;
  nodes: Scene5BranchNodeState[];
  captionOpacity: number;
  captionY: number;
}

export function computeScene5Motion(frame: number): Scene5MotionState {
  const entryShadowOpacity = 1 - easeOutCubic(clamp(frame / 8, 0, 1));
  const exitShadowOpacity = easeInOutCubic(clamp((frame - 108) / 9, 0, 1));

  const camT = easeInOutSine(clamp(frame / SCENE_5_TIMING.durationInFrames, 0, 1));
  const cameraScale = 1.48 + camT * 0.11;
  const cameraOffsetYPercent = -9.0 - camT * 1.4;

  const isHero = frame === SCENE_5_TIMING.branchHeroFrame;
  const phase = (frame / VIDEO_FPS) * Math.PI * 1.1;

  // EditoHub emblem pops cleanly onto chest area (f4 -> f22)
  const logoT = clamp((frame - 4) / 18, 0, 1);
  const logoScale = 0.65 + 0.35 * easeOutBackOvershoot(logoT, 0.04);
  const logoOpacity = easeOutCubic(clamp((frame - 4) / 8, 0, 1));
  const logoFloatY = isHero ? 0 : Math.sin(phase) * 4;

  // 3 staggered glowing branches extending outward -> Laptop (left), Camera (center-bottom), Headphones (right)
  const specs: Array<{ id: 'laptop' | 'camera' | 'headphones'; label: string; start: number; offset: number }> = [
    { id: 'laptop', label: 'Laptop', start: 22, offset: 0 },
    { id: 'camera', label: 'Camera', start: 32, offset: 1.4 },
    { id: 'headphones', label: 'Headphones', start: 42, offset: 2.8 },
  ];

  const nodes: Scene5BranchNodeState[] = specs.map((s) => {
    const lineProgress = easeInOutCubic(clamp((frame - s.start) / 15, 0, 1));
    const popStart = s.start + 10;
    const popT = clamp((frame - popStart) / 16, 0, 1);
    return {
      id: s.id,
      label: s.label,
      lineProgress,
      scale: popT <= 0 ? 0.5 : easeOutBackOvershoot(popT, 0.04),
      opacity: easeOutCubic(clamp((frame - popStart) / 7, 0, 1)),
      floatY: isHero ? 0 : Math.sin(phase + s.offset) * 5.5,
    };
  });

  const capT = clamp((frame - 16) / 14, 0, 1);
  const captionOpacity = easeOutCubic(clamp((frame - 16) / 9, 0, 1));
  const captionY = 26 * (1 - easeOutQuint(capT));

  return {
    entryShadowOpacity,
    exitShadowOpacity,
    cameraScale,
    cameraOffsetYPercent,
    logoScale,
    logoOpacity,
    logoFloatY,
    nodes,
    captionOpacity,
    captionY,
  };
}

/* ============================================================================
   SCENE 6 KINEMATICS (21.63s - 28.03s · 192 frames)
   ============================================================================ */

export interface OrbitCardState {
  id: string;
  label: string;
  thumb: string;
  x: number;
  y: number;
  scale: number;
  opacity: number;
  rotateYDeg: number;
  zIndex: number;
}

export interface Scene6MotionState {
  entryShadowOpacity: number;
  exitShadowOpacity: number;
  cameraScale: number;
  cameraOffsetYPercent: number;
  orbitCards: OrbitCardState[];
  ig1Scale: number;
  ig1Opacity: number;
  ig1Y: number;
  ig2Scale: number;
  ig2Opacity: number;
  ig2Y: number;
}

const ORBIT_CARD_DEFS = [
  { id: 'reels', label: 'Reels', thumb: REEL_THUMBS[0], baseAngle: -2.55 },
  { id: 'ads', label: 'Ad Videos', thumb: REEL_THUMBS[1], baseAngle: -1.05 },
  { id: 'youtube', label: 'YouTube', thumb: REEL_THUMBS[2], baseAngle: 0.45 },
  { id: 'brand', label: 'Pro Edits', thumb: REEL_THUMBS[3], baseAngle: 1.95 },
] as const;

export function computeScene6Motion(frame: number): Scene6MotionState {
  const entryShadowOpacity = 1 - easeOutCubic(clamp(frame / 9, 0, 1));
  const exitShadowOpacity = easeInOutCubic(clamp((frame - 183) / 9, 0, 1));

  // Generous headroom push-down (matching frame_0443.jpg!) + punch-in during chest IG cards
  const introT = easeOutCubic(clamp(frame / 20, 0, 1));
  const driftT = easeInOutSine(clamp(frame / SCENE_6_TIMING.durationInFrames, 0, 1));
  const cameraScale = 1.24 + 0.05 * introT + 0.08 * driftT;
  const cameraOffsetYPercent = 10.5 - 1.5 * driftT;

  const orbitEnter = easeOutQuint(clamp((frame - 4) / 24, 0, 1));
  const orbitAngleOffset = (frame / SCENE_6_TIMING.durationInFrames) * Math.PI * 1.45;

  const orbitCards: OrbitCardState[] = ORBIT_CARD_DEFS.map((card, idx) => {
    const angle = card.baseAngle + orbitAngleOffset;
    const x = Math.cos(angle) * 365 * orbitEnter;
    const y = Math.sin(angle) * 168 * orbitEnter;
    const depth = (Math.sin(angle) + 1) / 2;
    const scale = (0.76 + depth * 0.28) * (0.7 + 0.3 * orbitEnter);
    const staggerOpacity = easeOutCubic(clamp((frame - 4 - idx * 4) / 12, 0, 1));
    const rotateYDeg = -Math.cos(angle) * 16;

    return {
      id: card.id,
      label: card.label,
      thumb: card.thumb,
      x,
      y,
      scale,
      opacity: staggerOpacity * (0.82 + depth * 0.18),
      rotateYDeg,
      zIndex: depth > 0.55 ? 4 : 2,
    };
  });

  const ig1T = clamp((frame - 92) / 34, 0, 1);
  const ig1Scale = ig1T <= 0 ? 0.5 : easeOutBounceSlowSettle(ig1T);
  const ig1Opacity = easeOutCubic(clamp((frame - 92) / 8, 0, 1));
  const ig1Y = 48 * (1 - easeOutQuint(clamp((frame - 92) / 24, 0, 1)));

  const ig2T = clamp((frame - 112) / 34, 0, 1);
  const ig2Scale = ig2T <= 0 ? 0.5 : easeOutBounceSlowSettle(ig2T);
  const ig2Opacity = easeOutCubic(clamp((frame - 112) / 8, 0, 1));
  const ig2Y = 48 * (1 - easeOutQuint(clamp((frame - 112) / 24, 0, 1)));

  return {
    entryShadowOpacity,
    exitShadowOpacity,
    cameraScale,
    cameraOffsetYPercent,
    orbitCards,
    ig1Scale,
    ig1Opacity,
    ig1Y,
    ig2Scale,
    ig2Opacity,
    ig2Y,
  };
}

/* ============================================================================
   SCENE 7 KINEMATICS (27.85s - 33.26s · 162 frames)
   B-Roll: EditoHub logo zooms out -> curved tree lines grow -> Creator & Brand logos light up on connect
   ============================================================================ */

export interface TreeNodeState {
  id: string;
  label: string;
  tier: 1 | 2;
  lineProgress: number;
  litAmount: number; // 0 = dim standby, 1 = fully illuminated on line contact
  popScale: number;
}

export interface Scene7MotionState {
  entryShadowOpacity: number;
  exitShadowOpacity: number;
  stageScale: number;
  stageTranslateY: number;
  rootGlow: number;
  nodes: TreeNodeState[];
  headlineOpacity: number;
  headlineY: number;
}

const TREE_NODE_SPECS: Array<{ id: string; label: string; tier: 1 | 2; lineStart: number; lineDur: number }> = [
  // Tier 1 main branches
  { id: 'creators-branch', label: 'Creators', tier: 1, lineStart: 30, lineDur: 24 },
  { id: 'brands-branch', label: 'Businesses', tier: 1, lineStart: 34, lineDur: 24 },
  // Tier 2 leaf logos
  { id: 'yt-pro', label: 'YouTube', tier: 2, lineStart: 62, lineDur: 24 },
  { id: 'reels-hub', label: 'Reels Studio', tier: 2, lineStart: 70, lineDur: 24 },
  { id: 'd2c-scale', label: 'D2C Brand', tier: 2, lineStart: 78, lineDur: 24 },
  { id: 'saas-media', label: 'Growth Co.', tier: 2, lineStart: 86, lineDur: 24 },
];

export function computeScene7Motion(frame: number): Scene7MotionState {
  const entryShadowOpacity = 1 - easeOutCubic(clamp(frame / 9, 0, 1));
  const exitShadowOpacity = easeInOutCubic(clamp((frame - 149) / 9, 0, 1));

  // Starts zoomed-in on EditoHub company logo (1.65x centered), then smoothly zooms out to 1.0x revealing full tree
  const zoomOutT = easeInOutCubic(clamp((frame - 10) / 36, 0, 1));
  const subtleDrift = easeInOutSine(clamp((frame - 46) / 112, 0, 1)) * 0.03;
  const stageScale = 1.62 - 0.62 * zoomOutT - subtleDrift;
  const stageTranslateY = 390 * (1 - zoomOutT);

  const rootGlow = 0.65 + 0.35 * easeInOutSine(clamp(frame / 40, 0, 1));

  const nodes: TreeNodeState[] = TREE_NODE_SPECS.map((spec) => {
    const lineProgress = easeInOutCubic(clamp((frame - spec.lineStart) / spec.lineDur, 0, 1));
    const connectFrame = spec.lineStart + spec.lineDur * 0.85;
    const litT = clamp((frame - connectFrame) / 14, 0, 1);
    const litAmount = easeOutCubic(litT);
    const popScale = 0.92 + 0.08 * easeOutBackOvershoot(litT, 0.045);
    return {
      id: spec.id,
      label: spec.label,
      tier: spec.tier,
      lineProgress,
      litAmount,
      popScale,
    };
  });

  const headT = clamp((frame - 102) / 18, 0, 1);
  const headlineOpacity = easeOutCubic(clamp((frame - 102) / 10, 0, 1));
  const headlineY = 30 * (1 - easeOutQuint(headT));

  return {
    entryShadowOpacity,
    exitShadowOpacity,
    stageScale,
    stageTranslateY,
    rootGlow,
    nodes,
    headlineOpacity,
    headlineY,
  };
}

/* ============================================================================
   SCENE 8 KINEMATICS (33.30s - 40.57s · 218 frames)
   ============================================================================ */

export interface Scene8MotionState {
  entryShadowOpacity: number;
  exitShadowOpacity: number;
  cameraScale: number;
  dragProgress: number;
  cursorX: number;
  cursorY: number;
  cursorClickPulse: number;
  isTypingCursor: boolean;
  editingScale: number;
  editingBoxOpacity: number;
  typedText: string;
  caretBlinkOn: boolean;
  part1Opacity: number;
  ballVisible: boolean;
  ballX: number;
  ballY: number;
  ballScale: number;
  bgFillProgress: number;
  phoneVisible: boolean;
  phoneOpacity: number;
  phoneScale: number;
  phoneTranslateY: number;
  phoneRotateYDeg: number;
  phoneRotateXDeg: number;
  formFillProgress: number;
  ctaPulse: number;
}

const TYPED_PHRASE = 'Affordable & Professional';

export function computeScene8Motion(frame: number): Scene8MotionState {
  const entryShadowOpacity = 1 - easeOutCubic(clamp(frame / 9, 0, 1));
  const exitShadowOpacity = easeInOutCubic(clamp((frame - 209) / 9, 0, 1));

  const camT = easeInOutSine(clamp(frame / 116, 0, 1));
  const cameraScale = 1.48 + camT * 0.12;

  // 1A: Mouse cursor clicks at top-left (f8) and drags to bottom-right (f10 -> f42) scaling "Editing" bigger!
  const dragProgress = easeInOutCubic(clamp((frame - 10) / 32, 0, 1));
  const cursorClickPulse =
    frame >= 6 && frame <= 16
      ? Math.sin(clamp((frame - 6) / 10, 0, 1) * Math.PI)
      : 0;

  const cursorX = -290 + 580 * dragProgress;
  const cursorY = -110 + 225 * dragProgress;
  const editingScale = 0.72 + 0.56 * dragProgress;
  const editingBoxOpacity =
    easeOutCubic(clamp((frame - 5) / 7, 0, 1)) *
    (1 - easeInOutCubic(clamp((frame - 48) / 9, 0, 1)));

  // 1B: Becomes glowing PC typing cursor (f48 -> f106) writing "Affordable & Professional"
  const isTypingCursor = frame >= 48 && frame < 106;
  const typeT = easeInOutSine(clamp((frame - 52) / 46, 0, 1));
  const charCount = isTypingCursor || frame >= 106
    ? Math.round(TYPED_PHRASE.length * typeT)
    : 0;
  const typedText = TYPED_PHRASE.slice(0, charCount);
  const caretBlinkOn = Math.floor(frame) % 14 < 9;

  // Morph into glowing ball (f104 -> f132)
  const morphToBallT = easeInOutCubic(clamp((frame - 102) / 10, 0, 1));
  const part1Opacity = 1 - morphToBallT;

  const arcT = easeInOutCubic(clamp((frame - 106) / 18, 0, 1));
  const inv = 1 - arcT;
  const ballX = inv * inv * 190 + 2 * inv * arcT * -260 + arcT * arcT * 0;
  const ballY = inv * inv * 240 + 2 * inv * arcT * -240 + arcT * arcT * 0;

  const bgFillProgress = easeInOutCubic(clamp((frame - 120) / 14, 0, 1));
  const ballScale =
    morphToBallT <= 0
      ? 0
      : 0.4 + 0.7 * morphToBallT + bgFillProgress * 36;
  const ballVisible = frame >= 102 && frame <= 138;

  // Part 2: 3D Mobile Mockup enters over the freshly filled backdrop (f128 -> f218)
  const phoneVisible = frame >= 128;
  const pLocal = clamp((frame - 130) / 26, 0, 1);
  const pEase = easeOutQuint(pLocal);
  const phoneOpacity = easeOutCubic(clamp((frame - 128) / 11, 0, 1));
  const phoneScale = 0.76 + 0.24 * easeOutBackOvershoot(pLocal, 0.036);
  const phoneTranslateY = 140 * (1 - pEase);

  const isPhoneHero = frame === SCENE_8_TIMING.phoneHeroFrame;
  const phonePhase = ((frame - 148) / VIDEO_FPS) * Math.PI * 0.9;
  const phoneRotateYDeg = isPhoneHero
    ? -8
    : 22 * (1 - pEase) - 8 + Math.sin(phonePhase) * 6;
  const phoneRotateXDeg = isPhoneHero ? 5 : 12 * (1 - pEase) + 5 + Math.cos(phonePhase * 0.8) * 3;

  const formFillProgress = easeOutCubic(clamp((frame - 148) / 30, 0, 1));
  const ctaPulse = isPhoneHero ? 1.03 : 1 + Math.sin(phonePhase * 2.2) * 0.03;

  return {
    entryShadowOpacity,
    exitShadowOpacity,
    cameraScale,
    dragProgress,
    cursorX,
    cursorY,
    cursorClickPulse,
    isTypingCursor,
    editingScale,
    editingBoxOpacity,
    typedText,
    caretBlinkOn,
    part1Opacity,
    ballVisible,
    ballX,
    ballY,
    ballScale,
    bgFillProgress,
    phoneVisible,
    phoneOpacity,
    phoneScale,
    phoneTranslateY,
    phoneRotateYDeg,
    phoneRotateXDeg,
    formFillProgress,
    ctaPulse,
  };
}

/* ============================================================================
   SCENE 9 KINEMATICS (40.57s - 45.30s · 142 frames)
   ============================================================================ */

export interface Scene9MotionState {
  entryShadowOpacity: number;
  exitShadowOpacity: number;
  cameraScale: number;
  cameraOffsetYPercent: number;
  brandOpacity: number;
  brandScale: number;
  brandTranslateY: number;
  swooshProgress: number;
  sublineOpacity: number;
  sublineTranslateY: number;
  pillVisible: boolean;
  pillOpacity: number;
  pillScale: number;
  pillTranslateY: number;
  priceValue: number;
  coinBurstProgress: number;
  coinOvershootScale: number;
  coinFloatY: number;
  sparkleOpacity: number;
}

export function computeScene9Motion(frame: number): Scene9MotionState {
  const entryShadowOpacity = 1 - easeOutCubic(clamp(frame / 9, 0, 1));
  const exitShadowOpacity = easeInOutCubic(clamp((frame - 132) / 10, 0, 1));

  const camT = easeInOutSine(clamp(frame / SCENE_9_TIMING.durationInFrames, 0, 1));
  const cameraScale = 1.5 + camT * 0.11;
  const cameraOffsetYPercent = -9.5 - camT * 1.1;

  // Part 1: "EditoHub" + curved glowing swoosh + "Professional editing..." (f4 -> f62)
  const brandEnterT = clamp((frame - 4) / 17, 0, 1);
  const brandExitT = easeInOutCubic(clamp((frame - 54) / 9, 0, 1));
  const brandOpacity = easeOutCubic(clamp((frame - 4) / 8, 0, 1)) * (1 - brandExitT);
  const brandScale =
    (0.8 + 0.2 * easeOutBackOvershoot(brandEnterT, 0.038)) * (1 - 0.08 * brandExitT);
  const brandTranslateY = 34 * (1 - easeOutQuint(brandEnterT)) - 42 * brandExitT;

  const swooshProgress = easeInOutCubic(clamp((frame - 11) / 20, 0, 1));
  const subT = clamp((frame - 16) / 14, 0, 1);
  const sublineOpacity = easeOutCubic(clamp((frame - 16) / 8, 0, 1)) * (1 - brandExitT);
  const sublineTranslateY = 28 * (1 - easeOutQuint(subT)) - 28 * brandExitT;

  // Part 2: Frosted glass ₹299 climbing counter pill + twin bursting 3D gold coins (f61 -> f142)
  const pillVisible = frame >= 61;
  const pillLocal = clamp((frame - 63) / 18, 0, 1);
  const pillOpacity = easeOutCubic(clamp((frame - 62) / 9, 0, 1));
  const pillScale = 0.72 + 0.28 * easeOutBackOvershoot(pillLocal, 0.04);
  const pillTranslateY = 44 * (1 - easeOutQuint(pillLocal));

  const countT = easeOutCubic(clamp((frame - 66) / 36, 0, 1));
  const priceValue = frame < 66 ? 180 : Math.round(180 + (299 - 180) * countT);

  const coinT = clamp((frame - 96) / 20, 0, 1);
  const coinBurstProgress = easeOutBackOvershoot(coinT, 0.04);
  const coinOvershootScale = coinT <= 0 ? 0.35 : easeOutBackOvershoot(coinT, 0.045);
  const isPriceHero = frame === SCENE_9_TIMING.priceHeroFrame;
  const coinFloatY = isPriceHero
    ? 0
    : Math.sin(((frame - 102) / VIDEO_FPS) * Math.PI * 1.4) * 5;
  const sparkleOpacity = easeOutCubic(clamp((frame - 102) / 10, 0, 1));

  return {
    entryShadowOpacity,
    exitShadowOpacity,
    cameraScale,
    cameraOffsetYPercent,
    brandOpacity,
    brandScale,
    brandTranslateY,
    swooshProgress,
    sublineOpacity,
    sublineTranslateY,
    pillVisible,
    pillOpacity,
    pillScale,
    pillTranslateY,
    priceValue,
    coinBurstProgress,
    coinOvershootScale,
    coinFloatY,
    sparkleOpacity,
  };
}

/* ============================================================================
   AUDIO LOUDNESS DUCKING & DE-CLICK ENVELOPES (Master 1359-frame Timeline)
   ============================================================================ */

export const MASTER_SCENE_STARTS_FRAMES = [
  0, // S1
  SCENE_1_TIMING.durationInFrames, // S2 = 113
  SCENE_1_TIMING.durationInFrames + SCENE_2_TIMING.durationInFrames, // S3 = 340
  SCENE_1_TIMING.durationInFrames + SCENE_2_TIMING.durationInFrames + SCENE_3_TIMING.durationInFrames, // S4 = 394
  SCENE_1_TIMING.durationInFrames +
    SCENE_2_TIMING.durationInFrames +
    SCENE_3_TIMING.durationInFrames +
    SCENE_4_TIMING.durationInFrames, // S5 = 532
  SCENE_1_TIMING.durationInFrames +
    SCENE_2_TIMING.durationInFrames +
    SCENE_3_TIMING.durationInFrames +
    SCENE_4_TIMING.durationInFrames +
    SCENE_5_TIMING.durationInFrames, // S6 = 649
  SCENE_1_TIMING.durationInFrames +
    SCENE_2_TIMING.durationInFrames +
    SCENE_3_TIMING.durationInFrames +
    SCENE_4_TIMING.durationInFrames +
    SCENE_5_TIMING.durationInFrames +
    SCENE_6_TIMING.durationInFrames, // S7 = 841
  SCENE_1_TIMING.durationInFrames +
    SCENE_2_TIMING.durationInFrames +
    SCENE_3_TIMING.durationInFrames +
    SCENE_4_TIMING.durationInFrames +
    SCENE_5_TIMING.durationInFrames +
    SCENE_6_TIMING.durationInFrames +
    SCENE_7_TIMING.durationInFrames, // S8 = 999
  SCENE_1_TIMING.durationInFrames +
    SCENE_2_TIMING.durationInFrames +
    SCENE_3_TIMING.durationInFrames +
    SCENE_4_TIMING.durationInFrames +
    SCENE_5_TIMING.durationInFrames +
    SCENE_6_TIMING.durationInFrames +
    SCENE_7_TIMING.durationInFrames +
    SCENE_8_TIMING.durationInFrames, // S9 = 1217
] as const;

/**
 * 2-frame (~66ms) micro de-click fade at scene audio edges so crisp jump cuts
 * never produce digital pops while keeping 100% of every spoken word intact.
 */
export function computeVoiceoverGain(localFrame: number, durationInFrames: number): number {
  const fadeIn = easeOutCubic(clamp(localFrame / 2.2, 0, 1));
  const fadeOut = easeOutCubic(clamp((durationInFrames - localFrame) / 2.5, 0, 1));
  return fadeIn * fadeOut;
}

/**
 * Dynamic Openverse BGM ducking envelope across the 1359-frame master timeline:
 * - Ducks cleanly down to ~0.125 whenever her voiceover is active so every Hindi/English syllable stays crystal clear.
 * - Swells smoothly up to 0.23–0.26 across scene transitions, breath pauses, B-roll morphs, and the ending coin finale.
 */
export function computeBgmVolume(masterFrame: number): number {
  const speechDuck = 0.125;
  const openBed = 0.245;

  // Swell windows around transitions, breath pauses & pure motion beats (center, halfWidth, boost)
  const swellWindows: Array<[number, number, number]> = [
    [113, 12, 0.11], // S1 -> S2 Galaxy intro
    [252, 10, 0.08], // S2 breath before "starting just rupees 299"
    [340, 8, 0.10], // S2 -> S3 Glitch snap
    [394, 8, 0.10], // S3 -> S4 Whip pan
    [452, 10, 0.10], // S4 Part 1 -> Agency B-roll wipe
    [532, 9, 0.11], // S4 -> S5 Warm flash wipe
    [649, 9, 0.10], // S5 -> S6 Upward reveal
    [736, 9, 0.07], // S6 breath before "fast delivery"
    [841, 10, 0.11], // S6 -> S7 Crimson iris into tree
    [999, 10, 0.11], // S7 -> S8 Warm flash into Editing drag
    [1112, 14, 0.115], // S8 ball morph arc into 3D phone
    [1217, 10, 0.11], // S8 -> S9 Radial bloom finale
    [1336, 22, 0.125], // Outro ₹299 coin burst ring-out
  ];

  let swellBoost = 0;
  for (const [center, halfWidth, amp] of swellWindows) {
    const dist = Math.abs(masterFrame - center);
    if (dist < halfWidth) {
      const w = easeInOutSine(1 - dist / halfWidth);
      swellBoost = Math.max(swellBoost, w * amp);
    }
  }

  const introFade = easeOutCubic(clamp(masterFrame / 10, 0, 1));
  const outroFade = easeInOutCubic(
    clamp((MASTER_REEL_DURATION_FRAMES - masterFrame) / 18, 0, 1)
  );
  const rawLevel = clamp(speechDuck + swellBoost, speechDuck, openBed);
  return rawLevel * introFade * outroFade;
}

export function formatSeconds(frame: number, fps = VIDEO_FPS): string {
  return `${(frame / fps).toFixed(2)}s`;
}
