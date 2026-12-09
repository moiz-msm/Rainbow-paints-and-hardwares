/**
 * Pure Browser Color Science Engine (culori-powered, 100% Non-AI)
 * Provides Oklab/OKLCH transforms, LRV (Light Reflectance Value),
 * Undertone classification, Delta-E2000 perceptual distance,
 * offline 60-30-10 mathematical harmonies, and inspiration photo clustering.
 */
import { converter, differenceCiede2000, formatHex, clampChroma } from 'culori';
import type { Shade } from '../../services/shadeService';

const toOklab = converter('oklab');
const toOklch = converter('oklch');
const toRgb = converter('rgb');
const ciede2000 = differenceCiede2000();

export type Undertone = 'Warm' | 'Cool' | 'Neutral';
export type LightingTemp = '2700k' | '4000k' | '5000k' | '6500k';

export interface ShadeMetrics {
  lrv: number; // 0 - 100%
  undertone: Undertone;
  oklab: { l: number; a: number; b: number };
  oklch: { l: number; c: number; h: number };
  lightnessBucket: 'light' | 'medium' | 'deep';
}

export const LIGHTING_MODES: {
  id: LightingTemp;
  label: string;
  shortLabel: string;
  kelvin: number;
  tintHex: string;
  rgbMultiplier: [number, number, number];
  desc: string;
}[] = [
  {
    id: '2700k',
    label: 'Warm Evening (2700K)',
    shortLabel: '2700K Warm',
    kelvin: 2700,
    tintHex: '#ffcf96',
    rgbMultiplier: [1.08, 0.94, 0.78],
    desc: 'Cozy incandescent & warm pendant evening light',
  },
  {
    id: '4000k',
    label: 'Indoor Neutral (4000K)',
    shortLabel: '4000K Neutral',
    kelvin: 4000,
    tintHex: '#fff0dd',
    rgbMultiplier: [1.02, 0.99, 0.94],
    desc: 'Balanced architectural LED interior light',
  },
  {
    id: '5000k',
    label: 'Natural Daylight (5000K)',
    shortLabel: '5000K Daylight',
    kelvin: 5000,
    tintHex: '#ffffff',
    rgbMultiplier: [1.0, 1.0, 1.0],
    desc: 'True-to-swatch midday daylight reference',
  },
  {
    id: '6500k',
    label: 'Cool North Sun (6500K)',
    shortLabel: '6500K Cool',
    kelvin: 6500,
    tintHex: '#e2eeff',
    rgbMultiplier: [0.92, 0.98, 1.09],
    desc: 'Crisp overcast & bright sky light',
  },
];

const metricsCache = new Map<string, ShadeMetrics>();

function srgbToLinear(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [244, 244, 244];
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return [244, 244, 244];
  return [r, g, b];
}

export function getShadeMetrics(hex: string): ShadeMetrics {
  const key = hex.toLowerCase();
  const cached = metricsCache.get(key);
  if (cached) return cached;

  const [r8, g8, b8] = hexToRgbTuple(hex);
  const r = srgbToLinear(r8 / 255);
  const g = srgbToLinear(g8 / 255);
  const b = srgbToLinear(b8 / 255);

  // CIE Y relative luminance -> LRV (0 to 100)
  const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const lrv = Math.max(1, Math.min(99, Math.round(y * 100)));

  const lab = toOklab(hex) || { l: 0.7, a: 0, b: 0 };
  const lch = toOklch(hex) || { l: 0.7, c: 0, h: 0 };
  const hue = lch.h ?? 0;
  const chroma = lch.c ?? 0;

  let undertone: Undertone = 'Neutral';
  if (chroma > 0.018) {
    // Warm zone: reds, oranges, yellows, warm greens (0..115 deg & 330..360 deg)
    // Cool zone: greens, cyans, blues, purples (125..325 deg)
    if (hue <= 115 || hue >= 325) {
      undertone = 'Warm';
    } else {
      undertone = 'Cool';
    }
  } else if (lab.b > 0.008 || lab.a > 0.008) {
    undertone = 'Warm';
  } else if (lab.b < -0.008) {
    undertone = 'Cool';
  }

  const lightnessBucket: 'light' | 'medium' | 'deep' =
    lrv >= 58 ? 'light' : lrv >= 24 ? 'medium' : 'deep';

  const result: ShadeMetrics = {
    lrv,
    undertone,
    oklab: { l: lab.l ?? 0.5, a: lab.a ?? 0, b: lab.b ?? 0 },
    oklch: { l: lch.l ?? 0.5, c: chroma, h: hue },
    lightnessBucket,
  };
  metricsCache.set(key, result);
  return result;
}

export function oklchToHex(l: number, c: number, h: number): string {
  const clamped = clampChroma({ mode: 'oklch', l: Math.max(0.08, Math.min(0.98, l)), c: Math.max(0, c), h: ((h % 360) + 360) % 360 }, 'oklch');
  return formatHex(clamped) || '#eaeaea';
}

export function deltaE2000(hexA: string, hexB: string): number {
  try {
    return ciede2000(hexA, hexB);
  } catch {
    return 100;
  }
}

export function findNearestCatalogShade(targetHex: string, pool: Shade[], brandFilter?: string): { shade: Shade; similarity: number; deltaE: number } | null {
  if (!pool.length) return null;
  const targetLab = getShadeMetrics(targetHex).oklab;

  // Fast Oklab Euclidean pre-filter to top 12 candidates, then exact CIEDE2000 on top 12
  const candidates: { shade: Shade; fastDist: number }[] = [];
  for (let i = 0; i < pool.length; i++) {
    const shade = pool[i];
    if (brandFilter && !shade.brand.toLowerCase().includes(brandFilter.toLowerCase())) continue;
    const sLab = getShadeMetrics(shade.hex).oklab;
    const dl = targetLab.l - sLab.l;
    const da = targetLab.a - sLab.a;
    const db = targetLab.b - sLab.b;
    const fastDist = dl * dl + da * da + db * db;
    if (candidates.length < 12) {
      candidates.push({ shade, fastDist });
      if (candidates.length === 12) candidates.sort((a, b) => a.fastDist - b.fastDist);
    } else if (fastDist < candidates[11].fastDist) {
      candidates[11] = { shade, fastDist };
      candidates.sort((a, b) => a.fastDist - b.fastDist);
    }
  }

  if (candidates.length === 0) return null;
  let best = candidates[0].shade;
  let minDe = Infinity;
  for (const cand of candidates) {
    const de = deltaE2000(targetHex, cand.shade.hex);
    if (de < minDe) {
      minDe = de;
      best = cand.shade;
    }
  }
  const similarity = Math.max(0, Math.min(100, Math.round(100 - minDe * 1.45)));
  return { shade: best, similarity, deltaE: Math.round(minDe * 10) / 10 };
}

export interface HarmonyScheme {
  id: string;
  name: string;
  rule: string;
  desc: string;
  dominantHex: string;
  secondaryHex: string;
  accentHex: string;
  trimHex: string;
  shades: {
    dominant: Shade | null;
    secondary: Shade | null;
    accent: Shade | null;
    trim: Shade | null;
  };
}

/**
 * Offline Oklab / OKLCH 60-30-10 Architectural Harmony Generator
 */
export function buildArchitecturalHarmonies(baseHex: string, pool: Shade[]): HarmonyScheme[] {
  const { oklch } = getShadeMetrics(baseHex);
  const { l, c, h } = oklch;

  const warmTrimHex = oklchToHex(0.95, Math.min(c, 0.016), h || 75);
  const crispTrimHex = oklchToHex(0.96, 0.006, 220);

  const specs = [
    {
      id: 'monochromatic',
      name: 'Architectural Tonal (60-30-10)',
      rule: 'Monochromatic',
      desc: 'Refined depth across one hue family with crisp trim relief.',
      dom: baseHex,
      sec: oklchToHex(l > 0.65 ? l - 0.16 : l + 0.16, Math.max(0.01, c * 0.72), h),
      acc: oklchToHex(l > 0.52 ? 0.34 : 0.76, Math.min(0.16, c * 1.35 + 0.03), h),
      trim: warmTrimHex,
    },
    {
      id: 'complementary',
      name: 'Gallery Contrast',
      rule: 'Complementary',
      desc: 'Opposite-wheel accent wall balanced with softened neutral surroundings.',
      dom: oklchToHex(Math.max(0.76, l), Math.min(c, 0.025), h),
      sec: baseHex,
      acc: oklchToHex(0.46, Math.min(0.14, Math.max(0.05, c * 1.15)), h + 180),
      trim: crispTrimHex,
    },
    {
      id: 'analogous',
      name: 'Warm Coastal Flow',
      rule: 'Analogous',
      desc: 'Serene neighboring undertones ideal for open living & bedroom transitions.',
      dom: baseHex,
      sec: oklchToHex(Math.min(0.9, l + 0.12), Math.max(0.015, c * 0.65), h + 28),
      acc: oklchToHex(Math.max(0.38, l - 0.14), Math.min(0.15, c * 1.2 + 0.02), h - 32),
      trim: warmTrimHex,
    },
    {
      id: 'split-complementary',
      name: 'Modern Designer Villa',
      rule: 'Split Complementary',
      desc: 'Balanced 3-surface palette engineered for exterior elevations & feature rooms.',
      dom: baseHex,
      sec: oklchToHex(0.86, Math.min(0.03, c * 0.45), h + 150),
      acc: oklchToHex(0.42, Math.min(0.14, Math.max(0.04, c)), h + 210),
      trim: crispTrimHex,
    },
  ];

  return specs.map((s) => ({
    id: s.id,
    name: s.name,
    rule: s.rule,
    desc: s.desc,
    dominantHex: s.dom,
    secondaryHex: s.sec,
    accentHex: s.acc,
    trimHex: s.trim,
    shades: {
      dominant: findNearestCatalogShade(s.dom, pool)?.shade ?? null,
      secondary: findNearestCatalogShade(s.sec, pool)?.shade ?? null,
      accent: findNearestCatalogShade(s.acc, pool)?.shade ?? null,
      trim: findNearestCatalogShade(s.trim, pool)?.shade ?? null,
    },
  }));
}

/**
 * Generates an 7-step Light-to-Dark tonal shade ladder along a hue (Benjamin Moore / Behr style)
 */
export function buildTonalLadder(hex: string): string[] {
  const { oklch } = getShadeMetrics(hex);
  const targets = [0.92, 0.82, 0.70, 0.58, 0.46, 0.34, 0.24];
  return targets.map((tL) => {
    const chromaFactor = tL > 0.84 ? 0.35 : tL < 0.32 ? 0.75 : 1.0;
    return oklchToHex(tL, oklch.c * chromaFactor, oklch.h);
  });
}

/**
 * Deterministic K-Means Pixel Quantization for Inspiration Photo Color Extraction (Non-AI)
 */
export function extractDominantColorsFromImageData(data: Uint8ClampedArray, k = 6): string[] {
  const samples: [number, number, number][] = [];
  const step = Math.max(4, Math.floor((data.length / 4) / 2200)) * 4;
  for (let i = 0; i < data.length; i += step) {
    const a = data[i + 3];
    if (a < 180) continue;
    samples.push([data[i], data[i + 1], data[i + 2]]);
  }
  if (samples.length === 0) return ['#eae6df', '#cca564', '#475569'];

  // Initialize evenly spread centroids
  const centroids: [number, number, number][] = [];
  for (let i = 0; i < k; i++) {
    const idx = Math.floor((i / k) * samples.length);
    centroids.push([...samples[idx]]);
  }

  const counts = new Int32Array(k);
  const sums = new Float64Array(k * 3);

  for (let iter = 0; iter < 8; iter++) {
    counts.fill(0);
    sums.fill(0);
    for (let s = 0; s < samples.length; s++) {
      const p = samples[s];
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let c = 0; c < k; c++) {
        const cen = centroids[c];
        const dr = p[0] - cen[0];
        const dg = p[1] - cen[1];
        const db = p[2] - cen[2];
        const d = dr * dr + dg * dg + db * db;
        if (d < bestDist) {
          bestDist = d;
          bestIdx = c;
        }
      }
      counts[bestIdx]++;
      sums[bestIdx * 3] += p[0];
      sums[bestIdx * 3 + 1] += p[1];
      sums[bestIdx * 3 + 2] += p[2];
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

  return centroids
    .map((cen, i) => ({ cen, count: counts[i] }))
    .filter((x) => x.count > 0)
    .sort((a, b) => b.count - a.count)
    .map((x) => {
      const r = Math.round(x.cen[0]).toString(16).padStart(2, '0');
      const g = Math.round(x.cen[1]).toString(16).padStart(2, '0');
      const b = Math.round(x.cen[2]).toString(16).padStart(2, '0');
      return `#${r}${g}${b}`;
    });
}

export function hexToRgbString(hex: string): string {
  const rgb = toRgb(hex);
  if (!rgb) return 'rgb(244,244,244)';
  return `rgb(${Math.round(rgb.r * 255)}, ${Math.round(rgb.g * 255)}, ${Math.round(rgb.b * 255)})`;
}
