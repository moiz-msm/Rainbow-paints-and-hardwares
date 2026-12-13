import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Palette,
  Camera,
  Heart,
  RotateCcw,
  Calculator,
  SplitSquareHorizontal,
  Undo2,
  Redo2,
  CheckSquare,
  Square,
  Maximize2,
  Minimize2,
  Grid2X2,
  Sun,
  Layers,
  X,
  Columns2,
  Share2,
  Wand2,
  Crosshair,
  Paintbrush,
  Eraser,
  Plus,
  Check,
  MapPin,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { shadeService, type Shade } from '../services/shadeService';
import { LIGHTING_MODES, type LightingTemp } from '../lib/visualizer/colorScience';
import {
  STANDARD_FLAT_FINISH,
  type FinishMaterial,
} from '../lib/visualizer/pbrTextures';
import {
  ROOM_PRESETS,
  getFinishById,
  getRoomById,
  resolveRoomId,
  type RoomPreset,
} from '../lib/visualizer/roomPresets';
import type { CompareMode } from '../lib/visualizer/webglCompositor';
import {
  PAINT_SHEEN_PRESETS,
  getSheenSpec,
  type MultiSurfacePaint,
  type PaintSheenId,
} from '../lib/visualizer/multiSurfaceCompositor';
import {
  EXTERIOR_CATEGORY_ORDER,
  INTERIOR_CATEGORY_ORDER,
  type SemanticWallSurface,
  type SurfaceCategoryId,
} from '../lib/visualizer/semanticMaskLoader';
import HDArchitecturalStage, {
  type MaskRefineTool,
  type PolygonActionSignal,
  type StageCaptureFn,
} from './visualizer/HDArchitecturalStage';
import PhotoMaskStudio, {
  type PhotoSurfaceActions,
} from './visualizer/PhotoMaskStudio';
import PreviewModelLibrary from './visualizer/PreviewModelLibrary';
import ColorAndTexturePanel, {
  type SimplePanelTab,
  type WorkingPaletteItem,
} from './visualizer/ColorAndTexturePanel';
import CategorizedSurfaceSelector from './visualizer/CategorizedSurfaceSelector';
import InstagramShareModal, {
  type PortfolioSwatchItem,
} from './visualizer/InstagramShareModal';
import { useWishlistStore } from '../store/useWishlistStore';
import { useAuthStore } from '../store/useAuthStore';

type ViewMode = 'library' | 'studio';
type StageMode = 'hd' | 'photo';

const PHOTO_SCENE_KEY = '__custom_photo__';

interface PaintedSurfaceEntry {
  hex: string;
  shade: Shade | null;
  finish: FinishMaterial;
  sheen: PaintSheenId;
  scale: number;
  relief: number;
  shimmer: number;
}

type SurfacePaintMap = Record<number, PaintedSurfaceEntry>;

function hasDeepLinkParams(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return Boolean(
    params.get('color') ||
      params.get('shade') ||
      params.get('finish') ||
      params.get('palette') ||
      params.get('scene')
  );
}

function toMultiSurfaceRecord(map: SurfacePaintMap): Record<number, MultiSurfacePaint> {
  const out: Record<number, MultiSurfacePaint> = {};
  for (const [k, v] of Object.entries(map)) {
    out[Number(k)] = {
      painted: true,
      hex: v.hex,
      finish: v.finish,
      sheen: v.sheen,
      scale: v.scale,
      relief: v.relief,
      shimmer: v.shimmer,
    };
  }
  return out;
}

export default function VisualizerSection() {
  const navigate = useNavigate();
  const {
    items: wishlistItems,
    addItem: wishlistAddItem,
    removeItem: wishlistRemoveItem,
    addToast,
  } = useWishlistStore();
  const { user, openAuthModal } = useAuthStore();

  // Default to the editorial 32-scene Preview Model Library unless deep-linked
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    hasDeepLinkParams() ? 'studio' : 'library'
  );
  const [stageMode, setStageMode] = useState<StageMode>('hd');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const [activeRoomId, setActiveRoomId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const qScene = new URLSearchParams(window.location.search).get('scene');
      if (qScene) return resolveRoomId(qScene);
    }
    return ROOM_PRESETS[0].id;
  });

  const activeRoom = useMemo(() => getRoomById(activeRoomId), [activeRoomId]);

  // Clean architectural semantic walls for the active scene
  const [wallSurfaces, setWallSurfaces] = useState<SemanticWallSurface[]>([]);

  // Per-scene multi-surface paint state: EVERY scene starts 100% neutral original canvas ({})
  const [scenePaints, setScenePaints] = useState<Record<string, SurfacePaintMap>>({});
  const [historyPast, setHistoryPast] = useState<Record<string, SurfacePaintMap[]>>({});
  const [historyFuture, setHistoryFuture] = useState<Record<string, SurfacePaintMap[]>>({});

  // Saved Look A snapshot for comparing multiple colour combinations (Look A vs Look B)
  const [lookASnapshots, setLookASnapshots] = useState<Record<string, SurfacePaintMap>>({});

  // Wall selection & manual mask refinement state
  const [selectedSurfaceIds, setSelectedSurfaceIds] = useState<number[]>([]);
  const [multiSelectMode, setMultiSelectMode] = useState(false);
  const [refineTool, setRefineTool] = useState<MaskRefineTool>('none');
  const [detectCategory, setDetectCategory] = useState<SurfaceCategoryId>('accent_wall');
  const [brushSize, setBrushSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [maskUndoCount, setMaskUndoCount] = useState<number>(0);
  const [maskUndoSignal, setMaskUndoSignal] = useState<number>(0);
  const [polygonActionSignal, setPolygonActionSignal] = useState<PolygonActionSignal>({
    type: 'clear',
    seq: 0,
  });
  const [polygonDraftInfo, setPolygonDraftInfo] = useState<{
    pointCount: number;
    surfaceId: number | null;
  }>({ pointCount: 0, surfaceId: null });

  const triggerPolygonAction = useCallback(
    (type: PolygonActionSignal['type']) => {
      setPolygonActionSignal((prev) => ({ type, seq: prev.seq + 1 }));
    },
    []
  );

  const brushRadiusNorm = brushSize === 'sm' ? 0.015 : brushSize === 'lg' ? 0.044 : 0.026;

  // Lighting & Compare slider
  const [lighting, setLighting] = useState<LightingTemp>('5000k');
  const [compareMode, setCompareMode] = useState<CompareMode>('none');
  const [splitX, setSplitX] = useState<number>(0.5);

  // Colour, Sheen & Texture Picker state
  const [panelTab, setPanelTab] = useState<SimplePanelTab>('colors');
  const [activeBrushHex, setActiveBrushHex] = useState<string>('#EDE6D8');
  const [activeBrushShade, setActiveBrushShade] = useState<Shade | null>(null);
  const [activeBrushFinish, setActiveBrushFinish] = useState<FinishMaterial>(
    STANDARD_FLAT_FINISH
  );
  const [activeBrushSheen, setActiveBrushSheen] = useState<PaintSheenId>('matt');
  const [activeScale, setActiveScale] = useState<number>(1);
  const [activeRelief, setActiveRelief] = useState<number>(1);

  // Uploaded Custom Photo multi-surface state (unlimited named surfaces)
  const [photoSurfaces, setPhotoSurfaces] = useState<SemanticWallSurface[]>([]);
  const [photoIsExterior, setPhotoIsExterior] = useState<boolean>(false);
  const [photoLoaded, setPhotoLoaded] = useState<boolean>(false);
  const photoActionsRef = useRef<PhotoSurfaceActions | null>(null);

  // Shade Catalog state
  const [sBrand, setSBrand] = useState('all');
  const [sFamily, setSFamily] = useState('all');
  const [sSearch, setSSearch] = useState('');
  const [shades, setShades] = useState<Shade[]>([]);
  const [allPool, setAllPool] = useState<Shade[]>([]);
  const [loadingShades, setLoadingShades] = useState(true);
  const [recentShades, setRecentShades] = useState<Shade[]>(() => {
    try {
      const raw = localStorage.getItem('rainbow-recent-shades');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Persistent Working Palette Tray for fast one-tap painting across multiple walls
  const [workingPalette, setWorkingPalette] = useState<WorkingPaletteItem[]>(() => {
    try {
      const raw = localStorage.getItem('rainbow-working-palette');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const persistWorkingPalette = useCallback((next: WorkingPaletteItem[]) => {
    try {
      localStorage.setItem('rainbow-working-palette', JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const handleTogglePaletteItem = useCallback(
    (item: WorkingPaletteItem) => {
      setWorkingPalette((prev) => {
        const exists = prev.some((p) => p.hex.toLowerCase() === item.hex.toLowerCase());
        const next = exists
          ? prev.filter((p) => p.hex.toLowerCase() !== item.hex.toLowerCase())
          : [...prev, item].slice(-16);
        persistWorkingPalette(next);
        return next;
      });
    },
    [persistWorkingPalette]
  );

  const handleAddToPalette = useCallback(
    (item: WorkingPaletteItem) => {
      setWorkingPalette((prev) => {
        if (prev.some((p) => p.hex.toLowerCase() === item.hex.toLowerCase())) {
          return prev;
        }
        const next = [...prev, item].slice(-16);
        persistWorkingPalette(next);
        return next;
      });
    },
    [persistWorkingPalette]
  );

  const handleAddMultipleToPalette = useCallback(
    (items: WorkingPaletteItem[]) => {
      setWorkingPalette((prev) => {
        const next = [...prev];
        for (const item of items) {
          if (!next.some((p) => p.hex.toLowerCase() === item.hex.toLowerCase())) {
            next.push(item);
          }
        }
        const trimmed = next.slice(-16);
        persistWorkingPalette(trimmed);
        return trimmed;
      });
    },
    [persistWorkingPalette]
  );

  const handleClearPalette = useCallback(() => {
    setWorkingPalette([]);
    persistWorkingPalette([]);
  }, [persistWorkingPalette]);

  // Pending deep-link application once scene loads its semantic wall surfaces
  const pendingDeepLinkRef = useRef<{
    paletteHexes?: string[];
    singleHex?: string;
    singleShade?: Shade | null;
    finish?: FinishMaterial | null;
  } | null>(null);

  // Escape key exits fullscreen cleanly
  useEffect(() => {
    if (!isFullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  // Load full shade pool for matching & deep links
  useEffect(() => {
    let active = true;
    shadeService
      .getShades({ brand: 'all', limit: 25000 })
      .then(({ shades: pool }) => {
        if (active) setAllPool(pool);
      })
      .catch(console.error);
    return () => {
      active = false;
    };
  }, []);

  const favorites = useMemo(
    () =>
      wishlistItems
        .filter((i) => i.type === 'shade')
        .map(
          (i) =>
            allPool.find((s) => s.hex.toLowerCase() === i.hex.toLowerCase())
              ?.id || ''
        )
        .filter(Boolean),
    [wishlistItems, allPool]
  );

  useEffect(() => {
    let active = true;
    setLoadingShades(true);
    const trimmed = sSearch.trim().toLowerCase();
    const effectiveBrand =
      sBrand === 'asian' && (trimmed.includes('nilaya') || /^n[mp]\d*/i.test(trimmed))
        ? 'nilaya'
        : sBrand;
    shadeService
      .getShades({
        brand: effectiveBrand,
        family:
          sFamily === 'favorites' || sFamily === 'recent' ? 'all' : sFamily,
        search: sSearch,
        limit: 10000,
      })
      .then(({ shades: res }) => {
        if (!active) return;
        const filtered =
          sFamily === 'favorites'
            ? res.filter((s) => favorites.includes(s.id))
            : res;
        setShades(filtered);
        setLoadingShades(false);
      })
      .catch(() => {
        if (active) setLoadingShades(false);
      });
    return () => {
      active = false;
    };
  }, [sBrand, sFamily, sSearch, favorites]);

  const activeSceneKey = stageMode === 'photo' ? PHOTO_SCENE_KEY : activeRoomId;
  const activeSurfaces = stageMode === 'photo' ? photoSurfaces : wallSurfaces;
  const activeIsExterior = stageMode === 'photo' ? photoIsExterior : activeRoom.isExterior;

  const currentPaintMap = useMemo(
    () => scenePaints[activeSceneKey] || {},
    [scenePaints, activeSceneKey]
  );
  const currentPast = historyPast[activeSceneKey] || [];
  const currentFuture = historyFuture[activeSceneKey] || [];
  const currentLookA = lookASnapshots[activeSceneKey];

  // Commit a paint mutation with Undo/Redo history tracking
  const commitScenePaints = useCallback(
    (roomId: string, updater: (prev: SurfacePaintMap) => SurfacePaintMap) => {
      setScenePaints((all) => {
        const prevMap = all[roomId] || {};
        const nextMap = updater(prevMap);
        setHistoryPast((pastAll) => ({
          ...pastAll,
          [roomId]: [...(pastAll[roomId] || []).slice(-29), prevMap],
        }));
        setHistoryFuture((futAll) => ({
          ...futAll,
          [roomId]: [],
        }));
        return { ...all, [roomId]: nextMap };
      });
    },
    []
  );

  // Parse query-string deep links (?shade=, ?color=, ?finish=, ?palette=, ?scene=)
  const appliedQueryRef = useRef<string>('');
  useEffect(() => {
    const searchStr = window.location.search;
    if (!searchStr) return;
    const params = new URLSearchParams(searchStr);
    const p = params.get('palette');
    const qShade = params.get('shade');
    const qColor = params.get('color');
    const qFinish = params.get('finish');
    const qScene = params.get('scene');
    if (!p && !qShade && !qColor && !qFinish && !qScene) return;

    const sig = `${searchStr}|${allPool.length > 0 ? 'pool' : 'nopool'}`;
    if (appliedQueryRef.current === sig) return;
    appliedQueryRef.current = sig;

    if (qScene) {
      setActiveRoomId(resolveRoomId(qScene));
    }

    if (p) {
      const hexes = p
        .split(',')
        .map((h) => {
          const clean = decodeURIComponent(h.trim());
          return clean.startsWith('#') ? clean : `#${clean}`;
        })
        .filter((h) => /^#[0-9a-fA-F]{6}$/.test(h));
      if (hexes.length > 0) {
        const firstMatch =
          allPool.find((s) => s.hex.toLowerCase() === hexes[0].toLowerCase()) ||
          null;
        setActiveBrushHex(hexes[0]);
        setActiveBrushShade(firstMatch);
        pendingDeepLinkRef.current = { paletteHexes: hexes };
        setViewMode('studio');
      }
      return;
    }

    const matchedShade = qShade
      ? allPool.find(
          (s) => s.shadeCode.toLowerCase() === qShade.trim().toLowerCase()
        ) || null
      : qColor
      ? allPool.find(
          (s) =>
            s.hex.replace('#', '').toLowerCase() ===
            qColor.replace('#', '').toLowerCase()
        ) || null
      : null;

    const resolvedHex = matchedShade
      ? matchedShade.hex
      : qColor
      ? qColor.startsWith('#')
        ? qColor
        : `#${qColor}`
      : null;

    const resolvedFinish = qFinish ? getFinishById(qFinish) : null;

    if (resolvedHex || resolvedFinish) {
      if (resolvedHex) {
        setActiveBrushHex(resolvedHex);
        setActiveBrushShade(matchedShade);
      }
      if (resolvedFinish) {
        setActiveBrushFinish(resolvedFinish);
        setPanelTab('textures');
      }
      pendingDeepLinkRef.current = {
        singleHex: resolvedHex || '#D8CFC2',
        singleShade: matchedShade,
        finish: resolvedFinish,
      };
      setViewMode('studio');
    }
  }, [allPool]);

  // When HDArchitecturalStage finishes decoding the room's semantic wall surfaces
  const handleSurfacesReady = useCallback(
    (surfaces: SemanticWallSurface[]) => {
      setWallSurfaces(surfaces);

      const pending = pendingDeepLinkRef.current;
      if (pending && surfaces.length > 0) {
        pendingDeepLinkRef.current = null;
        if (pending.paletteHexes && pending.paletteHexes.length > 0) {
          const hexes = pending.paletteHexes;
          commitScenePaints(activeRoomId, (prev) => {
            const next = { ...prev };
            surfaces.slice(0, Math.min(surfaces.length, hexes.length)).forEach((surf, idx) => {
              const hex = hexes[idx % hexes.length];
              const shade =
                allPool.find((s) => s.hex.toLowerCase() === hex.toLowerCase()) || null;
              next[surf.id] = {
                hex,
                shade,
                finish: STANDARD_FLAT_FINISH,
                sheen: 'matt',
                scale: 1,
                relief: 1,
                shimmer: 1,
              };
            });
            return next;
          });
          setSelectedSurfaceIds([surfaces[0].id]);
        } else if (pending.singleHex || pending.finish) {
          const primaryId = surfaces[0].id;
          commitScenePaints(activeRoomId, (prev) => ({
            ...prev,
            [primaryId]: {
              hex: pending.singleHex || '#D8CFC2',
              shade: pending.singleShade ?? null,
              finish: pending.finish || STANDARD_FLAT_FINISH,
              sheen: 'matt',
              scale: 1,
              relief: 1,
              shimmer: 1,
            },
          }));
          setSelectedSurfaceIds([primaryId]);
        }
      }
    },
    [activeRoomId, allPool, commitScenePaints]
  );

  // Selecting a scene from the Preview Model Library
  const handleSelectRoomFromLibrary = (room: RoomPreset) => {
    setActiveRoomId(room.id);
    setStageMode('hd');
    setSelectedSurfaceIds([]);
    setCompareMode('none');
    setRefineTool('none');
    setDetectCategory(room.isExterior ? 'trim_border' : 'accent_wall');
    setViewMode('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Tap a wall directly on the architectural canvas or wall chip bar
  const handleTapSurface = useCallback(
    (surfaceId: number, newlyAdded?: boolean) => {
      if (surfaceId <= 0) {
        if (!multiSelectMode) setSelectedSurfaceIds([]);
        return;
      }

      if (newlyAdded) {
        setSelectedSurfaceIds([surfaceId]);
        setRefineTool('none');
        return;
      }

      setSelectedSurfaceIds((prev) => {
        if (multiSelectMode) {
          return prev.includes(surfaceId)
            ? prev.filter((id) => id !== surfaceId)
            : [...prev, surfaceId];
        }
        return prev.length === 1 && prev[0] === surfaceId ? [] : [surfaceId];
      });

      const existing = currentPaintMap[surfaceId];
      if (existing) {
        setActiveBrushHex(existing.hex);
        setActiveBrushShade(existing.shade);
        setActiveBrushFinish(existing.finish);
        setActiveBrushSheen(existing.sheen);
        setActiveScale(existing.scale);
        setActiveRelief(existing.relief);
      }
    },
    [multiSelectMode, currentPaintMap]
  );

  // Paint helper for selected surface(s) — works uniformly across HD preset models & uploaded photos
  const applyPaintToSelection = useCallback(
    (patch: {
      hex?: string;
      shade?: Shade | null;
      finish?: FinishMaterial;
      sheen?: PaintSheenId;
      scale?: number;
      relief?: number;
    }) => {
      let targets = selectedSurfaceIds;
      if (targets.length === 0) {
        if (activeSurfaces.length === 0) return;
        targets = [activeSurfaces[0].id];
        setSelectedSurfaceIds(targets);
      }

      commitScenePaints(activeSceneKey, (prev) => {
        const next = { ...prev };
        for (const sid of targets) {
          const cur = next[sid];
          next[sid] = {
            hex: patch.hex ?? cur?.hex ?? activeBrushHex,
            shade: patch.shade !== undefined ? patch.shade : (cur?.shade ?? activeBrushShade),
            finish: patch.finish ?? cur?.finish ?? activeBrushFinish,
            sheen: patch.sheen ?? cur?.sheen ?? activeBrushSheen,
            scale: patch.scale ?? cur?.scale ?? activeScale,
            relief: patch.relief ?? cur?.relief ?? activeRelief,
            shimmer: 1,
          };
        }
        return next;
      });
    },
    [
      selectedSurfaceIds,
      activeSurfaces,
      commitScenePaints,
      activeSceneKey,
      activeBrushHex,
      activeBrushShade,
      activeBrushFinish,
      activeBrushSheen,
      activeScale,
      activeRelief,
    ]
  );

  const handleSelectShade = (shade: Shade) => {
    setActiveBrushHex(shade.hex);
    setActiveBrushShade(shade);
    applyPaintToSelection({ hex: shade.hex, shade });
    setRecentShades((prev) => {
      const next = [shade, ...prev.filter((s) => s.id !== shade.id)].slice(0, 12);
      try {
        localStorage.setItem('rainbow-recent-shades', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleSelectCustomHex = (hex: string) => {
    setActiveBrushHex(hex);
    setActiveBrushShade(null);
    applyPaintToSelection({ hex, shade: null });
  };

  const handleSelectPaletteItem = (item: WorkingPaletteItem) => {
    const resolvedShade =
      item.shade ||
      allPool.find((s) => s.hex.toLowerCase() === item.hex.toLowerCase()) ||
      null;
    setActiveBrushHex(item.hex);
    setActiveBrushShade(resolvedShade);
    applyPaintToSelection({ hex: item.hex, shade: resolvedShade });
  };

  const handleSelectFinish = (finish: FinishMaterial) => {
    setActiveBrushFinish(finish);
    applyPaintToSelection({ finish });
  };

  const handleSheenChange = (sheen: PaintSheenId) => {
    setActiveBrushSheen(sheen);
    if (selectedSurfaceIds.some((id) => Boolean(currentPaintMap[id]))) {
      applyPaintToSelection({ sheen });
    }
  };

  const handleScaleChange = (scale: number) => {
    setActiveScale(scale);
    applyPaintToSelection({ scale });
  };

  const handleReliefChange = (relief: number) => {
    setActiveRelief(relief);
    applyPaintToSelection({ relief });
  };

  // Curated room combination assigns Accent, Main/Body, Secondary/Pillar, Trim White, Roof Tiles & Ceiling White intelligently
  const handleApplyCuratedPairing = (
    zoneHexes: [string, string, string],
    zoneFinishIds?: [string, string, string]
  ) => {
    if (activeSurfaces.length === 0) return;

    commitScenePaints(activeSceneKey, () => {
      const next: SurfacePaintMap = {};
      activeSurfaces.forEach((surf) => {
        if (surf.category === 'woodwork') return;
        let hex = zoneHexes[1]; // Main / Body default
        let finishId = zoneFinishIds?.[1];

        if (surf.category === 'accent_wall') {
          hex = zoneHexes[0];
          finishId = zoneFinishIds?.[0];
        } else if (surf.category === 'ceiling') {
          hex = '#F7F6F2'; // Crisp architectural ceiling white
          finishId = 'smooth_matte';
        } else if (surf.category === 'trim_border') {
          hex = '#F7F7F5'; // Pure white exterior border & parapet trim
          finishId = 'smooth_matte';
        } else if (surf.category === 'roof_tiles') {
          hex = '#8B4230'; // Classic Mangalore terracotta roof tile finish
          finishId = 'smooth_matte';
        } else if (surf.category === 'secondary_wall' || surf.category === 'pillar') {
          hex = zoneHexes[2];
          finishId = zoneFinishIds?.[2];
        } else if (surf.category === 'compound_wall' || surf.category === 'architectural_detail') {
          hex = zoneHexes[1]; // Harmonized with body wall
          finishId = zoneFinishIds?.[1];
        }

        const shade =
          allPool.find((s) => s.hex.toLowerCase() === hex.toLowerCase()) || null;
        const finish = finishId ? getFinishById(finishId) : STANDARD_FLAT_FINISH;
        const sheen: PaintSheenId =
          surf.category === 'trim_border' || surf.category === 'roof_tiles'
            ? 'satin'
            : surf.category === 'pillar'
            ? 'soft_sheen'
            : 'matt';
        next[surf.id] = {
          hex,
          shade,
          finish,
          sheen,
          scale: 1,
          relief: 1,
          shimmer: 1,
        };
      });
      return next;
    });
    setActiveBrushHex(zoneHexes[0]);
    setActiveBrushShade(
      allPool.find((s) => s.hex.toLowerCase() === zoneHexes[0].toLowerCase()) || null
    );
    setSelectedSurfaceIds([]);
    setMobileDrawerOpen(false);
  };

  // Select all surfaces inside a specific architectural category (or toggle them off if already selected)
  const handleSelectCategoryAll = useCallback(
    (surfaceIds: number[]) => {
      if (surfaceIds.length === 0) return;
      setSelectedSurfaceIds((prev) => {
        const allSelected = surfaceIds.every((id) => prev.includes(id));
        if (multiSelectMode) {
          return allSelected
            ? prev.filter((id) => !surfaceIds.includes(id))
            : Array.from(new Set([...prev, ...surfaceIds]));
        }
        return allSelected && prev.length === surfaceIds.length ? [] : [...surfaceIds];
      });
      const firstPainted = surfaceIds
        .map((id) => currentPaintMap[id])
        .find((entry) => Boolean(entry));
      if (firstPainted) {
        setActiveBrushHex(firstPainted.hex);
        setActiveBrushShade(firstPainted.shade);
        setActiveBrushFinish(firstPainted.finish);
        setActiveBrushSheen(firstPainted.sheen);
      }
    },
    [multiSelectMode, currentPaintMap]
  );

  // Clear a single painted surface back to original neutral canvas
  const handleClearSingleSurface = (surfaceId: number) => {
    commitScenePaints(activeSceneKey, (prev) => {
      const next = { ...prev };
      delete next[surfaceId];
      return next;
    });
  };

  // Clear all painted surfaces within a single category without touching other categories
  const handleClearCategory = (surfaceIds: number[]) => {
    commitScenePaints(activeSceneKey, (prev) => {
      const next = { ...prev };
      for (const id of surfaceIds) {
        delete next[id];
      }
      return next;
    });
  };

  // Undo & Redo
  const handleUndo = () => {
    if (currentPast.length === 0) return;
    const previous = currentPast[currentPast.length - 1];
    const current = scenePaints[activeSceneKey] || {};
    setHistoryPast((p) => ({
      ...p,
      [activeSceneKey]: (p[activeSceneKey] || []).slice(0, -1),
    }));
    setHistoryFuture((f) => ({
      ...f,
      [activeSceneKey]: [current, ...(f[activeSceneKey] || [])].slice(0, 30),
    }));
    setScenePaints((all) => ({ ...all, [activeSceneKey]: previous }));
  };

  const handleRedo = () => {
    if (currentFuture.length === 0) return;
    const restored = currentFuture[0];
    const current = scenePaints[activeSceneKey] || {};
    setHistoryFuture((f) => ({
      ...f,
      [activeSceneKey]: (f[activeSceneKey] || []).slice(1),
    }));
    setHistoryPast((p) => ({
      ...p,
      [activeSceneKey]: [...(p[activeSceneKey] || []), current].slice(-30),
    }));
    setScenePaints((all) => ({ ...all, [activeSceneKey]: restored }));
  };

  // Reset all walls back to original untouched neutral canvas
  const handleResetOriginal = () => {
    if (Object.keys(currentPaintMap).length === 0) return;
    commitScenePaints(activeSceneKey, () => ({}));
    setSelectedSurfaceIds([]);
    setCompareMode('none');
  };

  // Compare Look A vs Look B toggle
  const handleToggleCompareAB = () => {
    if (compareMode === 'dual_ab') {
      setCompareMode('none');
      return;
    }
    setLookASnapshots((prev) => ({
      ...prev,
      [activeSceneKey]: { ...currentPaintMap },
    }));
    setCompareMode('dual_ab');
    setSplitX(0.5);
  };

  // Photo surface registry callback (AI auto-detect, manual mask, rename, delete)
  const handlePhotoSurfacesChange = useCallback(
    (surfaces: SemanticWallSurface[], isExterior: boolean, resetPaints?: boolean) => {
      setPhotoSurfaces(surfaces);
      setPhotoIsExterior(isExterior);
      const validIds = new Set(surfaces.map((s) => s.id));
      setSelectedSurfaceIds((prev) => prev.filter((id) => validIds.has(id)));
      if (resetPaints) {
        setScenePaints((all) => ({ ...all, [PHOTO_SCENE_KEY]: {} }));
        setHistoryPast((p) => ({ ...p, [PHOTO_SCENE_KEY]: [] }));
        setHistoryFuture((f) => ({ ...f, [PHOTO_SCENE_KEY]: [] }));
        setCompareMode('none');
      } else {
        setScenePaints((all) => {
          const cur = all[PHOTO_SCENE_KEY];
          if (!cur) return all;
          const cleaned: SurfacePaintMap = {};
          for (const [k, v] of Object.entries(cur)) {
            if (validIds.has(Number(k))) cleaned[Number(k)] = v;
          }
          return { ...all, [PHOTO_SCENE_KEY]: cleaned };
        });
      }
    },
    []
  );

  // Stage Capture handles for Instagram/Portfolio high-res sharing
  const hdStageCaptureRef = useRef<StageCaptureFn | null>(null);
  const photoStageCaptureRef = useRef<StageCaptureFn | null>(null);

  const handleHDCaptureReady = useCallback((capture: StageCaptureFn) => {
    hdStageCaptureRef.current = capture;
  }, []);

  const handlePhotoCaptureReady = useCallback((capture: StageCaptureFn) => {
    photoStageCaptureRef.current = capture;
  }, []);

  // Favorite single shade
  const handleToggleFavorite = (e: React.MouseEvent, shade: Shade) => {
    e.stopPropagation();
    if (!user) {
      addToast({
        productName: shade.name,
        message: 'Sign in to save your favorite colours.',
        isError: true,
      });
      openAuthModal();
      return;
    }
    const existing = wishlistItems.find(
      (i) => i.type === 'shade' && i.hex.toLowerCase() === shade.hex.toLowerCase()
    );
    if (existing) wishlistRemoveItem(existing.id, user.uid);
    else {
      wishlistAddItem(
        {
          type: 'shade',
          shadeCode: shade.shadeCode,
          name: shade.name,
          hex: shade.hex,
          family: shade.family || 'Classic',
        },
        user.uid
      );
    }
  };

  // Save multi-wall combination to Wishlist
  const handleSaveLook = () => {
    if (!user) {
      addToast({
        productName: activeRoom.name,
        message: 'Please sign in to save this room combination.',
        isError: true,
      });
      openAuthModal();
      return;
    }

    const paintedEntries = activeSurfaces
      .filter((s) => Boolean(currentPaintMap[s.id]))
      .map((s) => ({
        label: s.label,
        hex: currentPaintMap[s.id].hex,
        shade: currentPaintMap[s.id].shade,
        finishName: currentPaintMap[s.id].finish.name,
      }));

    if (paintedEntries.length === 0) {
      addToast({
        productName: stageMode === 'photo' ? 'My Room Photo' : activeRoom.name,
        message: 'Select a wall and apply at least one paint colour before saving.',
        isError: true,
      });
      return;
    }

    wishlistAddItem(
      {
        type: 'combination',
        name: `${stageMode === 'photo' ? 'My Room Photo' : activeRoom.name}`,
        shades: paintedEntries.slice(0, 8).map((item) => ({
          shadeCode: item.shade?.shadeCode || item.hex.toUpperCase(),
          name: item.shade?.name || item.label,
          hex: item.hex,
          family: item.finishName,
        })),
      },
      user.uid
    );
  };

  // Portfolio Swatch list for InstagramShareModal
  const portfolioSwatches = useMemo<PortfolioSwatchItem[]>(() => {
    return activeSurfaces
      .filter((s) => Boolean(currentPaintMap[s.id]))
      .map((s) => {
        const p = currentPaintMap[s.id];
        const sheenLabel =
          p.finish.id === 'smooth_matte' && p.sheen !== 'matt'
            ? getSheenSpec(p.sheen).label
            : p.finish.name;
        return {
          wallLabel: s.label,
          hex: p.hex,
          shadeName: p.shade?.name || p.hex.toUpperCase(),
          brand: p.shade?.brand,
          shadeCode: p.shade?.shadeCode,
          finishName: sheenLabel,
        };
      });
  }, [activeSurfaces, currentPaintMap]);

  const paintedCount = Object.keys(currentPaintMap).length;
  const paintedHexes = useMemo(
    () => Object.values(currentPaintMap).map((p) => p.hex),
    [currentPaintMap]
  );

  const surfacesAConfig = useMemo(
    () => toMultiSurfaceRecord(currentPaintMap),
    [currentPaintMap]
  );
  const surfacesBConfig = useMemo(
    () => (currentLookA ? toMultiSurfaceRecord(currentLookA) : undefined),
    [currentLookA]
  );

  const goCalculator = () => {
    const firstPainted = Object.values(currentPaintMap)[0];
    const code = activeBrushShade?.shadeCode || firstPainted?.shade?.shadeCode;
    navigate(`/calculator${code ? `?shade=${encodeURIComponent(code)}` : ''}`);
  };

  const allWallsSelected =
    activeSurfaces.length > 0 && selectedSurfaceIds.length === activeSurfaces.length;

  const selectedLabels = useMemo(() => {
    if (selectedSurfaceIds.length === 0) {
      return stageMode === 'photo' && activeSurfaces.length === 0
        ? 'Upload a photo to auto-detect surfaces'
        : 'Tap any surface to select';
    }
    if (allWallsSelected) {
      return `All ${activeSurfaces.length} Paintable Surfaces`;
    }
    const labels = selectedSurfaceIds
      .map((id) => activeSurfaces.find((s) => s.id === id)?.label)
      .filter(Boolean);
    if (labels.length <= 2) return labels.join(' + ');
    return `${labels[0]} + ${labels.length - 1} more`;
  }, [selectedSurfaceIds, activeSurfaces, allWallsSelected, stageMode]);

  return (
    <section
      id="visualizer"
      className={
        isFullscreen && viewMode === 'studio'
          ? 'fixed inset-0 z-50 bg-royale-bg overflow-y-auto px-2 sm:px-6 py-3 sm:py-4 text-ivory'
          : 'w-full max-w-[1600px] mx-auto px-2 sm:px-4 lg:px-6 text-ivory'
      }
    >
      {/* ================================================================ */}
      {/* VIEW 1: EDITORIAL 32-SCENE PREVIEW MODEL LIBRARY                 */}
      {/* ================================================================ */}
      {viewMode === 'library' && (
        <div className="bg-white border border-royale-accent rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xs">
          <PreviewModelLibrary
            activeRoomId={activeRoomId}
            isPhotoMode={stageMode === 'photo'}
            onSelectRoom={handleSelectRoomFromLibrary}
            onUploadOwnPhoto={() => {
              setStageMode('photo');
              setCompareMode('none');
              setViewMode('studio');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>
      )}

      {/* ================================================================ */}
      {/* VIEW 2: FULL-SCREEN CAPABLE ARCHITECTURAL PAINT VISUALIZER       */}
      {/* ================================================================ */}
      {viewMode === 'studio' && (
        <div className="bg-white border border-royale-accent rounded-2xl overflow-hidden shadow-xs">
          {/* STUDIO TOP HEADER BAR */}
          <div className="bg-ivory text-white px-3 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => {
                  setIsFullscreen(false);
                  setViewMode('library');
                }}
                className="min-h-[38px] px-3 rounded-lg bg-white/12 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              >
                <Grid2X2 className="w-3.5 h-3.5 text-gold" />
                <span>All {ROOM_PRESETS.length} Scenes</span>
              </button>

              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-serif font-medium text-white truncate">
                  {stageMode === 'photo' ? 'Your Uploaded Room Photo' : activeRoom.name}
                </p>
                <p className="text-[11px] text-white/70 truncate hidden sm:block">
                  {stageMode === 'photo'
                    ? photoLoaded && photoSurfaces.length > 0
                      ? `${photoIsExterior ? 'Exterior Photo' : 'Interior Photo'} · ${photoSurfaces.length} Architectural Surfaces`
                      : 'One-tap AI wall detection · Unlimited named surfaces'
                    : `${activeRoom.categoryLabel} · ${wallSurfaces.length} Architectural Wall Surfaces`}
                </p>
              </div>
            </div>

            {/* Right Studio Controls — Clear Always-Visible Labels */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setStageMode((m) => (m === 'hd' ? 'photo' : 'hd'));
                  setSelectedSurfaceIds([]);
                  setCompareMode('none');
                  setRefineTool('none');
                }}
                className="min-h-[36px] px-2.5 sm:px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Camera className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>{stageMode === 'photo' ? 'Preview Scenes' : 'Upload Photo'}</span>
              </button>

              <button
                type="button"
                onClick={handleSaveLook}
                title="Save combination to Wishlist"
                className="min-h-[36px] px-2.5 sm:px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Heart className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>Save Look</span>
              </button>

              <button
                type="button"
                onClick={() => setShareModalOpen(true)}
                className="min-h-[36px] px-3 rounded-lg bg-gold hover:bg-[#a68549] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span>Share Look</span>
              </button>

              <button
                type="button"
                onClick={goCalculator}
                className="min-h-[36px] px-2.5 sm:px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Calculator className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>Paint Cost</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFullscreen((v) => !v)}
                aria-label={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen visualizer'}
                className="min-h-[36px] px-2.5 sm:px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>Exit Fullscreen</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>Fullscreen</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* MAIN STUDIO GRID: Left 8-col Immersive Canvas + Right 4-col Docked Colour Picker */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
            {/* LEFT CANVAS & ARCHITECTURAL WALL SELECTOR */}
            <div className="lg:col-span-8 p-2.5 sm:p-4 lg:p-5 space-y-3 border-b lg:border-b-0 lg:border-r border-royale-accent">
              {/* WORKSPACE TOOLBAR — Every Control Clearly Labeled */}
              {(stageMode === 'hd' || photoLoaded) && (
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  {/* Left Group: Wall Selection & Mask Refinement */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {activeSurfaces.length > 0 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedSurfaceIds(
                              allWallsSelected ? [] : activeSurfaces.map((s) => s.id)
                            )
                          }
                          className={`min-h-[36px] px-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                            allWallsSelected
                              ? 'bg-ivory text-white border-ivory'
                              : 'border-royale-accent bg-white hover:border-gold/60 hover:bg-royale-surface text-ivory'
                          }`}
                        >
                          {allWallsSelected ? 'Clear Selection' : 'Select All Walls'}
                        </button>

                        <button
                          type="button"
                          onClick={() => setMultiSelectMode((v) => !v)}
                          className={`min-h-[36px] px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                            multiSelectMode
                              ? 'bg-ivory text-white border-ivory'
                              : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
                          }`}
                        >
                          {multiSelectMode ? (
                            <CheckSquare className="w-3.5 h-3.5 text-gold shrink-0" />
                          ) : (
                            <Square className="w-3.5 h-3.5 text-ivory/50 shrink-0" />
                          )}
                          <span>Multi-Select</span>
                        </button>
                      </>
                    )}

                    {stageMode === 'hd' && (
                      <>
                        {/* Dedicated Manual Pointer Mask Button */}
                        <button
                          type="button"
                          onClick={() => {
                            setRefineTool((prev) => {
                              if (prev === 'polygon') return 'none';
                              setCompareMode('none');
                              return 'polygon';
                            });
                          }}
                          title="Place corner pointers on the image to create a custom paintable mask"
                          className={`min-h-[36px] px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                            refineTool === 'polygon'
                              ? 'bg-ivory text-white border-ivory'
                              : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>Manual Mask</span>
                        </button>

                        {/* Edge Refinement / Auto-Detect Surface Toggle */}
                        <button
                          type="button"
                          onClick={() => {
                            setRefineTool((prev) => {
                              if (prev !== 'none' && prev !== 'polygon') return 'none';
                              setCompareMode('none');
                              return 'detect';
                            });
                          }}
                          title="Auto-detect an additional wall/trim surface or brush-refine mask boundaries"
                          className={`min-h-[36px] px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                            refineTool !== 'none' && refineTool !== 'polygon'
                              ? 'bg-ivory text-white border-ivory'
                              : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
                          }`}
                        >
                          <Wand2 className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>Refine Mask</span>
                        </button>
                      </>
                    )}
                  </div>

                  {/* Right Group: Undo / Redo / Reset / Compare — Clear Labels */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={handleUndo}
                      disabled={currentPast.length === 0}
                      aria-label="Undo last paint change"
                      title="Undo last paint change"
                      className="min-h-[36px] px-2.5 rounded-lg border border-royale-accent bg-white hover:bg-royale-surface disabled:opacity-35 text-xs font-semibold text-ivory inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                      <Undo2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Undo</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRedo}
                      disabled={currentFuture.length === 0}
                      aria-label="Redo paint change"
                      title="Redo paint change"
                      className="min-h-[36px] px-2.5 rounded-lg border border-royale-accent bg-white hover:bg-royale-surface disabled:opacity-35 text-xs font-semibold text-ivory inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                      <Redo2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Redo</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetOriginal}
                      disabled={paintedCount === 0}
                      className="min-h-[36px] px-2.5 rounded-lg border border-royale-accent bg-white hover:bg-royale-surface disabled:opacity-40 text-xs font-semibold text-ivory inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                      <span>Reset Paint</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setCompareMode((m) =>
                          m === 'before_after' ? 'none' : 'before_after'
                        )
                      }
                      className={`min-h-[36px] px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        compareMode === 'before_after'
                          ? 'bg-ivory text-white border-ivory'
                          : 'bg-white border-royale-accent text-ivory hover:border-gold/60'
                      }`}
                    >
                      <SplitSquareHorizontal className="w-3.5 h-3.5 shrink-0" />
                      <span>Before / After</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleToggleCompareAB}
                      disabled={paintedCount === 0 && compareMode !== 'dual_ab'}
                      title="Snapshot current combination as Look A and experiment with Look B side-by-side"
                      className={`min-h-[36px] px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${
                        compareMode === 'dual_ab'
                          ? 'bg-ivory text-white border-ivory'
                          : 'bg-white border-royale-accent text-ivory hover:border-gold/60'
                      }`}
                    >
                      <Columns2 className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {compareMode === 'dual_ab' ? 'Exit A / B' : 'Compare A / B'}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* MANUAL POINTER MASKING & REFINEMENT STRIP (Shown only when active) */}
              {stageMode === 'hd' && refineTool !== 'none' && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-gold/40 bg-royale-surface text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setRefineTool('polygon')}
                      className={`min-h-[32px] px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        refineTool === 'polygon'
                          ? 'bg-ivory text-white border-ivory'
                          : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      <span>Place Pointers</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRefineTool('detect')}
                      className={`min-h-[32px] px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        refineTool === 'detect'
                          ? 'bg-ivory text-white border-ivory'
                          : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
                      }`}
                    >
                      <Crosshair className="w-3.5 h-3.5 text-gold" />
                      <span>Tap to Add Surface</span>
                    </button>

                    {(refineTool === 'detect' || refineTool === 'polygon') && (
                      <select
                        value={detectCategory}
                        onChange={(e) =>
                          setDetectCategory(e.target.value as SurfaceCategoryId)
                        }
                        aria-label="Category for new surface"
                        className="min-h-[32px] px-2 rounded-lg border border-royale-accent bg-white text-[11px] font-medium text-ivory cursor-pointer focus:outline-none focus:border-gold"
                      >
                        {(activeRoom.isExterior
                          ? EXTERIOR_CATEGORY_ORDER
                          : INTERIOR_CATEGORY_ORDER
                        ).map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        if (selectedSurfaceIds.length === 0 && wallSurfaces.length > 0) {
                          setSelectedSurfaceIds([wallSurfaces[0].id]);
                        }
                        setRefineTool('brush_add');
                      }}
                      className={`min-h-[32px] px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        refineTool === 'brush_add'
                          ? 'bg-ivory text-white border-ivory'
                          : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
                      }`}
                    >
                      <Paintbrush className="w-3.5 h-3.5 text-gold" />
                      <span>Expand Edge</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (selectedSurfaceIds.length === 0 && wallSurfaces.length > 0) {
                          setSelectedSurfaceIds([wallSurfaces[0].id]);
                        }
                        setRefineTool('brush_erase');
                      }}
                      className={`min-h-[32px] px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        refineTool === 'brush_erase'
                          ? 'bg-ivory text-white border-ivory'
                          : 'bg-white text-ivory border-royale-accent hover:border-gold/60'
                      }`}
                    >
                      <Eraser className="w-3.5 h-3.5 text-gold" />
                      <span>Trim Edge</span>
                    </button>

                    {(refineTool === 'brush_add' || refineTool === 'brush_erase') && (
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
                            title={`Brush size ${sz.label}`}
                            className={`min-w-[26px] h-[26px] px-1.5 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                              brushSize === sz.id
                                ? 'bg-ivory text-white'
                                : 'text-ivory/70 hover:text-ivory'
                            }`}
                          >
                            {sz.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {refineTool === 'polygon' && (
                      <>
                        <button
                          type="button"
                          onClick={() => triggerPolygonAction('undo_point')}
                          disabled={polygonDraftInfo.pointCount === 0}
                          className="min-h-[30px] px-2.5 rounded-lg border border-royale-accent bg-white hover:border-gold/60 disabled:opacity-35 text-ivory text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed transition-colors"
                        >
                          <Undo2 className="w-3 h-3 text-gold" />
                          <span>Undo Point</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => triggerPolygonAction('clear')}
                          disabled={polygonDraftInfo.pointCount === 0}
                          className="min-h-[30px] px-2.5 rounded-lg border border-royale-accent bg-white hover:border-gold/60 disabled:opacity-35 text-ivory text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed transition-colors"
                        >
                          <X className="w-3 h-3" />
                          <span>Clear Pointers</span>
                        </button>
                        {polygonDraftInfo.pointCount >= 3 && (
                          <button
                            type="button"
                            onClick={() => triggerPolygonAction('commit_and_new')}
                            className="min-h-[30px] px-2.5 rounded-lg border border-ivory bg-white hover:bg-royale-surface text-ivory text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <Plus className="w-3 h-3 text-gold" />
                            <span>Save &amp; Add Another</span>
                          </button>
                        )}
                      </>
                    )}

                    {refineTool !== 'polygon' && maskUndoCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setMaskUndoSignal((n) => n + 1)}
                        className="min-h-[30px] px-2.5 rounded-lg border border-royale-accent bg-white hover:border-gold/60 text-ivory text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Undo2 className="w-3 h-3 text-gold" />
                        <span>Undo Edit</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setRefineTool('none')}
                      className="min-h-[30px] px-3 rounded-lg bg-ivory text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:bg-[#122645] transition-colors"
                    >
                      <Check className="w-3 h-3 text-gold" />
                      <span>{refineTool === 'polygon' && polygonDraftInfo.pointCount >= 3 ? 'Save & Done' : 'Done'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ARCHITECTURAL CANVAS (Locked Permanently to Original Aspect Ratio) */}
              <div className="relative w-full rounded-xl overflow-hidden border border-royale-accent bg-[#191714] shadow-xs">
                {stageMode === 'hd' ? (
                  <HDArchitecturalStage
                    room={activeRoom}
                    surfacesA={surfacesAConfig}
                    surfacesB={surfacesBConfig}
                    lighting={lighting}
                    compareMode={compareMode}
                    splitX={splitX}
                    onSplitChange={setSplitX}
                    selectedSurfaceIds={selectedSurfaceIds}
                    refineTool={refineTool}
                    detectCategory={detectCategory}
                    brushRadiusNorm={brushRadiusNorm}
                    maskUndoSignal={maskUndoSignal}
                    polygonActionSignal={polygonActionSignal}
                    onMaskUndoCountChange={setMaskUndoCount}
                    onPolygonDraftChange={setPolygonDraftInfo}
                    onSelectDraftSurface={(sid) => setSelectedSurfaceIds([sid])}
                    onSurfacesReady={handleSurfacesReady}
                    onTapSurface={handleTapSurface}
                    onCaptureReady={handleHDCaptureReady}
                  />
                ) : (
                  <PhotoMaskStudio
                    surfacesA={surfacesAConfig}
                    surfacesB={surfacesBConfig}
                    lighting={lighting}
                    compareMode={compareMode}
                    splitX={splitX}
                    onSplitChange={setSplitX}
                    selectedSurfaceIds={selectedSurfaceIds}
                    onSurfacesChange={handlePhotoSurfacesChange}
                    onTapSurface={handleTapSurface}
                    onSelectDraftSurface={(sid) => setSelectedSurfaceIds([sid])}
                    onCaptureReady={handlePhotoCaptureReady}
                    onPhotoLoadedChange={setPhotoLoaded}
                    surfaceActionsRef={photoActionsRef}
                  />
                )}
              </div>

              {/* MY PALETTE — PRIMARY PAINT-CHIP APPLY DOCK (Select colours in Browse first, apply here!) */}
              <div className="rounded-xl border border-royale-accent bg-white p-3 sm:p-3.5 space-y-2.5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Palette className="w-4 h-4 text-gold shrink-0" />
                      <h3 className="text-xs sm:text-sm font-bold text-ivory">
                        My Palette ({workingPalette.length})
                      </h3>
                    </div>
                    <p className="text-[11px] text-ivory/65 mt-0.5 leading-snug">
                      {workingPalette.length === 0
                        ? 'Step 1: Select colours from Browse Colours to add them here, then apply onto any wall.'
                        : selectedSurfaceIds.length > 0
                        ? `Tap any colour card below to paint ${selectedLabels}.`
                        : 'Step 2: Tap any wall above, then tap a colour card below to paint it.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setPanelTab('colors');
                        setMobileDrawerOpen(true);
                      }}
                      className="lg:hidden min-h-[34px] px-3 rounded-lg bg-ivory hover:bg-[#122645] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 text-gold" />
                      <span>Add Colours</span>
                    </button>

                    {panelTab !== 'colors' && (
                      <button
                        type="button"
                        onClick={() => setPanelTab('colors')}
                        className="hidden lg:inline-flex min-h-[34px] px-3 rounded-lg bg-royale-surface border border-royale-accent hover:border-gold text-ivory text-xs font-semibold items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5 text-gold" />
                        <span>Browse Colours</span>
                      </button>
                    )}

                    {workingPalette.length > 0 && (
                      <button
                        type="button"
                        onClick={handleClearPalette}
                        className="min-h-[34px] px-2.5 rounded-lg border border-royale-accent text-xs font-semibold text-ivory/65 hover:text-ivory hover:bg-royale-surface cursor-pointer transition-colors"
                      >
                        Clear Palette
                      </button>
                    )}
                  </div>
                </div>

                {workingPalette.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-royale-accent bg-royale-surface/55 px-4 py-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-ivory/70">
                      Your palette is empty. Tap any colour in <span className="font-semibold text-ivory">Browse Colours</span> to build your colour shortlist.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPanelTab('colors');
                        setMobileDrawerOpen(true);
                      }}
                      className="lg:hidden min-h-[36px] px-3.5 rounded-lg bg-ivory text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Palette className="w-3.5 h-3.5 text-gold" />
                      <span>Browse Colours</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-6 gap-2.5">
                    {workingPalette.map((item) => {
                      const isAct = activeBrushHex.toLowerCase() === item.hex.toLowerCase();
                      return (
                        <div
                          key={item.hex.toLowerCase()}
                          onClick={() => handleSelectPaletteItem(item)}
                          title={`Apply ${item.name}${item.shadeCode ? ` (${item.shadeCode})` : ''} to ${selectedLabels}`}
                          className={`group/card rounded-xl border overflow-hidden bg-white cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-sm ${
                            isAct
                              ? 'border-ivory ring-2 ring-ivory shadow-xs'
                              : 'border-royale-accent hover:border-gold'
                          }`}
                        >
                          <div
                            className="h-12 sm:h-14 w-full relative"
                            style={{ backgroundColor: item.hex }}
                          >
                            {isAct && (
                              <span className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full bg-ivory text-gold flex items-center justify-center shadow-xs">
                                <Check className="w-3 h-3 stroke-[2.75]" />
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleTogglePaletteItem(item);
                              }}
                              aria-label={`Remove ${item.name} from My Palette`}
                              title="Remove from My Palette"
                              className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/35 hover:bg-black/65 text-white flex items-center justify-center cursor-pointer transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="px-2 py-1.5 bg-white">
                            <p className="text-[11px] font-bold text-ivory truncate leading-tight">
                              {item.name}
                            </p>
                            <p className="text-[10px] font-mono text-ivory/55 truncate mt-0.5">
                              {item.shadeCode || item.hex.toUpperCase()}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* CATEGORIZED ARCHITECTURAL SURFACE SELECTOR (HD Models & Uploaded Photos) */}
              {activeSurfaces.length > 0 && (
                <CategorizedSurfaceSelector
                  roomId={activeSceneKey}
                  isExterior={activeIsExterior}
                  surfaces={activeSurfaces}
                  paintMap={currentPaintMap}
                  selectedSurfaceIds={selectedSurfaceIds}
                  onSelectSurface={handleTapSurface}
                  onSelectCategoryAll={handleSelectCategoryAll}
                  onClearSurface={handleClearSingleSurface}
                  onClearCategory={handleClearCategory}
                  onRenameSurface={
                    stageMode === 'photo'
                      ? (sid, label) => photoActionsRef.current?.renameSurface(sid, label)
                      : undefined
                  }
                  onDeleteSurface={
                    stageMode === 'photo'
                      ? (sid) => photoActionsRef.current?.deleteSurface(sid)
                      : undefined
                  }
                  customHeading={
                    stageMode === 'photo' ? 'Detected & Custom Photo Surfaces' : undefined
                  }
                />
              )}

              {/* ACTIVE SELECTION STATUS + PAINT SHEEN & AMBIENT LIGHTING BAR */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 pt-2 border-t border-royale-accent/70">
                <div className="flex items-center gap-2 text-xs text-ivory/75 min-w-0">
                  <span className="font-semibold text-ivory truncate">{selectedLabels}</span>
                  {selectedSurfaceIds.length > 0 && (
                    <span className="text-ivory/55 hidden xl:inline shrink-0">
                      — Choose colour, sheen or texture
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Paint Sheen Selector: Matt / Soft Sheen / Satin / Semi-Gloss */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-ivory/55">
                      Sheen
                    </span>
                    <div className="inline-flex rounded-lg border border-royale-accent bg-royale-surface p-0.5">
                      {PAINT_SHEEN_PRESETS.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => handleSheenChange(s.id)}
                          title={s.description}
                          className={`px-2 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                            activeBrushSheen === s.id
                              ? 'bg-ivory text-white'
                              : 'text-ivory/70 hover:text-ivory'
                          }`}
                        >
                          {s.shortLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Compact Ambient Lighting Kelvin Selector */}
                  <div className="flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-gold shrink-0" />
                    <div className="inline-flex rounded-lg border border-royale-accent bg-royale-surface p-0.5">
                      {LIGHTING_MODES.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setLighting(m.id)}
                          className={`px-2 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                            lighting === m.id
                              ? 'bg-ivory text-white'
                              : 'text-ivory/70 hover:text-ivory'
                          }`}
                        >
                          {m.shortLabel}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* MOBILE PRIMARY COLOUR, TEXTURES & SHARE LAUNCH BAR */}
              <div className="lg:hidden pt-1 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPanelTab('colors');
                    setMobileDrawerOpen(true);
                  }}
                  className="min-h-[46px] px-4 rounded-xl bg-ivory hover:bg-[#122645] text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Palette className="w-4 h-4 text-gold" />
                  <span>Add Colours ({workingPalette.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPanelTab('textures');
                    setMobileDrawerOpen(true);
                  }}
                  className="min-h-[46px] px-4 rounded-xl border border-royale-accent bg-royale-surface text-ivory text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Layers className="w-4 h-4 text-gold" />
                  <span>Textures &amp; Ideas</span>
                </button>
              </div>
            </div>

            {/* RIGHT SIDEBAR: DOCKED COLOUR, TEXTURE, MATCH & CURATED IDEAS PANEL (Desktop) */}
            <div className="hidden lg:block lg:col-span-4 p-4 lg:p-5 max-h-[860px] overflow-y-auto custom-scrollbar">
              <ColorAndTexturePanel
                activeTab={panelTab}
                onTabChange={setPanelTab}
                shades={shades}
                allPool={allPool}
                loadingShades={loadingShades}
                sBrand={sBrand}
                onBrandChange={setSBrand}
                sFamily={sFamily}
                onFamilyChange={setSFamily}
                sSearch={sSearch}
                onSearchChange={setSSearch}
                activeHex={activeBrushHex}
                activeShade={activeBrushShade}
                activeFinish={activeBrushFinish}
                activeScale={activeScale}
                activeRelief={activeRelief}
                onScaleChange={handleScaleChange}
                onReliefChange={handleReliefChange}
                trayHexes={paintedHexes}
                workingPalette={workingPalette}
                onTogglePaletteItem={handleTogglePaletteItem}
                onAddToPalette={handleAddToPalette}
                onClearPalette={handleClearPalette}
                onAddMultipleToPalette={handleAddMultipleToPalette}
                favorites={favorites}
                recentShades={recentShades}
                room={activeRoom}
                onSelectShade={handleSelectShade}
                onSelectCustomHex={handleSelectCustomHex}
                onSelectFinish={handleSelectFinish}
                onApplyRoomColors={handleApplyCuratedPairing}
                onToggleFavorite={handleToggleFavorite}
              />
            </div>
          </div>
        </div>
      )}

      {/* MOBILE SLIDE-UP COLOUR & TEXTURE SHEET */}
      {mobileDrawerOpen && viewMode === 'studio' && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/50 backdrop-blur-[1px]">
          <div className="flex-1" onClick={() => setMobileDrawerOpen(false)} />
          <div className="bg-white rounded-t-2xl border-t border-royale-accent max-h-[85vh] flex flex-col shadow-2xl">
            <div className="px-4 py-3 border-b border-royale-accent flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-gold">
                  Build Your Colour Palette ({workingPalette.length} selected)
                </p>
                <p className="text-xs text-ivory/65">
                  Tap colours to add to My Palette, then close to apply onto walls
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close colour panel"
                className="min-h-[36px] px-3 rounded-lg bg-ivory text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Done</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto custom-scrollbar">
              <ColorAndTexturePanel
                activeTab={panelTab}
                onTabChange={setPanelTab}
                shades={shades}
                allPool={allPool}
                loadingShades={loadingShades}
                sBrand={sBrand}
                onBrandChange={setSBrand}
                sFamily={sFamily}
                onFamilyChange={setSFamily}
                sSearch={sSearch}
                onSearchChange={setSSearch}
                activeHex={activeBrushHex}
                activeShade={activeBrushShade}
                activeFinish={activeBrushFinish}
                activeScale={activeScale}
                activeRelief={activeRelief}
                onScaleChange={handleScaleChange}
                onReliefChange={handleReliefChange}
                trayHexes={paintedHexes}
                workingPalette={workingPalette}
                onTogglePaletteItem={handleTogglePaletteItem}
                onAddToPalette={handleAddToPalette}
                onClearPalette={handleClearPalette}
                onAddMultipleToPalette={handleAddMultipleToPalette}
                onDoneSelecting={() => setMobileDrawerOpen(false)}
                favorites={favorites}
                recentShades={recentShades}
                room={activeRoom}
                onSelectShade={handleSelectShade}
                onSelectCustomHex={handleSelectCustomHex}
                onSelectFinish={(fin) => {
                  handleSelectFinish(fin);
                  setMobileDrawerOpen(false);
                }}
                onApplyRoomColors={handleApplyCuratedPairing}
                onToggleFavorite={handleToggleFavorite}
              />
            </div>
          </div>
        </div>
      )}

      {/* INSTAGRAM & WHATSAPP HIGH-RES PORTFOLIO SHARE MODAL */}
      <InstagramShareModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        roomName={stageMode === 'photo' ? 'My Room Photo' : activeRoom.name}
        categoryLabel={
          stageMode === 'photo'
            ? photoIsExterior
              ? 'Custom Exterior Photo'
              : 'Custom Interior Photo'
            : activeRoom.categoryLabel
        }
        swatches={portfolioSwatches}
        captureStage={
          stageMode === 'hd' ? hdStageCaptureRef.current : photoStageCaptureRef.current
        }
        onShareSuccess={(msg) => {
          addToast({
            productName: stageMode === 'photo' ? 'My Room Photo' : activeRoom.name,
            message: msg,
          });
        }}
      />
    </section>
  );
}
