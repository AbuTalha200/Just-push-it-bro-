import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

const BROWSER_EXECUTABLE =
  '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell';

async function main() {
  const startMs = Date.now();
  const entryPoint = path.resolve('src/remotion/index.ts');
  const publicDir = path.resolve('public');
  const outDir = path.resolve('public/renders');
  const outputLocation = path.join(outDir, 'editohub-master-60fps.mp4');

  fs.mkdirSync(outDir, { recursive: true });

  console.log('[Remotion] Bundling entry point:', entryPoint);
  const serveUrl = await bundle({
    entryPoint,
    publicDir: null,
  });

  // Expose public/assets at bundle root (/assets/...) instantaneously via symlink
  const bundleAssetsLink = path.join(serveUrl, 'assets');
  if (!fs.existsSync(bundleAssetsLink)) {
    fs.symlinkSync(path.join(publicDir, 'assets'), bundleAssetsLink);
  }

  const browserExecutable = fs.existsSync(BROWSER_EXECUTABLE)
    ? BROWSER_EXECUTABLE
    : undefined;

  console.log('[Remotion] Selecting composition EditoHubFullReel60...');
  const composition = await selectComposition({
    serveUrl,
    id: 'EditoHubFullReel60',
    browserExecutable,
    chromiumOptions: {
      enableMultiProcessOnLinux: true,
    },
  });

  console.log(
    `[Remotion] Rendering ${composition.id}: ${composition.width}x${composition.height} @ ${composition.fps}fps (${composition.durationInFrames} frames = ${(composition.durationInFrames / composition.fps).toFixed(2)}s)`
  );

  const concurrency = Math.max(2, Math.min(os.cpus().length, 6));
  let lastLoggedBucket = -1;

  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    pixelFormat: 'yuv420p',
    crf: 18,
    x264Preset: 'veryfast',
    audioCodec: 'aac',
    audioBitrate: '192k',
    imageFormat: 'jpeg',
    jpegQuality: 92,
    concurrency,
    outputLocation,
    browserExecutable,
    chromiumOptions: {
      enableMultiProcessOnLinux: true,
    },
    onProgress: ({ progress, renderedFrames, encodedFrames }) => {
      const pct = Math.floor(progress * 100);
      const bucket = Math.floor(pct / 10);
      if (bucket > lastLoggedBucket) {
        lastLoggedBucket = bucket;
        const elapsedSec = ((Date.now() - startMs) / 1000).toFixed(1);
        console.log(
          `[Remotion] ${pct}% | rendered=${renderedFrames}/${composition.durationInFrames} encoded=${encodedFrames} | ${elapsedSec}s`
        );
      }
    },
  });

  const stats = fs.statSync(outputLocation);
  const totalSec = ((Date.now() - startMs) / 1000).toFixed(1);
  console.log(
    `[Remotion] DONE! Output: ${outputLocation} (${(stats.size / (1024 * 1024)).toFixed(2)} MB) in ${totalSec}s`
  );
}

main().catch((err) => {
  console.error('[Remotion] Render failed:', err);
  process.exit(1);
});
