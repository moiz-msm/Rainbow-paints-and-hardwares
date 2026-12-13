import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  Search,
  X,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Eye,
  Heart,
  Share2,
  Check,
  Pipette,
  Camera,
} from 'lucide-react';
import { converter } from 'culori';
import SEO from '../components/SEO';
import {
  shadeService,
  type Shade,
  COLOR_BRAND_META,
  COLOR_FAMILY_META,
  normalizeFamilySlug,
} from '../services/shadeService';
import { useWishlistStore } from '../store/useWishlistStore';
import { useAuthStore } from '../store/useAuthStore';
import { getColoursSeoData } from '../utils/toolSeo';

// Multiple of 5 so desktop rows of 5 stay cleanly flush
const INITIAL_BATCH = 100;
const toOklch = converter('oklch');

/**
 * Natural starting hue angle (OKLCH degrees) for each family so colours never
 * split awkwardly across the 0/360° wraparound and always flow smoothly.
 */
const FAMILY_START_HUE: Record<string, number> = {
  all: 82, // Warm cream/yellow -> green -> teal -> blue -> purple -> pink -> red -> orange -> earth
  yellows: 65,
  greens: 105,
  blues: 170,
  purples: 250,
  pinks: 300,
  reds: 330,
  oranges: 20,
  browns: 15,
};

interface HarmonyKey {
  tier: number;
  band: number;
  lightness: number;
  hue: number;
  chroma: number;
}

const oklchCache = new Map<string, { l: number; c: number; h: number }>();
const darkInkCache = new Map<string, boolean>();

function getOklchCached(hex: string): { l: number; c: number; h: number } {
  const cached = oklchCache.get(hex);
  if (cached) return cached;
  const parsed = toOklch(hex);
  const val = {
    l: typeof parsed?.l === 'number' && Number.isFinite(parsed.l) ? parsed.l : 0.5,
    c: typeof parsed?.c === 'number' && Number.isFinite(parsed.c) ? parsed.c : 0,
    h: typeof parsed?.h === 'number' && Number.isFinite(parsed.h) ? parsed.h : 0,
  };
  oklchCache.set(hex, val);
  return val;
}

/**
 * Computes true WCAG relative luminance to pick crisp dark or light text
 * inside every colour swatch with guaranteed readability.
 */
function shouldUseDarkInk(hex: string): boolean {
  const cached = darkInkCache.get(hex);
  if (cached !== undefined) return cached;

  const clean = hex.replace('#', '').trim();
  let r = 200;
  let g = 200;
  let b = 200;

  if (clean.length === 6) {
    r = parseInt(clean.slice(0, 2), 16);
    g = parseInt(clean.slice(2, 4), 16);
    b = parseInt(clean.slice(4, 6), 16);
  } else if (clean.length === 3) {
    r = parseInt(clean[0] + clean[0], 16);
    g = parseInt(clean[1] + clean[1], 16);
    b = parseInt(clean[2] + clean[2], 16);
  }

  const linearize = (channel: number) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };

  const lum = 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
  const useDark = lum > 0.34;
  darkInkCache.set(hex, useDark);
  return useDark;
}

function computeHarmonyKey(shade: Shade, familyMode: string): HarmonyKey {
  const { l, c, h } = getOklchCached(shade.hex);

  if (familyMode === 'whites' || familyMode === 'neutrals' || familyMode === 'greys') {
    const lightnessBand = Math.floor((1 - l) * 14);
    const shiftedH = (h - 70 + 360) % 360;
    return {
      tier: c < 0.018 ? 0 : 1,
      band: lightnessBand,
      lightness: -l,
      hue: shiftedH,
      chroma: c,
    };
  }

  const startHue = FAMILY_START_HUE[familyMode] ?? 82;
  const shiftedH = (h - startHue + 360) % 360;

  if (familyMode === 'all') {
    if (l >= 0.89 && c < 0.028) {
      return {
        tier: 0,
        band: Math.floor((1 - l) * 30),
        lightness: -l,
        hue: shiftedH,
        chroma: c,
      };
    }

    if (c < 0.024 && l < 0.89) {
      return {
        tier: 2,
        band: Math.floor((1 - l) * 20),
        lightness: -l,
        hue: shiftedH,
        chroma: c,
      };
    }

    const hueBand = Math.floor(shiftedH / 20);
    return {
      tier: 1,
      band: hueBand,
      lightness: -l,
      hue: shiftedH,
      chroma: -c,
    };
  }

  const hueBand = Math.floor(shiftedH / 18);
  return {
    tier: c < 0.02 ? 0 : 1,
    band: hueBand,
    lightness: -l,
    hue: shiftedH,
    chroma: -c,
  };
}

function sortHarmoniously(list: Shade[], familyMode: string): Shade[] {
  const decorated = list.map((shade) => ({
    shade,
    key: computeHarmonyKey(shade, familyMode),
  }));

  decorated.sort((a, b) => {
    if (a.key.tier !== b.key.tier) return a.key.tier - b.key.tier;
    if (a.key.band !== b.key.band) return a.key.band - b.key.band;
    if (Math.abs(a.key.lightness - b.key.lightness) > 0.008) {
      return a.key.lightness - b.key.lightness;
    }
    if (Math.abs(a.key.hue - b.key.hue) > 1.5) {
      return a.key.hue - b.key.hue;
    }
    return a.key.chroma - b.key.chroma;
  });

  return decorated.map((item) => item.shade);
}

function getWishlistShadeId(hex: string): string {
  return `shade_${hex.replace('#', '')}`;
}

/**
 * Full-bleed Architectural Paint Swatch:
 * Shade name and code live directly inside the colour tile with automatic
 * WCAG-calibrated dark/light ink contrast. Clicking opens the quick mini-frame.
 */
function SwatchTile({
  shade,
  showBrand = false,
  isFavorite = false,
  onSelect,
}: {
  shade: Shade;
  showBrand?: boolean;
  isFavorite?: boolean;
  onSelect: (shade: Shade) => void;
}) {
  const detailUrl = shadeService.getShadeUrl(shade);
  const darkInk = shouldUseDarkInk(shade.hex);

  return (
    <div
      className="group relative rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(26,54,93,0.24)] ring-1 ring-inset ring-black/[0.06]"
      style={{ backgroundColor: shade.hex }}
    >
      <a
        href={detailUrl}
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
            e.preventDefault();
            onSelect(shade);
          }
        }}
        className="aspect-[1/1] sm:aspect-[11/10] w-full p-2.5 sm:p-3.5 md:p-4 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ivory"
        aria-label={`${shade.name} (${shade.shadeCode}) by ${shade.brand} — open shade options`}
      >
        {/* Top Row: Subtle Brand Caption (universal search) & Saved Heart */}
        <div className="flex items-start justify-between gap-1 min-h-[16px]">
          {showBrand ? (
            <span
              className={`text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.09em] truncate ${
                darkInk ? 'text-ivory/65' : 'text-white/70'
              }`}
            >
              {shade.brand}
            </span>
          ) : (
            <span />
          )}

          {isFavorite && (
            <Heart
              className={`w-3.5 h-3.5 shrink-0 ${
                darkInk ? 'fill-ivory/80 text-ivory/80' : 'fill-white/90 text-white/90'
              }`}
              aria-label="Saved in favorites"
            />
          )}
        </div>

        {/* Bottom Typography Inside Swatch: Name + Shade Code */}
        <div className="flex flex-col gap-0.5 min-w-0">
          <span
            className={`text-[11px] sm:text-xs md:text-[13px] font-semibold leading-snug tracking-[-0.01em] line-clamp-2 ${
              darkInk ? 'text-ivory' : 'text-white'
            }`}
          >
            {shade.name}
          </span>
          <span
            className={`text-[10px] sm:text-[11px] font-mono tabular-nums tracking-tight truncate ${
              darkInk ? 'text-ivory/70' : 'text-white/75'
            }`}
          >
            {shade.shadeCode}
          </span>
        </div>
      </a>
    </div>
  );
}

/**
 * Renders a crisp 1200x630 social share card PNG for a shade using Canvas
 * and triggers a clean download (or Blob for Web Share).
 */
function buildShadeShareCardBlob(shade: Shade, darkInk: boolean): Promise<Blob | null> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve(null);
      return;
    }

    // Full-bleed shade colour canvas
    ctx.fillStyle = shade.hex;
    ctx.fillRect(0, 0, 1200, 630);

    // Subtle hairline editorial inset frame
    const ink = darkInk ? '#1A365D' : '#FFFFFF';
    const subtleInk = darkInk ? 'rgba(26,54,93,0.65)' : 'rgba(255,255,255,0.72)';
    ctx.strokeStyle = darkInk ? 'rgba(26,54,93,0.14)' : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, 1128, 558);

    // Top-left brand eyebrow
    ctx.fillStyle = subtleInk;
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${shade.brand.toUpperCase()}  ·  RAINBOW PAINTS`, 72, 98);

    // Bottom-left shade name
    ctx.fillStyle = ink;
    ctx.font = '500 66px Georgia, serif';
    ctx.fillText(shade.name, 72, 495, 1056);

    // Bottom-left code & hex
    ctx.fillStyle = subtleInk;
    ctx.font = '500 28px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText(`${shade.shadeCode}   ·   ${shade.hex.toUpperCase()}`, 72, 546);

    // Bottom-right domain signature
    ctx.textAlign = 'right';
    ctx.font = '500 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('rainbowpaint.in', 1128, 546);

    canvas.toBlob((blob) => resolve(blob), 'image/png', 0.96);
  });
}

/**
 * Swatch Mini-Frame:
 * Clean, modern, compact quick-action modal when clicking any swatch.
 * Includes Visualizer, Details, Favorite, and an interactive Share / Social Card preview.
 */
function ShadeMiniFrame({
  shade,
  isFavorite,
  onToggleFavorite,
  onClose,
}: {
  shade: Shade;
  isFavorite: boolean;
  onToggleFavorite: (shade: Shade) => void;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const cardFileRef = useRef<File | null>(null);

  const darkInk = shouldUseDarkInk(shade.hex);
  const detailUrl = shadeService.getShadeUrl(shade);
  const visUrl = shadeService.getVisualizerUrl(shade);
  const familyLabel =
    COLOR_FAMILY_META.find((f) => f.slug === normalizeFamilySlug(shade.family))?.label ||
    shade.family;

  const shareUrl = `https://www.rainbowpaint.in${detailUrl}`;
  const shareText = `${shade.name} (${shade.shadeCode}) by ${shade.brand} — explore this paint shade on Rainbow Paints`;
  const fileName = `${shade.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${shade.shadeCode.toLowerCase()}.png`;

  // Pre-generate the 1200x630 PNG card immediately so navigator.share can run
  // synchronously inside the click gesture without losing transient user activation.
  useEffect(() => {
    let active = true;
    cardFileRef.current = null;
    buildShadeShareCardBlob(shade, darkInk)
      .then((blob) => {
        if (!active || !blob) return;
        if (typeof File !== 'undefined') {
          cardFileRef.current = new File([blob], fileName, { type: 'image/png' });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [shade, darkInk, fileName]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleShareCardPress = () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      const file = cardFileRef.current;
      const shareTitle = `${shade.name} (${shade.shadeCode}) — ${shade.brand}`;

      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        void navigator
          .share({
            title: shareTitle,
            text: shareText,
            url: shareUrl,
            files: [file],
          })
          .catch(() => {});
      } else {
        void navigator
          .share({
            title: shareTitle,
            text: shareText,
            url: shareUrl,
          })
          .catch(() => {});
      }
      return;
    }

    // Clean fallback for desktop browsers without native Web Share API
    void handleCopyLink();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="shade-mini-frame-title"
      className="fixed inset-0 z-50 bg-ivory/40 backdrop-blur-[3px] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-[368px] rounded-t-3xl sm:rounded-2xl bg-white shadow-[0_28px_70px_-15px_rgba(26,54,93,0.34)] overflow-hidden ring-1 ring-royale-accent animate-in zoom-in-95 slide-in-from-bottom-4 sm:slide-in-from-bottom-0 duration-200"
      >
        {/* Full-Bleed Colour Preview Frame */}
        <div
          className="relative h-44 sm:h-48 p-5 flex flex-col justify-between"
          style={{ backgroundColor: shade.hex }}
        >
          {/* Top Bar: Brand/Family + Close */}
          <div className="flex items-start justify-between gap-3">
            <span
              className={`text-[10px] font-medium uppercase tracking-[0.12em] leading-snug ${
                darkInk ? 'text-ivory/70' : 'text-white/75'
              }`}
            >
              {shade.brand}
              {familyLabel ? ` · ${familyLabel.split(' & ')[0]}` : ''}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close colour preview"
              className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-colors shrink-0 ${
                darkInk
                  ? 'bg-ivory/[0.08] hover:bg-ivory/[0.16] text-ivory'
                  : 'bg-white/[0.16] hover:bg-white/[0.28] text-white'
              }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Typography inside Colour Frame */}
          <div>
            <h2
              id="shade-mini-frame-title"
              className={`text-xl sm:text-2xl font-serif font-medium leading-tight tracking-[-0.01em] ${
                darkInk ? 'text-ivory' : 'text-white'
              }`}
            >
              {shade.name}
            </h2>
            <p
              className={`mt-1 text-[11px] font-mono tabular-nums tracking-wide ${
                darkInk ? 'text-ivory/75' : 'text-white/80'
              }`}
            >
              {shade.shadeCode} <span aria-hidden="true">·</span> {shade.hex.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Clean, Modern & Compact Action Bar */}
        <div className="p-4 bg-white space-y-2.5">
          {/* Primary Compact Pair */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              to={visUrl}
              onClick={onClose}
              className="h-9 px-3 rounded-lg bg-ivory hover:bg-[#122645] text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>Visualizer</span>
            </Link>

            <Link
              to={detailUrl}
              onClick={onClose}
              className="h-9 px-3 rounded-lg bg-royale-surface hover:bg-royale-accent text-ivory text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-ivory/65" />
            </Link>
          </div>

          {/* Direct Buy CTA for Nilaya Arc NM / NP Shades */}
          {(() => {
            const codeUpper = (shade.shadeCode || '').toUpperCase();
            if (codeUpper.startsWith('NM')) {
              return (
                <Link
                  to={`/p/nilaya-arc-matt?shade=${encodeURIComponent(codeUpper)}`}
                  onClick={onClose}
                  className="h-9 px-3 rounded-lg bg-gold hover:bg-gold/90 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>Buy Nilaya Arc Matt ({codeUpper})</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              );
            }
            if (codeUpper.startsWith('NP')) {
              return (
                <Link
                  to={`/p/nilaya-arc-pearlescent?shade=${encodeURIComponent(codeUpper)}`}
                  onClick={onClose}
                  className="h-9 px-3 rounded-lg bg-gold hover:bg-gold/90 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>Buy Nilaya Arc Pearlescent ({codeUpper})</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              );
            }
            return null;
          })()}

          {/* Match Across Other Brands Quick Action */}
          <Link
            to={`/color-picker?shade=${encodeURIComponent(shade.id)}`}
            onClick={onClose}
            className="h-9 px-3 rounded-lg border border-royale-accent bg-royale-bg/60 hover:bg-royale-surface hover:border-gold/60 text-ivory text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Pipette className="w-3.5 h-3.5 shrink-0 text-gold" />
            <span>Find Same Shade in Other Brands</span>
          </Link>

          {/* Secondary Micro-Action Pair */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onToggleFavorite(shade)}
              className={`h-8 px-3 rounded-lg border text-[11px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ${
                isFavorite
                  ? 'bg-rose-50/80 border-rose-200 text-rose-700 hover:bg-rose-50'
                  : 'bg-white border-royale-accent text-ivory/80 hover:border-gold/60 hover:text-ivory'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                  isFavorite ? 'fill-rose-500 text-rose-500 scale-105' : 'text-ivory/55'
                }`}
              />
              <span>{isFavorite ? 'Saved' : 'Favorite'}</span>
            </button>

            <button
              type="button"
              onClick={handleShareCardPress}
              className={`h-8 px-3 rounded-lg border text-[11px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ${
                copied
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-white border-royale-accent text-ivory/80 hover:border-gold/60 hover:text-ivory'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Share Card</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ColoursPage() {
  const { brandSlug, familySlug } = useParams<{ brandSlug?: string; familySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  // Always browse one brand deck at a time (default to Asian Paints on /colours)
  const activeBrand = useMemo(
    () =>
      (brandSlug ? COLOR_BRAND_META.find((b) => b.slug === brandSlug) : null) ||
      COLOR_BRAND_META[0],
    [brandSlug]
  );

  const activeFamilySlug = useMemo(
    () => (familySlug ? normalizeFamilySlug(familySlug) : 'all'),
    [familySlug]
  );

  const familyMeta = useMemo(
    () => COLOR_FAMILY_META.find((f) => f.slug === activeFamilySlug) || null,
    [activeFamilySlug]
  );

  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [nilayaFinishFilter, setNilayaFinishFilter] = useState<'all' | 'nm' | 'np'>('all');
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [brandShades, setBrandShades] = useState<Shade[]>([]);
  const [allShades, setAllShades] = useState<Shade[]>([]);
  const [brandCounts, setBrandCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [searchingAll, setSearchingAll] = useState(false);
  const [selectedShade, setSelectedShade] = useState<Shade | null>(null);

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

  const handleToggleFavorite = (shade: Shade) => {
    const wishId = getWishlistShadeId(shade.hex);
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
  };

  const trimmedQuery = searchQuery.trim();
  const isUniversalSearch = trimmedQuery.length > 0;

  // Load exact total shade counts across all brands once
  useEffect(() => {
    let mounted = true;
    shadeService
      .getBrandCounts()
      .then((counts) => {
        if (mounted) setBrandCounts(counts);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  // Reset pagination whenever brand, family, finish, or search changes
  useEffect(() => {
    setVisibleCount(INITIAL_BATCH);
  }, [activeBrand.id, activeFamilySlug, nilayaFinishFilter, trimmedQuery]);

  // Reset Nilaya finish sub-filter when leaving Nilaya Arc tab
  useEffect(() => {
    if (activeBrand.id !== 'nilaya' && nilayaFinishFilter !== 'all') {
      setNilayaFinishFilter('all');
    }
  }, [activeBrand.id, nilayaFinishFilter]);

  // Load the active brand's full shade deck (use synchronous cache to avoid layout flicker)
  useEffect(() => {
    const cached = shadeService.getCachedBrandShades(activeBrand.id);
    if (cached) {
      setBrandShades(cached);
      setLoading(false);
      return;
    }

    let active = true;
    if (brandShades.length === 0) {
      setLoading(true);
    }
    shadeService
      .getShades({
        brand: activeBrand.id,
        family: 'all',
        search: '',
        limit: 30000,
      })
      .then(({ shades: res }) => {
        if (!active) return;
        setBrandShades(res);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeBrand.id]);

  // Load complete cross-brand catalogue when universal search is active
  useEffect(() => {
    if (!isUniversalSearch || allShades.length > 0) return;
    let active = true;
    setSearchingAll(true);
    shadeService
      .getShades({
        brand: 'all',
        family: 'all',
        search: '',
        limit: 30000,
      })
      .then(({ shades: res }) => {
        if (!active) return;
        setAllShades(res);
        setSearchingAll(false);
      })
      .catch(() => {
        if (active) setSearchingAll(false);
      });
    return () => {
      active = false;
    };
  }, [isUniversalSearch, allShades.length]);

  const scopedBrandShades = useMemo(() => {
    if (activeBrand.id !== 'nilaya' || nilayaFinishFilter === 'all') return brandShades;
    const prefix = nilayaFinishFilter === 'nm' ? 'NM' : 'NP';
    return brandShades.filter((s) => (s.shadeCode || '').toUpperCase().startsWith(prefix));
  }, [activeBrand.id, brandShades, nilayaFinishFilter]);

  // Compute exact per-family shade counts for the active brand (respecting NM/NP sub-filter)
  const familyCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of scopedBrandShades) {
      const fam = normalizeFamilySlug(s.family || 'neutrals');
      counts[fam] = (counts[fam] || 0) + 1;
    }
    return counts;
  }, [scopedBrandShades]);

  // Universal search across ALL brands & ALL families when query is present;
  // otherwise harmoniously sorted single-brand & family view.
  const displayedShades = useMemo(() => {
    if (isUniversalSearch) {
      const pool = allShades.length > 0 ? allShades : brandShades;
      const searchLower = trimmedQuery.toLowerCase();
      const normalizedQuery = searchLower.replace(/^ral\s*/i, '').replace(/^#/, '');

      const matches = pool.filter((s) => {
        const nameLower = s.name.toLowerCase();
        const codeLower = s.shadeCode.toLowerCase();
        return (
          nameLower.includes(searchLower) ||
          codeLower.includes(searchLower) ||
          (Boolean(normalizedQuery) && codeLower.includes(normalizedQuery)) ||
          `${s.brand} ${s.name}`.toLowerCase().includes(searchLower) ||
          `${s.brand} ${s.shadeCode}`.toLowerCase().includes(searchLower) ||
          (searchLower === '0953' && s.shadeCode === '0952')
        );
      });

      // Rank exact code / starts-with name matches first, then tonal harmony
      const exactMatches: Shade[] = [];
      const otherMatches: Shade[] = [];
      for (const s of matches) {
        const codeLower = s.shadeCode.toLowerCase();
        const nameLower = s.name.toLowerCase();
        if (
          codeLower === searchLower ||
          (normalizedQuery && codeLower === normalizedQuery) ||
          nameLower.startsWith(searchLower)
        ) {
          exactMatches.push(s);
        } else {
          otherMatches.push(s);
        }
      }

      return [
        ...sortHarmoniously(exactMatches, 'all'),
        ...sortHarmoniously(otherMatches, 'all'),
      ];
    }

    if (scopedBrandShades.length === 0) return [];
    const filtered =
      activeFamilySlug === 'all'
        ? scopedBrandShades
        : scopedBrandShades.filter((s) => normalizeFamilySlug(s.family) === activeFamilySlug);

    return sortHarmoniously(filtered, activeFamilySlug);
  }, [isUniversalSearch, trimmedQuery, allShades, brandShades, scopedBrandShades, activeFamilySlug]);

  const totalCatalogCount = useMemo(
    () => Object.values(brandCounts).reduce((acc, n) => acc + n, 0),
    [brandCounts]
  );

  const isRootIndex = !brandSlug && !familySlug;
  const isFamilyOnly = !brandSlug && Boolean(familyMeta);

  const seoData = useMemo(
    () =>
      getColoursSeoData({
        brandSlug: activeBrand.slug,
        brandName: activeBrand.name,
        familySlug: familyMeta?.slug,
        familyLabel: familyMeta?.label,
        isRootIndex,
        isFamilyOnly,
        shadeCount: isRootIndex ? totalCatalogCount || displayedShades.length : displayedShades.length,
      }),
    [activeBrand, familyMeta, isRootIndex, isFamilyOnly, totalCatalogCount, displayedShades.length]
  );

  const remainingCount = Math.max(0, displayedShades.length - visibleCount);
  const isBusy = isUniversalSearch ? searchingAll && allShades.length === 0 : loading;

  const clearSearch = () => {
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="pt-16 sm:pt-24 pb-24 bg-royale-bg min-h-screen text-ivory">
      <SEO
        title={seoData.title}
        description={seoData.description}
        keywords={seoData.keywords}
        url={seoData.canonical}
        schema={seoData.schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Whisper-Quiet Single-Line Breadcrumb (fixed height to prevent layout shift) */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ivory/55 mb-5 h-5 overflow-hidden whitespace-nowrap">
          <Link to="/" className="hover:text-ivory transition-colors shrink-0">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
          <Link to="/colours" state={{ preserveScroll: true }} className="hover:text-ivory transition-colors shrink-0">
            Browse Colours
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
          <Link
            to={`/colours/${activeBrand.slug}`}
            state={{ preserveScroll: true }}
            className={`shrink-0 ${!familyMeta ? 'font-medium text-ivory' : 'hover:text-ivory transition-colors'}`}
          >
            {activeBrand.name}
          </Link>
          {familyMeta && (
            <>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
              <span className="font-medium text-ivory truncate">{familyMeta.label}</span>
            </>
          )}
        </nav>

        {/* Minimal Luxury Header (fixed single-line heading to prevent vertical shift) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-7">
          <h1 className="text-3xl sm:text-[40px] font-serif font-medium tracking-[-0.02em] text-ivory leading-[1.12] truncate">
            {isUniversalSearch ? 'Search All Colours' : `${activeBrand.name} Colours`}
          </h1>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              to="/color-picker"
              className="min-h-[42px] px-4 rounded-full border border-royale-accent bg-white hover:border-gold/60 text-xs font-medium text-ivory flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <Pipette className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>Colour Picker &amp; Match</span>
            </Link>
            <Link
              to="/color-picker?mode=photo"
              className="min-h-[42px] px-4 rounded-full border border-royale-accent bg-white hover:border-gold/60 text-xs font-medium text-ivory flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <Camera className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>Match from Photo</span>
            </Link>
            <Link
              to="/visualizer"
              className="min-h-[42px] px-5 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shadow-[0_6px_18px_-8px_rgba(26,54,93,0.45)] transition-colors"
            >
              <span>Paint Your Room</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Universal Search Bar — Searches Every Brand & Colour Family */}
        <div className="pb-6">
          <div className="relative w-full max-w-2xl">
            <Search className="w-[18px] h-[18px] text-ivory/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                const v = e.target.value;
                setSearchQuery(v);
                if (v) setSearchParams({ q: v }, { replace: true });
                else setSearchParams({}, { replace: true });
              }}
              placeholder={
                totalCatalogCount > 0
                  ? `Search all ${totalCatalogCount.toLocaleString()} colours across Asian Paints, Nilaya Arc (NM/NP), Berger, MRF & RAL...`
                  : 'Search any colour name or shade code (e.g. Ivory, NM028, NP034)...'
              }
              className="w-full min-h-[50px] pl-12 pr-11 rounded-full bg-white border border-royale-accent text-sm text-ivory placeholder:text-ivory/40 shadow-[0_2px_14px_-6px_rgba(26,54,93,0.08)] focus:outline-none focus:border-ivory/50 focus:shadow-[0_6px_24px_-8px_rgba(26,54,93,0.16)] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-ivory/45 hover:text-ivory hover:bg-royale-surface cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Brand Editorial Tabs + Colour Family Filter Strip (shown when browsing decks) */}
        {isUniversalSearch ? (
          <div className="flex flex-wrap items-center justify-between gap-3 py-3.5 mb-6 border-y border-royale-accent">
            <div className="text-xs sm:text-sm text-ivory/70 tabular-nums">
              {isBusy ? (
                <span>Searching all brands...</span>
              ) : (
                <>
                  <span className="font-semibold text-ivory">
                    {displayedShades.length.toLocaleString()}
                  </span>{' '}
                  {displayedShades.length === 1 ? 'shade' : 'shades'} matching{' '}
                  <span className="font-medium text-ivory">“{trimmedQuery}”</span> across all
                  brands &amp; families
                </>
              )}
            </div>
            <button
              type="button"
              onClick={clearSearch}
              className="text-xs font-medium text-ivory hover:text-gold hover:underline cursor-pointer whitespace-nowrap transition-colors"
            >
              Back to {activeBrand.name}
            </button>
          </div>
        ) : (
          <div className="mb-7 space-y-5">
            {/* Editorial Underline Brand Tabs — Responsive 5-Brand Strip */}
            <div
              role="tablist"
              aria-label="Paint Brands"
              className="flex items-end gap-5 sm:gap-10 overflow-x-auto hide-scrollbar border-b border-royale-accent"
            >
              {COLOR_BRAND_META.map((brand) => {
                const isActive = activeBrand.id === brand.id;
                const count = brandCounts[brand.id];
                const targetUrl = familyMeta
                  ? `/colours/${brand.slug}/${familyMeta.slug}`
                  : `/colours/${brand.slug}`;

                return (
                  <Link
                    key={brand.id}
                    to={targetUrl}
                    state={{ preserveScroll: true }}
                    role="tab"
                    aria-selected={isActive}
                    className={`relative pb-3 pt-1 px-1 sm:px-0 flex flex-col items-center sm:items-start text-center sm:text-left shrink-0 transition-colors ${
                      isActive
                        ? 'text-ivory'
                        : 'text-ivory/50 hover:text-ivory/85'
                    }`}
                  >
                    <span className="text-[11px] sm:text-sm font-semibold leading-tight whitespace-nowrap">
                      {brand.name}
                    </span>
                    <span
                      className={`text-[10px] sm:text-xs font-mono tabular-nums mt-0.5 leading-tight ${
                        isActive ? 'text-gold font-semibold' : 'text-ivory/45'
                      }`}
                    >
                      {typeof count === 'number' ? count.toLocaleString() : '—'}
                    </span>
                    {isActive && (
                      <span
                        className="absolute left-1 right-1 sm:left-0 sm:right-0 bottom-0 h-[2px] bg-ivory rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Nilaya Arc Finish Sub-Filter (Matt NM vs Pearlescent NP) */}
            {activeBrand.id === 'nilaya' && (
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-royale-accent rounded-2xl p-2.5 sm:px-4">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {[
                    { id: 'all' as const, label: 'All Nilaya Arc', count: brandShades.length },
                    {
                      id: 'nm' as const,
                      label: 'Matt · NM001–NM108',
                      count: brandShades.filter((s) => s.shadeCode.toUpperCase().startsWith('NM')).length,
                    },
                    {
                      id: 'np' as const,
                      label: 'Pearlescent · NP001–NP108',
                      count: brandShades.filter((s) => s.shadeCode.toUpperCase().startsWith('NP')).length,
                    },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setNilayaFinishFilter(opt.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        nilayaFinishFilter === opt.id
                          ? 'bg-ivory text-white'
                          : 'bg-royale-surface text-ivory/75 hover:bg-royale-accent hover:text-ivory'
                      }`}
                    >
                      {opt.label}{' '}
                      <span className={nilayaFinishFilter === opt.id ? 'text-white/75 font-mono' : 'text-ivory/45 font-mono'}>
                        ({opt.count})
                      </span>
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Link
                    to="/p/nilaya-arc-matt"
                    className="font-semibold text-gold hover:underline whitespace-nowrap"
                  >
                    Shop Nilaya Arc Matt →
                  </Link>
                  <span className="text-ivory/25">|</span>
                  <Link
                    to="/p/nilaya-arc-pearlescent"
                    className="font-semibold text-gold hover:underline whitespace-nowrap"
                  >
                    Shop Pearlescent →
                  </Link>
                </div>
              </div>
            )}

            {/* Balanced Fixed-12 Colour Category Grid — Zero Scrolling, Zero Height Shift */}
            <div className="space-y-3">
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5 sm:gap-2">
                <Link
                  to={`/colours/${activeBrand.slug}`}
                  state={{ preserveScroll: true }}
                  className={`py-2 px-1.5 rounded-xl flex flex-col items-center justify-center text-center transition-all ${
                    !familyMeta
                      ? 'bg-ivory text-white shadow-[0_6px_16px_-8px_rgba(26,54,93,0.45)]'
                      : 'bg-white text-ivory/80 border border-royale-accent hover:border-gold/60 hover:text-ivory'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full shrink-0 ring-1 ring-black/15 mb-1.5"
                    style={{
                      background: 'linear-gradient(135deg,#E76F51,#F4C430,#4F772D,#2B59C3)',
                    }}
                    aria-hidden="true"
                  />
                  <span className="text-[11px] sm:text-xs font-medium leading-none">All</span>
                  <span
                    className={`text-[10px] font-mono tabular-nums mt-1 leading-none ${
                      !familyMeta ? 'text-white/75' : 'text-ivory/45'
                    }`}
                  >
                    {scopedBrandShades.length > 0 ? scopedBrandShades.length.toLocaleString() : '—'}
                  </span>
                </Link>

                {COLOR_FAMILY_META.map((fam) => {
                  const isActive = activeFamilySlug === fam.slug;
                  const count = familyCounts[fam.slug] || 0;
                  const isEmpty = !loading && scopedBrandShades.length > 0 && count === 0;
                  return (
                    <Link
                      key={fam.slug}
                      to={`/colours/${activeBrand.slug}/${fam.slug}`}
                      state={{ preserveScroll: true }}
                      aria-disabled={isEmpty}
                      tabIndex={isEmpty ? -1 : undefined}
                      className={`py-2 px-1.5 rounded-xl flex flex-col items-center justify-center text-center transition-all ${
                        isEmpty
                          ? 'bg-white/50 text-ivory/35 border border-royale-accent/60 pointer-events-none'
                          : isActive
                            ? 'bg-ivory text-white shadow-[0_6px_16px_-8px_rgba(26,54,93,0.45)]'
                            : 'bg-white text-ivory/80 border border-royale-accent hover:border-gold/60 hover:text-ivory'
                      }`}
                    >
                      <span
                        className={`w-3 h-3 rounded-full shrink-0 ring-1 ring-black/15 mb-1.5 ${isEmpty ? 'opacity-40' : ''}`}
                        style={{ backgroundColor: fam.swatch }}
                        aria-hidden="true"
                      />
                      <span className="text-[11px] sm:text-xs font-medium leading-none">
                        {fam.label.split(' & ')[0]}
                      </span>
                      <span
                        className={`text-[10px] font-mono tabular-nums mt-1 leading-none ${
                          isActive ? 'text-white/75' : 'text-ivory/45'
                        }`}
                      >
                        {brandShades.length > 0 ? count.toLocaleString() : '—'}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-xs text-ivory/55 tabular-nums h-4">
                <span>
                  <span className="font-semibold text-ivory">
                    {displayedShades.length.toLocaleString()}
                  </span>{' '}
                  shades
                </span>
                <span>{familyMeta ? familyMeta.label : 'Sorted in tonal harmony'}</span>
              </div>
            </div>
          </div>
        )}

        {/* Harmonious 5-Per-Row Swatch Grid (min-height prevents scroll clamping on small families) */}
        <div className="min-h-[60vh]">
        {isBusy ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 sm:gap-3 lg:gap-3.5">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[1/1] sm:aspect-[11/10] rounded-xl sm:rounded-2xl bg-royale-accent/80 animate-pulse"
              />
            ))}
          </div>
        ) : displayedShades.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-base font-medium text-ivory">
              {isUniversalSearch
                ? `No colours matched “${trimmedQuery}”`
                : `No shades in this category for ${activeBrand.name}`}
            </p>
            <p className="text-sm text-ivory/60 mt-1.5 mb-6">
              {isUniversalSearch
                ? 'Try searching by shade name (like Ivory or Mint) or shade code (like L152 or 8P0201).'
                : `Browse all ${activeBrand.name} shades or select another colour category above.`}
            </p>
            {isUniversalSearch ? (
              <button
                type="button"
                onClick={clearSearch}
                className="inline-flex min-h-[44px] px-6 rounded-full bg-ivory text-white text-xs font-medium items-center cursor-pointer hover:bg-[#122645] transition-colors"
              >
                Clear Search
              </button>
            ) : (
              <Link
                to={`/colours/${activeBrand.slug}`}
                state={{ preserveScroll: true }}
                className="inline-flex min-h-[44px] px-6 rounded-full bg-ivory text-white text-xs font-medium items-center hover:bg-[#122645] transition-colors"
              >
                View All {activeBrand.name}
              </Link>
            )}
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 sm:gap-3 lg:gap-3.5">
              {displayedShades.slice(0, visibleCount).map((shade) => (
                <SwatchTile
                  key={shade.id}
                  shade={shade}
                  showBrand={isUniversalSearch}
                  isFavorite={favoriteShadeIds.has(getWishlistShadeId(shade.hex))}
                  onSelect={setSelectedShade}
                />
              ))}
            </div>

            {remainingCount > 0 && (
              <div className="mt-12 flex flex-col items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + INITIAL_BATCH)}
                  className="min-h-[46px] px-8 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs sm:text-sm font-medium cursor-pointer transition-colors shadow-[0_8px_22px_-10px_rgba(26,54,93,0.45)] tabular-nums"
                >
                  Load More Colours ({remainingCount.toLocaleString()} remaining)
                </button>
                <span className="text-[11px] text-ivory/50 tabular-nums">
                  Showing {Math.min(visibleCount, displayedShades.length).toLocaleString()} of{' '}
                  {displayedShades.length.toLocaleString()} shades
                </span>
              </div>
            )}
          </div>
        )}
        </div>

        {/* Clean Unboxed Shade Card Directory, HEX Visualiser Callout & FAQs */}
        <section className="mt-20 pt-10 border-t border-royale-accent space-y-12">
          <div className="bg-white border border-royale-accent rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_-18px_rgba(26,54,93,0.1)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-medium text-ivory">
                  Shade Card Lookup &amp; Colour Visualiser Guide
                </h2>
                <p className="text-xs sm:text-sm text-ivory/70 mt-1">
                  Search Asian Paints, Berger Paints, MRF &amp; RAL shade numbers or test any custom #HEX code free in our room painter.
                </p>
              </div>
              <Link
                to="/visualizer"
                className="min-h-[42px] px-5 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap self-start md:self-auto transition-colors"
              >
                <span>Open Colour Visualiser</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {seoData.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-royale-surface/60 border border-royale-accent/70 p-4"
                >
                  <h3 className="text-sm font-semibold text-ivory leading-snug">{faq.question}</h3>
                  <p className="text-xs text-ivory/70 mt-1.5 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-ivory/55 mb-6">
              Shade Card Directory
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
              {COLOR_BRAND_META.map((brand) => {
                const totalCount = brandCounts[brand.id];
                return (
                  <div key={brand.id} className="space-y-2.5">
                    <Link
                      to={`/colours/${brand.slug}`}
                      className="text-sm font-semibold text-ivory hover:text-gold transition-colors flex items-center justify-between"
                    >
                      <span>
                        {brand.name}
                        {typeof totalCount === 'number' && (
                          <span className="ml-1.5 text-xs font-mono font-normal text-ivory/50 tabular-nums">
                            ({totalCount.toLocaleString()})
                          </span>
                        )}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-ivory/40" />
                    </Link>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-ivory/60">
                      {COLOR_FAMILY_META.map((fam) => (
                        <Link
                          key={fam.slug}
                          to={`/colours/${brand.slug}/${fam.slug}`}
                          className="hover:text-ivory hover:underline"
                        >
                          {fam.label.split(' & ')[0]}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Swatch Quick-Action Mini Frame */}
      {selectedShade && (
        <ShadeMiniFrame
          shade={selectedShade}
          isFavorite={favoriteShadeIds.has(getWishlistShadeId(selectedShade.hex))}
          onToggleFavorite={handleToggleFavorite}
          onClose={() => setSelectedShade(null)}
        />
      )}
    </div>
  );
}
