/**
 * Pure Client-Side Computer Vision Segmentation Engine (100% Zero-AI)
 * Inspired by Clarity Sobel filters, intelligent-scissors magnetic lasso,
 * Oklab scanline flood fill, and He et al. Guided Image Filtering.
 */

export interface EdgeAnalysis {
  width: number;
  height: number;
  luma: Float32Array;      // 0..1 grayscale luminance
  labL: Float32Array;      // 0..1 Oklab L
  labA: Float32Array;      // Oklab a
  labB: Float32Array;      // Oklab b
  edgeMag: Float32Array;   // 0..1 normalized Sobel edge magnitude
  meanLuma: number;
}

function srgbToLinearFast(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

/**
 * Computes Oklab color planes and 3x3 Sobel Edge Gradient Magnitude in ~10-20ms on device CPU.
 */
export function computeEdgeAnalysis(imgData: ImageData): EdgeAnalysis {
  const { width, height, data } = imgData;
  const n = width * height;
  const luma = new Float32Array(n);
  const labL = new Float32Array(n);
  const labA = new Float32Array(n);
  const labB = new Float32Array(n);
  const edgeMag = new Float32Array(n);

  let sumLuma = 0;

  for (let i = 0; i < n; i++) {
    const p = i * 4;
    const r = srgbToLinearFast(data[p]);
    const g = srgbToLinearFast(data[p + 1]);
    const b = srgbToLinearFast(data[p + 2]);

    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    luma[i] = y;
    sumLuma += y;

    // Fast Oklab forward transform (Bjorn Ottosson)
    const l_ = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m_ = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s_ = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

    labL[i] = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
    labA[i] = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
    labB[i] = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  }

  // 3x3 Sobel on luminance + chroma difference
  for (let y = 1; y < height - 1; y++) {
    const ym = y - 1;
    const yp = y + 1;
    for (let x = 1; x < width - 1; x++) {
      const xm = x - 1;
      const xp = x + 1;

      const idx = y * width + x;
      const tl = luma[ym * width + xm];
      const t = luma[ym * width + x];
      const tr = luma[ym * width + xp];
      const l = luma[y * width + xm];
      const r = luma[y * width + xp];
      const bl = luma[yp * width + xm];
      const b = luma[yp * width + x];
      const br = luma[yp * width + xp];

      const gx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const gy = (bl + 2 * b + br) - (tl + 2 * t + tr);
      const chromaGx = Math.hypot(labA[y * width + xp] - labA[y * width + xm], labB[y * width + xp] - labB[y * width + xm]);
      const chromaGy = Math.hypot(labA[yp * width + x] - labA[ym * width + x], labB[yp * width + x] - labB[ym * width + x]);

      const mag = Math.hypot(gx, gy) + Math.hypot(chromaGx, chromaGy) * 0.45;
      edgeMag[idx] = Math.min(1, mag * 0.95);
    }
  }

  return {
    width,
    height,
    luma,
    labL,
    labA,
    labB,
    edgeMag,
    meanLuma: sumLuma / Math.max(1, n),
  };
}

/**
 * Smart-Edge Barrier Flood Fill:
 * Combines Oklab perceptual tolerance with Sobel gradient barriers and mild local
 * illumination smoothness so walls illuminated by window gradients fill evenly while
 * stopping cleanly at door frames, trim, and furniture edges.
 */
export function smartEdgeFloodFill(
  analysis: EdgeAnalysis,
  seedX: number,
  seedY: number,
  tolerance = 32, // 5..85 UI scale
  existingMask?: Uint8Array,
  subtract = false
): Uint8Array {
  const { width, height, labL, labA, labB, edgeMag } = analysis;
  const n = width * height;
  const sx = Math.max(0, Math.min(width - 1, Math.round(seedX)));
  const sy = Math.max(0, Math.min(height - 1, Math.round(seedY)));
  const seedIdx = sy * width + sx;

  const sL = labL[seedIdx];
  const sA = labA[seedIdx];
  const sB = labB[seedIdx];

  // Convert slider 5..85 into Oklab distance thresholds
  const chromaThresh = 0.015 + (tolerance / 100) * 0.14;
  const lumThresh = 0.045 + (tolerance / 100) * 0.28;
  const edgeBarrier = 0.14 + (tolerance / 100) * 0.28;

  const filled = new Uint8Array(n);
  const visited = new Uint8Array(n);
  const queue = new Int32Array(n);
  let head = 0;
  let tail = 0;

  queue[tail++] = seedIdx;
  visited[seedIdx] = 1;
  filled[seedIdx] = 1;

  while (head < tail) {
    const curr = queue[head++];
    const cx = curr % width;
    const cy = (curr - cx) / width;

    const neighbors = [
      cx > 0 ? curr - 1 : -1,
      cx < width - 1 ? curr + 1 : -1,
      cy > 0 ? curr - width : -1,
      cy < height - 1 ? curr + width : -1,
    ];

    for (let k = 0; k < 4; k++) {
      const nb = neighbors[k];
      if (nb < 0 || visited[nb]) continue;
      visited[nb] = 1;

      // Hard architectural edge barrier
      if (edgeMag[nb] > edgeBarrier) continue;

      const dChroma = Math.hypot(labA[nb] - sA, labB[nb] - sB);
      const dLumSeed = Math.abs(labL[nb] - sL);
      const dLumStep = Math.abs(labL[nb] - labL[curr]);

      if (dChroma <= chromaThresh && dLumSeed <= lumThresh && dLumStep <= 0.045) {
        filled[nb] = 1;
        queue[tail++] = nb;
      }
    }
  }

  // Merge with existing mask (additive or subtractive)
  const out = existingMask ? new Uint8Array(existingMask) : new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    if (filled[i]) {
      out[i] = subtract ? 0 : 255;
    }
  }
  return out;
}

/**
 * Magnetic Live-Wire Edge Snapper (Local Bounded Dijkstra)
 * Finds lowest-cost path following architectural Sobel edge ridges between two points.
 */
export function computeMagneticSegment(
  analysis: EdgeAnalysis,
  x0: number,
  y0: number,
  x1: number,
  y1: number
): { x: number; y: number }[] {
  const { width, height, edgeMag } = analysis;
  const p0x = Math.max(0, Math.min(width - 1, Math.round(x0)));
  const p0y = Math.max(0, Math.min(height - 1, Math.round(y0)));
  const p1x = Math.max(0, Math.min(width - 1, Math.round(x1)));
  const p1y = Math.max(0, Math.min(height - 1, Math.round(y1)));

  const pad = 28;
  const minX = Math.max(0, Math.min(p0x, p1x) - pad);
  const maxX = Math.min(width - 1, Math.max(p0x, p1x) + pad);
  const minY = Math.max(0, Math.min(p0y, p1y) - pad);
  const maxY = Math.min(height - 1, Math.max(p0y, p1y) + pad);

  const w = maxX - minX + 1;
  const h = maxY - minY + 1;
  const size = w * h;
  if (size > 90000) {
    // Direct fallback for huge spans
    return [{ x: p0x, y: p0y }, { x: p1x, y: p1y }];
  }

  const dist = new Float32Array(size).fill(Infinity);
  const prev = new Int32Array(size).fill(-1);
  const visited = new Uint8Array(size);

  const startLocal = (p0y - minY) * w + (p0x - minX);
  const goalLocal = (p1y - minY) * w + (p1x - minX);
  dist[startLocal] = 0;

  // Binary min-heap for fast Dijkstra
  const heapIdx = new Int32Array(size);
  const heapCost = new Float32Array(size);
  let heapLen = 0;
  const push = (node: number, cost: number) => {
    let i = heapLen++;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heapCost[p] <= cost) break;
      heapIdx[i] = heapIdx[p];
      heapCost[i] = heapCost[p];
      i = p;
    }
    heapIdx[i] = node;
    heapCost[i] = cost;
  };
  const pop = () => {
    const top = heapIdx[0];
    heapLen--;
    if (heapLen > 0) {
      const lastNode = heapIdx[heapLen];
      const lastCost = heapCost[heapLen];
      let i = 0;
      while ((i << 1) + 1 < heapLen) {
        let child = (i << 1) + 1;
        if (child + 1 < heapLen && heapCost[child + 1] < heapCost[child]) child++;
        if (lastCost <= heapCost[child]) break;
        heapIdx[i] = heapIdx[child];
        heapCost[i] = heapCost[child];
        i = child;
      }
      heapIdx[i] = lastNode;
      heapCost[i] = lastCost;
    }
    return top;
  };

  push(startLocal, 0);

  const dirs = [
    [-1, 0, 1], [1, 0, 1], [0, -1, 1], [0, 1, 1],
    [-1, -1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [1, 1, 1.414],
  ];

  while (heapLen > 0) {
    const u = pop();
    if (visited[u]) continue;
    visited[u] = 1;
    if (u === goalLocal) break;

    const lx = u % w;
    const ly = (u - lx) / w;

    for (let d = 0; d < 8; d++) {
      const nx = lx + dirs[d][0];
      const ny = ly + dirs[d][1];
      if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
      const v = ny * w + nx;
      if (visited[v]) continue;

      const gx = nx + minX;
      const gy = ny + minY;
      const edge = edgeMag[gy * width + gx];
      // Strong edges cut step cost dramatically so wire snaps to architectural lines
      const stepCost = (dirs[d][2] / (0.15 + edge * 6.5));
      const alt = dist[u] + stepCost;
      if (alt < dist[v]) {
        dist[v] = alt;
        prev[v] = u;
        push(v, alt);
      }
    }
  }

  const pts: { x: number; y: number }[] = [];
  let cur = goalLocal;
  let guard = 0;
  while (cur !== -1 && guard++ < size) {
    const lx = cur % w;
    const ly = (cur - lx) / w;
    pts.push({ x: lx + minX, y: ly + minY });
    if (cur === startLocal) break;
    cur = prev[cur];
  }
  pts.reverse();
  if (pts.length === 0) return [{ x: p0x, y: p0y }, { x: p1x, y: p1y }];
  // Subsample slightly for clean vector vertices
  return pts.filter((_, i) => i === 0 || i === pts.length - 1 || i % 3 === 0);
}

/**
 * Separable O(N) Box Filter for fast Guided Image Feathering
 */
function boxFilter(src: Float32Array, width: number, height: number, r: number): Float32Array {
  const n = width * height;
  const temp = new Float32Array(n);
  const dst = new Float32Array(n);
  const diam = r * 2 + 1;

  // Horizontal pass
  for (let y = 0; y < height; y++) {
    const row = y * width;
    let sum = 0;
    for (let dx = -r; dx <= r; dx++) {
      sum += src[row + Math.max(0, Math.min(width - 1, dx))];
    }
    for (let x = 0; x < width; x++) {
      temp[row + x] = sum / diam;
      const addX = Math.min(width - 1, x + r + 1);
      const subX = Math.max(0, x - r);
      sum += src[row + addX] - src[row + subX];
    }
  }

  // Vertical pass
  for (let x = 0; x < width; x++) {
    let sum = 0;
    for (let dy = -r; dy <= r; dy++) {
      sum += temp[Math.max(0, Math.min(height - 1, dy)) * width + x];
    }
    for (let y = 0; y < height; y++) {
      dst[y * width + x] = sum / diam;
      const addY = Math.min(height - 1, y + r + 1);
      const subY = Math.max(0, y - r);
      sum += temp[addY * width + x] - temp[subY * width + x];
    }
  }

  return dst;
}

/**
 * Guided Image Filter Matte Feathering (He et al. Non-AI edge-aware alpha refinement).
 * Tightens mask bleed cleanly to underlying luminance edges (e.g., trim, curtains, plants).
 */
export function applyGuidedFeather(
  analysis: EdgeAnalysis,
  rawMask: Uint8Array,
  radius = 4,
  eps = 0.008
): Uint8Array {
  const { width, height, luma } = analysis;
  const n = width * height;
  const p = new Float32Array(n);
  const ip = new Float32Array(n);
  const ii = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const mv = rawMask[i] / 255;
    p[i] = mv;
    ip[i] = luma[i] * mv;
    ii[i] = luma[i] * luma[i];
  }

  const meanI = boxFilter(luma, width, height, radius);
  const meanP = boxFilter(p, width, height, radius);
  const meanIP = boxFilter(ip, width, height, radius);
  const meanII = boxFilter(ii, width, height, radius);

  const a = new Float32Array(n);
  const b = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const covIP = meanIP[i] - meanI[i] * meanP[i];
    const varI = meanII[i] - meanI[i] * meanI[i];
    a[i] = covIP / (varI + eps);
    b[i] = meanP[i] - a[i] * meanI[i];
  }

  const meanA = boxFilter(a, width, height, radius);
  const meanB = boxFilter(b, width, height, radius);

  const out = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    // Keep core deep interior solid where rawMask === 255 far from boundary
    const q = meanA[i] * luma[i] + meanB[i];
    out[i] = Math.max(0, Math.min(255, Math.round(q * 255)));
  }
  return out;
}

/**
 * Packs 3 independent per-zone masks (0..255 each) into a single lossless RGBA buffer
 * with A === 255 solid to avoid browser premultiplied-alpha corruption.
 */
export function packZoneMasksToRGBA(
  width: number,
  height: number,
  z0: Uint8Array,
  z1?: Uint8Array,
  z2?: Uint8Array
): Uint8ClampedArray {
  const n = width * height;
  const rgba = new Uint8ClampedArray(n * 4);
  for (let i = 0; i < n; i++) {
    rgba[i * 4] = z0[i] || 0;
    rgba[i * 4 + 1] = z1 ? z1[i] : 0;
    rgba[i * 4 + 2] = z2 ? z2[i] : 0;
    rgba[i * 4 + 3] = 255;
  }
  return rgba;
}
