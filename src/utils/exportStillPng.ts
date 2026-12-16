import {
  DOLLAR_PNG_SRC,
  GALAXY_BG_SRC,
  REEL_THUMBS,
  SCENE1_PHASE2_BG,
  SCENE1_STILL_BG,
  SCENE3_AROLL_BG,
  SCENE4_AROLL_BG,
  SCENE5_AROLL_BG,
  SCENE6_AROLL_BG,
  SCENE8_AROLL_BG,
  SCENE9_AROLL_BG,
  SCENE_1_TIMING,
  Scene1Params,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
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
} from '../remotion/motionMath';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function triggerDownload(canvas: HTMLCanvasElement, filename: string) {
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Exports a crisp 1080x1920 PNG still image for Scenes 1, 2, 3, or 4 at the active frame.
 */
export async function exportSceneStillPng(
  sceneIndex: number,
  frame: number,
  params: Scene1Params
): Promise<void> {
  if (sceneIndex === 1) {
    return exportScene1StillPng(frame, params);
  }
  if (sceneIndex === 2) {
    return exportScene2StillPng(frame);
  }
  if (sceneIndex === 3) {
    return exportScene3StillPng(frame);
  }
  if (sceneIndex === 4) {
    return exportScene4StillPng(frame);
  }
  if (sceneIndex === 5) {
    return exportScene5StillPng(frame);
  }
  if (sceneIndex === 6) {
    return exportScene6StillPng(frame);
  }
  if (sceneIndex === 7) {
    return exportScene7StillPng(frame);
  }
  if (sceneIndex === 8) {
    return exportScene8StillPng(frame);
  }
  if (sceneIndex === 9) {
    return exportScene9StillPng(frame);
  }
}

export async function exportScene1StillPng(
  frame: number,
  params: Scene1Params
): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isPhase2 = frame >= SCENE_1_TIMING.phase2StartFrame;
  const cam = computeCameraMotion(frame, params);

  const [bgImg, dollarImg, ...thumbs] = await Promise.all([
    loadImage(isPhase2 ? SCENE1_PHASE2_BG : SCENE1_STILL_BG),
    loadImage(DOLLAR_PNG_SRC),
    ...REEL_THUMBS.map((src) => loadImage(src)),
  ]);

  // 1. Background speaker frame
  ctx.save();
  ctx.filter = 'brightness(1.07) contrast(1.06) saturate(1.06)';
  ctx.translate(VIDEO_WIDTH / 2, VIDEO_HEIGHT / 2);
  ctx.scale(cam.scale, cam.scale);
  ctx.translate(0, (cam.offsetYPercent / 100) * VIDEO_HEIGHT);
  ctx.drawImage(bgImg, -VIDEO_WIDTH / 2, -VIDEO_HEIGHT / 2, VIDEO_WIDTH, VIDEO_HEIGHT);
  ctx.restore();

  // 2. Studio lighting gradient + Phase 2 wash
  const baseGrad = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
  baseGrad.addColorStop(0, 'rgba(255,255,255,0.20)');
  baseGrad.addColorStop(0.26, 'rgba(255,255,255,0.04)');
  baseGrad.addColorStop(0.6, 'rgba(0,0,0,0)');
  baseGrad.addColorStop(1, 'rgba(0,0,0,0.40)');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

  if (cam.phase2WashOpacity > 0.01) {
    ctx.save();
    ctx.globalAlpha = cam.phase2WashOpacity;
    const washGrad = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
    washGrad.addColorStop(0, 'rgba(246,246,245,0.97)');
    washGrad.addColorStop(0.37, 'rgba(246,246,245,0.94)');
    washGrad.addColorStop(0.47, 'rgba(246,246,245,0.48)');
    washGrad.addColorStop(0.53, 'rgba(246,246,245,0)');
    ctx.fillStyle = washGrad;
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
    ctx.restore();
  }

  // 3. Phase 1 Layer ("Sirf" + Glass Pill + Attached pngegg.png 3D Gold $)
  const sirf = computeSirfTransform(frame);
  const pill = computePillTransform(frame);
  const dollar = computeDollarOvershoot(
    frame,
    params.dollarSpreadPx,
    params.dollarOvershootPercent
  );
  const price = computePillPrice(frame);

  const lockupTopPx = (params.lockupTopPercent / 100) * VIDEO_HEIGHT;
  const sirfCenterY = lockupTopPx + params.sirfFontSize * 0.46;

  if (sirf.opacity > 0.01) {
    ctx.save();
    ctx.globalAlpha = sirf.opacity;
    ctx.translate(VIDEO_WIDTH / 2, sirfCenterY + sirf.translateY);
    ctx.scale(sirf.scale, sirf.scale);
    ctx.font = `800 ${params.sirfFontSize}px "Outfit", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(135, 0, 0, 0.34)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 14;
    const textGrad = ctx.createLinearGradient(
      0,
      -params.sirfFontSize / 2,
      0,
      params.sirfFontSize / 2
    );
    textGrad.addColorStop(0, '#FF3333');
    textGrad.addColorStop(0.5, '#DF0505');
    textGrad.addColorStop(1, '#9E0000');
    ctx.fillStyle = textGrad;
    ctx.fillText('Sirf', 0, 0);
    ctx.restore();
  }

  const pillCenterY = lockupTopPx + params.sirfFontSize * 0.92 - 2 + 82;

  if (dollar.opacity > 0.01) {
    // Left 3D Gold $
    ctx.save();
    ctx.globalAlpha = dollar.opacity;
    ctx.translate(
      VIDEO_WIDTH / 2 - dollar.distancePx,
      pillCenterY - 6 + dollar.floatY
    );
    ctx.rotate(((-15 - dollar.rotationDeltaDeg) * Math.PI) / 180);
    ctx.scale(dollar.scale * params.pillScale, dollar.scale * params.pillScale);
    ctx.shadowColor = 'rgba(15, 10, 0, 0.34)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 12;
    ctx.drawImage(dollarImg, -74, -96, 148, 192);
    ctx.restore();

    // Right 3D Gold $
    ctx.save();
    ctx.globalAlpha = dollar.opacity;
    ctx.translate(
      VIDEO_WIDTH / 2 + dollar.distancePx,
      pillCenterY - 4 - dollar.floatY
    );
    ctx.rotate(((15 + dollar.rotationDeltaDeg) * Math.PI) / 180);
    ctx.scale(dollar.scale * params.pillScale, dollar.scale * params.pillScale);
    ctx.shadowColor = 'rgba(15, 10, 0, 0.34)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 12;
    ctx.drawImage(dollarImg, -74, -96, 148, 192);
    ctx.restore();
  }

  if (pill.opacity > 0.01) {
    ctx.save();
    ctx.globalAlpha = pill.opacity;
    ctx.translate(VIDEO_WIDTH / 2, pillCenterY + pill.translateY);
    ctx.scale(pill.scale * params.pillScale, pill.scale * params.pillScale);

    const pillW = 486;
    const pillH = 128;
    const rx = -pillW / 2;
    const ry = -pillH / 2;

    ctx.shadowColor = 'rgba(12, 12, 16, 0.28)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 20;

    drawRoundedRect(ctx, rx, ry, pillW, pillH, pillH / 2);
    const glassGrad = ctx.createLinearGradient(0, ry, 0, ry + pillH);
    glassGrad.addColorStop(
      0,
      `rgba(255, 255, 255, ${Math.min(0.9, params.glassOpacity + 0.16)})`
    );
    glassGrad.addColorStop(1, `rgba(240, 242, 246, ${params.glassOpacity})`);
    ctx.fillStyle = glassGrad;
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.stroke();

    ctx.textBaseline = 'middle';
    ctx.font = '600 64px "Plus Jakarta Sans", "Outfit", sans-serif';
    const rupeesW = ctx.measureText('rupees').width;
    ctx.font = '800 84px "Outfit", "Plus Jakarta Sans", sans-serif';
    const priceText = String(price);
    const priceW = ctx.measureText(priceText).width;
    const startX = -(rupeesW + 16 + priceW) / 2;

    ctx.textAlign = 'left';
    ctx.font = '600 64px "Plus Jakarta Sans", "Outfit", sans-serif';
    ctx.fillStyle = '#111111';
    ctx.fillText('rupees', startX, 4);

    ctx.font = '800 84px "Outfit", "Plus Jakarta Sans", sans-serif';
    const priceGrad = ctx.createLinearGradient(0, -40, 0, 40);
    priceGrad.addColorStop(0, '#FF2A2A');
    priceGrad.addColorStop(0.54, '#D90404');
    priceGrad.addColorStop(1, '#9E0000');
    ctx.fillStyle = priceGrad;
    ctx.fillText(priceText, startX + rupeesW + 16, 2);
    ctx.restore();
  }

  // 4. Phase 2 Layer (Phone-proportioned tilted glass frames + tightened near-head text)
  const phase2 = computePhase2Showcase(frame);
  if (phase2.visible) {
    // Back left phone frame
    ctx.save();
    ctx.globalAlpha = phase2.backCardOpacity;
    ctx.translate(326, 430 + phase2.backCardTranslateY);
    ctx.rotate((phase2.backCardRotateDeg * Math.PI) / 180);
    ctx.scale(phase2.backCardScale, phase2.backCardScale);
    ctx.shadowColor = 'rgba(15,15,20,0.28)';
    ctx.shadowBlur = 50;
    ctx.shadowOffsetY = 24;
    drawRoundedRect(ctx, -148, -266, 296, 532, 44);
    ctx.fillStyle = '#F6F6F5';
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 10;
    ctx.strokeStyle = 'rgba(90,94,102,0.68)';
    ctx.stroke();

    ctx.fillStyle = '#19191B';
    ctx.font = '800 24px "Outfit", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FIRST EDIT', 0, -214);

    ctx.save();
    drawRoundedRect(ctx, -124, -182, 248, 392, 26);
    ctx.clip();
    ctx.drawImage(thumbs[0], -124, -182, 248, 392);
    ctx.restore();
    ctx.restore();

    // Front right tall phone frame
    ctx.save();
    ctx.globalAlpha = phase2.frontCardOpacity;
    ctx.translate(626, 412 + phase2.frontCardTranslateY);
    ctx.rotate((phase2.frontCardRotateDeg * Math.PI) / 180);
    ctx.scale(phase2.frontCardScale, phase2.frontCardScale);
    ctx.shadowColor = 'rgba(10,10,14,0.34)';
    ctx.shadowBlur = 64;
    ctx.shadowOffsetY = 30;
    drawRoundedRect(ctx, -178, -324, 356, 648, 50);
    ctx.fillStyle = '#FAFAFA';
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 11;
    ctx.strokeStyle = 'rgba(82,86,94,0.72)';
    ctx.stroke();

    ctx.save();
    drawRoundedRect(ctx, -172, -318, 344, 636, 44);
    ctx.clip();
    const cardImgs = [thumbs[1], thumbs[2], thumbs[3], thumbs[0]];
    let curY = -270 + phase2.reelScrollY;
    cardImgs.forEach((img, idx) => {
      const w = idx === 1 ? 234 : 212;
      const h = idx === 1 ? 314 : 268;
      ctx.save();
      drawRoundedRect(ctx, -w / 2, curY, w, h, 26);
      ctx.clip();
      ctx.drawImage(img, -w / 2, curY, w, h);
      ctx.restore();
      curY += h + 24;
    });
    ctx.restore();
    ctx.restore();

    // Near-head 3-tier headline
    ctx.save();
    ctx.globalAlpha = phase2.titleOpacity;
    ctx.translate(VIDEO_WIDTH / 2, 922 + phase2.titleTranslateY);
    ctx.scale(phase2.titleScale, phase2.titleScale);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 110px "Outfit", sans-serif';
    ctx.shadowColor = 'rgba(140, 0, 0, 0.30)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 12;
    const hGrad = ctx.createLinearGradient(0, -55, 0, 55);
    hGrad.addColorStop(0, '#FF2D2D');
    hGrad.addColorStop(0.52, '#DF0505');
    hGrad.addColorStop(1, '#A20000');
    ctx.fillStyle = hGrad;
    ctx.fillText('video editing', 0, 0);

    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#111111';
    ctx.font = '600 34px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('mein professional', -300, -60);

    ctx.font = '600 38px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('chahiye?', 304, 62);
    ctx.restore();
  }

  triggerDownload(canvas, `scene-1-storyboard-still-f${frame}.png`);
}

async function exportScene2StillPng(frame: number): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const m = computeScene2Motion(frame);
  const galaxy = await loadImage(GALAXY_BG_SRC);

  ctx.save();
  if (m.backdropBlurPx > 0.2) {
    ctx.filter = `blur(${m.backdropBlurPx.toFixed(1)}px) brightness(0.95) contrast(1.12)`;
  }
  ctx.translate(VIDEO_WIDTH / 2, VIDEO_HEIGHT / 2);
  ctx.scale(m.galaxyScale, m.galaxyScale);
  ctx.rotate((m.galaxyRotateDeg * Math.PI) / 180);
  ctx.drawImage(galaxy, -VIDEO_WIDTH / 2, -VIDEO_HEIGHT / 2, VIDEO_WIDTH, VIDEO_HEIGHT);
  ctx.restore();

  // Central EditoHub Disc
  ctx.save();
  ctx.globalAlpha = m.hubOpacity;
  ctx.translate(VIDEO_WIDTH / 2, VIDEO_HEIGHT / 2 + m.hubFloatY);
  ctx.scale(m.hubScale, m.hubScale);
  ctx.shadowColor = 'rgba(223, 5, 5, 0.45)';
  ctx.shadowBlur = 72;
  ctx.beginPath();
  ctx.arc(0, 0, 245, 0, Math.PI * 2);
  ctx.fillStyle = '#F4F5F8';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.stroke();

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#18181B';
  ctx.font = '900 72px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EDITO', 0, -24);
  ctx.fillStyle = '#DF0505';
  ctx.fillText('HUB', 0, 42);
  ctx.restore();

  if (m.priceRevealOpacity > 0.05) {
    ctx.save();
    ctx.globalAlpha = m.priceRevealOpacity;
    ctx.translate(VIDEO_WIDTH / 2, VIDEO_HEIGHT / 2 + m.priceRevealY);
    ctx.scale(m.priceRevealScale, m.priceRevealScale);
    drawRoundedRect(ctx, -340, -180, 680, 360, 48);
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    ctx.fill();
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.font = '600 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('starting just', 0, -104);
    ctx.fillStyle = '#DF0505';
    ctx.font = '900 180px "Outfit", sans-serif';
    ctx.fillText(`₹${m.priceValue}`, 0, 46);
    ctx.fillStyle = '#111111';
    ctx.font = '600 42px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('se · EditoHub', 0, 134);
    ctx.restore();
  }

  triggerDownload(canvas, `scene-2-storyboard-still-f${frame}.png`);
}

async function exportScene3StillPng(frame: number): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const m = computeScene3Motion(frame);
  const bg = await loadImage(SCENE3_AROLL_BG);

  ctx.save();
  ctx.translate(VIDEO_WIDTH / 2, VIDEO_HEIGHT / 2);
  ctx.scale(m.cameraScale, m.cameraScale);
  ctx.translate(0, (m.cameraOffsetYPercent / 100) * VIDEO_HEIGHT);
  ctx.drawImage(bg, -VIDEO_WIDTH / 2, -VIDEO_HEIGHT / 2, VIDEO_WIDTH, VIDEO_HEIGHT);
  ctx.restore();

  const vig = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
  vig.addColorStop(0.4, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(6,6,10,0.82)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

  ctx.save();
  ctx.translate(VIDEO_WIDTH / 2, 1180 + m.heroFloatY);
  ctx.scale(m.heroScale, m.heroScale);
  ctx.font = 'italic 900 154px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = 32;
  ctx.fillStyle = '#EF1616';
  ctx.fillText('Freelancers', 0, 0);

  ctx.font = '600 64px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(
    m.wordTransforms
      .filter((w) => w.opacity > 0.2)
      .map((w) => w.word)
      .join(' '),
    95,
    108
  );
  ctx.restore();

  triggerDownload(canvas, `scene-3-storyboard-still-f${frame}.png`);
}

async function exportScene4StillPng(frame: number): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const m = computeScene4Motion(frame);
  if (!m.brollVisible) {
    const bg = await loadImage(SCENE4_AROLL_BG);
    ctx.save();
    ctx.translate(VIDEO_WIDTH / 2, VIDEO_HEIGHT / 2);
    ctx.scale(m.cameraScale, m.cameraScale);
    ctx.translate(0, (m.cameraOffsetYPercent / 100) * VIDEO_HEIGHT);
    ctx.drawImage(bg, -VIDEO_WIDTH / 2, -VIDEO_HEIGHT / 2, VIDEO_WIDTH, VIDEO_HEIGHT);
    ctx.restore();

    ctx.save();
    ctx.translate(VIDEO_WIDTH / 2 + m.qualityTranslateX, 1180);
    ctx.font = 'italic 900 176px "Outfit", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.85)';
    ctx.shadowBlur = 32;
    ctx.fillStyle = '#EF1616';
    ctx.fillText('Quality', 0, 0);
    ctx.font = '600 58px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(
      m.part1SubWords
        .filter((w) => w.opacity > 0.2)
        .map((w) => w.word)
        .join(' '),
      70,
      118
    );
    ctx.restore();
  } else {
    ctx.fillStyle = '#F4F3F1';
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#111111';
    ctx.font = '600 38px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('aur agencies bohot', VIDEO_WIDTH / 2, 180);
    ctx.fillStyle = '#DF0505';
    ctx.font = '900 122px "Outfit", sans-serif';
    ctx.fillText('expensive', VIDEO_WIDTH / 2, 285);
    ctx.fillStyle = '#111111';
    ctx.font = '700 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Agency Quote: 2000rs for editing', VIDEO_WIDTH / 2, 860);
  }

  triggerDownload(canvas, `scene-4-storyboard-still-f${frame}.png`);
}

async function exportScene5StillPng(frame: number): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const m = computeScene5Motion(frame);
  const bg = await loadImage(SCENE5_AROLL_BG);

  ctx.save();
  ctx.translate(VIDEO_WIDTH / 2, VIDEO_HEIGHT / 2);
  ctx.scale(m.cameraScale, m.cameraScale);
  ctx.translate(0, (m.cameraOffsetYPercent / 100) * VIDEO_HEIGHT);
  ctx.drawImage(bg, -VIDEO_WIDTH / 2, -VIDEO_HEIGHT / 2, VIDEO_WIDTH, VIDEO_HEIGHT);
  ctx.restore();

  const vig = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
  vig.addColorStop(0.4, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(6,6,10,0.88)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

  ctx.save();
  ctx.globalAlpha = m.logoOpacity;
  ctx.translate(VIDEO_WIDTH / 2, 1130 + m.logoFloatY);
  ctx.scale(m.logoScale, m.logoScale);
  drawRoundedRect(ctx, -185, -84, 370, 168, 42);
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.fill();
  ctx.fillStyle = '#18181B';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 54px "Outfit", sans-serif';
  ctx.fillText('EDITO HUB', 0, 0);
  ctx.restore();

  const positions = [
    { x: 215, y: 1475, label: 'Laptop' },
    { x: 540, y: 1525, label: 'Camera' },
    { x: 865, y: 1475, label: 'Headphones' },
  ];
  m.nodes.forEach((node, idx) => {
    const p = positions[idx];
    if (!p || node.opacity <= 0.05) return;
    ctx.save();
    ctx.globalAlpha = node.opacity;
    ctx.translate(p.x, p.y + node.floatY);
    ctx.scale(node.scale, node.scale);
    drawRoundedRect(ctx, -118, -76, 236, 152, 30);
    ctx.fillStyle = 'rgba(18,20,28,0.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(p.label, 0, 0);
    ctx.restore();
  });

  triggerDownload(canvas, `scene-5-storyboard-still-f${frame}.png`);
}

async function exportScene6StillPng(frame: number): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const m = computeScene6Motion(frame);
  const [bg, ...thumbs] = await Promise.all([
    loadImage(SCENE6_AROLL_BG),
    ...REEL_THUMBS.map((src) => loadImage(src)),
  ]);

  ctx.save();
  ctx.translate(VIDEO_WIDTH / 2, VIDEO_HEIGHT / 2);
  ctx.scale(m.cameraScale, m.cameraScale);
  ctx.translate(0, (m.cameraOffsetYPercent / 100) * VIDEO_HEIGHT);
  ctx.drawImage(bg, -VIDEO_WIDTH / 2, -VIDEO_HEIGHT / 2, VIDEO_WIDTH, VIDEO_HEIGHT);
  ctx.restore();

  m.orbitCards.forEach((card, idx) => {
    ctx.save();
    ctx.globalAlpha = card.opacity;
    ctx.translate(VIDEO_WIDTH / 2 + card.x, 415 + card.y);
    ctx.scale(card.scale, card.scale);
    drawRoundedRect(ctx, -116, -182, 232, 364, 28);
    ctx.clip();
    ctx.drawImage(thumbs[idx % thumbs.length], -116, -182, 232, 364);
    ctx.restore();
  });

  const drawIg = (msg: string, topY: number, opacity: number, scale: number) => {
    if (opacity <= 0.05) return;
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(VIDEO_WIDTH / 2, topY);
    ctx.scale(scale, scale);
    drawRoundedRect(ctx, -350, -64, 700, 128, 32);
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    ctx.fill();
    ctx.fillStyle = '#111111';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 42px "Outfit", sans-serif';
    ctx.fillText(msg, 0, 8);
    ctx.restore();
  };
  drawIg('fast delivery', 1295, m.ig1Opacity, m.ig1Scale);
  drawIg('proper project management', 1478, m.ig2Opacity, m.ig2Scale);

  triggerDownload(canvas, `scene-6-storyboard-still-f${frame}.png`);
}

async function exportScene7StillPng(frame: number): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const m = computeScene7Motion(frame);
  ctx.fillStyle = '#0A0B0F';
  ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 72px "Outfit", sans-serif';
  ctx.fillText('EDITOHUB GROWTH TREE', VIDEO_WIDTH / 2, 320);

  ctx.fillStyle = '#DF0505';
  ctx.font = '900 84px "Outfit", sans-serif';
  ctx.fillText('grow kar rahe hain', VIDEO_WIDTH / 2, 1690);

  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.font = '600 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `${m.nodes.filter((n) => n.litAmount > 0.5).length} / ${m.nodes.length} nodes illuminated`,
    VIDEO_WIDTH / 2,
    980
  );

  triggerDownload(canvas, `scene-7-storyboard-still-f${frame}.png`);
}

async function exportScene8StillPng(frame: number): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const m = computeScene8Motion(frame);
  if (!m.phoneVisible) {
    const bg = await loadImage(SCENE8_AROLL_BG);
    ctx.save();
    ctx.translate(VIDEO_WIDTH / 2, VIDEO_HEIGHT / 2);
    ctx.scale(m.cameraScale, m.cameraScale);
    ctx.translate(0, -0.085 * VIDEO_HEIGHT);
    ctx.drawImage(bg, -VIDEO_WIDTH / 2, -VIDEO_HEIGHT / 2, VIDEO_WIDTH, VIDEO_HEIGHT);
    ctx.restore();

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 64px "Outfit", sans-serif';
    ctx.fillText(m.typedText || 'Editing', VIDEO_WIDTH / 2, 1165);
  } else {
    ctx.fillStyle = '#F7F5F2';
    ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);
    ctx.beginPath();
    ctx.arc(VIDEO_WIDTH / 2, VIDEO_HEIGHT * 0.44, 380, 0, Math.PI * 2);
    ctx.fillStyle = '#DF0505';
    ctx.fill();

    drawRoundedRect(ctx, VIDEO_WIDTH / 2 - 245, 340, 490, 980, 62);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 16;
    ctx.stroke();

    ctx.fillStyle = '#DF0505';
    ctx.textAlign = 'center';
    ctx.font = '900 42px "Outfit", sans-serif';
    ctx.fillText('APPLICATION FORM', VIDEO_WIDTH / 2, 540);

    ctx.fillStyle = '#111111';
    ctx.font = '800 72px "Outfit", sans-serif';
    ctx.fillText('toh abhi apply karo', VIDEO_WIDTH / 2, 1740);
  }

  triggerDownload(canvas, `scene-8-storyboard-still-f${frame}.png`);
}

async function exportScene9StillPng(frame: number): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = VIDEO_WIDTH;
  canvas.height = VIDEO_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const m = computeScene9Motion(frame);
  const bg = await loadImage(SCENE9_AROLL_BG);

  ctx.save();
  ctx.translate(VIDEO_WIDTH / 2, VIDEO_HEIGHT / 2);
  ctx.scale(m.cameraScale, m.cameraScale);
  ctx.translate(0, (m.cameraOffsetYPercent / 100) * VIDEO_HEIGHT);
  ctx.drawImage(bg, -VIDEO_WIDTH / 2, -VIDEO_HEIGHT / 2, VIDEO_WIDTH, VIDEO_HEIGHT);
  ctx.restore();

  const vig = ctx.createLinearGradient(0, 0, 0, VIDEO_HEIGHT);
  vig.addColorStop(0.4, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(6,6,10,0.84)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, VIDEO_WIDTH, VIDEO_HEIGHT);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (!m.pillVisible) {
    ctx.fillStyle = '#EF1616';
    ctx.font = 'italic 900 184px "Outfit", sans-serif';
    ctx.fillText('EditoHub', VIDEO_WIDTH / 2, 1130);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 58px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Professional editing...', VIDEO_WIDTH / 2 + 100, 1250);
  } else {
    drawRoundedRect(ctx, VIDEO_WIDTH / 2 - 335, 990, 670, 224, 112);
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.fill();
    ctx.fillStyle = '#DF0505';
    ctx.font = '900 152px "Outfit", sans-serif';
    ctx.fillText(`₹${m.priceValue}`, VIDEO_WIDTH / 2, 1122);
  }

  triggerDownload(canvas, `scene-9-storyboard-still-f${frame}.png`);
}
