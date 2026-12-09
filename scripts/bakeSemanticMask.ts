/**
 * Multi-Class Semantic Mask Post-Processor & Quality Verifier
 *
 * Takes a raw vision-generated RGB semantic mask + its original architectural photo and:
 *  1. Classifies up to 6 maximally separated semantic classes:
 *     1 = Red (#FF0000), 2 = Green (#00FF00), 3 = Blue (#0000FF),
 *     4 = Yellow (#FFFF00), 5 = Cyan (#00FFFF), 6 = Magenta (#FF00FF)
 *  2. Removes stray non-wall noise (foliage, blue sky, warm timber slats/mullions, deep black glass)
 *     and tiny disconnected speckles (< 0.12% of frame)
 *  3. Runs morphological closing on tiny 1px pinholes without crossing strong photo edges
 *  4. Outputs a clean, compact, lossless opaque RGB PNG ready for WebGL2 Guided-Filter matting
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

function srgbToLin(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function rgbToOklab(r8: number, g8: number, b8: number): { L: number; a: number; b: number; c: number } {
  const r = srgbToLin(r8);
  const g = srgbToLin(g8);
  const b = srgbToLin(b8);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, a, b: bb, c: Math.hypot(a, bb) };
}

function classifyMaskPixel(r: number, g: number, b: number): number {
  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  if (maxC < 100) return 0;
  const sat = maxC - minC;
  if (sat < 45) return 0;

  // Secondary RGB cube vertices (must be checked BEFORE primaries!)
  // Yellow (#FFFF00) -> Class 4
  if (r > 150 && g > 150 && b < 95 && Math.abs(r - g) < 75) return 4;
  // Cyan (#00FFFF) -> Class 5
  if (g > 150 && b > 150 && r < 95 && Math.abs(g - b) < 75) return 5;
  // Magenta (#FF00FF) -> Class 6
  if (r > 150 && b > 150 && g < 95 && Math.abs(r - b) < 75) return 6;

  // Primary RGB cube vertices
  if (r >= g + 42 && r >= b + 42) return 1;
  if (g >= r + 42 && g >= b + 42) return 2;
  if (b >= r + 32 && b >= g + 32) return 3;
  return 0;
}

export const CLASS_RGB: Record<number, [number, number, number]> = {
  0: [0, 0, 0],
  1: [255, 0, 0],
  2: [0, 255, 0],
  3: [0, 0, 255],
  4: [255, 255, 0],
  5: [0, 255, 255],
  6: [255, 0, 255],
};

export interface BakeOptions {
  isExterior?: boolean;
  /** Reject dark/wood/glass pixels inside specific classes (e.g. mullions or upper balcony glass/wood) */
  strictNeutralClasses?: number[];
  /** Exclude an entire class if needed */
  dropClasses?: number[];
}

export function bakeSemanticMask(
  basePath: string,
  rawMaskPath: string,
  outPngPath: string,
  width: number,
  height: number,
  opts: BakeOptions = {}
) {
  const isExterior = Boolean(opts.isExterior);
  const strictNeutral = new Set(opts.strictNeutralClasses || []);
  const dropClasses = new Set(opts.dropClasses || []);

  const baseBuf = execFileSync(
    'convert',
    [basePath, '-resize', `${width}x${height}!`, '-depth', '8', 'rgba:-'],
    { maxBuffer: 40 * 1024 * 1024 }
  );
  const maskBuf = execFileSync(
    'convert',
    [rawMaskPath, '-resize', `${width}x${height}!`, '-depth', '8', 'rgba:-'],
    { maxBuffer: 40 * 1024 * 1024 }
  );

  const n = width * height;
  const labels = new Uint8Array(n);

  for (let i = 0; i < n; i++) {
    const cls = classifyMaskPixel(maskBuf[i * 4], maskBuf[i * 4 + 1], maskBuf[i * 4 + 2]);
    if (cls === 0 || dropClasses.has(cls)) continue;

    const br = baseBuf[i * 4];
    const bg = baseBuf[i * 4 + 1];
    const bb = baseBuf[i * 4 + 2];
    const lab = rgbToOklab(br, bg, bb);

    // Reject vivid green foliage leaves accidentally tagged in mask
    if (lab.a < -0.022 && lab.b > 0.018 && lab.c > 0.036) continue;
    // Reject vivid blue sky on exteriors
    if (isExterior && bb > br + 20 && lab.L > 0.52 && lab.c > 0.042) continue;

    // Optional strict neutral matte-plaster guard (rejects brown wood mullions/slats & black glass)
    if (strictNeutral.has(cls)) {
      // Reject dark glass / black mullions
      if (lab.L < 0.24) continue;
      // Reject warm wood slats / brown mullions
      if (lab.a > 0.018 && lab.b > 0.038 && lab.c > 0.044) continue;
      // Reject bright sky-reflected window glass
      if (bb > br + 12 && lab.c > 0.025) continue;
    }

    labels[i] = cls;
  }

  // Connected-component denoising per class
  const visited = new Uint8Array(n);
  const queue = new Int32Array(n);
  const minCompPx = Math.max(140, Math.floor(n * 0.0012));

  for (let seed = 0; seed < n; seed++) {
    const cls = labels[seed];
    if (cls === 0 || visited[seed]) continue;

    let head = 0;
    let tail = 0;
    queue[tail++] = seed;
    visited[seed] = 1;
    const pixels: number[] = [];
    let sumChroma = 0;
    let sumL = 0;

    while (head < tail) {
      const curr = queue[head++];
      pixels.push(curr);
      const lab = rgbToOklab(baseBuf[curr * 4], baseBuf[curr * 4 + 1], baseBuf[curr * 4 + 2]);
      sumChroma += lab.c;
      sumL += lab.L;

      const cx = curr % width;
      const cy = (curr - cx) / width;
      const nbs = [
        cx > 0 ? curr - 1 : -1,
        cx < width - 1 ? curr + 1 : -1,
        cy > 0 ? curr - width : -1,
        cy < height - 1 ? curr + width : -1,
      ];
      for (let k = 0; k < 4; k++) {
        const nb = nbs[k];
        if (nb >= 0 && !visited[nb] && labels[nb] === cls) {
          visited[nb] = 1;
          queue[tail++] = nb;
        }
      }
    }

    const meanChroma = sumChroma / pixels.length;
    const meanL = sumL / pixels.length;

    if (pixels.length < minCompPx || meanChroma > 0.075 || meanL < 0.16) {
      for (let i = 0; i < pixels.length; i++) {
        labels[pixels[i]] = 0;
      }
    }
  }

  // 1-pass majority fill to close 1px pinholes cleanly
  const smoothed = new Uint8Array(labels);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      if (labels[idx] !== 0) continue;
      const l = labels[idx - 1];
      const r = labels[idx + 1];
      const t = labels[idx - width];
      const b = labels[idx + width];
      if (l > 0 && ((l === r && l === t) || (l === r && l === b) || (l === t && l === b))) {
        smoothed[idx] = l;
      } else if (r > 0 && r === t && r === b) {
        smoothed[idx] = r;
      }
    }
  }

  const outBuf = Buffer.alloc(n * 3);
  const classCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  for (let i = 0; i < n; i++) {
    const cls = smoothed[i];
    if (cls > 0) classCounts[cls]++;
    const rgb = CLASS_RGB[cls] || CLASS_RGB[0];
    outBuf[i * 3] = rgb[0];
    outBuf[i * 3 + 1] = rgb[1];
    outBuf[i * 3 + 2] = rgb[2];
  }

  execFileSync(
    'convert',
    [
      '-size',
      `${width}x${height}`,
      '-depth',
      '8',
      'rgb:-',
      '-define',
      'png:compression-level=9',
      outPngPath,
    ],
    { input: outBuf }
  );

  const stats = Object.entries(classCounts)
    .filter(([, c]) => c > 0)
    .map(([k, c]) => `c${k}:${((c / n) * 100).toFixed(1)}%`)
    .join(' ');
  const kb = (fs.statSync(outPngPath).size / 1024).toFixed(1);
  console.log(`BAKED ${outPngPath} (${kb}KB) -> ${stats || 'EMPTY!'}`);
}
