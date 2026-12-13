import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Copy,
  Crosshair,
  Eye,
  Heart,
  ImagePlus,
  Pipette,
  RefreshCw,
  Search,
  Sliders,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import {
  COLOR_BRAND_META,
  shadeService,
  type Shade,
} from '../services/shadeService';
import {
  extractDistinctPhotoPalette,
  findCrossBrandMatches,
  hexToHsv,
  hsvToHex,
  normalizeHex,
  rgbToHex,
  sampleAveragedPixelHex,
  type BrandColorMatch,
  type ExtractedPhotoColor,
} from '../utils/colorMatcher';
import { getShadeMetrics, hexToRgbTuple } from '../lib/visualizer/colorScience';
import { shouldUseDarkInk } from '../utils/shadeCardUtils';
import { useWishlistStore } from '../store/useWishlistStore';
import { useAuthStore } from '../store/useAuthStore';

type PickerMode = 'brand' | 'photo' | 'custom';

interface SamplePhoto {
  id: string;
  label: string;
  src: string;
}

const SAMPLE_PHOTOS: SamplePhoto[] = [
  { id: 'living', label: 'Living Room', src: '/rooms/living_modern.webp' },
  { id: 'bedroom', label: 'Serene Bedroom', src: '/rooms/bedroom_serene.webp' },
  { id: 'villa', label: 'Villa Exterior', src: '/rooms/ext_indian_villa.webp' },
  { id: 'study', label: 'Executive Study', src: '/rooms/study_executive.webp' },
];

const CURATED_PRESETS: { brandId: string; code: string; fallbackName: string }[] = [
  { brandId: 'asian', code: 'L152', fallbackName: 'Ivory' },
  { brandId: 'asian', code: '0765', fallbackName: 'Morning Glory' },
  { brandId: 'berger', code: '8P0201', fallbackName: 'Berger Popular' },
  { brandId: 'berger', code: '7P0185', fallbackName: 'Berger Neutral' },
  { brandId: 'mrf', code: '101', fallbackName: 'MRF Shade' },
  { brandId: 'ral', code: '7016', fallbackName: 'Anthracite Grey' },
];

function getShortBrandLabel(brand: string): string {
  const lower = brand.toLowerCase();
  if (lower.includes('nilaya')) return 'Nilaya Arc';
  if (lower.includes('asian')) return 'Asian Paints';
  if (lower.includes('berger')) return 'Berger';
  if (lower.includes('mrf')) return 'MRF';
  if (lower.includes('ral')) return 'RAL';
  return brand;
}

function getBrandIdFromName(brand: string): string {
  const lower = brand.toLowerCase();
  if (lower.includes('nilaya')) return 'nilaya';
  if (lower.includes('asian')) return 'asian';
  if (lower.includes('berger')) return 'berger';
  if (lower.includes('mrf')) return 'mrf';
  if (lower.includes('ral')) return 'ral';
  return 'asian';
}

function MatchCard({
  match,
  targetHex,
  sourceLabel,
  isFavorite,
  onToggleFavorite,
  onUseAsSource,
}: {
  match: BrandColorMatch;
  targetHex: string;
  sourceLabel: string;
  isFavorite: boolean;
  onToggleFavorite: (shade: Shade) => void;
  onUseAsSource: (shade: Shade) => void;
}) {
  const [copied, setCopied] = useState(false);
  const { shade, deltaE, matchPercent, matchLabel } = match;
  const targetDark = shouldUseDarkInk(targetHex);
  const shadeDark = shouldUseDarkInk(shade.hex);
  const detailUrl = shadeService.getShadeUrl(shade);
  const visUrl = shadeService.getVisualizerUrl(shade);

  const handleCopy = async () => {
    const text = `${shade.brand} – ${shade.name} (${shade.shadeCode}) ${shade.hex.toUpperCase()}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('input');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="group bg-white rounded-2xl border border-royale-accent overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-16px_rgba(26,54,93,0.18)]">
      {/* Side-by-side Split Swatch Comparison (zero-gap seam for true visual verification) */}
      <div className="relative h-32 sm:h-36 flex w-full ring-1 ring-inset ring-black/[0.06]">
        {/* Left: Target / Picked Colour */}
        <div
          className="w-[34%] h-full p-2.5 flex flex-col justify-between"
          style={{ backgroundColor: targetHex }}
          title={`Your selected colour: ${targetHex.toUpperCase()}`}
        >
          <span
            className={`text-[9px] font-semibold uppercase tracking-[0.12em] truncate ${
              targetDark ? 'text-ivory/65' : 'text-white/75'
            }`}
          >
            {sourceLabel}
          </span>
          <span
            className={`text-[10px] font-mono tabular-nums ${
              targetDark ? 'text-ivory/75' : 'text-white/80'
            }`}
          >
            {targetHex.toUpperCase()}
          </span>
        </div>

        {/* Right: Matched Brand Shade */}
        <Link
          to={detailUrl}
          className="flex-1 h-full p-3 flex flex-col justify-between focus-visible:outline-none"
          style={{ backgroundColor: shade.hex }}
          aria-label={`View ${shade.name} (${shade.shadeCode}) by ${shade.brand}`}
        >
          <div className="flex items-start justify-between gap-2">
            <span
              className={`text-[9px] font-semibold uppercase tracking-[0.12em] truncate ${
                shadeDark ? 'text-ivory/70' : 'text-white/75'
              }`}
            >
              {getShortBrandLabel(shade.brand)}
            </span>
            <span
              className={`text-[10px] font-mono font-semibold tabular-nums shrink-0 ${
                shadeDark ? 'text-ivory/90' : 'text-white/95'
              }`}
            >
              {matchPercent}%
            </span>
          </div>

          <div className="min-w-0">
            <p
              className={`text-xs sm:text-[13px] font-semibold leading-snug line-clamp-2 ${
                shadeDark ? 'text-ivory' : 'text-white'
              }`}
            >
              {shade.name}
            </p>
            <p
              className={`text-[10px] font-mono tabular-nums mt-0.5 truncate ${
                shadeDark ? 'text-ivory/75' : 'text-white/80'
              }`}
            >
              {shade.shadeCode}
            </p>
          </div>
        </Link>
      </div>

      {/* Clean Architectural Metadata + Action Footer */}
      <div className="p-3 sm:p-3.5 flex flex-col gap-2.5 flex-1 justify-between bg-white">
        <div className="flex items-center justify-between gap-2 text-[11px] text-ivory/65">
          <span className="truncate font-medium text-ivory/85">
            {matchLabel} <span className="text-ivory/40">·</span>{' '}
            <span className="font-mono tabular-nums text-ivory/60">ΔE {deltaE.toFixed(1)}</span>
          </span>
          <span className="font-mono tabular-nums text-[10px] text-ivory/50 shrink-0">
            {shade.hex.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-royale-accent/70">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleCopy}
              title="Copy shade name & code"
              className={`h-8 px-2.5 rounded-lg text-[11px] font-medium flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                copied
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-royale-surface/80 hover:bg-royale-accent text-ivory/80 hover:text-ivory'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 shrink-0" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 shrink-0" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onUseAsSource(shade)}
              title={`Match all brands from ${shade.name}`}
              className="h-8 px-2.5 rounded-lg bg-white border border-royale-accent hover:border-gold/60 text-[11px] font-medium text-ivory/75 hover:text-ivory flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
            >
              <RefreshCw className="w-3 h-3 shrink-0" />
              <span>Match</span>
            </button>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(shade)}
              aria-label={isFavorite ? 'Remove from favorites' : 'Save shade to favorites'}
              title={isFavorite ? 'Saved in Favorites' : 'Save to Favorites'}
              className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                isFavorite
                  ? 'bg-rose-50 text-rose-600'
                  : 'text-ivory/50 hover:text-ivory hover:bg-royale-surface'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>

            <Link
              to={visUrl}
              title="Preview in Room Visualizer"
              aria-label={`Preview ${shade.name} in Room Visualizer`}
              className="w-8 h-8 rounded-lg text-ivory/60 hover:text-ivory hover:bg-royale-surface flex items-center justify-center transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
            </Link>

            <Link
              to={detailUrl}
              title="Open Shade Details"
              aria-label={`Open details for ${shade.name}`}
              className="w-8 h-8 rounded-lg text-ivory/60 hover:text-ivory hover:bg-royale-surface flex items-center justify-center transition-colors"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Custom Saturation / Value 2D Canvas Picker for Custom HEX Mode
 */
function SaturationValueBoard({
  hue,
  sat,
  val,
  onChange,
}: {
  hue: number;
  sat: number;
  val: number;
  onChange: (nextSat: number, nextVal: number) => void;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClient = useCallback(
    (clientX: number, clientY: number) => {
      const rect = boardRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const nextSat = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const nextVal = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
      onChange(nextSat, nextVal);
    },
    [onChange]
  );

  const hueHex = useMemo(() => hsvToHex(hue, 1, 1), [hue]);

  return (
    <div
      ref={boardRef}
      role="slider"
      aria-label="Colour saturation and brightness picker"
      aria-valuetext={`Saturation ${Math.round(sat * 100)}%, Brightness ${Math.round(val * 100)}%`}
      tabIndex={0}
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClient(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateFromClient(e.clientX, e.clientY);
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      className="relative w-full h-52 sm:h-60 rounded-2xl overflow-hidden cursor-crosshair select-none touch-none ring-1 ring-inset ring-black/10"
      style={{
        backgroundColor: hueHex,
        backgroundImage:
          'linear-gradient(to top, #000000, transparent), linear-gradient(to right, #FFFFFF, transparent)',
      }}
    >
      <div
        className="absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-full border-2 border-white shadow-[0_0_0_1.5px_rgba(26,54,93,0.7),0_4px_12px_rgba(0,0,0,0.3)] pointer-events-none"
        style={{
          left: `${sat * 100}%`,
          top: `${(1 - val) * 100}%`,
        }}
      />
    </div>
  );
}

export default function ColorPickerMatcher() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Mode: 'brand' | 'photo' | 'custom'
  const [mode, setMode] = useState<PickerMode>(() => {
    const paramMode = searchParams.get('mode');
    if (paramMode === 'photo') return 'photo';
    if (paramMode === 'custom' || searchParams.get('hex')) return 'custom';
    return 'brand';
  });

  // Full 4-brand shade catalog (loaded once)
  const [allShades, setAllShades] = useState<Shade[]>([]);
  const [loadingShades, setLoadingShades] = useState(true);

  // Target colour state
  const [targetHex, setTargetHex] = useState<string>(() => {
    const paramHex = searchParams.get('hex');
    return (paramHex && normalizeHex(paramHex)) || '#D9CFC1';
  });
  const [sourceShade, setSourceShade] = useState<Shade | null>(null);

  // Brand Shade Picker state
  const [sourceBrandFilter, setSourceBrandFilter] = useState<string>('all');
  const [brandSearch, setBrandSearch] = useState('');

  // Results brand filter
  const [resultBrandFilter, setResultBrandFilter] = useState<string>('all');

  // Custom picker state
  const [hexInput, setHexInput] = useState(targetHex);
  const [hsv, setHsv] = useState(() => hexToHsv(targetHex));

  // Photo Upload & Eyedropper state
  const [photoSrc, setPhotoSrc] = useState<string | null>(null);
  const [photoLabel, setPhotoLabel] = useState<string>('');
  const [photoDimensions, setPhotoDimensions] = useState<{ w: number; h: number } | null>(null);
  const [photoPalette, setPhotoPalette] = useState<ExtractedPhotoColor[]>([]);
  const [pinPos, setPinPos] = useState<{ x: number; y: number } | null>(null);
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);
  const [isDragOverDropzone, setIsDragOverDropzone] = useState(false);
  const [sampleRadius, setSampleRadius] = useState<number>(6);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [copiedTargetHex, setCopiedTargetHex] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const initializedFromQueryRef = useRef(false);

  // Wishlist store
  const wishlistItems = useWishlistStore((s) => s.items);
  const addWishlistItem = useWishlistStore((s) => s.addItem);
  const removeWishlistItem = useWishlistStore((s) => s.removeItem);
  const user = useAuthStore((s) => s.user);

  const favoriteShadeIds = useMemo(() => {
    const set = new Set<string>();
    for (const item of wishlistItems) {
      if (item.type === 'shade') set.add(item.id);
    }
    return set;
  }, [wishlistItems]);

  const handleToggleFavorite = useCallback(
    (shade: Shade) => {
      const wishId = `shade_${shade.hex.replace('#', '')}`;
      const userId = user?.uid ?? null;
      if (favoriteShadeIds.has(wishId)) {
        void removeWishlistItem(wishId, userId);
      } else {
        void addWishlistItem(
          {
            type: 'shade',
            shadeCode: shade.shadeCode,
            name: shade.name,
            hex: shade.hex,
            family: shade.family || 'Neutrals',
          },
          userId
        );
      }
    },
    [favoriteShadeIds, user?.uid, removeWishlistItem, addWishlistItem]
  );

  // Clean up object URL on unmount
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  // Load all 5,850+ shades once
  useEffect(() => {
    let active = true;
    setLoadingShades(true);
    shadeService
      .getShades({ brand: 'all', family: 'all', search: '', limit: 30000 })
      .then(({ shades }) => {
        if (!active) return;
        setAllShades(shades);
        setLoadingShades(false);
      })
      .catch(() => {
        if (active) setLoadingShades(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Hydrate initial shade from URL query (?shade=...) or default to a popular Asian Paints shade
  useEffect(() => {
    if (allShades.length === 0 || initializedFromQueryRef.current) return;
    initializedFromQueryRef.current = true;

    const shadeParam = searchParams.get('shade')?.trim();
    const hexParam = searchParams.get('hex')?.trim();
    const modeParam = searchParams.get('mode')?.trim();

    if (shadeParam) {
      const lower = shadeParam.toLowerCase();
      const found =
        allShades.find((s) => s.id.toLowerCase() === lower) ||
        allShades.find((s) => s.shadeCode.toLowerCase() === lower) ||
        allShades.find(
          (s) =>
            `${s.name}-${s.shadeCode}`.toLowerCase().replace(/[^a-z0-9]+/g, '-') === lower
        );
      if (found) {
        setSourceShade(found);
        setTargetHex(found.hex.toUpperCase());
        setHexInput(found.hex.toUpperCase());
        setHsv(hexToHsv(found.hex));
        setMode('brand');
        return;
      }
    }

    if (hexParam) {
      const norm = normalizeHex(hexParam);
      if (norm) {
        setSourceShade(null);
        setTargetHex(norm);
        setHexInput(norm);
        setHsv(hexToHsv(norm));
        setMode('custom');
        return;
      }
    }

    if (modeParam === 'photo') {
      setMode('photo');
      return;
    }

    // Default to a refined popular Asian Paints shade so users see instant cross-brand matching
    const defaultShade =
      allShades.find(
        (s) =>
          s.brand.toLowerCase().includes('asian') &&
          (s.shadeCode.toUpperCase() === 'L152' || s.name.toLowerCase() === 'morning glory')
      ) ||
      allShades.find((s) => s.brand.toLowerCase().includes('asian') && s.popular) ||
      allShades[0];

    if (defaultShade) {
      setSourceShade(defaultShade);
      setTargetHex(defaultShade.hex.toUpperCase());
      setHexInput(defaultShade.hex.toUpperCase());
      setHsv(hexToHsv(defaultShade.hex));
    }
  }, [allShades, searchParams]);

  // Quick-pick curated shades for the Brand Shade Matcher mode
  const quickPickShades = useMemo(() => {
    if (allShades.length === 0) return [];
    const pool =
      sourceBrandFilter === 'all'
        ? allShades
        : allShades.filter((s) => getBrandIdFromName(s.brand) === sourceBrandFilter);

    if (sourceBrandFilter === 'all') {
      const picked: Shade[] = [];
      for (const preset of CURATED_PRESETS) {
        const match =
          allShades.find(
            (s) =>
              getBrandIdFromName(s.brand) === preset.brandId &&
              s.shadeCode.toLowerCase() === preset.code.toLowerCase()
          ) ||
          allShades.find(
            (s) => getBrandIdFromName(s.brand) === preset.brandId && s.popular
          ) ||
          allShades.find((s) => getBrandIdFromName(s.brand) === preset.brandId);
        if (match && !picked.some((p) => p.id === match.id)) {
          picked.push(match);
        }
      }
      // Top up to 8 diverse shades across brands
      const sampleIndices = [12, 85, 220, 410, 620, 910, 1240, 1650];
      for (const idx of sampleIndices) {
        if (picked.length >= 8) break;
        const cand = allShades[idx % allShades.length];
        if (cand && !picked.some((p) => p.id === cand.id)) {
          picked.push(cand);
        }
      }
      return picked.slice(0, 8);
    }

    const popular = pool.filter((s) => s.popular);
    const sourceList = popular.length >= 8 ? popular : pool;
    const step = Math.max(1, Math.floor(sourceList.length / 8));
    const picks: Shade[] = [];
    for (let i = 0; i < sourceList.length && picks.length < 8; i += step) {
      picks.push(sourceList[i]);
    }
    return picks;
  }, [allShades, sourceBrandFilter]);

  // Instant search results for Brand Shade Picker
  const brandSearchResults = useMemo(() => {
    const q = brandSearch.trim().toLowerCase();
    if (!q || allShades.length === 0) return [];
    const cleaned = q.replace(/^ral\s*/i, '').replace(/^#/, '');

    const pool =
      sourceBrandFilter === 'all'
        ? allShades
        : allShades.filter((s) => getBrandIdFromName(s.brand) === sourceBrandFilter);

    const exact: Shade[] = [];
    const partial: Shade[] = [];

    for (let i = 0; i < pool.length; i++) {
      const s = pool[i];
      const nameL = s.name.toLowerCase();
      const codeL = s.shadeCode.toLowerCase();
      const fullL = `${s.brand} ${s.name} ${s.shadeCode}`.toLowerCase();

      if (codeL === q || (cleaned && codeL === cleaned) || nameL === q) {
        exact.push(s);
      } else if (
        nameL.includes(q) ||
        codeL.includes(q) ||
        (cleaned && codeL.includes(cleaned)) ||
        fullL.includes(q)
      ) {
        partial.push(s);
      }
      if (exact.length + partial.length >= 60) break;
    }

    return [...exact, ...partial].slice(0, 18);
  }, [allShades, brandSearch, sourceBrandFilter]);

  // Select a catalog shade as the target source
  const handleSelectSourceShade = useCallback(
    (shade: Shade, switchToBrandMode = false) => {
      setSourceShade(shade);
      const upperHex = shade.hex.toUpperCase();
      setTargetHex(upperHex);
      setHexInput(upperHex);
      setHsv(hexToHsv(upperHex));
      setBrandSearch('');
      if (switchToBrandMode) {
        setMode('brand');
      }
      setSearchParams({ shade: shade.id }, { replace: true });
    },
    [setSearchParams]
  );

  // Set custom HEX colour
  const applyCustomHex = useCallback(
    (hex: string, syncHsv = true) => {
      const norm = normalizeHex(hex);
      if (!norm) return;
      setSourceShade(null);
      setTargetHex(norm);
      setHexInput(norm);
      if (syncHsv) setHsv(hexToHsv(norm));
    },
    []
  );

  // Draw photo onto canvas and extract dominant colours
  const loadPhotoToCanvas = useCallback((src: string, label: string) => {
    setPhotoError(null);
    setPhotoSrc(src);
    setPhotoLabel(label);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const maxEdge = 1100;
      const natW = img.naturalWidth || img.width;
      const natH = img.naturalHeight || img.height;
      if (!natW || !natH) {
        setPhotoError('Could not read dimensions of this image. Please try another photo.');
        return;
      }
      const scale = Math.min(1, maxEdge / Math.max(natW, natH));
      const drawW = Math.max(1, Math.round(natW * scale));
      const drawH = Math.max(1, Math.round(natH * scale));
      canvas.width = drawW;
      canvas.height = drawH;
      setPhotoDimensions({ w: drawW, h: drawH });

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.clearRect(0, 0, drawW, drawH);
      ctx.drawImage(img, 0, 0, drawW, drawH);

      try {
        const extracted = extractDistinctPhotoPalette(canvas, 6);
        setPhotoPalette(extracted);
        if (extracted.length > 0) {
          const first = extracted[0];
          setPinPos({ x: first.x, y: first.y });
          setSourceShade(null);
          setTargetHex(first.hex);
          setHexInput(first.hex);
          setHsv(hexToHsv(first.hex));
        }
      } catch {
        setPhotoError('Unable to sample pixels from this image. Try uploading a photo from your device.');
      }
    };
    img.onerror = () => {
      setPhotoError('Could not load this image. Please try a JPG, PNG, or WebP photo.');
    };
    img.src = src;
  }, []);

  // Load default sample photo the first time user switches to Photo tab if none loaded yet
  useEffect(() => {
    if (mode === 'photo' && !photoSrc) {
      // Wait a tick for canvasRef to mount
      const id = window.requestAnimationFrame(() => {
        if (canvasRef.current) {
          loadPhotoToCanvas(SAMPLE_PHOTOS[0].src, SAMPLE_PHOTOS[0].label);
        }
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [mode, photoSrc, loadPhotoToCanvas]);

  const handleFileUpload = useCallback(
    (file: File | null | undefined) => {
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        setPhotoError('Please choose an image file (JPG, PNG, WebP, or HEIC).');
        return;
      }
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      const url = URL.createObjectURL(file);
      objectUrlRef.current = url;
      setMode('photo');
      // Ensure canvas is mounted
      window.requestAnimationFrame(() => {
        loadPhotoToCanvas(url, file.name.replace(/\.[^.]+$/, ''));
      });
    },
    [loadPhotoToCanvas]
  );

  const sampleCanvasAtClientPoint = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || canvas.width === 0 || canvas.height === 0) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const cx = nx * canvas.width;
      const cy = ny * canvas.height;

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      try {
        const sampled = sampleAveragedPixelHex(ctx, cx, cy, sampleRadius);
        setPinPos({ x: nx, y: ny });
        setSourceShade(null);
        setTargetHex(sampled.hex);
        setHexInput(sampled.hex);
        setHsv(hexToHsv(sampled.hex));
      } catch {
        // Ignore tainted canvas errors
      }
    },
    [sampleRadius]
  );

  // Native Screen EyeDropper API (Chromium desktop)
  const supportsEyeDropper =
    typeof window !== 'undefined' && typeof (window as any).EyeDropper === 'function';

  const handleScreenEyeDropper = async () => {
    if (!supportsEyeDropper) return;
    try {
      const dropper = new (window as any).EyeDropper();
      const result = await dropper.open();
      if (result?.sRGBHex) {
        applyCustomHex(result.sRGBHex);
      }
    } catch {
      // User canceled screen eyedropper
    }
  };

  // Compute perceptual cross-brand matches across all 5,850+ shades
  const crossBrandMatches = useMemo(() => {
    return findCrossBrandMatches(targetHex, allShades, {
      perBrandLimit: resultBrandFilter === 'all' ? 4 : 8,
      overallLimit: 8,
      excludeShadeId: sourceShade?.id,
    });
  }, [targetHex, allShades, sourceShade?.id, resultBrandFilter]);

  // Order brand groups so when a user picks a shade from Brand X, the OTHER brands appear first!
  const orderedBrandGroups = useMemo(() => {
    const groups = crossBrandMatches.byBrand;
    if (resultBrandFilter !== 'all') {
      return groups.filter((g) => g.brandId === resultBrandFilter);
    }
    if (!sourceShade) return groups;
    const sourceBrandId = getBrandIdFromName(sourceShade.brand);
    const otherBrands = groups.filter((g) => g.brandId !== sourceBrandId);
    const sameBrand = groups.filter((g) => g.brandId === sourceBrandId);
    return [...otherBrands, ...sameBrand];
  }, [crossBrandMatches.byBrand, resultBrandFilter, sourceShade]);

  const targetMetrics = useMemo(() => getShadeMetrics(targetHex), [targetHex]);
  const [targetR, targetG, targetB] = useMemo(() => hexToRgbTuple(targetHex), [targetHex]);
  const targetDarkInk = shouldUseDarkInk(targetHex);

  const sourceShortLabel = sourceShade
    ? getShortBrandLabel(sourceShade.brand)
    : mode === 'photo'
      ? 'Photo'
      : 'Picked';

  const visualizerUrl = sourceShade
    ? shadeService.getVisualizerUrl(sourceShade)
    : `/visualizer?color=${targetHex.replace('#', '')}`;

  const handleCopyTargetHex = async () => {
    const text = sourceShade
      ? `${sourceShade.brand} – ${sourceShade.name} (${sourceShade.shadeCode}) ${targetHex.toUpperCase()}`
      : targetHex.toUpperCase();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('input');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedTargetHex(true);
    window.setTimeout(() => setCopiedTargetHex(false), 1600);
  };

  return (
    <div className="space-y-10">
      {/* Mode Switcher Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Colour picker modes"
          className="inline-grid grid-cols-3 bg-white border border-royale-accent p-1 rounded-2xl shadow-[0_4px_16px_-10px_rgba(26,54,93,0.12)] w-full sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'brand'}
            onClick={() => setMode('brand')}
            className={`min-h-[42px] px-3 sm:px-5 rounded-xl text-xs sm:text-[13px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ${
              mode === 'brand'
                ? 'bg-ivory text-white shadow-[0_6px_16px_-8px_rgba(26,54,93,0.5)]'
                : 'text-ivory/70 hover:text-ivory'
            }`}
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span>Brand Shade</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'photo'}
            onClick={() => setMode('photo')}
            className={`min-h-[42px] px-3 sm:px-5 rounded-xl text-xs sm:text-[13px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ${
              mode === 'photo'
                ? 'bg-ivory text-white shadow-[0_6px_16px_-8px_rgba(26,54,93,0.5)]'
                : 'text-ivory/70 hover:text-ivory'
            }`}
          >
            <Camera className="w-3.5 h-3.5 shrink-0" />
            <span>Upload Photo</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'custom'}
            onClick={() => setMode('custom')}
            className={`min-h-[42px] px-3 sm:px-5 rounded-xl text-xs sm:text-[13px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ${
              mode === 'custom'
                ? 'bg-ivory text-white shadow-[0_6px_16px_-8px_rgba(26,54,93,0.5)]'
                : 'text-ivory/70 hover:text-ivory'
            }`}
          >
            <Sliders className="w-3.5 h-3.5 shrink-0" />
            <span>HEX &amp; Wheel</span>
          </button>
        </div>

        <p className="text-xs text-ivory/60 tabular-nums">
          {loadingShades
            ? 'Loading 4-brand shade decks...'
            : `Matching across ${allShades.length.toLocaleString()} official shades · CIEDE2000 perceptual accuracy`}
        </p>
      </div>

      {/* Primary Interactive Studio Workspace: Left Picker / Upload + Right Active Specimen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Interactive Input Surface (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-royale-accent rounded-3xl p-5 sm:p-6 shadow-[0_12px_36px_-22px_rgba(26,54,93,0.16)]">
          {/* MODE 1: BRAND SHADE CROSS-MATCHER */}
          {mode === 'brand' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg sm:text-xl font-serif font-medium text-ivory">
                  Pick a Shade from Any Brand
                </h2>
                <p className="text-xs sm:text-sm text-ivory/65 mt-1">
                  Search any Asian Paints, Berger, MRF, or RAL shade by name or code to see the closest equivalent colour across every other brand.
                </p>
              </div>

              {/* Source Brand Filter Strip */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                <button
                  type="button"
                  onClick={() => setSourceBrandFilter('all')}
                  className={`min-h-[36px] px-3.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    sourceBrandFilter === 'all'
                      ? 'bg-ivory text-white'
                      : 'bg-royale-surface text-ivory/75 hover:text-ivory'
                  }`}
                >
                  All Brands
                </button>
                {COLOR_BRAND_META.map((brand) => (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => setSourceBrandFilter(brand.id)}
                    className={`min-h-[36px] px-3.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      sourceBrandFilter === brand.id
                        ? 'bg-ivory text-white'
                        : 'bg-royale-surface text-ivory/75 hover:text-ivory'
                    }`}
                  >
                    {brand.name}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search className="w-4 h-4 text-ivory/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={brandSearch}
                  onChange={(e) => setBrandSearch(e.target.value)}
                  placeholder="Type shade name or code (e.g. L152, Morning Glory, 8P0201, RAL 7016)..."
                  className="w-full min-h-[48px] pl-11 pr-10 rounded-2xl bg-royale-bg/60 border border-royale-accent text-sm text-ivory placeholder:text-ivory/45 focus:outline-none focus:bg-white focus:border-ivory/50 transition-all"
                />
                {brandSearch && (
                  <button
                    type="button"
                    onClick={() => setBrandSearch('')}
                    aria-label="Clear shade search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-ivory/50 hover:text-ivory hover:bg-royale-surface cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Search Results OR Quick-Pick Swatches */}
              {brandSearch.trim().length > 0 ? (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-ivory/55">
                    <span>
                      {brandSearchResults.length > 0
                        ? `Select a shade to find cross-brand matches (${brandSearchResults.length} shown)`
                        : `No shades matched "${brandSearch.trim()}"`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBrandSearch('')}
                      className="text-ivory/75 hover:text-ivory underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>

                  {brandSearchResults.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
                      {brandSearchResults.map((shade) => {
                        const isSelected = sourceShade?.id === shade.id;
                        return (
                          <button
                            key={shade.id}
                            type="button"
                            onClick={() => handleSelectSourceShade(shade)}
                            className={`flex items-center gap-3 p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                              isSelected
                                ? 'border-ivory bg-royale-surface/80'
                                : 'border-royale-accent/80 hover:border-gold/60 bg-white hover:bg-royale-bg/40'
                            }`}
                          >
                            <span
                              className="w-10 h-10 rounded-lg shrink-0 ring-1 ring-inset ring-black/10"
                              style={{ backgroundColor: shade.hex }}
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-ivory truncate">
                                {shade.name}
                              </p>
                              <p className="text-[11px] text-ivory/60 truncate">
                                {shade.brand} <span className="opacity-45">·</span>{' '}
                                <span className="font-mono tabular-nums">{shade.shadeCode}</span>
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="py-8 text-center rounded-2xl bg-royale-bg/50 border border-royale-accent/70">
                      <p className="text-xs text-ivory/70">
                        Try searching by name like <strong>Ivory</strong>, <strong>Sage</strong>, or a shade code like <strong>L152</strong> or <strong>7035</strong>.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory/50">
                      Quick-Pick Popular Shades
                    </span>
                    <span className="text-[11px] text-ivory/50">
                      Tap any shade to compare across brands
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {loadingShades
                      ? Array.from({ length: 8 }).map((_, i) => (
                          <div
                            key={i}
                            className="h-20 rounded-xl bg-royale-accent/60 animate-pulse"
                          />
                        ))
                      : quickPickShades.map((shade) => {
                          const dark = shouldUseDarkInk(shade.hex);
                          const isSelected = sourceShade?.id === shade.id;
                          return (
                            <button
                              key={shade.id}
                              type="button"
                              onClick={() => handleSelectSourceShade(shade)}
                              className={`relative h-20 rounded-xl p-2.5 flex flex-col justify-between text-left cursor-pointer transition-all ring-1 ring-inset ring-black/[0.08] ${
                                isSelected
                                  ? 'ring-2 ring-ivory ring-offset-2 scale-[0.99]'
                                  : 'hover:-translate-y-0.5 hover:shadow-md'
                              }`}
                              style={{ backgroundColor: shade.hex }}
                            >
                              <span
                                className={`text-[9px] font-semibold uppercase tracking-[0.1em] truncate ${
                                  dark ? 'text-ivory/65' : 'text-white/75'
                                }`}
                              >
                                {getShortBrandLabel(shade.brand)}
                              </span>
                              <div className="min-w-0">
                                <p
                                  className={`text-[11px] font-semibold leading-tight truncate ${
                                    dark ? 'text-ivory' : 'text-white'
                                  }`}
                                >
                                  {shade.name}
                                </p>
                                <p
                                  className={`text-[10px] font-mono tabular-nums truncate ${
                                    dark ? 'text-ivory/75' : 'text-white/80'
                                  }`}
                                >
                                  {shade.shadeCode}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODE 2: UPLOAD PHOTO & PICK COLOUR */}
          {mode === 'photo' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-serif font-medium text-ivory">
                    Upload a Photo &amp; Tap Any Colour
                  </h2>
                  <p className="text-xs sm:text-sm text-ivory/65 mt-0.5">
                    Click or drag directly on your room, fabric, tile, or inspiration photo to match exact paint shades across all 4 brands.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      handleFileUpload(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="min-h-[40px] px-4 rounded-xl bg-ivory hover:bg-[#122645] text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <Upload className="w-3.5 h-3.5 shrink-0" />
                    <span>Upload Photo</span>
                  </button>
                </div>
              </div>

              {photoError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                  {photoError}
                </div>
              )}

              {/* Interactive Photo Canvas with Dropzone & Magnifier Crosshair */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOverDropzone(true);
                }}
                onDragLeave={() => setIsDragOverDropzone(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragOverDropzone(false);
                  const droppedFile = e.dataTransfer.files?.[0];
                  if (droppedFile) handleFileUpload(droppedFile);
                }}
                className={`relative rounded-2xl overflow-hidden bg-royale-surface/60 border transition-colors flex items-center justify-center min-h-[260px] ${
                  isDragOverDropzone
                    ? 'border-ivory border-dashed bg-royale-surface'
                    : 'border-royale-accent'
                }`}
              >
                <div className="relative inline-block max-w-full">
                  <canvas
                    ref={canvasRef}
                    onPointerDown={(e) => {
                      setIsDraggingPhoto(true);
                      e.currentTarget.setPointerCapture(e.pointerId);
                      sampleCanvasAtClientPoint(e.clientX, e.clientY);
                    }}
                    onPointerMove={(e) => {
                      if (!isDraggingPhoto) return;
                      sampleCanvasAtClientPoint(e.clientX, e.clientY);
                    }}
                    onPointerUp={(e) => {
                      setIsDraggingPhoto(false);
                      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                        e.currentTarget.releasePointerCapture(e.pointerId);
                      }
                    }}
                    className="block max-w-full max-h-[440px] w-auto h-auto cursor-crosshair touch-none select-none"
                  />

                  {/* Active Crosshair Pin + Live Color Ring */}
                  {pinPos && photoDimensions && (
                    <div
                      className="absolute pointer-events-none -translate-x-1/2 -translate-y-1/2 z-10"
                      style={{
                        left: `${pinPos.x * 100}%`,
                        top: `${pinPos.y * 100}%`,
                      }}
                    >
                      {/* Elevated Magnifier Swatch Bubble while dragging or always visible softly */}
                      <div
                        className={`absolute left-1/2 -translate-x-1/2 bottom-6 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs shadow-[0_8px_22px_rgba(0,0,0,0.22)] ring-1 ring-black/10 transition-transform ${
                          isDraggingPhoto ? 'scale-110' : 'scale-100'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full ring-1 ring-black/15 shrink-0"
                          style={{ backgroundColor: targetHex }}
                        />
                        <span className="text-[10px] font-mono font-semibold text-ivory tabular-nums whitespace-nowrap">
                          {targetHex.toUpperCase()}
                        </span>
                      </div>

                      {/* Precision Target Ring */}
                      <div
                        className="w-7 h-7 rounded-full border-[3px] border-white shadow-[0_0_0_1.5px_rgba(26,54,93,0.85),0_4px_12px_rgba(0,0,0,0.35)] flex items-center justify-center"
                        style={{ backgroundColor: targetHex }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white ring-1 ring-black/50" />
                      </div>
                    </div>
                  )}
                </div>

                {!photoSrc && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-ivory/70 hover:text-ivory cursor-pointer p-6"
                  >
                    <ImagePlus className="w-8 h-8 text-gold" />
                    <span className="text-sm font-medium">
                      Drop a photo here or tap to browse
                    </span>
                    <span className="text-xs text-ivory/50">
                      100% private — analysed directly inside your browser
                    </span>
                  </button>
                )}
              </div>

              {/* Photo Toolbar: Sample Averaging + Curated Sample Photos */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <Crosshair className="w-3.5 h-3.5 text-ivory/55 shrink-0" />
                  <span className="text-ivory/65">Sample area:</span>
                  <button
                    type="button"
                    onClick={() => setSampleRadius(6)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                      sampleRadius === 6
                        ? 'bg-ivory text-white'
                        : 'bg-royale-surface text-ivory/70 hover:text-ivory'
                    }`}
                  >
                    Smooth Wall
                  </button>
                  <button
                    type="button"
                    onClick={() => setSampleRadius(1)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                      sampleRadius === 1
                        ? 'bg-ivory text-white'
                        : 'bg-royale-surface text-ivory/70 hover:text-ivory'
                    }`}
                  >
                    Pinpoint
                  </button>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] text-ivory/50">Try sample:</span>
                  {SAMPLE_PHOTOS.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => loadPhotoToCanvas(sample.src, sample.label)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap ${
                        photoLabel === sample.label
                          ? 'bg-royale-accent text-ivory font-semibold'
                          : 'bg-royale-bg hover:bg-royale-surface text-ivory/70 hover:text-ivory'
                      }`}
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Auto-Extracted Dominant Photo Palette */}
              {photoPalette.length > 0 && (
                <div className="pt-3 border-t border-royale-accent space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory/55">
                      Detected Colours in {photoLabel || 'Photo'}
                    </span>
                    <span className="text-[11px] text-ivory/50">
                      Tap any swatch to match across all brands
                    </span>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {photoPalette.map((item, idx) => {
                      const dark = shouldUseDarkInk(item.hex);
                      const isActive = targetHex.toUpperCase() === item.hex.toUpperCase();
                      return (
                        <button
                          key={`${item.hex}-${idx}`}
                          type="button"
                          onClick={() => {
                            setPinPos({ x: item.x, y: item.y });
                            setSourceShade(null);
                            setTargetHex(item.hex);
                            setHexInput(item.hex);
                            setHsv(hexToHsv(item.hex));
                          }}
                          className={`h-14 rounded-xl p-2 flex flex-col justify-end text-left cursor-pointer transition-all ring-1 ring-inset ring-black/10 ${
                            isActive
                              ? 'ring-2 ring-ivory ring-offset-2 scale-[0.98]'
                              : 'hover:-translate-y-0.5 hover:shadow-sm'
                          }`}
                          style={{ backgroundColor: item.hex }}
                          title={`Match ${item.hex} across all paint brands`}
                        >
                          <span
                            className={`text-[10px] font-mono font-medium tabular-nums truncate ${
                              dark ? 'text-ivory/85' : 'text-white/90'
                            }`}
                          >
                            {item.hex}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODE 3: CUSTOM HEX & COLOUR WHEEL PICKER */}
          {mode === 'custom' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-serif font-medium text-ivory">
                    Pick Any Custom Colour or HEX Code
                  </h2>
                  <p className="text-xs sm:text-sm text-ivory/65 mt-0.5">
                    Dial in any shade using the colour board, HEX code, or RGB values to find its nearest paint matches across all brands.
                  </p>
                </div>

                {supportsEyeDropper && (
                  <button
                    type="button"
                    onClick={handleScreenEyeDropper}
                    className="min-h-[40px] px-3.5 rounded-xl border border-royale-accent bg-white hover:border-gold/60 text-xs font-medium text-ivory flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <Pipette className="w-3.5 h-3.5 text-gold" />
                    <span>Pick From Screen</span>
                  </button>
                )}
              </div>

              {/* 2D Saturation / Value Canvas */}
              <SaturationValueBoard
                hue={hsv.h}
                sat={hsv.s}
                val={hsv.v}
                onChange={(nextSat, nextVal) => {
                  const nextHsv = { h: hsv.h, s: nextSat, v: nextVal };
                  setHsv(nextHsv);
                  const nextHex = hsvToHex(nextHsv.h, nextHsv.s, nextHsv.v);
                  applyCustomHex(nextHex, false);
                }}
              />

              {/* Hue Spectrum Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-ivory/60">
                  <span className="font-medium">Hue Spectrum</span>
                  <span className="font-mono tabular-nums">{hsv.h}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={359}
                  value={hsv.h}
                  aria-label="Hue"
                  onChange={(e) => {
                    const nextH = Number(e.target.value);
                    const nextHsv = { ...hsv, h: nextH };
                    setHsv(nextHsv);
                    const nextHex = hsvToHex(nextH, nextHsv.s, nextHsv.v);
                    applyCustomHex(nextHex, false);
                  }}
                  className="w-full h-3.5 rounded-full appearance-none cursor-pointer"
                  style={{
                    background:
                      'linear-gradient(to right, #FF0000 0%, #FFFF00 17%, #00FF00 33%, #00FFFF 50%, #0000FF 67%, #FF00FF 83%, #FF0000 100%)',
                  }}
                />
              </div>

              {/* HEX + Native Picker + RGB Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
                <div className="sm:col-span-5">
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory/55 mb-1.5">
                    HEX Code
                  </label>
                  <div className="flex items-center gap-2">
                    <label
                      className="w-11 h-11 rounded-xl border border-royale-accent shrink-0 overflow-hidden cursor-pointer relative shadow-xs"
                      style={{ backgroundColor: targetHex }}
                      title="Open system colour picker"
                    >
                      <input
                        type="color"
                        value={targetHex}
                        onChange={(e) => applyCustomHex(e.target.value)}
                        className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                        aria-label="System colour picker"
                      />
                    </label>
                    <input
                      type="text"
                      value={hexInput}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setHexInput(raw);
                        const norm = normalizeHex(raw);
                        if (norm) {
                          setSourceShade(null);
                          setTargetHex(norm);
                          setHsv(hexToHsv(norm));
                        }
                      }}
                      onBlur={() => setHexInput(targetHex)}
                      placeholder="#D9CFC1"
                      className="w-full h-11 px-3.5 rounded-xl bg-royale-bg/60 border border-royale-accent text-sm font-mono uppercase text-ivory focus:outline-none focus:bg-white focus:border-ivory/50"
                    />
                  </div>
                </div>

                <div className="sm:col-span-7 grid grid-cols-3 gap-2">
                  {[
                    { label: 'R', val: targetR, idx: 0 },
                    { label: 'G', val: targetG, idx: 1 },
                    { label: 'B', val: targetB, idx: 2 },
                  ].map((ch) => (
                    <div key={ch.label}>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory/55 mb-1.5">
                        {ch.label}
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={255}
                        value={ch.val}
                        onChange={(e) => {
                          const num = Math.max(0, Math.min(255, Number(e.target.value) || 0));
                          const next: [number, number, number] = [targetR, targetG, targetB];
                          next[ch.idx] = num;
                          applyCustomHex(rgbToHex(next[0], next[1], next[2]));
                        }}
                        className="w-full h-11 px-3 rounded-xl bg-royale-bg/60 border border-royale-accent text-sm font-mono tabular-nums text-ivory focus:outline-none focus:bg-white focus:border-ivory/50"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Sticky Active Target Specimen Card (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          <div className="rounded-3xl overflow-hidden bg-white border border-royale-accent shadow-[0_18px_46px_-22px_rgba(26,54,93,0.2)]">
            {/* Full-Bleed Architectural Swatch Preview */}
            <div
              className="p-6 sm:p-7 min-h-[220px] sm:min-h-[250px] flex flex-col justify-between transition-colors duration-200"
              style={{ backgroundColor: targetHex }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-[0.14em] block ${
                      targetDarkInk ? 'text-ivory/70' : 'text-white/80'
                    }`}
                  >
                    {sourceShade
                      ? `${sourceShade.brand} · Selected Shade`
                      : mode === 'photo'
                        ? 'Sampled from Photo'
                        : 'Selected Custom Colour'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyTargetHex}
                  className={`h-8 px-3 rounded-full text-[11px] font-medium flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    targetDarkInk
                      ? 'bg-ivory/[0.09] hover:bg-ivory/[0.16] text-ivory'
                      : 'bg-white/[0.16] hover:bg-white/[0.26] text-white'
                  }`}
                >
                  {copiedTargetHex ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-8">
                <h3
                  className={`text-2xl sm:text-[28px] font-serif font-medium leading-tight tracking-[-0.015em] ${
                    targetDarkInk ? 'text-ivory' : 'text-white'
                  }`}
                >
                  {sourceShade ? sourceShade.name : targetHex.toUpperCase()}
                </h3>
                <p
                  className={`mt-1 text-xs font-mono tabular-nums ${
                    targetDarkInk ? 'text-ivory/80' : 'text-white/85'
                  }`}
                >
                  {sourceShade
                    ? `${sourceShade.shadeCode} · ${targetHex.toUpperCase()}`
                    : `RGB(${targetR}, ${targetG}, ${targetB})`}
                </p>

                {/* Hairline Spec Strip */}
                <div
                  className={`mt-4 pt-3.5 border-t grid grid-cols-3 gap-2 ${
                    targetDarkInk ? 'border-ivory/15' : 'border-white/20'
                  }`}
                >
                  <div>
                    <span
                      className={`text-[9px] uppercase tracking-[0.12em] block ${
                        targetDarkInk ? 'text-ivory/60' : 'text-white/65'
                      }`}
                    >
                      LRV
                    </span>
                    <span
                      className={`text-xs font-mono font-medium tabular-nums ${
                        targetDarkInk ? 'text-ivory' : 'text-white'
                      }`}
                    >
                      {targetMetrics.lrv}%
                    </span>
                  </div>
                  <div>
                    <span
                      className={`text-[9px] uppercase tracking-[0.12em] block ${
                        targetDarkInk ? 'text-ivory/60' : 'text-white/65'
                      }`}
                    >
                      Undertone
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        targetDarkInk ? 'text-ivory' : 'text-white'
                      }`}
                    >
                      {targetMetrics.undertone}
                    </span>
                  </div>
                  <div>
                    <span
                      className={`text-[9px] uppercase tracking-[0.12em] block ${
                        targetDarkInk ? 'text-ivory/60' : 'text-white/65'
                      }`}
                    >
                      RGB
                    </span>
                    <span
                      className={`text-xs font-mono tabular-nums truncate block ${
                        targetDarkInk ? 'text-ivory' : 'text-white'
                      }`}
                    >
                      {targetR},{targetG},{targetB}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Closest 1-Per-Brand Instant Summary Strip */}
            <div className="p-4 sm:p-5 bg-white space-y-4">
              {crossBrandMatches.byBrand.some((g) => g.matches.length > 0) && (
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-ivory/50 block mb-2.5">
                    Closest Match in Every Brand
                  </span>
                  <div className="divide-y divide-royale-accent/70">
                    {orderedBrandGroups.map((group) => {
                      const top = group.matches[0];
                      if (!top) return null;
                      const isSameBrand =
                        sourceShade &&
                        getBrandIdFromName(sourceShade.brand) === group.brandId;
                      return (
                        <Link
                          key={group.brandId}
                          to={shadeService.getShadeUrl(top.shade)}
                          className="py-2 flex items-center justify-between gap-3 group/row hover:bg-royale-bg/40 -mx-2 px-2 rounded-lg transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-7 h-7 rounded-lg shrink-0 ring-1 ring-inset ring-black/10"
                              style={{ backgroundColor: top.shade.hex }}
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-ivory truncate group-hover/row:text-gold transition-colors">
                                {top.shade.name}{' '}
                                <span className="font-mono font-normal text-ivory/60">
                                  ({top.shade.shadeCode})
                                </span>
                              </p>
                              <p className="text-[10px] text-ivory/55 truncate">
                                {group.brandName}
                                {isSameBrand ? ' · Nearest Alternative' : ''}
                              </p>
                            </div>
                          </div>
                          <span className="text-[11px] font-mono font-semibold text-ivory/80 tabular-nums shrink-0">
                            {top.matchPercent}%
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Primary Action Pair */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to={visualizerUrl}
                  className="h-10 px-3 rounded-xl bg-ivory hover:bg-[#122645] text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                  <span>Try on Wall</span>
                </Link>

                {sourceShade ? (
                  <Link
                    to={shadeService.getShadeUrl(sourceShade)}
                    className="h-10 px-3 rounded-xl bg-royale-surface hover:bg-royale-accent text-ivory text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <span>Shade Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('photo');
                      fileInputRef.current?.click();
                    }}
                    className="h-10 px-3 rounded-xl bg-royale-surface hover:bg-royale-accent text-ivory text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <Camera className="w-3.5 h-3.5 shrink-0" />
                    <span>Match Photo</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Cross-Brand Matches Section */}
      <section className="pt-8 border-t border-royale-accent space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold block mb-1.5">
              Cross-Brand Shade Equivalence
            </span>
            <h2 className="text-2xl sm:text-[30px] font-serif font-medium text-ivory leading-tight">
              {sourceShade
                ? `Matching Shades Across Brands for ${sourceShade.name}`
                : 'Matching Paint Shades Across All Brands'}
            </h2>
            <p className="text-xs sm:text-sm text-ivory/65 mt-1">
              Side-by-side split swatches compare your chosen colour (left) against each brand’s closest match (right), ranked by perceptual CIEDE2000 colour accuracy.
            </p>
          </div>

          {/* Result Brand Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 shrink-0">
            <button
              type="button"
              onClick={() => setResultBrandFilter('all')}
              className={`min-h-[38px] px-3.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                resultBrandFilter === 'all'
                  ? 'bg-ivory text-white'
                  : 'bg-white border border-royale-accent text-ivory/75 hover:border-gold/60 hover:text-ivory'
              }`}
            >
              All 4 Brands
            </button>
            {COLOR_BRAND_META.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => setResultBrandFilter(brand.id)}
                className={`min-h-[38px] px-3.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  resultBrandFilter === brand.id
                    ? 'bg-ivory text-white'
                    : 'bg-white border border-royale-accent text-ivory/75 hover:border-gold/60 hover:text-ivory'
                }`}
              >
                {brand.name}
              </button>
            ))}
          </div>
        </div>

        {loadingShades ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-52 rounded-2xl bg-royale-accent/50 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            {orderedBrandGroups.map((group) => {
              if (group.matches.length === 0) return null;
              const isSameBrandAsSource =
                sourceShade && getBrandIdFromName(sourceShade.brand) === group.brandId;

              return (
                <div key={group.brandId} className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-royale-accent/80">
                    <div className="flex items-baseline gap-2.5">
                      <h3 className="text-lg sm:text-xl font-serif font-medium text-ivory">
                        {isSameBrandAsSource
                          ? `Closest Alternatives in ${group.brandName}`
                          : `${group.brandName} Equivalents`}
                      </h3>
                      <span className="text-xs text-ivory/50 tabular-nums">
                        Top {group.matches.length} closest
                      </span>
                    </div>

                    <Link
                      to={`/colours/${group.brandSlug}`}
                      className="text-xs font-medium text-ivory/75 hover:text-gold flex items-center gap-1 whitespace-nowrap transition-colors"
                    >
                      <span>Browse {group.brandName}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {group.matches.map((match) => (
                      <MatchCard
                        key={match.shade.id}
                        match={match}
                        targetHex={targetHex}
                        sourceLabel={sourceShortLabel}
                        isFavorite={favoriteShadeIds.has(
                          `shade_${match.shade.hex.replace('#', '')}`
                        )}
                        onToggleFavorite={handleToggleFavorite}
                        onUseAsSource={(shade) => handleSelectSourceShade(shade, true)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Store Computerized Tinting Callout */}
        <div className="bg-white border border-royale-accent rounded-3xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-royale-surface flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-gold" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif font-medium text-ivory">
                Need Any Matched Shade Tinted Accurately?
              </h3>
              <p className="text-xs sm:text-sm text-ivory/65 mt-1 max-w-2xl leading-relaxed">
                Rainbow Paints &amp; Hardwares (Coimbatore) runs official computerized tinting machines for Asian Paints, Berger Paints, and MRF Vapocure. Share your matched shade code or order online for pan-India delivery.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/buy-paint-online"
              className="min-h-[42px] px-5 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <span>Shop Paints Online</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
