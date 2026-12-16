import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SCENE1_PARAMS,
  MASTER_REEL_DURATION_FRAMES,
  SCENES_MANIFEST,
  SCENE_1_TIMING,
  SCENE_2_TIMING,
  SCENE_3_TIMING,
  SCENE_4_TIMING,
  SCENE_5_TIMING,
  SCENE_6_TIMING,
  SCENE_7_TIMING,
  SCENE_8_TIMING,
  SCENE_9_TIMING,
  VIDEO_WIDTH,
  computeBgmVolume,
  computeCameraMotion,
  computeDollarOvershoot,
  computePhase2Showcase,
  computePillPrice,
  computePillTransform,
  computeScene2Motion,
  computeScene3Motion,
  computeScene4Motion,
  computeScene5Motion,
  computeScene6Motion,
  computeScene7Motion,
  computeScene8Motion,
  computeScene9Motion,
  computeSirfTransform,
  computeVoiceoverGain,
} from './motionMath';

test('Scenes 1-9 retake-free cut timings match exact voiced intervals and chain cleanly', () => {
  assert.equal(SCENE_1_TIMING.durationSec, 3.77);
  assert.equal(SCENE_1_TIMING.durationInFrames, 113);
  assert.equal(SCENE_2_TIMING.durationSec, 7.57);
  assert.equal(SCENE_2_TIMING.durationInFrames, 227);
  assert.equal(SCENE_3_TIMING.durationSec, 1.8);
  assert.equal(SCENE_3_TIMING.durationInFrames, 54);
  assert.equal(SCENE_4_TIMING.durationSec, 4.6);
  assert.equal(SCENE_4_TIMING.durationInFrames, 138);
  assert.equal(SCENE_5_TIMING.durationSec, 3.9);
  assert.equal(SCENE_5_TIMING.durationInFrames, 117);
  assert.equal(SCENE_6_TIMING.durationSec, 6.4);
  assert.equal(SCENE_6_TIMING.durationInFrames, 192);
  assert.equal(SCENE_7_TIMING.durationSec, 5.27);
  assert.equal(SCENE_7_TIMING.durationInFrames, 158);
  assert.equal(SCENE_8_TIMING.durationSec, 7.27);
  assert.equal(SCENE_8_TIMING.durationInFrames, 218);
  assert.equal(SCENE_9_TIMING.durationSec, 4.73);
  assert.equal(SCENE_9_TIMING.durationInFrames, 142);
  assert.equal(MASTER_REEL_DURATION_FRAMES, 1359);
});

test('9-scene storyboard manifest has all 9 scenes ready for full preview', () => {
  assert.equal(SCENES_MANIFEST.length, 9);
  for (let i = 0; i < 9; i++) {
    assert.equal(SCENES_MANIFEST[i].status, 'ready');
  }
});

test('Scene 1 gold $ icons overshoot 3-4% outward before settling cleanly', () => {
  const spread = DEFAULT_SCENE1_PARAMS.dollarSpreadPx;
  const overshootPct = DEFAULT_SCENE1_PARAMS.dollarOvershootPercent; // 3.8%
  const expectedOvershootPx = (overshootPct / 100) * VIDEO_WIDTH;

  const peak = computeDollarOvershoot(SCENE_1_TIMING.overshootPeakFrame, spread, overshootPct);
  assert.ok(Math.abs(peak.overshootPx - expectedOvershootPx) < 0.01);
  assert.ok(peak.distancePx > spread);

  const settled = computeDollarOvershoot(SCENE_1_TIMING.heroStillFrame, spread, overshootPct);
  assert.equal(settled.overshootPx, 0);
  assert.equal(settled.distancePx, spread);
  assert.equal(settled.floatY, 0);
});

test('Scene 1 Part 1 hero still & Part 2 chest-up zoom settle cleanly', () => {
  const sirfHero = computeSirfTransform(SCENE_1_TIMING.heroStillFrame);
  const pillHero = computePillTransform(SCENE_1_TIMING.heroStillFrame);
  assert.equal(sirfHero.opacity, 1);
  assert.equal(sirfHero.scale, 1);
  assert.equal(pillHero.opacity, 1);
  assert.equal(computePillPrice(SCENE_1_TIMING.heroStillFrame), 299);

  const camP1 = computeCameraMotion(SCENE_1_TIMING.heroStillFrame, DEFAULT_SCENE1_PARAMS);
  const camP2 = computeCameraMotion(SCENE_1_TIMING.showcaseStillFrame, DEFAULT_SCENE1_PARAMS);
  assert.ok(camP2.scale > camP1.scale);
  assert.ok(camP2.offsetYPercent > camP1.offsetYPercent);

  const p2Mid = computePhase2Showcase(76);
  const p2Late = computePhase2Showcase(106);
  assert.ok(p2Late.reelScrollY < p2Mid.reelScrollY);
});

test('Scene 2 Galaxy B-roll scans hub, zooms out + blurs, and climbs ₹ counter to 299', () => {
  const scanState = computeScene2Motion(SCENE_2_TIMING.scanHeroFrame);
  assert.equal(scanState.backdropBlurPx, 0);
  assert.ok(scanState.creatorsPopOpacity > 0.95);
  assert.ok(scanState.brandsPopOpacity > 0.95);
  assert.equal(scanState.priceRevealOpacity, 0);

  const midClimb = computeScene2Motion(156);
  assert.ok(midClimb.priceValue > 50 && midClimb.priceValue < 299);
  assert.ok(midClimb.backdropBlurPx > 2);

  const peakPrice = computeScene2Motion(SCENE_2_TIMING.priceHeroFrame);
  assert.equal(peakPrice.priceValue, 299);
  assert.ok(peakPrice.galaxyScale < scanState.galaxyScale);
  assert.ok(peakPrice.backdropBlurPx >= 7);
});

test('Scene 3 behind-text freelancer graphic overshoots 3-4% and delay words fade up', () => {
  const peak = computeScene3Motion(SCENE_3_TIMING.overshootPeakFrame);
  assert.ok(peak.graphicOvershootScale > 1.03 && peak.graphicOvershootScale < 1.045);

  const settled = computeScene3Motion(SCENE_3_TIMING.heroStillFrame);
  assert.equal(settled.graphicOvershootScale, 1);
  assert.equal(settled.wordTransforms.length, 3);
  for (const w of settled.wordTransforms) {
    assert.equal(w.opacity, 1);
    assert.equal(w.translateY, 0);
  }
});

test('Scene 4 pushes Quality left-to-center, then character turns left & exits off-screen before B-roll', () => {
  const start = computeScene4Motion(2);
  const mid = computeScene4Motion(SCENE_4_TIMING.pushMidFrame);
  const retreat = computeScene4Motion(SCENE_4_TIMING.retreatFrame);
  const settled = computeScene4Motion(SCENE_4_TIMING.pushSettledFrame);

  assert.equal(start.qualityTranslateX, -580);
  assert.ok(mid.qualityTranslateX > -580 && mid.qualityTranslateX < 0);
  assert.equal(mid.characterPose, 'pushing');
  assert.equal(mid.characterFacing, 'right');

  // Character turns left and walks back out of screen after push completes
  assert.equal(retreat.qualityTranslateX, 0);
  assert.equal(retreat.characterFacing, 'left');
  assert.equal(retreat.characterPose, 'walking');
  assert.ok(retreat.characterX < -325);

  // Completely exited left by settled frame while "Quality consistent nahi hoti" stays crisp
  assert.equal(settled.qualityTranslateX, 0);
  assert.equal(settled.characterOpacity, 0);
  assert.equal(settled.brollVisible, false);
  assert.ok(settled.part1SubWords[0].opacity > 0.9);

  const broll = computeScene4Motion(SCENE_4_TIMING.brollHeroFrame);
  assert.equal(broll.brollVisible, true);
  assert.equal(broll.brollWipeProgress, 1);
  assert.equal(broll.talkingBubbleOpacity, 1);
  assert.equal(broll.thoughtBubbleOpacity, 1);
});

test('Scene 5 pops EditoHub logo on chest and branches cleanly into Laptop, Camera & Headphones', () => {
  const pop = computeScene5Motion(SCENE_5_TIMING.logoPopFrame);
  assert.ok(pop.logoOpacity > 0.95);
  assert.equal(pop.nodes.length, 3);
  assert.equal(pop.nodes[0].lineProgress, 0);

  const hero = computeScene5Motion(SCENE_5_TIMING.branchHeroFrame);
  assert.deepEqual(
    hero.nodes.map((n) => n.id),
    ['laptop', 'camera', 'headphones']
  );
  for (const node of hero.nodes) {
    assert.equal(node.lineProgress, 1);
    assert.equal(node.opacity, 1);
    assert.equal(node.scale, 1);
  }
});

test('Scene 6 orbits 4 video cards in 3D and bounces 2 IG DM pop-ups with slow settle', () => {
  const orbitEarly = computeScene6Motion(30);
  const orbitHero = computeScene6Motion(SCENE_6_TIMING.orbitHeroFrame);
  assert.equal(orbitHero.orbitCards.length, 4);
  assert.notEqual(orbitHero.orbitCards[0].x, orbitEarly.orbitCards[0].x);
  assert.equal(orbitHero.ig1Opacity, 0);

  const igBouncePeak = computeScene6Motion(105);
  assert.ok(igBouncePeak.ig1Scale > 1.02);

  const igSettled = computeScene6Motion(SCENE_6_TIMING.igHeroFrame);
  assert.equal(igSettled.ig1Opacity, 1);
  assert.equal(igSettled.ig1Scale, 1);
  assert.equal(igSettled.ig2Opacity, 1);
  assert.equal(igSettled.ig2Scale, 1);
});

test('Scene 7 zooms out from EditoHub root and illuminates tree logos as curved lines connect', () => {
  const zoomed = computeScene7Motion(10);
  assert.ok(zoomed.stageScale > 1.6);
  assert.equal(zoomed.nodes[0].litAmount, 0);

  const mid = computeScene7Motion(SCENE_7_TIMING.midBranchFrame);
  assert.ok(mid.stageScale <= 1.02);
  assert.ok(mid.nodes[0].litAmount > 0.9);
  assert.ok(mid.nodes[5].litAmount === 0);

  const fullLit = computeScene7Motion(SCENE_7_TIMING.treeLitHeroFrame);
  assert.equal(fullLit.nodes.length, 6);
  for (const node of fullLit.nodes) {
    assert.equal(node.lineProgress, 1);
    assert.equal(node.litAmount, 1);
  }
});

test('Scene 8 drags Editing bigger, types Affordable & Professional, arcs ball, and reveals 3D phone', () => {
  const dragStart = computeScene8Motion(12);
  const dragMid = computeScene8Motion(SCENE_8_TIMING.dragScaleFrame);
  assert.ok(dragMid.cursorX > dragStart.cursorX);
  assert.ok(dragMid.cursorY > dragStart.cursorY);
  assert.ok(dragMid.editingScale > dragStart.editingScale);

  const typing = computeScene8Motion(SCENE_8_TIMING.typingHeroFrame);
  assert.equal(typing.isTypingCursor, true);
  assert.ok(typing.typedText.startsWith('Affordable'));
  assert.equal(typing.phoneVisible, false);

  const ball = computeScene8Motion(SCENE_8_TIMING.ballMorphFrame);
  assert.equal(ball.ballVisible, true);
  assert.ok(ball.ballScale > 0.5);

  const phone = computeScene8Motion(SCENE_8_TIMING.phoneHeroFrame);
  assert.equal(phone.phoneVisible, true);
  assert.equal(phone.bgFillProgress, 1);
  assert.equal(phone.phoneOpacity, 1);
  assert.equal(phone.formFillProgress, 1);
});

test('Scene 9 renders EditoHub swoosh reveal, then frosted ₹299 counter pill with bursting coins', () => {
  const brandHero = computeScene9Motion(SCENE_9_TIMING.brandHeroFrame);
  assert.equal(brandHero.brandOpacity, 1);
  assert.equal(brandHero.swooshProgress, 1);
  assert.equal(brandHero.sublineOpacity, 1);
  assert.equal(brandHero.pillVisible, false);

  const midClimb = computeScene9Motion(82);
  assert.equal(midClimb.pillVisible, true);
  assert.ok(midClimb.pillOpacity > 0.9);
  assert.ok(midClimb.priceValue > 180 && midClimb.priceValue < 299);

  const finale = computeScene9Motion(SCENE_9_TIMING.priceHeroFrame);
  assert.equal(finale.brandOpacity, 0);
  assert.equal(finale.pillVisible, true);
  assert.equal(finale.pillOpacity, 1);
  assert.equal(finale.priceValue, 299);
  assert.equal(finale.coinBurstProgress, 1);
  assert.equal(finale.sparkleOpacity, 1);
});

test('Openverse BGM loudness ducks cleanly under speech and swells smoothly at transitions', () => {
  const speechMid = computeBgmVolume(45);
  assert.ok(speechMid >= 0.12 && speechMid <= 0.135);

  const s1ToS2Boundary = computeBgmVolume(113);
  assert.ok(s1ToS2Boundary >= 0.21);

  const s8MorphSwell = computeBgmVolume(1112);
  assert.ok(s8MorphSwell >= 0.22);

  assert.equal(computeVoiceoverGain(0, 113), 0);
  assert.equal(computeVoiceoverGain(40, 113), 1);
  assert.equal(computeVoiceoverGain(113, 113), 0);
});
