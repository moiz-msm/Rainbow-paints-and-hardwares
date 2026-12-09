import React, { useEffect, useRef, useState, useCallback } from 'react';
import { MoveHorizontal, Crosshair, Paintbrush, Eraser, MapPin } from 'lucide-react';
import {
  MultiSurfaceWebGLCompositor,
  type MultiSurfacePaint,
  type MultiSurfaceRenderState,
  type ViewportUvCrop,
} from '../../lib/visualizer/multiSurfaceCompositor';
import {
  addSurfaceAtPoint,
  applyPolygonSurfaceDraft,
  buildRefinedSemanticMask,
  captureMaskUndoSnapshot,
  paintBrushStrokeSegment,
  repackDualSurfaceRegion,
  restoreMaskUndoSnapshot,
  syncMaskSurfaceStats,
  type LoadedSemanticMask,
  type MaskUndoSnapshot,
  type PolygonBBox,
  type PolygonPoint,
  type SemanticWallSurface,
  type SurfaceCategoryId,
} from '../../lib/visualizer/semanticMaskLoader';
import type { CompareMode } from '../../lib/visualizer/webglCompositor';
import type { LightingTemp } from '../../lib/visualizer/colorScience';
import type { RoomPreset } from '../../lib/visualizer/roomPresets';

export type MaskRefineTool = 'none' | 'polygon' | 'detect' | 'brush_add' | 'brush_erase';

export interface PolygonActionSignal {
  type: 'undo_point' | 'clear' | 'commit_and_new' | 'commit_and_done';
  seq: number;
}

export interface StageCaptureOptions {
  width?: number;
  height?: number;
  panX?: number;
}

export type StageCaptureFn = (opts?: StageCaptureOptions) => HTMLCanvasElement | null;

/** Persistent in-memory decoded semantic mask cache so revisiting any scene is instant */
const semanticMaskCache = new Map<string, LoadedSemanticMask>();

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Zero-distortion aspect-preserving cover UV crop.
 * Never stretches or compresses the architectural image at any aspect ratio.
 */
export function computeCoverUvCrop(
  srcW: number,
  srcH: number,
  targetAspect: number,
  panX01 = 0.5
): ViewportUvCrop {
  const srcAspect = srcW / Math.max(1, srcH);
  if (Math.abs(srcAspect - targetAspect) < 0.015) {
    return { scaleX: 1, scaleY: 1, offsetX: 0, offsetY: 0 };
  }
  if (srcAspect > targetAspect) {
    const scaleX = targetAspect / srcAspect;
    const clampedPan = Math.max(0, Math.min(1, panX01));
    return {
      scaleX,
      scaleY: 1,
      offsetX: clampedPan * (1 - scaleX),
      offsetY: 0,
    };
  }
  const scaleY = srcAspect / targetAspect;
  return {
    scaleX: 1,
    scaleY,
    offsetX: 0,
    offsetY: 0.5 * (1 - scaleY),
  };
}

interface HDArchitecturalStageProps {
  room: RoomPreset;
  surfacesA: Record<number, MultiSurfacePaint>;
  surfacesB?: Record<number, MultiSurfacePaint>;
  lighting: LightingTemp;
  compareMode: CompareMode;
  splitX: number;
  onSplitChange: (x: number) => void;
  selectedSurfaceIds: number[];
  refineTool?: MaskRefineTool;
  detectCategory?: SurfaceCategoryId;
  brushRadiusNorm?: number;
  maskUndoSignal?: number;
  polygonActionSignal?: PolygonActionSignal;
  onMaskUndoCountChange?: (count: number) => void;
  onPolygonDraftChange?: (info: { pointCount: number; surfaceId: number | null }) => void;
  onSelectDraftSurface?: (surfaceId: number) => void;
  onSurfacesReady: (
    surfaces: SemanticWallSurface[],
    surfaceMeanY: Record<number, number>
  ) => void;
  onTapSurface: (surfaceId: number, newlyAdded?: boolean) => void;
  onCaptureReady?: (capture: StageCaptureFn) => void;
}

const FULL_UV_CROP: ViewportUvCrop = { scaleX: 1, scaleY: 1, offsetX: 0, offsetY: 0 };

export default function HDArchitecturalStage({
  room,
  surfacesA,
  surfacesB,
  lighting,
  compareMode,
  splitX,
  onSplitChange,
  selectedSurfaceIds,
  refineTool = 'none',
  detectCategory,
  brushRadiusNorm = 0.026,
  maskUndoSignal = 0,
  polygonActionSignal,
  onMaskUndoCountChange,
  onPolygonDraftChange,
  onSelectDraftSurface,
  onSurfacesReady,
  onTapSurface,
  onCaptureReady,
}: HDArchitecturalStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const compositorRef = useRef<MultiSurfaceWebGLCompositor | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const brushCursorRef = useRef<HTMLDivElement | null>(null);
  const maskResultRef = useRef<LoadedSemanticMask | null>(null);
  const maskUndoStackRef = useRef<MaskUndoSnapshot[]>([]);
  const brushRafRef = useRef<number>(0);

  const [hoveredSurfaceId, setHoveredSurfaceId] = useState<number>(0);
  const [isLoadingRoom, setIsLoadingRoom] = useState(true);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);
  const [srcDims, setSrcDims] = useState<{ w: number; h: number }>({ w: 1600, h: 900 });

  // Manual Pointer / Polygon Masking live state
  const [polyPoints, setPolyPoints] = useState<PolygonPoint[]>([]);
  const polyPointsRef = useRef<PolygonPoint[]>([]);
  polyPointsRef.current = polyPoints;
  const [hoverCursorUv, setHoverCursorUv] = useState<PolygonPoint | null>(null);
  const [draggingPinIdx, setDraggingPinIdx] = useState<number | null>(null);
  const [draftSurfaceId, setDraftSurfaceId] = useState<number | null>(null);
  const polyDraftRef = useRef<{
    baseIdMap: Uint8Array | null;
    bbox: PolygonBBox | null;
    surfaceId: number | null;
    undoPushed: boolean;
  }>({ baseIdMap: null, bbox: null, surfaceId: null, undoPushed: false });

  const pointerDownRef = useRef<{
    x: number;
    y: number;
    isBrushing: boolean;
    draggingPinIdx?: number;
    lastUv?: { nx: number; ny: number };
    seedLuma?: number;
    dirty?: boolean;
  } | null>(null);

  const latestRenderStateRef = useRef<MultiSurfaceRenderState | null>(null);

  const onSurfacesReadyRef = useRef(onSurfacesReady);
  onSurfacesReadyRef.current = onSurfacesReady;
  const onMaskUndoCountChangeRef = useRef(onMaskUndoCountChange);
  onMaskUndoCountChangeRef.current = onMaskUndoCountChange;
  const onPolygonDraftChangeRef = useRef(onPolygonDraftChange);
  onPolygonDraftChangeRef.current = onPolygonDraftChange;
  const onSelectDraftSurfaceRef = useRef(onSelectDraftSurface);
  onSelectDraftSurfaceRef.current = onSelectDraftSurface;

  const activeBaseUrl = room.baseUrl;
  const activeMaskUrl = room.maskUrl;
  const activeSurfaceDefs = room.surfaceDefs;
  const cacheKey = `${room.id}:landscape`;

  useEffect(() => {
    maskUndoStackRef.current = [];
    onMaskUndoCountChangeRef.current?.(0);
    setPolyPoints([]);
    setDraftSurfaceId(null);
    setDraggingPinIdx(null);
    polyDraftRef.current = { baseIdMap: null, bbox: null, surfaceId: null, undoPushed: false };
    onPolygonDraftChangeRef.current?.({ pointCount: 0, surfaceId: null });
  }, [room.id]);

  // Execute instant Mask Undo when parent increments maskUndoSignal
  const prevUndoSignalRef = useRef(maskUndoSignal);
  useEffect(() => {
    if (maskUndoSignal === prevUndoSignalRef.current) return;
    prevUndoSignalRef.current = maskUndoSignal;
    const seg = maskResultRef.current;
    const prevSnap = maskUndoStackRef.current.pop();
    if (!seg || !prevSnap) return;

    const restored = restoreMaskUndoSnapshot(seg, prevSnap);
    maskResultRef.current = restored;
    semanticMaskCache.set(cacheKey, restored);
    onMaskUndoCountChangeRef.current?.(maskUndoStackRef.current.length);

    if (compositorRef.current) {
      compositorRef.current.setSurfaceMaskBytes(
        restored.packedSurfaceRGBA,
        restored.width,
        restored.height
      );
      if (latestRenderStateRef.current) {
        const nextState: MultiSurfaceRenderState = {
          ...latestRenderStateRef.current,
          surfaceMeanY: restored.surfaceMeanY,
        };
        latestRenderStateRef.current = nextState;
        compositorRef.current.render(nextState);
      }
    }
    onSurfacesReadyRef.current(restored.surfaces, restored.surfaceMeanY);
  }, [maskUndoSignal, cacheKey]);

  useEffect(() => {
    return () => {
      if (brushRafRef.current) cancelAnimationFrame(brushRafRef.current);
    };
  }, []);

  // Initialize WebGL2 Multi-Surface Compositor + synchronous clean offscreen capture
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const comp = new MultiSurfaceWebGLCompositor(canvas);
    compositorRef.current = comp;

    onCaptureReady?.((opts?: StageCaptureOptions) => {
      const c = canvasRef.current;
      const cmp = compositorRef.current;
      const snap = latestRenderStateRef.current;
      if (!c || !cmp || !snap) return null;

      const src = cmp.getSourceDimensions();
      const targetW = opts?.width ?? src.width;
      const targetH = opts?.height ?? src.height;
      const exportAspect = targetW / Math.max(1, targetH);
      const exportCrop = computeCoverUvCrop(
        src.width,
        src.height,
        exportAspect,
        opts?.panX ?? 0.5
      );

      const prevW = c.width;
      const prevH = c.height;

      cmp.setOutputSize(targetW, targetH);
      cmp.render({
        ...snap,
        uvCrop: exportCrop,
        selectedSurfaceIds: [],
        hoverSurfaceId: 0,
        compareMode: 'none',
      });

      const out = document.createElement('canvas');
      out.width = targetW;
      out.height = targetH;
      const outCtx = out.getContext('2d');
      if (outCtx) {
        outCtx.drawImage(c, 0, 0, targetW, targetH);
      }

      cmp.setOutputSize(prevW, prevH);
      cmp.render(snap);

      return out;
    });

    return () => {
      comp.dispose();
      compositorRef.current = null;
    };
  }, [onCaptureReady]);

  // Load architectural photo + lossless multi-surface semantic mask PNG
  useEffect(() => {
    let active = true;
    setIsLoadingRoom(true);
    setHoveredSurfaceId(0);

    Promise.all([loadImage(activeBaseUrl), loadImage(activeMaskUrl)])
      .then(([baseImg, maskImg]) => {
        if (!active || !compositorRef.current) return;

        const runRefine = () => {
          if (!active || !compositorRef.current) return;

          let decoded = semanticMaskCache.get(cacheKey);
          if (!decoded) {
            decoded = buildRefinedSemanticMask(
              baseImg,
              maskImg,
              activeSurfaceDefs,
              room.isExterior
            );
            semanticMaskCache.set(cacheKey, decoded);
          }

          if (!active || !compositorRef.current || !decoded) return;
          maskResultRef.current = decoded;

          const natW = baseImg.naturalWidth || 1600;
          const natH = baseImg.naturalHeight || 900;
          setSrcDims({ w: natW, h: natH });

          compositorRef.current.setBaseImage(baseImg, decoded.globalMeanY);
          compositorRef.current.setSurfaceMaskBytes(
            decoded.packedSurfaceRGBA,
            decoded.width,
            decoded.height
          );
          onSurfacesReadyRef.current(decoded.surfaces, decoded.surfaceMeanY);
          setIsLoadingRoom(false);
        };

        window.requestAnimationFrame(runRefine);
      })
      .catch(() => {
        if (active) setIsLoadingRoom(false);
      });

    return () => {
      active = false;
    };
  }, [
    cacheKey,
    room.isExterior,
    activeBaseUrl,
    activeMaskUrl,
    activeSurfaceDefs,
  ]);

  // Render at 60fps in the scene's exact original natural aspect ratio
  useEffect(() => {
    if (isLoadingRoom || !compositorRef.current || !maskResultRef.current) return;

    const outW = Math.min(1600, srcDims.w);
    const outH = Math.max(16, Math.round(outW * (srcDims.h / Math.max(1, srcDims.w))));

    compositorRef.current.setOutputSize(outW, outH);

    const renderState: MultiSurfaceRenderState = {
      surfacesA,
      surfacesB,
      surfaceMeanY: maskResultRef.current.surfaceMeanY,
      lighting,
      compareMode,
      splitX,
      selectedSurfaceIds,
      hoverSurfaceId: hoveredSurfaceId,
      uvCrop: FULL_UV_CROP,
    };
    latestRenderStateRef.current = renderState;
    compositorRef.current.render(renderState);
  }, [
    isLoadingRoom,
    srcDims.w,
    srcDims.h,
    surfacesA,
    surfacesB,
    lighting,
    compareMode,
    splitX,
    selectedSurfaceIds,
    hoveredSurfaceId,
  ]);

  // Convert client pointer to exact source UV coordinates (original aspect ratio, zero crop)
  const pointerToSourceUv = useCallback(
    (clientX: number, clientY: number): { nx: number; ny: number } | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;

      const screenNx = (clientX - rect.left) / rect.width;
      const screenNy = (clientY - rect.top) / rect.height;
      if (screenNx < 0 || screenNx > 1 || screenNy < 0 || screenNy > 1) return null;

      return {
        nx: Math.max(0, Math.min(1, screenNx)),
        ny: Math.max(0, Math.min(1, screenNy)),
      };
    },
    []
  );

  const detectSurfaceAtPointer = useCallback(
    (clientX: number, clientY: number): number => {
      const uv = pointerToSourceUv(clientX, clientY);
      const seg = maskResultRef.current;
      if (!uv || !seg) return 0;

      const cx = Math.min(seg.width - 1, Math.max(0, Math.floor(uv.nx * seg.width)));
      const cy = Math.min(seg.height - 1, Math.max(0, Math.floor(uv.ny * seg.height)));

      const exact = seg.idMap[cy * seg.width + cx];
      if (exact > 0) return exact;

      for (let dy = -2; dy <= 2; dy += 2) {
        for (let dx = -2; dx <= 2; dx += 2) {
          const sx = Math.min(seg.width - 1, Math.max(0, cx + dx));
          const sy = Math.min(seg.height - 1, Math.max(0, cy + dy));
          const hit = seg.idMap[sy * seg.width + sx];
          if (hit > 0) return hit;
        }
      }
      return 0;
    },
    [pointerToSourceUv]
  );

  const pushMaskUndo = useCallback((mask: LoadedSemanticMask) => {
    maskUndoStackRef.current.push(captureMaskUndoSnapshot(mask));
    if (maskUndoStackRef.current.length > 15) {
      maskUndoStackRef.current.shift();
    }
    onMaskUndoCountChangeRef.current?.(maskUndoStackRef.current.length);
  }, []);

  const scheduleFastRender = useCallback((highlightIds?: number[]) => {
    if (highlightIds && latestRenderStateRef.current) {
      latestRenderStateRef.current = {
        ...latestRenderStateRef.current,
        selectedSurfaceIds: highlightIds,
      };
    }
    if (brushRafRef.current) return;
    brushRafRef.current = requestAnimationFrame(() => {
      brushRafRef.current = 0;
      if (compositorRef.current && latestRenderStateRef.current && maskResultRef.current) {
        latestRenderStateRef.current.surfaceMeanY = maskResultRef.current.surfaceMeanY;
        compositorRef.current.render(latestRenderStateRef.current);
      }
    });
  }, []);

  const updateBrushCursorVisual = useCallback(
    (clientX: number, clientY: number, visible: boolean) => {
      const el = brushCursorRef.current;
      const container = containerRef.current;
      if (!el || !container) return;
      if (!visible || (refineTool !== 'brush_add' && refineTool !== 'brush_erase')) {
        el.style.opacity = '0';
        return;
      }
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const diam = Math.max(
        14,
        Math.round(brushRadiusNorm * 2 * Math.min(rect.width, rect.height))
      );
      el.style.width = `${diam}px`;
      el.style.height = `${diam}px`;
      el.style.transform = `translate3d(${x - diam / 2}px, ${y - diam / 2}px, 0)`;
      el.style.opacity = '1';
    },
    [refineTool, brushRadiusNorm]
  );

  // Revert an active polygon draft back to its pre-draft idMap state
  const revertPolygonDraftPixels = useCallback(
    (popUndo: boolean) => {
      const seg = maskResultRef.current;
      const draft = polyDraftRef.current;
      if (!seg || !draft.baseIdMap) return;

      if (draft.bbox) {
        const { width, idMap } = seg;
        for (let y = draft.bbox.minY; y <= draft.bbox.maxY; y++) {
          const row = y * width;
          for (let x = draft.bbox.minX; x <= draft.bbox.maxX; x++) {
            idMap[row + x] = draft.baseIdMap[row + x];
          }
        }
        const patch = repackDualSurfaceRegion(
          seg,
          draft.bbox.minX,
          draft.bbox.minY,
          draft.bbox.maxX,
          draft.bbox.maxY
        );
        if (compositorRef.current) {
          compositorRef.current.updateSurfaceMaskSubRect(
            patch.patchRGBA,
            patch.x,
            patch.y,
            patch.w,
            patch.h
          );
        }
      }

      if (draft.surfaceId) {
        seg.surfaces = seg.surfaces.filter((s) => s.id !== draft.surfaceId);
        const nextMean = { ...seg.surfaceMeanY };
        delete nextMean[draft.surfaceId];
        seg.surfaceMeanY = nextMean;
      }

      if (popUndo && draft.undoPushed) {
        maskUndoStackRef.current.pop();
        onMaskUndoCountChangeRef.current?.(maskUndoStackRef.current.length);
      }

      polyDraftRef.current = { baseIdMap: null, bbox: null, surfaceId: null, undoPushed: false };
      setDraftSurfaceId(null);
      semanticMaskCache.set(cacheKey, seg);
      onSurfacesReadyRef.current(seg.surfaces, seg.surfaceMeanY);
      scheduleFastRender([]);
    },
    [cacheKey, scheduleFastRender]
  );

  // Rasterize current polygon pointers into the WebGL2 mask in real time (<3ms)
  const syncPolygonDraftToGPU = useCallback(
    (nextPoints: PolygonPoint[], isFinalizing = false) => {
      const seg = maskResultRef.current;
      if (!seg) return;

      if (nextPoints.length < 3) {
        if (polyDraftRef.current.surfaceId) {
          revertPolygonDraftPixels(true);
        }
        onPolygonDraftChangeRef.current?.({ pointCount: nextPoints.length, surfaceId: null });
        return;
      }

      if (!polyDraftRef.current.baseIdMap) {
        pushMaskUndo(seg);
        polyDraftRef.current = {
          baseIdMap: new Uint8Array(seg.idMap),
          bbox: null,
          surfaceId: null,
          undoPushed: true,
        };
      }

      const cat: SurfaceCategoryId =
        detectCategory || (room.isExterior ? 'architectural_detail' : 'accent_wall');
      const wasNew = !polyDraftRef.current.surfaceId;

      const res = applyPolygonSurfaceDraft(
        seg,
        polyDraftRef.current.baseIdMap,
        polyDraftRef.current.bbox,
        nextPoints,
        polyDraftRef.current.surfaceId,
        cat
      );

      if (!res) return;

      polyDraftRef.current.bbox = res.bbox;
      polyDraftRef.current.surfaceId = res.surfaceId;
      setDraftSurfaceId(res.surfaceId);
      semanticMaskCache.set(cacheKey, seg);

      if (compositorRef.current) {
        compositorRef.current.updateSurfaceMaskSubRect(
          res.patch.patchRGBA,
          res.patch.x,
          res.patch.y,
          res.patch.w,
          res.patch.h
        );
      }

      scheduleFastRender([res.surfaceId]);

      if (wasNew || isFinalizing) {
        onSurfacesReadyRef.current(seg.surfaces, seg.surfaceMeanY);
        onSelectDraftSurfaceRef.current?.(res.surfaceId);
      }

      onPolygonDraftChangeRef.current?.({
        pointCount: nextPoints.length,
        surfaceId: res.surfaceId,
      });
    },
    [cacheKey, detectCategory, pushMaskUndo, revertPolygonDraftPixels, room.isExterior, scheduleFastRender]
  );

  // Commit current polygon draft as a permanent surface and clear overlay handles
  const commitPolygonDraft = useCallback(() => {
    const seg = maskResultRef.current;
    const sid = polyDraftRef.current.surfaceId;
    if (seg && sid) {
      const synced = syncMaskSurfaceStats(seg);
      maskResultRef.current = synced;
      semanticMaskCache.set(cacheKey, synced);
      onSurfacesReadyRef.current(synced.surfaces, synced.surfaceMeanY);
      onSelectDraftSurfaceRef.current?.(sid);
    }
    polyDraftRef.current = { baseIdMap: null, bbox: null, surfaceId: null, undoPushed: false };
    setPolyPoints([]);
    setDraftSurfaceId(null);
    setDraggingPinIdx(null);
    setHoverCursorUv(null);
    onPolygonDraftChangeRef.current?.({ pointCount: 0, surfaceId: null });
  }, [cacheKey]);

  // If user switches away from polygon tool, commit any valid 3+ pointer mask cleanly
  const prevRefineToolRef = useRef<MaskRefineTool>(refineTool);
  useEffect(() => {
    if (prevRefineToolRef.current === 'polygon' && refineTool !== 'polygon') {
      if (polyDraftRef.current.surfaceId) {
        commitPolygonDraft();
      } else {
        setPolyPoints([]);
        setHoverCursorUv(null);
        setDraggingPinIdx(null);
        onPolygonDraftChangeRef.current?.({ pointCount: 0, surfaceId: null });
      }
    }
    prevRefineToolRef.current = refineTool;
  }, [refineTool, commitPolygonDraft]);

  // Handle imperative toolbar actions from VisualizerSection (Undo Point, Clear, Save & New, Done)
  const prevPolySeqRef = useRef<number>(polygonActionSignal?.seq ?? 0);
  useEffect(() => {
    if (!polygonActionSignal || polygonActionSignal.seq === prevPolySeqRef.current) return;
    prevPolySeqRef.current = polygonActionSignal.seq;

    if (polygonActionSignal.type === 'undo_point') {
      const prev = polyPointsRef.current;
      if (prev.length > 0) {
        const next = prev.slice(0, -1);
        polyPointsRef.current = next;
        setPolyPoints(next);
        syncPolygonDraftToGPU(next, true);
      }
    } else if (polygonActionSignal.type === 'clear') {
      revertPolygonDraftPixels(true);
      setPolyPoints([]);
      setHoverCursorUv(null);
      setDraggingPinIdx(null);
      onPolygonDraftChangeRef.current?.({ pointCount: 0, surfaceId: null });
    } else if (
      polygonActionSignal.type === 'commit_and_new' ||
      polygonActionSignal.type === 'commit_and_done'
    ) {
      commitPolygonDraft();
    }
  }, [polygonActionSignal, syncPolygonDraftToGPU, revertPolygonDraftPixels, commitPolygonDraft]);

  // Update category of live draft polygon if user changes category dropdown while drawing
  useEffect(() => {
    if (refineTool !== 'polygon' || polyPoints.length < 3 || !polyDraftRef.current.surfaceId) {
      return;
    }
    syncPolygonDraftToGPU(polyPoints, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detectCategory]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingSplit || isLoadingRoom) return;

    // Manual Pointer / Polygon Masking Mode
    if (refineTool === 'polygon') {
      const uv = pointerToSourceUv(e.clientX, e.clientY);
      if (!uv) return;

      // Check if user grabbed an existing pointer handle to drag/reposition it
      const rect = containerRef.current?.getBoundingClientRect();
      const hitNormX = rect ? 18 / Math.max(1, rect.width) : 0.025;
      const hitNormY = rect ? 18 / Math.max(1, rect.height) : 0.032;

      const hitPin = polyPoints.findIndex(
        (p) => Math.abs(p.nx - uv.nx) <= hitNormX && Math.abs(p.ny - uv.ny) <= hitNormY
      );

      if (hitPin >= 0) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
        setDraggingPinIdx(hitPin);
        pointerDownRef.current = {
          x: e.clientX,
          y: e.clientY,
          isBrushing: false,
          draggingPinIdx: hitPin,
          dirty: false,
        };
        return;
      }

      // Check if user tapped a midpoint '+' handle between two edges to insert a corner
      if (polyPoints.length >= 3) {
        for (let i = 0; i < polyPoints.length; i++) {
          const a = polyPoints[i];
          const b = polyPoints[(i + 1) % polyPoints.length];
          const mx = (a.nx + b.nx) * 0.5;
          const my = (a.ny + b.ny) * 0.5;
          if (Math.abs(mx - uv.nx) <= hitNormX * 0.85 && Math.abs(my - uv.ny) <= hitNormY * 0.85) {
            const insertIdx = i + 1;
            const nextPts = [
              ...polyPoints.slice(0, insertIdx),
              uv,
              ...polyPoints.slice(insertIdx),
            ];
            setPolyPoints(nextPts);
            syncPolygonDraftToGPU(nextPts, false);
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              // ignore
            }
            setDraggingPinIdx(insertIdx);
            pointerDownRef.current = {
              x: e.clientX,
              y: e.clientY,
              isBrushing: false,
              draggingPinIdx: insertIdx,
              dirty: true,
            };
            return;
          }
        }
      }

      // Otherwise record down coordinates to drop a new pointer on pointerUp
      pointerDownRef.current = {
        x: e.clientX,
        y: e.clientY,
        isBrushing: false,
      };
      return;
    }

    const isBrushTool = refineTool === 'brush_add' || refineTool === 'brush_erase';
    if (isBrushTool && selectedSurfaceIds.length > 0) {
      const seg = maskResultRef.current;
      const uv = pointerToSourceUv(e.clientX, e.clientY);
      const targetId = selectedSurfaceIds[0];
      if (!seg || !uv || !targetId) return;

      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if unsupported
      }

      pushMaskUndo(seg);

      const sx = Math.max(0, Math.min(seg.width - 1, Math.round(uv.nx * seg.width)));
      const sy = Math.max(0, Math.min(seg.height - 1, Math.round(uv.ny * seg.height)));
      const seedLuma = seg.guideLuma[sy * seg.width + sx];

      pointerDownRef.current = {
        x: e.clientX,
        y: e.clientY,
        isBrushing: true,
        lastUv: uv,
        seedLuma,
        dirty: true,
      };

      const mode = refineTool === 'brush_erase' ? 'erase' : 'add';
      const patch = paintBrushStrokeSegment(
        seg,
        targetId,
        uv.nx,
        uv.ny,
        uv.nx,
        uv.ny,
        brushRadiusNorm,
        mode,
        seedLuma
      );
      if (patch && compositorRef.current) {
        compositorRef.current.updateSurfaceMaskSubRect(
          patch.patchRGBA,
          patch.x,
          patch.y,
          patch.w,
          patch.h
        );
        scheduleFastRender();
      }
      updateBrushCursorVisual(e.clientX, e.clientY, true);
      return;
    }

    pointerDownRef.current = {
      x: e.clientX,
      y: e.clientY,
      isBrushing: false,
    };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingSplit && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      onSplitChange(Math.min(0.95, Math.max(0.05, (e.clientX - rect.left) / rect.width)));
      return;
    }

    if (refineTool === 'polygon') {
      const uv = pointerToSourceUv(e.clientX, e.clientY);
      if (e.pointerType === 'mouse') {
        setHoverCursorUv(uv);
      }
      const down = pointerDownRef.current;
      if (down && down.draggingPinIdx !== undefined && uv) {
        const idx = down.draggingPinIdx;
        down.dirty = true;
        const prev = polyPointsRef.current;
        if (idx >= 0 && idx < prev.length) {
          const next = [...prev];
          next[idx] = uv;
          polyPointsRef.current = next;
          setPolyPoints(next);
          syncPolygonDraftToGPU(next, false);
        }
      }
      return;
    }

    if (refineTool === 'brush_add' || refineTool === 'brush_erase') {
      updateBrushCursorVisual(e.clientX, e.clientY, true);
    }

    const down = pointerDownRef.current;
    if (down?.isBrushing) {
      const seg = maskResultRef.current;
      const targetId = selectedSurfaceIds[0];
      const uv = pointerToSourceUv(e.clientX, e.clientY);
      if (seg && targetId && uv) {
        const prevUv = down.lastUv || uv;
        const mode = refineTool === 'brush_erase' ? 'erase' : 'add';
        const patch = paintBrushStrokeSegment(
          seg,
          targetId,
          prevUv.nx,
          prevUv.ny,
          uv.nx,
          uv.ny,
          brushRadiusNorm,
          mode,
          down.seedLuma
        );
        down.lastUv = uv;
        down.dirty = true;
        if (patch && compositorRef.current) {
          compositorRef.current.updateSurfaceMaskSubRect(
            patch.patchRGBA,
            patch.x,
            patch.y,
            patch.w,
            patch.h
          );
          scheduleFastRender();
        }
      }
      return;
    }

    if (e.pointerType === 'mouse' && !isLoadingRoom && refineTool === 'none') {
      const sid = detectSurfaceAtPointer(e.clientX, e.clientY);
      if (sid !== hoveredSurfaceId) setHoveredSurfaceId(sid);
    }
  };

  const finishBrushStroke = useCallback(() => {
    const seg = maskResultRef.current;
    if (!seg) return;
    const synced = syncMaskSurfaceStats(seg);
    maskResultRef.current = synced;
    semanticMaskCache.set(cacheKey, synced);
    if (compositorRef.current && latestRenderStateRef.current) {
      latestRenderStateRef.current.surfaceMeanY = synced.surfaceMeanY;
      compositorRef.current.render(latestRenderStateRef.current);
    }
    onSurfacesReadyRef.current(synced.surfaces, synced.surfaceMeanY);
  }, [cacheKey]);

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingSplit) {
      setIsDraggingSplit(false);
      pointerDownRef.current = null;
      return;
    }

    const down = pointerDownRef.current;
    pointerDownRef.current = null;

    if (refineTool === 'polygon') {
      if (down && down.draggingPinIdx !== undefined) {
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch {
          // ignore
        }
        const draggedIdx = down.draggingPinIdx;
        const moveDist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
        setDraggingPinIdx(null);

        // Clicking pointer #1 without dragging when 3+ pointers exist locks & saves the mask
        if (draggedIdx === 0 && moveDist < 6 && polyPoints.length >= 3) {
          commitPolygonDraft();
        } else if (down.dirty && polyPoints.length >= 3) {
          syncPolygonDraftToGPU(polyPoints, true);
        }
        return;
      }

      if (!down || isLoadingRoom) return;
      const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      if (dist > 14) return;

      const uv = pointerToSourceUv(e.clientX, e.clientY);
      if (!uv) return;

      const nextPts = [...polyPoints, uv];
      setPolyPoints(nextPts);
      syncPolygonDraftToGPU(nextPts, true);
      return;
    }

    if (down?.isBrushing) {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
      if (down.dirty) finishBrushStroke();
      return;
    }

    if (!down || isLoadingRoom) return;

    const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    if (dist > 12) return;

    // Fast Manual Tap-to-Detect / Split New Architectural Surface (~15ms)
    if (refineTool === 'detect') {
      const seg = maskResultRef.current;
      const uv = pointerToSourceUv(e.clientX, e.clientY);
      if (!seg || !uv) return;
      const cat: SurfaceCategoryId =
        detectCategory || (room.isExterior ? 'architectural_detail' : 'secondary_wall');
      pushMaskUndo(seg);
      const result = addSurfaceAtPoint(seg, uv.nx, uv.ny, cat, room.isExterior);
      if (result) {
        maskResultRef.current = result.updated;
        semanticMaskCache.set(cacheKey, result.updated);
        if (compositorRef.current) {
          compositorRef.current.updateSurfaceMaskSubRect(
            result.patch.patchRGBA,
            result.patch.x,
            result.patch.y,
            result.patch.w,
            result.patch.h
          );
          if (latestRenderStateRef.current) {
            const nextState: MultiSurfaceRenderState = {
              ...latestRenderStateRef.current,
              surfaceMeanY: result.updated.surfaceMeanY,
              selectedSurfaceIds: [result.newSurfaceId],
            };
            latestRenderStateRef.current = nextState;
            compositorRef.current.render(nextState);
          }
        }
        onSurfacesReadyRef.current(result.updated.surfaces, result.updated.surfaceMeanY);
        onTapSurface(result.newSurfaceId, true);
      } else {
        // Nothing detected; pop unused undo snapshot
        maskUndoStackRef.current.pop();
        onMaskUndoCountChangeRef.current?.(maskUndoStackRef.current.length);
      }
      return;
    }

    const hitId = detectSurfaceAtPointer(e.clientX, e.clientY);
    onTapSurface(hitId, false);
  };

  const hoveredSurface =
    hoveredSurfaceId > 0
      ? maskResultRef.current?.surfaces.find((s) => s.id === hoveredSurfaceId)
      : null;

  const isDraftPainted = Boolean(draftSurfaceId && surfacesA[draftSurfaceId]?.painted);

  const cursorClass =
    refineTool === 'brush_add' || refineTool === 'brush_erase'
      ? 'cursor-none'
      : refineTool === 'polygon'
      ? draggingPinIdx !== null
        ? 'cursor-grabbing'
        : 'cursor-crosshair'
      : refineTool === 'detect'
      ? 'cursor-crosshair'
      : hoveredSurfaceId > 0
      ? 'cursor-pointer'
      : 'cursor-default';

  return (
    <div
      ref={containerRef}
      onPointerDown={handleStagePointerDown}
      onPointerMove={handleStagePointerMove}
      onPointerUp={handleStagePointerUp}
      onPointerCancel={() => {
        const down = pointerDownRef.current;
        pointerDownRef.current = null;
        setDraggingPinIdx(null);
        if (down?.isBrushing && down.dirty) finishBrushStroke();
        if (brushCursorRef.current) brushCursorRef.current.style.opacity = '0';
      }}
      onPointerLeave={() => {
        setHoveredSurfaceId(0);
        setHoverCursorUv(null);
        setIsDraggingSplit(false);
        if (brushCursorRef.current) brushCursorRef.current.style.opacity = '0';
        const down = pointerDownRef.current;
        if (!down?.isBrushing && down?.draggingPinIdx === undefined) {
          pointerDownRef.current = null;
        }
      }}
      style={{ aspectRatio: `${srcDims.w} / ${srcDims.h}` }}
      className={`relative w-full bg-[#191714] overflow-hidden select-none ${
        refineTool === 'brush_add' ||
        refineTool === 'brush_erase' ||
        refineTool === 'polygon' ||
        isDraggingSplit
          ? 'touch-none'
          : 'touch-pan-y'
      }`}
    >
      {/* Zero-rerender Live Circular Brush Cursor */}
      <div
        ref={brushCursorRef}
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 z-30 rounded-full border-2 shadow-[0_0_0_1px_rgba(0,0,0,0.45)] transition-opacity duration-75 ${
          refineTool === 'brush_erase'
            ? 'border-white bg-red-500/20'
            : 'border-[#B8975A] bg-[#B8975A]/18'
        }`}
        style={{ opacity: 0, width: 28, height: 28 }}
      />

      {isLoadingRoom && (
        <div className="absolute inset-0 z-30 bg-[#191714] flex flex-col items-center justify-center gap-3 text-white/90">
          <div className="w-8 h-8 rounded-full border-2 border-white/25 border-t-[#B8975A] animate-spin" />
          <p className="text-xs font-medium tracking-wide">
            Preparing architectural surfaces...
          </p>
        </div>
      )}

      <canvas ref={canvasRef} className={`w-full h-full block ${cursorClass}`} />

      {/* INTERACTIVE MANUAL POINTER / POLYGON MASK OVERLAY */}
      {!isLoadingRoom && refineTool === 'polygon' && polyPoints.length > 0 && (
        <svg
          className="absolute inset-0 w-full h-full z-20 pointer-events-none overflow-visible"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
        >
          {/* Shaded polygon interior (turns transparent once painted so real WebGL paint shines cleanly) */}
          {polyPoints.length >= 3 && (
            <polygon
              points={polyPoints.map((p) => `${p.nx * 1000},${p.ny * 1000}`).join(' ')}
              fill={isDraftPainted ? 'none' : 'rgba(184, 151, 90, 0.22)'}
              stroke="rgba(26, 54, 93, 0.85)"
              strokeWidth="3.5"
              vectorEffect="non-scaling-stroke"
            />
          )}

          {/* Crisp gold dashed perimeter / polyline */}
          {polyPoints.length >= 2 &&
            (polyPoints.length >= 3 ? (
              <polygon
                points={polyPoints.map((p) => `${p.nx * 1000},${p.ny * 1000}`).join(' ')}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="6 4"
                vectorEffect="non-scaling-stroke"
              />
            ) : (
              <polyline
                points={polyPoints.map((p) => `${p.nx * 1000},${p.ny * 1000}`).join(' ')}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
            ))}

          {/* Live rubber-band guide line to cursor when placing next pointer */}
          {hoverCursorUv && draggingPinIdx === null && (
            <line
              x1={polyPoints[polyPoints.length - 1].nx * 1000}
              y1={polyPoints[polyPoints.length - 1].ny * 1000}
              x2={hoverCursorUv.nx * 1000}
              y2={hoverCursorUv.ny * 1000}
              stroke="#B8975A"
              strokeWidth="2"
              strokeDasharray="5 4"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
      )}

      {/* Draggable Numbered Pointer Handles & Edge Midpoint '+' Dots (HTML overlay for crisp 1:1 aspect circles) */}
      {!isLoadingRoom && refineTool === 'polygon' && polyPoints.length > 0 && (
        <div className="absolute inset-0 z-25 pointer-events-none">
          {/* Edge midpoint '+' dots for inserting extra corner points cleanly */}
          {polyPoints.length >= 3 &&
            polyPoints.map((a, i) => {
              const b = polyPoints[(i + 1) % polyPoints.length];
              const mx = (a.nx + b.nx) * 50;
              const my = (a.ny + b.ny) * 50;
              return (
                <div
                  key={`mid-${i}`}
                  style={{ left: `${mx}%`, top: `${my}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white/90 border border-[#1A365D] text-[#1A365D] text-[10px] font-bold flex items-center justify-center shadow-xs"
                >
                  +
                </div>
              );
            })}

          {/* Numbered Corner Pointers */}
          {polyPoints.map((pt, idx) => {
            const isFirst = idx === 0;
            const isDragging = draggingPinIdx === idx;
            return (
              <div
                key={`pin-${idx}`}
                style={{ left: `${pt.nx * 100}%`, top: `${pt.ny * 100}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 border-white shadow-md flex items-center justify-center text-[10px] font-bold tabular-nums transition-transform ${
                  isDragging
                    ? 'bg-[#B8975A] text-white scale-125 ring-2 ring-[#B8975A]/50'
                    : isFirst && polyPoints.length >= 3
                    ? 'bg-[#B8975A] text-white ring-2 ring-white/75'
                    : 'bg-[#1A365D] text-white'
                }`}
              >
                {idx + 1}
              </div>
            );
          })}
        </div>
      )}

      {/* Subtle Active Tool or Surface Hover Label */}
      {!isLoadingRoom && refineTool !== 'none' && (
        <div className="absolute bottom-3 left-3 z-20 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1A365D]/92 backdrop-blur-xs text-white text-xs font-medium shadow-md border border-white/15">
          {refineTool === 'polygon' ? (
            <>
              <MapPin className="w-3.5 h-3.5 text-[#B8975A] shrink-0" />
              <span>
                {polyPoints.length < 3
                  ? `Tap ${3 - polyPoints.length} more corner${
                      3 - polyPoints.length === 1 ? '' : 's'
                    } on the image to outline your paint area`
                  : 'Drag any numbered pointer to adjust edges · Tap a colour in My Palette below to preview paint'}
              </span>
            </>
          ) : refineTool === 'detect' ? (
            <>
              <Crosshair className="w-3.5 h-3.5 text-[#B8975A]" />
              <span>Tap any wall, border, pillar, or soffit to add as a separate surface</span>
            </>
          ) : refineTool === 'brush_add' ? (
            <>
              <Paintbrush className="w-3.5 h-3.5 text-[#B8975A]" />
              <span>
                {selectedSurfaceIds.length > 0
                  ? 'Brush to expand selected surface boundary'
                  : 'Select a surface first to refine its edges'}
              </span>
            </>
          ) : (
            <>
              <Eraser className="w-3.5 h-3.5 text-[#B8975A]" />
              <span>
                {selectedSurfaceIds.length > 0
                  ? 'Brush to trim selected surface edge'
                  : 'Select a surface first to trim its edges'}
              </span>
            </>
          )}
        </div>
      )}

      {!isLoadingRoom && refineTool === 'none' && hoveredSurface && (
        <div className="absolute bottom-3 left-3 z-20 pointer-events-none hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A365D]/92 backdrop-blur-xs text-white text-xs font-medium shadow-md border border-white/15">
          <span>{hoveredSurface.label}</span>
          <span className="text-white/55" aria-hidden="true">·</span>
          <span className="text-white/75">Click to select</span>
        </div>
      )}

      {/* Before / After or Look A / Look B Interactive Split Slider */}
      {compareMode !== 'none' && !isLoadingRoom && (
        <>
          <div
            style={{ left: `${splitX * 100}%` }}
            className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.65)] z-20 pointer-events-none"
          />
          <button
            type="button"
            aria-label="Drag to compare paint looks"
            onPointerDown={(e) => {
              e.stopPropagation();
              e.currentTarget.setPointerCapture(e.pointerId);
              setIsDraggingSplit(true);
            }}
            onPointerUp={(e) => {
              e.currentTarget.releasePointerCapture(e.pointerId);
              setIsDraggingSplit(false);
            }}
            style={{ left: `${splitX * 100}%`, top: '50%' }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white text-ivory shadow-xl border border-black/15 flex items-center justify-center cursor-ew-resize"
          >
            <MoveHorizontal className="w-4 h-4" />
          </button>
          <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-lg bg-black/70 text-white text-[11px] font-semibold tracking-wide pointer-events-none">
            {compareMode === 'dual_ab' ? 'Look B (Active)' : 'New Paint'}
          </div>
          <div className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-lg bg-black/70 text-white text-[11px] font-semibold tracking-wide pointer-events-none">
            {compareMode === 'dual_ab' ? 'Look A (Saved)' : 'Original Neutral Wall'}
          </div>
        </>
      )}
    </div>
  );
}
