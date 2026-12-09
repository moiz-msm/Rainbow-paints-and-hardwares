import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Wand2,
  Paintbrush,
  Eraser,
  Undo2,
  Upload,
  ImagePlus,
  MoveHorizontal,
  Camera,
  MapPin,
  Check,
  X,
  Plus,
  MousePointerClick,
  Crosshair,
  AlertCircle,
  Loader2,
  Sparkles,
} from 'lucide-react';
import {
  MultiSurfaceWebGLCompositor,
  type MultiSurfacePaint,
  type MultiSurfaceRenderState,
  type ViewportUvCrop,
} from '../../lib/visualizer/multiSurfaceCompositor';
import {
  addSurfaceAtPoint,
  applyPolygonSurfaceDraft,
  captureMaskUndoSnapshot,
  EXTERIOR_CATEGORY_ORDER,
  INTERIOR_CATEGORY_ORDER,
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
import {
  createEmptyPhotoMask,
  deletePhotoSurface,
  detectPhotoSurfacesWithAI,
  expandSurfaceAtPoint,
  renamePhotoSurface,
  synthesizeDetectedPhotoMask,
} from '../../lib/visualizer/photoSurfaceEngine';
import type { CompareMode } from '../../lib/visualizer/webglCompositor';
import type { LightingTemp } from '../../lib/visualizer/colorScience';
import { ROOM_PRESETS } from '../../lib/visualizer/roomPresets';
import {
  computeCoverUvCrop,
  type StageCaptureFn,
  type StageCaptureOptions,
} from './HDArchitecturalStage';

export type PhotoStudioTool = 'select' | 'tap_add' | 'polygon' | 'brush_add' | 'brush_erase';

export interface PhotoSurfaceActions {
  renameSurface: (surfaceId: number, newLabel: string) => void;
  deleteSurface: (surfaceId: number) => void;
  triggerAutoDetect: () => void;
}

interface PhotoMaskStudioProps {
  surfacesA: Record<number, MultiSurfacePaint>;
  surfacesB?: Record<number, MultiSurfacePaint>;
  lighting: LightingTemp;
  compareMode: CompareMode;
  splitX: number;
  onSplitChange: (x: number) => void;
  selectedSurfaceIds: number[];
  onSurfacesChange: (
    surfaces: SemanticWallSurface[],
    isExterior: boolean,
    resetPaints?: boolean
  ) => void;
  onTapSurface: (surfaceId: number, newlyAdded?: boolean) => void;
  onSelectDraftSurface: (surfaceId: number) => void;
  onCaptureReady?: (capture: StageCaptureFn) => void;
  onPhotoLoadedChange?: (loaded: boolean) => void;
  surfaceActionsRef?: React.MutableRefObject<PhotoSurfaceActions | null>;
}

const FULL_UV_CROP: ViewportUvCrop = { scaleX: 1, scaleY: 1, offsetX: 0, offsetY: 0 };

const ALL_PHOTO_CATEGORIES = [
  ...INTERIOR_CATEGORY_ORDER,
  ...EXTERIOR_CATEGORY_ORDER.filter(
    (ext) => !INTERIOR_CATEGORY_ORDER.some((intCat) => intCat.id === ext.id)
  ),
];

export default function PhotoMaskStudio({
  surfacesA,
  surfacesB,
  lighting,
  compareMode,
  splitX,
  onSplitChange,
  selectedSurfaceIds,
  onSurfacesChange,
  onTapSurface,
  onSelectDraftSurface,
  onCaptureReady,
  onPhotoLoadedChange,
  surfaceActionsRef,
}: PhotoMaskStudioProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const brushCursorRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const compositorRef = useRef<MultiSurfaceWebGLCompositor | null>(null);
  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskRef = useRef<LoadedSemanticMask | null>(null);
  const undoStackRef = useRef<MaskUndoSnapshot[]>([]);
  const latestRenderStateRef = useRef<MultiSurfaceRenderState | null>(null);
  const brushRafRef = useRef<number>(0);
  const detectAbortRef = useRef<AbortController | null>(null);

  const [hasPhoto, setHasPhoto] = useState(false);
  const [imgDims, setImgDims] = useState({ width: 1200, height: 800 });
  const [isPreparingImg, setIsPreparingImg] = useState(false);
  const [isExteriorPhoto, setIsExteriorPhoto] = useState(false);
  const [sceneHint, setSceneHint] = useState<'auto' | 'interior' | 'exterior'>('auto');

  // AI One-Tap Auto-Detection status
  const [isDetectingAI, setIsDetectingAI] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSummary, setAiSummary] = useState<{ surfaces: number; exclusions: number } | null>(null);

  // Interactive tools
  const [tool, setTool] = useState<PhotoStudioTool>('select');
  const [tapMode, setTapMode] = useState<'new' | 'expand'>('new');
  const [newCategory, setNewCategory] = useState<SurfaceCategoryId>('main_wall');
  const [customName, setCustomName] = useState<string>('');
  const [fillReach, setFillReach] = useState<number>(36);
  const [brushSize, setBrushSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [undoCount, setUndoCount] = useState<number>(0);
  const [hoveredSurfaceId, setHoveredSurfaceId] = useState<number>(0);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);

  // Polygon / Manual Pointer Masking state
  const [polyPoints, setPolyPoints] = useState<PolygonPoint[]>([]);
  const polyPointsRef = useRef<PolygonPoint[]>([]);
  polyPointsRef.current = polyPoints;
  const [hoverPolyUv, setHoverPolyUv] = useState<PolygonPoint | null>(null);
  const [draggingPinIdx, setDraggingPinIdx] = useState<number | null>(null);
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

  const onSurfacesChangeRef = useRef(onSurfacesChange);
  onSurfacesChangeRef.current = onSurfacesChange;
  const onTapSurfaceRef = useRef(onTapSurface);
  onTapSurfaceRef.current = onTapSurface;
  const onSelectDraftSurfaceRef = useRef(onSelectDraftSurface);
  onSelectDraftSurfaceRef.current = onSelectDraftSurface;
  const onPhotoLoadedChangeRef = useRef(onPhotoLoadedChange);
  onPhotoLoadedChangeRef.current = onPhotoLoadedChange;

  const brushRadiusNorm = brushSize === 'sm' ? 0.015 : brushSize === 'lg' ? 0.044 : 0.026;

  useEffect(() => {
    onPhotoLoadedChangeRef.current?.(hasPhoto);
  }, [hasPhoto]);

  useEffect(() => {
    return () => {
      if (brushRafRef.current) cancelAnimationFrame(brushRafRef.current);
      detectAbortRef.current?.abort();
    };
  }, []);

  // Push mask geometry undo snapshot
  const pushMaskUndo = useCallback((mask: LoadedSemanticMask) => {
    undoStackRef.current.push(captureMaskUndoSnapshot(mask));
    if (undoStackRef.current.length > 18) {
      undoStackRef.current.shift();
    }
    setUndoCount(undoStackRef.current.length);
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
      if (compositorRef.current && latestRenderStateRef.current && maskRef.current) {
        latestRenderStateRef.current.surfaceMeanY = maskRef.current.surfaceMeanY;
        compositorRef.current.render(latestRenderStateRef.current);
      }
    });
  }, []);

  // Initialize MultiSurfaceWebGLCompositor + high-res clean capture whenever a photo mounts
  useEffect(() => {
    if (!hasPhoto || !canvasRef.current) return;
    const comp = new MultiSurfaceWebGLCompositor(canvasRef.current);
    compositorRef.current = comp;

    // Upload already-prepared source canvas & mask if ready
    if (sourceCanvasRef.current && maskRef.current) {
      comp.setBaseImage(sourceCanvasRef.current, maskRef.current.globalMeanY);
      comp.setSurfaceMaskBytes(
        maskRef.current.packedSurfaceRGBA,
        maskRef.current.width,
        maskRef.current.height
      );
      comp.setOutputSize(imgDims.width, imgDims.height);
    }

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
  }, [hasPhoto, imgDims.width, imgDims.height, onCaptureReady]);

  // 60fps WebGL render loop whenever paint colors, lighting, compare slider, or selection changes
  useEffect(() => {
    if (!hasPhoto || !compositorRef.current || !maskRef.current) return;
    compositorRef.current.setOutputSize(imgDims.width, imgDims.height);
    const renderState: MultiSurfaceRenderState = {
      surfacesA,
      surfacesB,
      surfaceMeanY: maskRef.current.surfaceMeanY,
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
    hasPhoto,
    imgDims.width,
    imgDims.height,
    surfacesA,
    surfacesB,
    lighting,
    compareMode,
    splitX,
    selectedSurfaceIds,
    hoveredSurfaceId,
  ]);

  // One-Tap AI Architectural Wall & Obstacle Auto-Detection
  const runAutoDetect = useCallback(
    async (hintOverride?: 'auto' | 'interior' | 'exterior') => {
      const srcCanvas = sourceCanvasRef.current;
      const currentMask = maskRef.current;
      if (!srcCanvas || !currentMask) return;

      detectAbortRef.current?.abort();
      const controller = new AbortController();
      detectAbortRef.current = controller;

      setIsDetectingAI(true);
      setAiError(null);

      try {
        const result = await detectPhotoSurfacesWithAI(
          srcCanvas,
          hintOverride ?? sceneHint,
          controller.signal
        );
        if (controller.signal.aborted) return;

        if (result.surfaces.length === 0) {
          setAiError(
            'No distinct paintable walls were found automatically. Use Tap Add Wall or Manual Mask to outline any surface.'
          );
          setTool('tap_add');
          return;
        }

        // Snapshot before replacing mask so Undo Mask restores previous state
        pushMaskUndo(currentMask);

        const { mask: synthesized, excludedCount } = synthesizeDetectedPhotoMask(
          currentMask,
          result
        );
        maskRef.current = synthesized;

        const detectedExterior = result.sceneType === 'exterior';
        setIsExteriorPhoto(detectedExterior);
        setNewCategory(detectedExterior ? 'body_wall' : 'main_wall');
        setAiSummary({
          surfaces: synthesized.surfaces.length,
          exclusions: excludedCount,
        });

        if (compositorRef.current) {
          compositorRef.current.setSurfaceMaskBytes(
            synthesized.packedSurfaceRGBA,
            synthesized.width,
            synthesized.height
          );
          if (latestRenderStateRef.current) {
            const nextState: MultiSurfaceRenderState = {
              ...latestRenderStateRef.current,
              surfaceMeanY: synthesized.surfaceMeanY,
              selectedSurfaceIds:
                synthesized.surfaces.length > 0 ? [synthesized.surfaces[0].id] : [],
            };
            latestRenderStateRef.current = nextState;
            compositorRef.current.render(nextState);
          }
        }

        onSurfacesChangeRef.current(synthesized.surfaces, detectedExterior, true);

        // Select the primary detected main/body wall immediately so user can tap any paint shade
        const primary =
          synthesized.surfaces.find(
            (s) => s.category === 'main_wall' || s.category === 'body_wall'
          ) || synthesized.surfaces[0];
        if (primary) {
          onTapSurfaceRef.current(primary.id, true);
        }
        setTool('select');
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
        setAiError(
          err?.message ||
            'Could not auto-detect walls on this photo. You can tap any wall or place manual mask pointers instead.'
        );
        if ((maskRef.current?.surfaces.length ?? 0) === 0) {
          setTool('tap_add');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsDetectingAI(false);
        }
      }
    },
    [sceneHint, pushMaskUndo]
  );

  // Undo last mask geometry change
  const handleUndoMask = useCallback(() => {
    const seg = maskRef.current;
    const prevSnap = undoStackRef.current.pop();
    if (!seg || !prevSnap) return;

    const restored = restoreMaskUndoSnapshot(seg, prevSnap);
    maskRef.current = restored;
    setUndoCount(undoStackRef.current.length);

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
    onSurfacesChangeRef.current(restored.surfaces, isExteriorPhoto, false);
  }, [isExteriorPhoto]);

  // Expose rename/delete/auto-detect actions to VisualizerSection + CategorizedSurfaceSelector
  useEffect(() => {
    if (!surfaceActionsRef) return;
    surfaceActionsRef.current = {
      renameSurface: (surfaceId: number, newLabel: string) => {
        const seg = maskRef.current;
        if (!seg) return;
        renamePhotoSurface(seg, surfaceId, newLabel);
        onSurfacesChangeRef.current([...seg.surfaces], isExteriorPhoto, false);
      },
      deleteSurface: (surfaceId: number) => {
        const seg = maskRef.current;
        if (!seg) return;
        pushMaskUndo(seg);
        const patch = deletePhotoSurface(seg, surfaceId);
        if (patch && compositorRef.current) {
          compositorRef.current.updateSurfaceMaskSubRect(
            patch.patchRGBA,
            patch.x,
            patch.y,
            patch.w,
            patch.h
          );
        }
        scheduleFastRender();
        onSurfacesChangeRef.current([...seg.surfaces], isExteriorPhoto, false);
      },
      triggerAutoDetect: () => {
        runAutoDetect();
      },
    };
    return () => {
      surfaceActionsRef.current = null;
    };
  }, [surfaceActionsRef, isExteriorPhoto, pushMaskUndo, scheduleFastRender, runAutoDetect]);

  // Load an uploaded file or sample photo into the multi-surface studio
  const ingestImageSource = useCallback(
    (img: HTMLImageElement, autoDetectNow = true, hintForPhoto?: 'auto' | 'interior' | 'exterior') => {
      detectAbortRef.current?.abort();
      setIsPreparingImg(true);
      setAiError(null);
      setAiSummary(null);

      const maxDim = 1280;
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(320, Math.round(img.naturalWidth * scale));
      const h = Math.max(240, Math.round(img.naturalHeight * scale));

      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const ctx = off.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        setIsPreparingImg(false);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);

      sourceCanvasRef.current = off;
      const emptyMask = createEmptyPhotoMask(off);
      maskRef.current = emptyMask;
      undoStackRef.current = [];
      setUndoCount(0);
      setPolyPoints([]);
      setDraggingPinIdx(null);
      polyDraftRef.current = { baseIdMap: null, bbox: null, surfaceId: null, undoPushed: false };
      setHoveredSurfaceId(0);

      const extDefault = hintForPhoto === 'exterior' || sceneHint === 'exterior';
      setIsExteriorPhoto(extDefault);
      setNewCategory(extDefault ? 'body_wall' : 'main_wall');
      setImgDims({ width: w, height: h });
      setHasPhoto(true);
      onSurfacesChangeRef.current([], extDefault, true);

      window.requestAnimationFrame(() => {
        if (compositorRef.current && sourceCanvasRef.current && maskRef.current) {
          compositorRef.current.setBaseImage(
            sourceCanvasRef.current,
            maskRef.current.globalMeanY
          );
          compositorRef.current.setSurfaceMaskBytes(
            maskRef.current.packedSurfaceRGBA,
            w,
            h
          );
          compositorRef.current.setOutputSize(w, h);
          const initState: MultiSurfaceRenderState = {
            surfacesA: {},
            surfaceMeanY: {},
            lighting,
            compareMode: 'none',
            splitX: 0.5,
            selectedSurfaceIds: [],
            hoverSurfaceId: 0,
            uvCrop: FULL_UV_CROP,
          };
          latestRenderStateRef.current = initState;
          compositorRef.current.render(initState);
        }
        setIsPreparingImg(false);
        if (autoDetectNow) {
          runAutoDetect(hintForPhoto ?? sceneHint);
        }
      });
    },
    [lighting, sceneHint, runAutoDetect]
  );

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      ingestImageSource(img, true, sceneHint);
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setAiError('Could not read that image file. Please try a JPEG, PNG, or WebP photo.');
    };
    img.src = url;
  };

  const handleLoadSample = (sampleUrl: string, isExt: boolean) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => ingestImageSource(img, true, isExt ? 'exterior' : 'interior');
    img.src = sampleUrl;
  };

  // Coordinate helpers
  const pointerToSourceUv = useCallback((clientX: number, clientY: number): PolygonPoint | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const nx = (clientX - rect.left) / rect.width;
    const ny = (clientY - rect.top) / rect.height;
    if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return null;
    return { nx: Math.max(0, Math.min(1, nx)), ny: Math.max(0, Math.min(1, ny)) };
  }, []);

  const detectSurfaceAtPointer = useCallback(
    (clientX: number, clientY: number): number => {
      const uv = pointerToSourceUv(clientX, clientY);
      const seg = maskRef.current;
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

  // Brush ring cursor
  const updateBrushCursorVisual = useCallback(
    (clientX: number, clientY: number, visible: boolean) => {
      const el = brushCursorRef.current;
      const container = containerRef.current;
      if (!el || !container) return;
      if (!visible || (tool !== 'brush_add' && tool !== 'brush_erase')) {
        el.style.opacity = '0';
        return;
      }
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const diam = Math.max(14, Math.round(brushRadiusNorm * 2 * Math.min(rect.width, rect.height)));
      el.style.width = `${diam}px`;
      el.style.height = `${diam}px`;
      el.style.transform = `translate3d(${x - diam / 2}px, ${y - diam / 2}px, 0)`;
      el.style.opacity = '1';
    },
    [tool, brushRadiusNorm]
  );

  // Polygon draft helpers (reusing fast scanlineFillPolygon + applyPolygonSurfaceDraft)
  const revertPolygonDraft = useCallback(
    (popUndo: boolean) => {
      const seg = maskRef.current;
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
        onSurfacesChangeRef.current([...seg.surfaces], isExteriorPhoto, false);
      }

      if (popUndo && draft.undoPushed && undoStackRef.current.length > 0) {
        undoStackRef.current.pop();
        setUndoCount(undoStackRef.current.length);
      }

      polyDraftRef.current = { baseIdMap: null, bbox: null, surfaceId: null, undoPushed: false };
      scheduleFastRender();
    },
    [isExteriorPhoto, scheduleFastRender]
  );

  const applyPolygonDraft = useCallback(
    (pts: PolygonPoint[]) => {
      const seg = maskRef.current;
      if (!seg) return;

      if (pts.length < 3) {
        revertPolygonDraft(true);
        return;
      }

      const draft = polyDraftRef.current;
      if (!draft.baseIdMap) {
        if (!draft.undoPushed) {
          pushMaskUndo(seg);
          draft.undoPushed = true;
        }
        draft.baseIdMap = new Uint8Array(seg.idMap);
      }

      const res = applyPolygonSurfaceDraft(
        seg,
        draft.baseIdMap,
        draft.bbox,
        pts,
        draft.surfaceId,
        newCategory,
        customName.trim() || undefined
      );
      if (!res) return;

      const isFirstCommit = draft.surfaceId === null;
      draft.surfaceId = res.surfaceId;
      draft.bbox = res.bbox;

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

      if (isFirstCommit) {
        onSurfacesChangeRef.current([...seg.surfaces], isExteriorPhoto, false);
        onSelectDraftSurfaceRef.current(res.surfaceId);
      }
    },
    [revertPolygonDraft, pushMaskUndo, newCategory, customName, isExteriorPhoto, scheduleFastRender]
  );

  const commitPolygonDraft = useCallback(
    (stayInPolygon: boolean) => {
      const seg = maskRef.current;
      const draft = polyDraftRef.current;
      if (seg && draft.surfaceId) {
        syncMaskSurfaceStats(seg);
        onSurfacesChangeRef.current([...seg.surfaces], isExteriorPhoto, false);
        onSelectDraftSurfaceRef.current(draft.surfaceId);
      }
      polyDraftRef.current = { baseIdMap: null, bbox: null, surfaceId: null, undoPushed: false };
      setPolyPoints([]);
      setHoverPolyUv(null);
      setDraggingPinIdx(null);
      setCustomName('');
      if (!stayInPolygon) {
        setTool('select');
      }
    },
    [isExteriorPhoto]
  );

  const clearPolygonDraft = useCallback(() => {
    revertPolygonDraft(true);
    setPolyPoints([]);
    setHoverPolyUv(null);
    setDraggingPinIdx(null);
  }, [revertPolygonDraft]);

  const undoPolygonPoint = useCallback(() => {
    const prev = polyPointsRef.current;
    if (prev.length === 0) return;
    const next = prev.slice(0, -1);
    polyPointsRef.current = next;
    setPolyPoints(next);
    applyPolygonDraft(next);
  }, [applyPolygonDraft]);

  const switchTool = (nextTool: PhotoStudioTool) => {
    if (tool === 'polygon' && nextTool !== 'polygon' && polyPoints.length >= 3) {
      commitPolygonDraft(false);
    } else if (tool === 'polygon' && nextTool !== 'polygon') {
      clearPolygonDraft();
    }
    if (
      (nextTool === 'brush_add' || nextTool === 'brush_erase') &&
      selectedSurfaceIds.length === 0 &&
      maskRef.current &&
      maskRef.current.surfaces.length > 0
    ) {
      onSelectDraftSurfaceRef.current(maskRef.current.surfaces[0].id);
    }
    setTool(nextTool);
  };

  // Pointer event handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasPhoto || isDraggingSplit || isDetectingAI) return;

    if (tool === 'polygon') {
      const uv = pointerToSourceUv(e.clientX, e.clientY);
      if (!uv) return;
      const rect = canvasRef.current?.getBoundingClientRect();
      const hitX = rect ? 18 / Math.max(1, rect.width) : 0.025;
      const hitY = rect ? 18 / Math.max(1, rect.height) : 0.032;

      const hitPin = polyPoints.findIndex(
        (p) => Math.abs(p.nx - uv.nx) <= hitX && Math.abs(p.ny - uv.ny) <= hitY
      );
      if (hitPin >= 0) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
        setDraggingPinIdx(hitPin);
        pointerDownRef.current = { x: e.clientX, y: e.clientY, isBrushing: false, draggingPinIdx: hitPin };
        return;
      }

      if (polyPoints.length >= 3) {
        for (let i = 0; i < polyPoints.length; i++) {
          const a = polyPoints[i];
          const b = polyPoints[(i + 1) % polyPoints.length];
          const mx = (a.nx + b.nx) * 0.5;
          const my = (a.ny + b.ny) * 0.5;
          if (Math.abs(mx - uv.nx) <= hitX * 0.85 && Math.abs(my - uv.ny) <= hitY * 0.85) {
            const insertIdx = i + 1;
            const nextPts = [
              ...polyPoints.slice(0, insertIdx),
              uv,
              ...polyPoints.slice(insertIdx),
            ];
            setPolyPoints(nextPts);
            applyPolygonDraft(nextPts);
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              // ignore
            }
            setDraggingPinIdx(insertIdx);
            pointerDownRef.current = { x: e.clientX, y: e.clientY, isBrushing: false, draggingPinIdx: insertIdx };
            return;
          }
        }
      }

      pointerDownRef.current = { x: e.clientX, y: e.clientY, isBrushing: false };
      return;
    }

    if (tool === 'brush_add' || tool === 'brush_erase') {
      const seg = maskRef.current;
      const targetId = selectedSurfaceIds[0] || seg?.surfaces[0]?.id;
      const uv = pointerToSourceUv(e.clientX, e.clientY);
      if (!seg || !targetId || !uv) return;

      pushMaskUndo(seg);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }

      const sx = Math.max(0, Math.min(seg.width - 1, Math.round(uv.nx * seg.width)));
      const sy = Math.max(0, Math.min(seg.height - 1, Math.round(uv.ny * seg.height)));
      const seedLuma = seg.guideLuma[sy * seg.width + sx];

      const patch = paintBrushStrokeSegment(
        seg,
        targetId,
        uv.nx,
        uv.ny,
        uv.nx,
        uv.ny,
        brushRadiusNorm,
        tool === 'brush_erase' ? 'erase' : 'add',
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

      pointerDownRef.current = {
        x: e.clientX,
        y: e.clientY,
        isBrushing: true,
        lastUv: uv,
        seedLuma,
        dirty: true,
      };
      return;
    }

    pointerDownRef.current = { x: e.clientX, y: e.clientY, isBrushing: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingSplit && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const nx = Math.min(0.95, Math.max(0.05, (e.clientX - rect.left) / rect.width));
      onSplitChange(nx);
      return;
    }

    if (tool === 'brush_add' || tool === 'brush_erase') {
      updateBrushCursorVisual(e.clientX, e.clientY, true);
      const down = pointerDownRef.current;
      const seg = maskRef.current;
      const targetId = selectedSurfaceIds[0] || seg?.surfaces[0]?.id;
      if (down?.isBrushing && seg && targetId) {
        const uv = pointerToSourceUv(e.clientX, e.clientY);
        if (uv) {
          const prevUv = down.lastUv || uv;
          const patch = paintBrushStrokeSegment(
            seg,
            targetId,
            prevUv.nx,
            prevUv.ny,
            uv.nx,
            uv.ny,
            brushRadiusNorm,
            tool === 'brush_erase' ? 'erase' : 'add',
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
      }
      return;
    }

    if (tool === 'polygon') {
      const uv = pointerToSourceUv(e.clientX, e.clientY);
      if (e.pointerType === 'mouse') setHoverPolyUv(uv);
      const down = pointerDownRef.current;
      if (down && down.draggingPinIdx !== undefined && uv) {
        const idx = down.draggingPinIdx;
        const prev = polyPointsRef.current;
        if (idx >= 0 && idx < prev.length) {
          const next = [...prev];
          next[idx] = uv;
          polyPointsRef.current = next;
          setPolyPoints(next);
          applyPolygonDraft(next);
        }
      }
      return;
    }

    if (tool === 'select' && e.pointerType === 'mouse') {
      const hit = detectSurfaceAtPointer(e.clientX, e.clientY);
      if (hit !== hoveredSurfaceId) setHoveredSurfaceId(hit);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDraggingSplit(false);
    const down = pointerDownRef.current;
    pointerDownRef.current = null;
    if (!down) return;

    if (tool === 'polygon') {
      if (down.draggingPinIdx !== undefined) {
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch {
          // ignore
        }
        const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
        setDraggingPinIdx(null);
        if (down.draggingPinIdx === 0 && dist < 6 && polyPoints.length >= 3) {
          commitPolygonDraft(false);
        }
        return;
      }

      const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      if (dist > 14) return;
      const uv = pointerToSourceUv(e.clientX, e.clientY);
      if (!uv) return;
      const nextPts = [...polyPoints, uv];
      setPolyPoints(nextPts);
      applyPolygonDraft(nextPts);
      return;
    }

    if (down.isBrushing) {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
      if (down.dirty && maskRef.current) {
        syncMaskSurfaceStats(maskRef.current);
        onSurfacesChangeRef.current([...maskRef.current.surfaces], isExteriorPhoto, false);
      }
      return;
    }

    const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    if (dist > 14) return;

    const seg = maskRef.current;
    if (!seg) return;

    if (tool === 'tap_add') {
      const uv = pointerToSourceUv(e.clientX, e.clientY);
      if (!uv) return;

      const existingTargetId = selectedSurfaceIds[0];
      if (tapMode === 'expand' && existingTargetId) {
        pushMaskUndo(seg);
        const patch = expandSurfaceAtPoint(seg, existingTargetId, uv.nx, uv.ny, fillReach);
        if (patch && compositorRef.current) {
          compositorRef.current.updateSurfaceMaskSubRect(
            patch.patchRGBA,
            patch.x,
            patch.y,
            patch.w,
            patch.h
          );
          scheduleFastRender([existingTargetId]);
          onSurfacesChangeRef.current([...seg.surfaces], isExteriorPhoto, false);
        }
        return;
      }

      pushMaskUndo(seg);
      const res = addSurfaceAtPoint(
        seg,
        uv.nx,
        uv.ny,
        newCategory,
        isExteriorPhoto,
        customName.trim() || undefined
      );
      if (res && compositorRef.current) {
        compositorRef.current.updateSurfaceMaskSubRect(
          res.patch.patchRGBA,
          res.patch.x,
          res.patch.y,
          res.patch.w,
          res.patch.h
        );
        scheduleFastRender([res.newSurfaceId]);
        onSurfacesChangeRef.current([...res.updated.surfaces], isExteriorPhoto, false);
        onTapSurfaceRef.current(res.newSurfaceId, true);
        setCustomName('');
      }
      return;
    }

    // Standard tap-to-select surface
    const hitId = detectSurfaceAtPointer(e.clientX, e.clientY);
    onTapSurfaceRef.current(hitId);
  };

  const hoveredSurfaceLabel = useMemo(() => {
    if (!hoveredSurfaceId || !maskRef.current) return null;
    return maskRef.current.surfaces.find((s) => s.id === hoveredSurfaceId)?.label || null;
  }, [hoveredSurfaceId]);

  const activeBrushSurfaceLabel = useMemo(() => {
    const seg = maskRef.current;
    if (!seg || seg.surfaces.length === 0) return 'No surface selected';
    const id = selectedSurfaceIds[0] || seg.surfaces[0].id;
    return seg.surfaces.find((s) => s.id === id)?.label || `Surface ${id}`;
  }, [selectedSurfaceIds]);

  const surfaceCount = maskRef.current?.surfaces.length ?? 0;

  // Empty Upload Screen
  if (!hasPhoto) {
    return (
      <div className="w-full min-h-[380px] sm:min-h-[480px] bg-[#f5f1e8] text-ivory flex flex-col items-center justify-center p-4 sm:p-8 text-center">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFileUpload(f);
            e.target.value = '';
          }}
        />
        <div className="max-w-lg w-full bg-white border border-royale-accent rounded-2xl p-5 sm:p-7 shadow-xs flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#B8975A]/15 flex items-center justify-center text-[#997736]">
            <Camera className="w-6 h-6" />
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-serif font-semibold text-ivory">
              Upload Your Room or House Photo
            </h3>
            <p className="text-xs sm:text-[13px] text-ivory/70 mt-1.5 leading-relaxed">
              Automatically detect unlimited walls, ceilings, pillars, trims, and woodwork in one tap — windows, furniture, and floors are automatically excluded.
            </p>
          </div>

          {/* Scene Hint Segmented Control */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-royale-surface border border-royale-accent">
            {(
              [
                { id: 'auto', label: 'Auto Detect' },
                { id: 'interior', label: 'Interior Room' },
                { id: 'exterior', label: 'Exterior Elevation' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSceneHint(opt.id)}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  sceneHint === opt.id
                    ? 'bg-ivory text-white shadow-2xs'
                    : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full min-h-[48px] rounded-xl bg-ivory hover:bg-[#122645] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-colors"
          >
            <Upload className="w-4 h-4 text-gold" />
            <span>Take or Upload Photo</span>
          </button>

          <div className="w-full pt-3.5 border-t border-royale-accent/70">
            <p className="text-[11px] font-medium text-ivory/60 mb-2.5">
              Or test One-Tap AI Wall Detection on a sample photo:
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                ROOM_PRESETS.find((r) => r.id === 'living_indian_luxury') || ROOM_PRESETS[0],
                ROOM_PRESETS.find((r) => r.id === 'bedroom_luxury_master') || ROOM_PRESETS[1],
                ROOM_PRESETS.find((r) => r.id === 'ext_indian_villa') || ROOM_PRESETS[2],
              ].map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleLoadSample(preset.baseUrl, preset.isExterior)}
                  className="rounded-lg overflow-hidden border border-royale-accent hover:border-gold aspect-[16/10] relative cursor-pointer transition-colors"
                >
                  <img
                    src={preset.thumbUrl}
                    alt={preset.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-black/25 text-white text-[10px] py-1 truncate px-1.5 font-medium">
                    {preset.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full bg-[#1a1816] flex flex-col overflow-hidden select-none">
      {/* Hidden input for Change Photo */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFileUpload(f);
          e.target.value = '';
        }}
      />

      {/* TOP PHOTO STUDIO TOOLBAR — Clear Labeled Controls */}
      <div className="bg-white border-b border-royale-accent px-2.5 sm:px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-ivory z-20">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* One-Tap AI Wall Detection Primary CTA */}
          <button
            type="button"
            onClick={() => runAutoDetect()}
            disabled={isDetectingAI}
            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-gold hover:bg-[#a68549] disabled:opacity-65 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-2xs whitespace-nowrap"
          >
            {isDetectingAI ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{isDetectingAI ? 'Detecting Walls...' : 'Auto-Detect Walls'}</span>
          </button>

          <button
            type="button"
            onClick={() => switchTool('select')}
            className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              tool === 'select'
                ? 'bg-ivory text-white border-ivory'
                : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
            }`}
          >
            <MousePointerClick className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>Select Surface</span>
          </button>

          <button
            type="button"
            onClick={() => switchTool('tap_add')}
            className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              tool === 'tap_add'
                ? 'bg-ivory text-white border-ivory'
                : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>Tap Add Wall</span>
          </button>

          <button
            type="button"
            onClick={() => switchTool('polygon')}
            className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              tool === 'polygon'
                ? 'bg-ivory text-white border-ivory'
                : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>Manual Mask</span>
          </button>

          <button
            type="button"
            onClick={() => switchTool('brush_add')}
            disabled={surfaceCount === 0}
            className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap ${
              tool === 'brush_add'
                ? 'bg-ivory text-white border-ivory'
                : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
            }`}
          >
            <Paintbrush className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>Expand Edge</span>
          </button>

          <button
            type="button"
            onClick={() => switchTool('brush_erase')}
            disabled={surfaceCount === 0}
            className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap ${
              tool === 'brush_erase'
                ? 'bg-ivory text-white border-ivory'
                : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
            }`}
          >
            <Eraser className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>Trim Edge</span>
          </button>
        </div>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndoMask}
            disabled={undoCount === 0}
            className="min-h-[38px] px-2.5 rounded-lg border border-royale-accent bg-white hover:bg-royale-surface disabled:opacity-35 text-xs font-semibold text-ivory inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <Undo2 className="w-3.5 h-3.5 shrink-0" />
            <span>Undo Mask</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[38px] px-2.5 rounded-lg border border-royale-accent bg-white hover:bg-royale-surface text-xs font-semibold text-ivory inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
          >
            <ImagePlus className="w-3.5 h-3.5 shrink-0" />
            <span>Change Photo</span>
          </button>
        </div>
      </div>

      {/* AI DETECTION SUMMARY / ERROR STRIP (Clean unboxed metadata, zero pill clutter) */}
      {(aiError || aiSummary) && (
        <div
          className={`px-3 py-2 border-b text-xs flex flex-wrap items-center justify-between gap-2 z-20 ${
            aiError
              ? 'bg-amber-50 border-amber-200 text-amber-950'
              : 'bg-royale-surface/80 border-royale-accent text-ivory'
          }`}
        >
          {aiError ? (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span className="leading-snug">{aiError}</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => runAutoDetect()}
                  className="min-h-[30px] px-2.5 rounded-md bg-ivory text-white text-[11px] font-semibold cursor-pointer hover:bg-[#122645]"
                >
                  Retry AI Detect
                </button>
                <button
                  type="button"
                  onClick={() => setAiError(null)}
                  aria-label="Dismiss notice"
                  className="w-7 h-7 rounded-md hover:bg-black/5 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            aiSummary && (
              <>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-ivory/80 tabular-nums">
                  <span className="font-semibold text-ivory">
                    {isExteriorPhoto ? 'Exterior Elevation' : 'Interior Space'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {aiSummary.surfaces} surfaces detected
                  </span>
                  {aiSummary.exclusions > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        {aiSummary.exclusions} obstacles excluded (windows, furniture, floor)
                      </span>
                    </>
                  )}
                </div>
                <span className="text-[11px] text-ivory/60">
                  Tap any wall to select, then pick a colour from My Palette
                </span>
              </>
            )
          )}
        </div>
      )}

      {/* CONTEXTUAL TOOL SUB-BAR (Tap Add Wall / Manual Mask / Brush) */}
      {tool === 'tap_add' && (
        <div className="bg-royale-surface border-b border-royale-accent px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ivory z-20">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-royale-accent bg-white p-0.5">
              <button
                type="button"
                onClick={() => setTapMode('new')}
                className={`min-h-[30px] px-2.5 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                  tapMode === 'new' ? 'bg-ivory text-white' : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                Create New Surface
              </button>
              <button
                type="button"
                onClick={() => setTapMode('expand')}
                disabled={selectedSurfaceIds.length === 0}
                className={`min-h-[30px] px-2.5 rounded-md text-[11px] font-semibold cursor-pointer disabled:opacity-40 transition-colors ${
                  tapMode === 'expand' ? 'bg-ivory text-white' : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                Add to Selected
              </button>
            </div>

            {tapMode === 'new' && (
              <>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as SurfaceCategoryId)}
                  aria-label="Category for new surface"
                  className="min-h-[32px] px-2 rounded-lg border border-royale-accent bg-white text-[11px] font-semibold text-ivory cursor-pointer focus:outline-none focus:border-gold"
                >
                  {ALL_PHOTO_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  maxLength={40}
                  placeholder="Optional name (e.g. TV Wall, Pillar 1)"
                  className="min-h-[32px] w-48 sm:w-56 px-2.5 rounded-lg border border-royale-accent bg-white text-[11px] text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold"
                />
              </>
            )}

            {tapMode === 'expand' && (
              <label className="flex items-center gap-1.5 text-[11px] font-medium text-ivory/80">
                <span>Fill Reach</span>
                <input
                  type="range"
                  min={16}
                  max={68}
                  value={fillReach}
                  onChange={(e) => setFillReach(Number(e.target.value))}
                  className="w-20 accent-[#B8975A]"
                />
              </label>
            )}
          </div>

          <button
            type="button"
            onClick={() => setTool('select')}
            className="min-h-[30px] px-3 rounded-lg bg-ivory text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:bg-[#122645]"
          >
            <Check className="w-3 h-3 text-gold" />
            <span>Done</span>
          </button>
        </div>
      )}

      {tool === 'polygon' && (
        <div className="bg-royale-surface border-b border-royale-accent px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ivory z-20">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as SurfaceCategoryId)}
              aria-label="Surface category for manual mask"
              className="min-h-[32px] px-2 rounded-lg border border-royale-accent bg-white text-[11px] font-semibold text-ivory cursor-pointer focus:outline-none focus:border-gold"
            >
              {ALL_PHOTO_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              maxLength={40}
              placeholder="Optional name (e.g. Ceiling, Left Pillar)"
              className="min-h-[32px] w-44 sm:w-52 px-2.5 rounded-lg border border-royale-accent bg-white text-[11px] text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold"
            />
            <span className="text-[11px] text-ivory/75">
              {polyPoints.length < 3
                ? `Tap corners on photo (${polyPoints.length}/3 min)`
                : `${polyPoints.length} pointers · drag corners to refine`}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={undoPolygonPoint}
              disabled={polyPoints.length === 0}
              className="min-h-[30px] px-2.5 rounded-lg border border-royale-accent bg-white hover:bg-royale-surface disabled:opacity-35 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
            >
              <Undo2 className="w-3 h-3" />
              <span>Undo Point</span>
            </button>
            <button
              type="button"
              onClick={clearPolygonDraft}
              disabled={polyPoints.length === 0}
              className="min-h-[30px] px-2.5 rounded-lg border border-royale-accent bg-white hover:bg-royale-surface disabled:opacity-35 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
            >
              <X className="w-3 h-3" />
              <span>Clear</span>
            </button>
            {polyPoints.length >= 3 && (
              <button
                type="button"
                onClick={() => commitPolygonDraft(true)}
                className="min-h-[30px] px-2.5 rounded-lg border border-ivory bg-white hover:bg-royale-surface text-ivory text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3 h-3 text-gold" />
                <span>Save &amp; Add Another</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => commitPolygonDraft(false)}
              disabled={polyPoints.length < 3}
              className="min-h-[30px] px-3 rounded-lg bg-ivory hover:bg-[#122645] disabled:opacity-35 text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
            >
              <Check className="w-3 h-3 text-gold" />
              <span>Save Mask</span>
            </button>
          </div>
        </div>
      )}

      {(tool === 'brush_add' || tool === 'brush_erase') && (
        <div className="bg-royale-surface border-b border-royale-accent px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ivory z-20">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-ivory">
              {tool === 'brush_add' ? 'Expanding:' : 'Trimming:'}{' '}
              <span className="text-gold">{activeBrushSurfaceLabel}</span>
            </span>
            <div className="inline-flex items-center rounded-lg border border-royale-accent bg-white p-0.5">
              {(
                [
                  { id: 'sm', label: 'S' },
                  { id: 'md', label: 'M' },
                  { id: 'lg', label: 'L' },
                ] as const
              ).map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => setBrushSize(sz.id)}
                  className={`min-w-[28px] h-[28px] px-1.5 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                    brushSize === sz.id ? 'bg-ivory text-white' : 'text-ivory/70 hover:text-ivory'
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTool('select')}
            className="min-h-[30px] px-3 rounded-lg bg-ivory text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:bg-[#122645]"
          >
            <Check className="w-3 h-3 text-gold" />
            <span>Done Refining</span>
          </button>
        </div>
      )}

      {/* ARCHITECTURAL PHOTO CANVAS (Locked to Natural Photo Aspect Ratio) */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          setIsDraggingSplit(false);
          setHoverPolyUv(null);
          setHoveredSurfaceId(0);
          updateBrushCursorVisual(0, 0, false);
        }}
        className={`relative w-full flex items-center justify-center overflow-hidden ${
          tool === 'brush_add' || tool === 'brush_erase' || tool === 'polygon'
            ? 'touch-none'
            : 'touch-pan-y'
        }`}
      >
        {/* Preparing / AI Wall Detection Overlay */}
        {(isPreparingImg || isDetectingAI) && (
          <div className="absolute inset-0 z-30 bg-black/65 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 p-4 text-center text-white">
            <div className="w-10 h-10 rounded-full border-2 border-white/25 border-t-[#B8975A] animate-spin" />
            <div className="max-w-xs space-y-1">
              <p className="text-sm font-semibold">
                {isPreparingImg
                  ? 'Preparing photo...'
                  : 'Detecting architectural walls & surfaces...'}
              </p>
              <p className="text-xs text-white/75">
                {isPreparingImg
                  ? 'Preserving original lighting and textures'
                  : 'Mapping walls, ceilings, pillars & excluding windows, furniture, and floors'}
              </p>
            </div>
            {isDetectingAI && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  detectAbortRef.current?.abort();
                  setIsDetectingAI(false);
                  setTool('tap_add');
                }}
                className="min-h-[34px] px-3.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                Cancel &amp; Mask Manually
              </button>
            )}
          </div>
        )}

        {/* Hover Surface Name Label */}
        {tool === 'select' && hoveredSurfaceLabel && !isDetectingAI && (
          <div className="absolute top-3 left-3 z-20 pointer-events-none bg-ivory/92 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md border border-white/15">
            {hoveredSurfaceLabel}
          </div>
        )}

        {/* Live Brush Ring Cursor */}
        <div
          ref={brushCursorRef}
          style={{ opacity: 0 }}
          className={`pointer-events-none absolute top-0 left-0 z-30 rounded-full border-2 shadow-sm transition-opacity duration-75 ${
            tool === 'brush_erase'
              ? 'border-red-400 bg-red-500/15'
              : 'border-white bg-[#B8975A]/20'
          }`}
        />

        <div
          className="relative w-full mx-auto"
          style={{
            aspectRatio: `${imgDims.width} / ${imgDims.height}`,
            maxWidth: `min(100%, calc(78vh * ${imgDims.width} / ${imgDims.height}))`,
          }}
        >
          <canvas
            ref={canvasRef}
            width={imgDims.width}
            height={imgDims.height}
            className={`w-full h-full block ${
              tool === 'polygon'
                ? draggingPinIdx !== null
                  ? 'cursor-grabbing'
                  : 'cursor-crosshair'
                : tool === 'brush_add' || tool === 'brush_erase'
                ? 'cursor-none'
                : tool === 'tap_add'
                ? 'cursor-crosshair'
                : 'cursor-pointer'
            }`}
          />

          {/* Interactive Pointer / Polygon Overlay */}
          {tool === 'polygon' && polyPoints.length > 0 && (
            <>
              <svg
                className="absolute inset-0 w-full h-full z-20 pointer-events-none overflow-visible"
                viewBox="0 0 1000 1000"
                preserveAspectRatio="none"
              >
                {polyPoints.length >= 2 &&
                  (polyPoints.length >= 3 ? (
                    <polygon
                      points={polyPoints.map((p) => `${p.nx * 1000},${p.ny * 1000}`).join(' ')}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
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

                {hoverPolyUv && draggingPinIdx === null && (
                  <line
                    x1={polyPoints[polyPoints.length - 1].nx * 1000}
                    y1={polyPoints[polyPoints.length - 1].ny * 1000}
                    x2={hoverPolyUv.nx * 1000}
                    y2={hoverPolyUv.ny * 1000}
                    stroke="#B8975A"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    vectorEffect="non-scaling-stroke"
                  />
                )}
              </svg>

              <div className="absolute inset-0 z-25 pointer-events-none">
                {polyPoints.length >= 3 &&
                  polyPoints.map((a, i) => {
                    const b = polyPoints[(i + 1) % polyPoints.length];
                    return (
                      <div
                        key={`pmid-${i}`}
                        style={{
                          left: `${(a.nx + b.nx) * 50}%`,
                          top: `${(a.ny + b.ny) * 50}%`,
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white/90 border border-[#1A365D] text-[#1A365D] text-[10px] font-bold flex items-center justify-center shadow-xs"
                      >
                        +
                      </div>
                    );
                  })}

                {polyPoints.map((pt, idx) => (
                  <div
                    key={`ppin-${idx}`}
                    style={{ left: `${pt.nx * 100}%`, top: `${pt.ny * 100}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 border-white shadow-md flex items-center justify-center text-[10px] font-bold tabular-nums transition-transform ${
                      draggingPinIdx === idx
                        ? 'bg-[#B8975A] text-white scale-125'
                        : idx === 0 && polyPoints.length >= 3
                        ? 'bg-[#B8975A] text-white'
                        : 'bg-[#1A365D] text-white'
                    }`}
                  >
                    {idx + 1}
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Before / After or Dual A / B Split Slider */}
          {compareMode !== 'none' && (
            <>
              <div
                style={{ left: `${splitX * 100}%` }}
                className="absolute inset-y-0 w-0.5 bg-white shadow-md z-20 pointer-events-none"
              />
              <button
                type="button"
                aria-label="Compare slider"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  } catch {
                    // ignore
                  }
                  setIsDraggingSplit(true);
                }}
                style={{ left: `${splitX * 100}%`, top: '50%' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white text-ivory shadow-xl flex items-center justify-center cursor-ew-resize"
              >
                <MoveHorizontal className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
