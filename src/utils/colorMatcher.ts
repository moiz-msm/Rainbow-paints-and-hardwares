/**
 * Perceptual Cross-Brand Paint Colour Matching & Photo Sampling Engine
 * Uses Oklab pre-filtering + exact CIEDE2000 (Delta-E 2000) perceptual distance
 * across Asian Paints, Berger Paints, MRF Paints, and RAL Classic shade decks.
 */

import { COLOR_BRAND_META, type Shade } from '../services/shadeService';
import { deltaE2000, getShadeMetrics, hexToRgbTuple } from '../lib/visualizer/colorScience';

export interface BrandColorMatch {
  shade: Shade;
  deltaE: number;
  matchPercent: number;
  matchLabel: 'Exact Match' | 'Very Close' | 'Close Match' | 'Similar Tone' | 'Nearest Available';
}

export interface BrandMatchGroup {
  brandId: string;
  brandName: string;
  brandSlug: string;
  matches: BrandColorMatch[];
}

export interface CrossBrandMatchResult {
  targetHex: string;
  byBrand: BrandMatchGroup[];
  bestOverall: BrandColorMatch[];
}

export interface ExtractedPhotoColor {
  hex: string;
  /** Normalized 0..1 coordinates of a representative pixel on the image */
  x: number;
  y: number;
  /** Share of sampled pixels represented by this cluster (0..1) */
  share: number;
}

export function normalizeHex(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split('')
      .map((ch) => ch + ch)
      .join('');
    return `#${expanded.toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return null;
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function hexToHsv(hex: string): { h: number; s: number; v: number } {
  const [r8, g8, b8] = hexToRgbTuple(hex);
  const r = r8 / 255;
  const g = g8 / 255;
  const b = b8 / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;

  let h = 0;
  if (d !== 0) {
    if (max === r) {
      h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
    } else if (max === g) {
      h = ((b - r) / d + 2) * 60;
    } else {
      h = ((r - g) / d + 4) * 60;
    }
  }
  const s = max === 0 ? 0 : d / max;
  const v = max;
  return { h: Math.round(h) % 360, s, v };
}

export function hsvToHex(h: number, s: number, v: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(1, s));
  const val = Math.max(0, Math.min(1, v));
  const c = val * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = val - c;

  let r = 0;
  let g = 0;
  let b = 0;

  if (hue < 60) {
    r = c;
    g = x;
  } else if (hue < 120) {
    r = x;
    g = c;
  } else if (hue < 180) {
    g = c;
    b = x;
  } else if (hue < 240) {
    g = x;
    b = c;
  } else if (hue < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }

  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

export function scoreDeltaE(deltaE: number): {
  matchPercent: number;
  matchLabel: BrandColorMatch['matchLabel'];
} {
  const roundedDe = Math.max(0, Math.round(deltaE * 10) / 10);
  const matchPercent =
    roundedDe <= 0.25
      ? 100
      : Math.max(20, Math.min(99, Math.round(100 - roundedDe * 1.85)));

  let matchLabel: BrandColorMatch['matchLabel'] = 'Nearest Available';
  if (roundedDe <= 1.6) matchLabel = 'Exact Match';
  else if (roundedDe <= 3.6) matchLabel = 'Very Close';
  else if (roundedDe <= 6.8) matchLabel = 'Close Match';
  else if (roundedDe <= 11.5) matchLabel = 'Similar Tone';

  return { matchPercent, matchLabel };
}

function getBrandKey(brandName: string): string {
  const lower = brandName.toLowerCase();
  if (lower.includes('nilaya')) return 'nilaya';
  if (lower.includes('asian')) return 'asian';
  if (lower.includes('berger')) return 'berger';
  if (lower.includes('mrf')) return 'mrf';
  if (lower.includes('ral')) return 'ral';
  return lower;
}

/**
 * Finds the closest perceptual paint shades across all 4 brands for any target HEX.
 * Fast 2-stage search: Oklab squared Euclidean shortlist per brand -> exact CIEDE2000 ranking.
 */
export function findCrossBrandMatches(
  targetHex: string,
  pool: Shade[],
  options?: {
    perBrandLimit?: number;
    overallLimit?: number;
    excludeShadeId?: string;
  }
): CrossBrandMatchResult {
  const normalizedTarget = normalizeHex(targetHex) || '#EAE6DF';
  const perBrandLimit = options?.perBrandLimit ?? 4;
  const overallLimit = options?.overallLimit ?? 8;
  const excludeShadeId = options?.excludeShadeId;

  if (!pool.length) {
    return {
      targetHex: normalizedTarget,
      byBrand: COLOR_BRAND_META.map((b) => ({
        brandId: b.id,
        brandName: b.name,
        brandSlug: b.slug,
        matches: [],
      })),
      bestOverall: [],
    };
  }

  const targetLab = getShadeMetrics(normalizedTarget).oklab;
  const shortlistSize = Math.max(18, perBrandLimit * 5);

  const buckets = new Map<string, { shade: Shade; fastDist: number }[]>();
  for (const b of COLOR_BRAND_META) {
    buckets.set(b.id, []);
  }

  for (let i = 0; i < pool.length; i++) {
    const shade = pool[i];
    if (excludeShadeId && shade.id === excludeShadeId) continue;

    const brandId = getBrandKey(shade.brand);
    const bucket = buckets.get(brandId);
    if (!bucket) continue;

    const sLab = getShadeMetrics(shade.hex).oklab;
    const dl = targetLab.l - sLab.l;
    const da = targetLab.a - sLab.a;
    const db = targetLab.b - sLab.b;
    const fastDist = dl * dl + da * da + db * db;

    if (bucket.length < shortlistSize) {
      bucket.push({ shade, fastDist });
      if (bucket.length === shortlistSize) {
        bucket.sort((a, b) => a.fastDist - b.fastDist);
      }
    } else if (fastDist < bucket[shortlistSize - 1].fastDist) {
      bucket[shortlistSize - 1] = { shade, fastDist };
      bucket.sort((a, b) => a.fastDist - b.fastDist);
    }
  }

  const allScored: BrandColorMatch[] = [];
  const byBrand: BrandMatchGroup[] = COLOR_BRAND_META.map((brand) => {
    const shortlist = buckets.get(brand.id) || [];
    const seenCodes = new Set<string>();
    const scored: BrandColorMatch[] = [];

    for (const item of shortlist) {
      const codeKey = `${item.shade.shadeCode.toLowerCase()}-${item.shade.name.toLowerCase()}`;
      if (seenCodes.has(codeKey)) continue;
      seenCodes.add(codeKey);

      const rawDe = deltaE2000(normalizedTarget, item.shade.hex);
      const de = Math.round(rawDe * 10) / 10;
      const { matchPercent, matchLabel } = scoreDeltaE(de);
      scored.push({
        shade: item.shade,
        deltaE: de,
        matchPercent,
        matchLabel,
      });
    }

    scored.sort((a, b) => a.deltaE - b.deltaE);
    const topMatches = scored.slice(0, perBrandLimit);
    allScored.push(...topMatches);

    return {
      brandId: brand.id,
      brandName: brand.name,
      brandSlug: brand.slug,
      matches: topMatches,
    };
  });

  allScored.sort((a, b) => a.deltaE - b.deltaE);

  return {
    targetHex: normalizedTarget,
    byBrand,
    bestOverall: allScored.slice(0, overallLimit),
  };
}

/**
 * Samples an averaged circular pixel patch on a canvas so JPEG noise or wall grain
 * doesn't skew the picked paint colour.
 */
export function sampleAveragedPixelHex(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius = 3
): { hex: string; r: number; g: number; b: number } {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;
  const cx = Math.max(0, Math.min(width - 1, Math.round(centerX)));
  const cy = Math.max(0, Math.min(height - 1, Math.round(centerY)));

  const x0 = Math.max(0, cx - radius);
  const y0 = Math.max(0, cy - radius);
  const x1 = Math.min(width - 1, cx + radius);
  const y1 = Math.min(height - 1, cy + radius);

  const w = Math.max(1, x1 - x0 + 1);
  const h = Math.max(1, y1 - y0 + 1);
  const imgData = ctx.getImageData(x0, y0, w, h).data;

  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let count = 0;

  for (let py = 0; py < h; py++) {
    for (let px = 0; px < w; px++) {
      const dx = x0 + px - cx;
      const dy = y0 + py - cy;
      if (dx * dx + dy * dy > radius * radius + 1) continue;
      const idx = (py * w + px) * 4;
      if (imgData[idx + 3] < 120) continue;
      rSum += imgData[idx];
      gSum += imgData[idx + 1];
      bSum += imgData[idx + 2];
      count++;
    }
  }

  if (count === 0) {
    return { hex: '#EAE6DF', r: 234, g: 230, b: 223 };
  }

  const r = Math.round(rSum / count);
  const g = Math.round(gSum / count);
  const b = Math.round(bSum / count);
  return { hex: rgbToHex(r, g, b), r, g, b };
}

/**
 * Extracts visually distinct dominant colours from an uploaded photo canvas
 * along with a clean representative (x, y) sample coordinate for each swatch.
 */
export function extractDistinctPhotoPalette(
  canvas: HTMLCanvasElement,
  targetCount = 6
): ExtractedPhotoColor[] {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx || canvas.width === 0 || canvas.height === 0) return [];

  // Downscale into a small offscreen canvas for instant clustering (<15ms)
  const maxDim = 140;
  const scale = Math.min(1, maxDim / Math.max(canvas.width, canvas.height));
  const sw = Math.max(16, Math.round(canvas.width * scale));
  const sh = Math.max(16, Math.round(canvas.height * scale));

  const offscreen = document.createElement('canvas');
  offscreen.width = sw;
  offscreen.height = sh;
  const octx = offscreen.getContext('2d', { willReadFrequently: true });
  if (!octx) return [];
  octx.drawImage(canvas, 0, 0, sw, sh);

  const data = octx.getImageData(0, 0, sw, sh).data;
  const samples: { r: number; g: number; b: number; nx: number; ny: number }[] = [];
  const totalPixels = sw * sh;
  const stride = Math.max(1, Math.floor(totalPixels / 2600));

  for (let p = 0; p < totalPixels; p += stride) {
    const idx = p * 4;
    if (data[idx + 3] < 180) continue;
    const px = p % sw;
    const py = Math.floor(p / sw);
    samples.push({
      r: data[idx],
      g: data[idx + 1],
      b: data[idx + 2],
      nx: (px + 0.5) / sw,
      ny: (py + 0.5) / sh,
    });
  }

  if (samples.length === 0) return [];

  const k = Math.min(12, Math.max(targetCount + 4, samples.length));
  const centroids: [number, number, number][] = [];

  // Farthest-point deterministic initialization for much richer colour diversity
  centroids.push([samples[0].r, samples[0].g, samples[0].b]);
  while (centroids.length < k) {
    let bestSample = samples[0];
    let maxMinDist = -1;
    for (let i = 0; i < samples.length; i += 2) {
      const s = samples[i];
      let minDist = Infinity;
      for (let c = 0; c < centroids.length; c++) {
        const dr = s.r - centroids[c][0];
        const dg = s.g - centroids[c][1];
        const db = s.b - centroids[c][2];
        const d = dr * dr + dg * dg + db * db;
        if (d < minDist) minDist = d;
      }
      if (minDist > maxMinDist) {
        maxMinDist = minDist;
        bestSample = s;
      }
    }
    centroids.push([bestSample.r, bestSample.g, bestSample.b]);
  }

  const counts = new Int32Array(k);
  const sums = new Float64Array(k * 3);
  const assignments = new Int32Array(samples.length);

  for (let iter = 0; iter < 9; iter++) {
    counts.fill(0);
    sums.fill(0);

    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      let bestC = 0;
      let bestDist = Infinity;
      for (let c = 0; c < k; c++) {
        const dr = s.r - centroids[c][0];
        const dg = s.g - centroids[c][1];
        const db = s.b - centroids[c][2];
        const d = dr * dr + dg * dg + db * db;
        if (d < bestDist) {
          bestDist = d;
          bestC = c;
        }
      }
      assignments[i] = bestC;
      counts[bestC]++;
      sums[bestC * 3] += s.r;
      sums[bestC * 3 + 1] += s.g;
      sums[bestC * 3 + 2] += s.b;
    }

    for (let c = 0; c < k; c++) {
      if (counts[c] > 0) {
        centroids[c] = [
          sums[c * 3] / counts[c],
          sums[c * 3 + 1] / counts[c],
          sums[c * 3 + 2] / counts[c],
        ];
      }
    }
  }

  // Find a representative pixel inside each cluster that sits closest to the centroid
  const bestRep = new Array<{ nx: number; ny: number; dist: number }>(k);
  for (let i = 0; i < samples.length; i++) {
    const c = assignments[i];
    const s = samples[i];
    const dr = s.r - centroids[c][0];
    const dg = s.g - centroids[c][1];
    const db = s.b - centroids[c][2];
    const dist = dr * dr + dg * dg + db * db;
    if (!bestRep[c] || dist < bestRep[c].dist) {
      bestRep[c] = { nx: s.nx, ny: s.ny, dist };
    }
  }

  const ranked = centroids
    .map((cen, idx) => ({
      hex: rgbToHex(cen[0], cen[1], cen[2]),
      count: counts[idx],
      x: bestRep[idx]?.nx ?? 0.5,
      y: bestRep[idx]?.ny ?? 0.5,
    }))
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count);

  // Deduplicate perceptually near-identical clusters (Delta-E < 7.5) so palette swatches feel distinct
  const distinct: ExtractedPhotoColor[] = [];
  for (const cand of ranked) {
    const isTooClose = distinct.some((existing) => deltaE2000(existing.hex, cand.hex) < 7.5);
    if (!isTooClose) {
      distinct.push({
        hex: cand.hex,
        x: cand.x,
        y: cand.y,
        share: cand.count / samples.length,
      });
    }
    if (distinct.length >= targetCount) break;
  }

  // If photo was very monochromatic, top up with next closest clusters
  if (distinct.length < Math.min(targetCount, ranked.length)) {
    for (const cand of ranked) {
      if (distinct.some((d) => d.hex === cand.hex)) continue;
      distinct.push({
        hex: cand.hex,
        x: cand.x,
        y: cand.y,
        share: cand.count / samples.length,
      });
      if (distinct.length >= targetCount) break;
    }
  }

  return distinct;
}
