/**
 * Multi-Surface Photo Segmentation & AI Edge-Refinement Engine
 *
 * Upgrades "Upload Your Photo" from the legacy 3-zone cap to unlimited (up to 255)
 * independently named architectural surfaces (walls, ceilings, pillars, trims, woodwork,
 * compound walls, roof tiles) backed by the exact same LoadedSemanticMask &
 * MultiSurfaceWebGLCompositor pipeline used by HD preset models.
 *
 * Combines:
 *  1. One-tap server-side Gemini Vision architectural detection (/api/visualizer/detect-surfaces)
 *     returning perspective-accurate surface polygons + foreground exclusion polygons
 *     (windows, furniture, floors, curtains, artwork, sky, foliage).
 *  2. Client-side seeded edge-coherent refinement + He et al. Guided Image Filtering
 *     so paint snaps tightly to real architectural corners and never bleeds onto obstacles.
 *  3. Fast interactive helpers for adding, expanding, renaming, and deleting surfaces.
 */

import {
  repackDualSurfaceRegion,
  scanlineFillPolygon,
  syncMaskSurfaceStats,
  type LoadedSemanticMask,
  type MaskDirtyPatch,
  type PolygonPoint,
  type SemanticWallSurface,
  type SurfaceCategoryId,
} from './semanticMaskLoader';

export interface AiPoint1000 {
  x: number; // 0..1000
  y: number; // 0..1000
}

export interface DetectedAiSurface {
  label: string;
  category: SurfaceCategoryId;
  layerOrder: number;
  polygon: AiPoint1000[];
  seedPoints: AiPoint1000[];
}

export interface DetectedAiExclusion {
  label: string;
  type: string;
  polygon: AiPoint1000[];
}

export interface AiPhotoDetectionResult {
  sceneType: 'interior' | 'exterior';
  surfaces: DetectedAiSurface[];
  exclusions: DetectedAiExclusion[];
}

function srgbToLinear(v: number): number {
  const s = v / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

/**
 * Initializes a blank LoadedSemanticMask from an uploaded photo canvas (max 1280px).
 * Zero initial masks — 100% faithful original photo until AI auto-detect or user masking runs.
 */
export function createEmptyPhotoMask(sourceCanvas: HTMLCanvasElement): LoadedSemanticMask {
  const width = sourceCanvas.width;
  const height = sourceCanvas.height;
  const ctx = sourceCanvas.getContext('2d', { willReadFrequently: true });
  const n = width * height;

  const baseRGBA = ctx
    ? new Uint8ClampedArray(ctx.getImageData(0, 0, width, height).data)
    : new Uint8ClampedArray(n * 4);

  const guideLuma = new Float32Array(n);
  let sumY = 0;
  for (let i = 0; i < n; i++) {
    const p = i * 4;
    const y =
      0.2126 * srgbToLinear(baseRGBA[p]) +
      0.7152 * srgbToLinear(baseRGBA[p + 1]) +
      0.0722 * srgbToLinear(baseRGBA[p + 2]);
    guideLuma[i] = y;
    sumY += y;
  }

  return {
    width,
    height,
    surfaces: [],
    idMap: new Uint8Array(n),
    packedSurfaceRGBA: new Uint8ClampedArray(n * 4),
    surfaceMeanY: {},
    globalMeanY: Math.max(0.24, Math.min(0.88, sumY / Math.max(1, n))),
    baseRGBA,
    guideLuma,
  };
}

/**
 * Compresses the photo canvas to a compact <=960px JPEG payload (~70-130KB)
 * for fast one-tap mobile uploads to /api/visualizer/detect-surfaces.
 */
export function encodePhotoForAiDetection(sourceCanvas: HTMLCanvasElement): {
  imageBase64: string;
  mimeType: string;
} {
  const maxDim = 960;
  const scale = Math.min(1, maxDim / Math.max(sourceCanvas.width, sourceCanvas.height));
  const w = Math.max(256, Math.round(sourceCanvas.width * scale));
  const h = Math.max(256, Math.round(sourceCanvas.height * scale));

  const tmp = document.createElement('canvas');
  tmp.width = w;
  tmp.height = h;
  const ctx = tmp.getContext('2d');
  if (!ctx) {
    return {
      imageBase64: sourceCanvas.toDataURL('image/jpeg', 0.82),
      mimeType: 'image/jpeg',
    };
  }
  ctx.drawImage(sourceCanvas, 0, 0, w, h);
  return {
    imageBase64: tmp.toDataURL('image/jpeg', 0.82),
    mimeType: 'image/jpeg',
  };
}

/**
 * Calls the server-side Gemini Vision architectural segmentation route.
 */
export async function detectPhotoSurfacesWithAI(
  sourceCanvas: HTMLCanvasElement,
  sceneHint: 'auto' | 'interior' | 'exterior' = 'auto',
  signal?: AbortSignal
): Promise<AiPhotoDetectionResult> {
  const { imageBase64, mimeType } = encodePhotoForAiDetection(sourceCanvas);

  const response = await fetch('/api/visualizer/detect-surfaces', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageBase64, mimeType, sceneHint }),
    signal,
  });

  let payload: any = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new Error(
      payload?.message ||
        payload?.error ||
        `Auto-detection failed (HTTP ${response.status}). You can still use Tap Wall or Manual Mask.`
    );
  }

  return {
    sceneType: payload?.sceneType === 'exterior' ? 'exterior' : 'interior',
    surfaces: Array.isArray(payload?.surfaces) ? payload.surfaces : [],
    exclusions: Array.isArray(payload?.exclusions) ? payload.exclusions : [],
  };
}

function toNormalizedPoints(pts: AiPoint1000[]): PolygonPoint[] {
  return pts.map((p) => ({
    nx: Math.max(0, Math.min(1, p.x / 1000)),
    ny: Math.max(0, Math.min(1, p.y / 1000)),
  }));
}

/**
 * Synthesizes crisp, edge-aligned, obstacle-excluded architectural surface masks
 * from Gemini Vision surface + exclusion polygons.
 *
 * - Carves out every detected window, piece of furniture, floor, curtain, TV, artwork, sky, and plant.
 * - Uses seed-anchored color-coherence filtering inside broad walls/ceilings so un-listed wall decor
 *   or dark furniture edges protruding across polygon borders are automatically rejected.
 * - Runs He et al. Guided Image Filtering across the full frame for sub-pixel clean boundaries.
 */
export function synthesizeDetectedPhotoMask(
  baseMask: LoadedSemanticMask,
  detection: AiPhotoDetectionResult
): {
  mask: LoadedSemanticMask;
  excludedCount: number;
} {
  const { width, height, baseRGBA, guideLuma } = baseMask;
  const n = width * height;

  // 1. Rasterize all foreground exclusion polygons (windows, furniture, floor, curtains, sky, plants)
  const exclusionMap = new Uint8Array(n);
  for (const ex of detection.exclusions) {
    if (!ex.polygon || ex.polygon.length < 3) continue;
    const normPts = toNormalizedPoints(ex.polygon);
    scanlineFillPolygon(normPts, width, height, (y, xs, xe) => {
      const row = y * width;
      for (let x = xs; x <= xe; x++) {
        exclusionMap[row + x] = 1;
      }
    });
  }

  // Dilate exclusion map by 1px to prevent faint color fringes on dark window/furniture rims
  const dilatedExcl = new Uint8Array(exclusionMap);
  for (let y = 1; y < height - 1; y++) {
    const row = y * width;
    for (let x = 1; x < width - 1; x++) {
      const i = row + x;
      if (
        exclusionMap[i] ||
        exclusionMap[i - 1] ||
        exclusionMap[i + 1] ||
        exclusionMap[i - width] ||
        exclusionMap[i + width]
      ) {
        dilatedExcl[i] = 1;
      }
    }
  }

  // 2. Sort surfaces so broad background walls/ceilings paint first, and trims/pillars/woodwork layer cleanly on top
  const sortedSurfaces = [...detection.surfaces].sort(
    (a, b) => (a.layerOrder || 1) - (b.layerOrder || 1)
  );

  const idMap = new Uint8Array(n);
  const builtSurfaces: SemanticWallSurface[] = [];
  const surfaceMeanY: Record<number, number> = {};
  const usedLabels = new Map<string, number>();

  // Scratch buffers reused across surfaces
  const polyCandidate = new Uint8Array(n);
  const visited = new Uint8Array(n);
  const queue = new Int32Array(n);

  let nextId = 1;

  for (const surf of sortedSurfaces) {
    if (nextId >= 254) break;
    if (!surf.polygon || surf.polygon.length < 3) continue;

    const normPts = toNormalizedPoints(surf.polygon);
    polyCandidate.fill(0);

    let polyPixCount = 0;
    const bbox = scanlineFillPolygon(normPts, width, height, (y, xs, xe) => {
      const row = y * width;
      for (let x = xs; x <= xe; x++) {
        const idx = row + x;
        if (!dilatedExcl[idx]) {
          polyCandidate[idx] = 1;
          polyPixCount++;
        }
      }
    });

    const isNarrowDetail =
      surf.category === 'trim_border' ||
      surf.category === 'pillar' ||
      surf.category === 'woodwork' ||
      surf.category === 'architectural_detail';
    const minPixels = isNarrowDetail ? 90 : Math.max(220, Math.floor(n * 0.0018));

    if (!bbox || polyPixCount < minPixels) continue;

    // Collect valid interior seed pixels strictly inside polyCandidate
    const validSeeds: number[] = [];
    for (const sp of surf.seedPoints || []) {
      const sx = Math.max(0, Math.min(width - 1, Math.round((sp.x / 1000) * (width - 1))));
      const sy = Math.max(0, Math.min(height - 1, Math.round((sp.y / 1000) * (height - 1))));
      const sIdx = sy * width + sx;
      if (polyCandidate[sIdx]) {
        validSeeds.push(sIdx);
      } else {
        // Check a small 14px neighborhood in case the seed landed just on a small excluded object
        let found = -1;
        for (let rad = 3; rad <= 14 && found < 0; rad += 3) {
          const offsets = [
            [rad, 0],
            [-rad, 0],
            [0, rad],
            [0, -rad],
          ];
          for (const [dx, dy] of offsets) {
            const nx = sx + dx;
            const ny = sy + dy;
            if (nx >= 0 && nx < width && ny >= 0 && ny < height && polyCandidate[ny * width + nx]) {
              found = ny * width + nx;
              break;
            }
          }
        }
        if (found >= 0) validSeeds.push(found);
      }
    }

    // Fallback seed: sample interior centroid of the valid polygon pixels
    if (validSeeds.length === 0) {
      let cxSum = 0;
      let cySum = 0;
      let cCnt = 0;
      for (let y = bbox.minY; y <= bbox.maxY; y += 3) {
        const row = y * width;
        for (let x = bbox.minX; x <= bbox.maxX; x += 3) {
          if (polyCandidate[row + x]) {
            cxSum += x;
            cySum += y;
            cCnt++;
          }
        }
      }
      if (cCnt > 0) {
        const mx = Math.round(cxSum / cCnt);
        const my = Math.round(cySum / cCnt);
        if (polyCandidate[my * width + mx]) {
          validSeeds.push(my * width + mx);
        }
      }
    }

    // Compute representative seed RGB samples (robust to lighting gradients across a wall)
    const seedSamples: { r: number; g: number; b: number; y: number }[] = [];
    for (const sIdx of validSeeds) {
      // Average a tiny 3x3 patch around each seed to suppress camera noise
      const sx = sIdx % width;
      const sy = (sIdx - sx) / width;
      let rS = 0,
        gS = 0,
        bS = 0,
        yS = 0,
        cnt = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = sx + dx;
          const ny = sy + dy;
          if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
          const idx = ny * width + nx;
          if (!polyCandidate[idx]) continue;
          const p = idx * 4;
          rS += baseRGBA[p];
          gS += baseRGBA[p + 1];
          bS += baseRGBA[p + 2];
          yS += guideLuma[idx];
          cnt++;
        }
      }
      if (cnt > 0) {
        seedSamples.push({ r: rS / cnt, g: gS / cnt, b: bS / cnt, y: yS / cnt });
      }
    }

    // Textured/patterned categories (woodwork, roof_tiles) have inherent colour variation —
    // trust the clean AI polygon minus exclusions directly so wood grain / roof ridges remain intact.
    const useColorCoherence =
      surf.category !== 'woodwork' &&
      surf.category !== 'roof_tiles' &&
      seedSamples.length > 0 &&
      !isNarrowDetail;

    const acceptedPixels: number[] = [];

    if (useColorCoherence) {
      // Seed-anchored bounded flood-fill inside polyCandidate:
      // Generous luminance tolerance preserves natural window shadows & corner falloff,
      // while rejecting abrupt foreign chroma/contrast obstacles (dark frames, plants, furniture rims).
      visited.fill(0);
      let head = 0;
      let tail = 0;
      for (const sIdx of validSeeds) {
        if (!visited[sIdx]) {
          visited[sIdx] = 1;
          queue[tail++] = sIdx;
        }
      }

      const maxStepLuma = 0.11;
      const maxStepRgbSq = 58 * 58;
      // Chroma distance threshold (difference from neutral-normalized seed RGB)
      const maxSeedChromaSq = 68 * 68;
      const maxSeedGlobalSq = 115 * 115;

      while (head < tail) {
        const curr = queue[head++];
        acceptedPixels.push(curr);
        const cx = curr % width;
        const cy = (curr - cx) / width;
        const cY = guideLuma[curr];
        const cp = curr * 4;
        const cR = baseRGBA[cp];
        const cG = baseRGBA[cp + 1];
        const cB = baseRGBA[cp + 2];

        for (let k = 0; k < 4; k++) {
          let nb = -1;
          if (k === 0 && cx > bbox.minX) nb = curr - 1;
          else if (k === 1 && cx < bbox.maxX) nb = curr + 1;
          else if (k === 2 && cy > bbox.minY) nb = curr - width;
          else if (k === 3 && cy < bbox.maxY) nb = curr + width;
          if (nb < 0 || visited[nb] || !polyCandidate[nb]) continue;

          if (Math.abs(guideLuma[nb] - cY) > maxStepLuma) continue;
          const np = nb * 4;
          const nR = baseRGBA[np];
          const nG = baseRGBA[np + 1];
          const nB = baseRGBA[np + 2];

          const drS = nR - cR;
          const dgS = nG - cG;
          const dbS = nB - cB;
          if (drS * drS + dgS * dgS + dbS * dbS > maxStepRgbSq) continue;

          // Compare to closest seed sample (allows multi-seed walls across sun/shadow zones)
          let matchesAnySeed = false;
          const nAvg = (nR + nG + nB) / 3;
          const nCr = nR - nAvg;
          const nCg = nG - nAvg;
          const nCb = nB - nAvg;

          for (let s = 0; s < seedSamples.length; s++) {
            const ss = seedSamples[s];
            const dr = nR - ss.r;
            const dg = nG - ss.g;
            const db = nB - ss.b;
            const gSq = dr * dr + dg * dg + db * db;
            if (gSq > maxSeedGlobalSq) continue;

            const sAvg = (ss.r + ss.g + ss.b) / 3;
            const dCr = nCr - (ss.r - sAvg);
            const dCg = nCg - (ss.g - sAvg);
            const dCb = nCb - (ss.b - sAvg);
            if (dCr * dCr + dCg * dCg + dCb * dCb <= maxSeedChromaSq) {
              matchesAnySeed = true;
              break;
            }
          }

          if (matchesAnySeed) {
            visited[nb] = 1;
            queue[tail++] = nb;
          }
        }
      }
    }

    // If seeded refinement captured too little (< 22% of the AI polygon — e.g. heavy patterned wallpaper or harsh blinds shadow),
    // gracefully fall back to the clean obstacle-excluded AI polygon so the user never gets a half-missing wall.
    const usePolygonDirectly = !useColorCoherence || acceptedPixels.length < polyPixCount * 0.22;

    const assignedId = nextId++;
    let finalCount = 0;
    let sumY = 0;
    let sumX = 0;
    let sumPosY = 0;

    if (usePolygonDirectly) {
      for (let y = bbox.minY; y <= bbox.maxY; y++) {
        const row = y * width;
        for (let x = bbox.minX; x <= bbox.maxX; x++) {
          const idx = row + x;
          if (polyCandidate[idx]) {
            idMap[idx] = assignedId;
            finalCount++;
            sumY += guideLuma[idx];
            sumX += x;
            sumPosY += y;
          }
        }
      }
    } else {
      for (let i = 0; i < acceptedPixels.length; i++) {
        const idx = acceptedPixels[i];
        idMap[idx] = assignedId;
        finalCount++;
        sumY += guideLuma[idx];
        const x = idx % width;
        sumX += x;
        sumPosY += (idx - x) / width;
      }
    }

    if (finalCount < minPixels) {
      nextId--;
      continue;
    }

    // Deduplicate identical labels gracefully ("Pillar" -> "Pillar 2")
    const baseLabel = surf.label.trim() || `Surface ${assignedId}`;
    const labelKey = baseLabel.toLowerCase();
    const seen = (usedLabels.get(labelKey) || 0) + 1;
    usedLabels.set(labelKey, seen);
    const uniqueLabel = seen > 1 ? `${baseLabel} ${seen}` : baseLabel;

    const meanY = Math.max(0.24, Math.min(0.88, sumY / finalCount));
    surfaceMeanY[assignedId] = meanY;

    builtSurfaces.push({
      id: assignedId,
      label: uniqueLabel,
      category: surf.category,
      pixelCount: finalCount,
      coverageRatio: finalCount / n,
      meanY,
      centroid: {
        x: sumX / finalCount / width,
        y: sumPosY / finalCount / height,
      },
      isUserAdded: true,
    });
  }

  // 3. Recompute final stats (in case layer 3 trims/pillars overwrote parts of layer 1 walls)
  const nextMask: LoadedSemanticMask = {
    ...baseMask,
    idMap,
    packedSurfaceRGBA: new Uint8ClampedArray(n * 4),
    surfaces: builtSurfaces,
    surfaceMeanY,
  };

  syncMaskSurfaceStats(nextMask);
  // Drop any surface completely occluded after layering
  nextMask.surfaces = nextMask.surfaces.filter((s) => s.pixelCount >= 60);

  // 4. Full-frame He et al. Guided Image Filter packing for sub-pixel anti-aliased edges
  repackDualSurfaceRegion(nextMask, 0, 0, width - 1, height - 1);

  return {
    mask: nextMask,
    excludedCount: detection.exclusions.length,
  };
}

/**
 * Expands an EXISTING surface by running an edge-aware flood-fill from (nx, ny)
 * and merging the filled pixels into `targetSurfaceId`. Great for adding missed wall corners.
 */
export function expandSurfaceAtPoint(
  mask: LoadedSemanticMask,
  targetSurfaceId: number,
  nx: number,
  ny: number,
  tolerance = 36
): MaskDirtyPatch | null {
  const { width, height, baseRGBA, guideLuma, idMap } = mask;
  const n = width * height;
  const sx = Math.max(1, Math.min(width - 2, Math.floor(nx * width)));
  const sy = Math.max(1, Math.min(height - 2, Math.floor(ny * height)));
  const seedIdx = sy * width + sx;

  const sp = seedIdx * 4;
  const seedR = baseRGBA[sp];
  const seedG = baseRGBA[sp + 1];
  const seedB = baseRGBA[sp + 2];

  const tolScale = 0.65 + (tolerance / 50) * 0.75;
  const maxGlobalSq = Math.round(52 * tolScale) ** 2;
  const maxStepLuma = 0.048 * tolScale;
  const maxStepRgbSq = Math.round(26 * tolScale) ** 2;

  const visited = new Uint8Array(n);
  const queue = new Int32Array(n);
  let head = 0;
  let tail = 0;
  queue[tail++] = seedIdx;
  visited[seedIdx] = 1;

  const collected = new Int32Array(Math.floor(n * 0.25));
  let colLen = 0;
  let minX = sx,
    maxX = sx,
    minY = sy,
    maxY = sy;

  while (head < tail && colLen < collected.length) {
    const curr = queue[head++];
    collected[colLen++] = curr;
    const cx = curr % width;
    const cy = (curr - cx) / width;
    if (cx < minX) minX = cx;
    if (cx > maxX) maxX = cx;
    if (cy < minY) minY = cy;
    if (cy > maxY) maxY = cy;

    const cY = guideLuma[curr];
    const cp = curr * 4;
    const cR = baseRGBA[cp];
    const cG = baseRGBA[cp + 1];
    const cB = baseRGBA[cp + 2];

    for (let k = 0; k < 4; k++) {
      let nb = -1;
      if (k === 0 && cx > 1) nb = curr - 1;
      else if (k === 1 && cx < width - 2) nb = curr + 1;
      else if (k === 2 && cy > 1) nb = curr - width;
      else if (k === 3 && cy < height - 2) nb = curr + width;
      if (nb < 0 || visited[nb]) continue;

      if (Math.abs(guideLuma[nb] - cY) > maxStepLuma) continue;
      const np = nb * 4;
      const nR = baseRGBA[np];
      const nG = baseRGBA[np + 1];
      const nB = baseRGBA[np + 2];

      const drS = nR - cR;
      const dgS = nG - cG;
      const dbS = nB - cB;
      if (drS * drS + dgS * dgS + dbS * dbS > maxStepRgbSq) continue;

      const dr = nR - seedR;
      const dg = nG - seedG;
      const db = nB - seedB;
      const gDistSq = 0.9 * dr * dr + 1.3 * dg * dg + 0.85 * db * db;
      if (gDistSq <= maxGlobalSq) {
        visited[nb] = 1;
        queue[tail++] = nb;
      }
    }
  }

  if (colLen < 30) return null;

  for (let i = 0; i < colLen; i++) {
    idMap[collected[i]] = targetSurfaceId;
  }

  const patch = repackDualSurfaceRegion(mask, minX, minY, maxX, maxY);
  syncMaskSurfaceStats(mask);
  return patch;
}

/**
 * Deletes a surface completely from the photo mask and repacks its dirty bounding box.
 */
export function deletePhotoSurface(
  mask: LoadedSemanticMask,
  surfaceId: number
): MaskDirtyPatch | null {
  const { width, height, idMap } = mask;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const idx = row + x;
      if (idMap[idx] === surfaceId) {
        idMap[idx] = 0;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  mask.surfaces = mask.surfaces.filter((s) => s.id !== surfaceId);
  const nextMean = { ...mask.surfaceMeanY };
  delete nextMean[surfaceId];
  mask.surfaceMeanY = nextMean;

  if (maxX < minX || maxY < minY) return null;
  return repackDualSurfaceRegion(mask, minX, minY, maxX, maxY);
}

/**
 * Renames (and optionally re-categorizes) a photo surface cleanly.
 */
export function renamePhotoSurface(
  mask: LoadedSemanticMask,
  surfaceId: number,
  newLabel: string,
  newCategory?: SurfaceCategoryId
): LoadedSemanticMask {
  const cleanLabel = newLabel.trim().slice(0, 48);
  if (!cleanLabel) return mask;
  mask.surfaces = mask.surfaces.map((s) =>
    s.id === surfaceId
      ? {
          ...s,
          label: cleanLabel,
          category: newCategory ?? s.category,
        }
      : s
  );
  return mask;
}
