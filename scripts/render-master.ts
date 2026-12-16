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
  const outDir = path.resolve("Render's");
  const publicRendersDir = path.resolve('public/renders');
  const publicRenderAltDir = path.resolve("public/Render's");
  const publicAssetsDir = path.resolve('public/assets');
  const outputLocation = path.join(outDir, 'editohub-final-video.mp4');

  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(publicRendersDir, { recursive: true });
  fs.mkdirSync(publicRenderAltDir, { recursive: true });
  fs.mkdirSync(publicAssetsDir, { recursive: true });

  console.log('[Remotion] Bundling entry point...');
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

  console.log('[Remotion] Selecting composition EditoHubFullReel (1080x1920 @ 30fps)...');
  const composition = await selectComposition({
    serveUrl,
    id: 'EditoHubFullReel',
    browserExecutable,
    chromiumOptions: {
      enableMultiProcessOnLinux: true,
    },
  });

  console.log(
    `[Remotion] Rendering ${composition.id}: ${composition.width}x${composition.height} @ ${composition.fps}fps (${composition.durationInFrames} frames = ${(composition.durationInFrames / composition.fps).toFixed(2)}s)`
  );

  const concurrency = Math.max(2, Math.min(os.cpus().length, 4));
  let lastLoggedBucket = -1;

  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    pixelFormat: 'yuv420p',
    videoBitrate: '7200k',
    x264Preset: 'veryfast',
    audioCodec: 'aac',
    audioBitrate: '192k',
    imageFormat: 'jpeg',
    jpegQuality: 90,
    concurrency,
    // Bound OffthreadVideo frame cache per worker to prevent 4GB container OOM
    offthreadVideoCacheSizeInBytes: 150 * 1024 * 1024,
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

  // Expose the exact Remotion-rendered file across public/ paths with zero extra pass or disk duplication
  for (const target of [
    path.join(publicRendersDir, 'editohub-final-video.mp4'),
    path.join(publicRenderAltDir, 'editohub-final-video.mp4'),
    path.join(publicAssetsDir, 'editohub-final-video.mp4'),
  ]) {
    if (fs.existsSync(target)) fs.unlinkSync(target);
    fs.linkSync(outputLocation, target);
  }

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
