import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Eye,
  Heart,
  Palette,
  Search,
  Share2,
  Store,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import {
  FINISH_CATALOG,
  type CoatingSystemMode,
  type FinishMaterial,
  type TextureBrand,
  type TextureFamilyGroup,
} from '../lib/visualizer/pbrTextures';
import {
  SCRAPED_TEXTURE_CATALOG,
  type ApplicableFinishShade,
} from '../data/scrapedTextureCatalog';
import {
  COLOR_FAMILY_META,
  normalizeFamilySlug,
  shadeService,
  type Shade,
} from '../services/shadeService';
import { useWishlistStore } from '../store/useWishlistStore';
import { useAuthStore } from '../store/useAuthStore';
import { buildTextureShareCardBlob } from '../utils/shadeCardUtils';
import {
  findTextureMetaBySlugOrId,
  getTextureFinishSeoData,
  getTexturesMainSeoData,
  TEXTURE_CATEGORY_META,
  TEXTURE_FINISH_SEO_LIST,
} from '../utils/toolSeo';

// Multiple of 5 so desktop rows of 5 stay cleanly flush
const SHADE_BATCH_SIZE = 50;

const TEXTURE_CATEGORIES: {
  id: 'all' | FinishMaterial['category'];
  label: string;
  shortLabel: string;
  swatch: string;
}[] = [
  {
    id: 'all',
    label: 'All Finishes',
    shortLabel: 'All Finishes',
    swatch: 'linear-gradient(135deg,#C8A878,#8B7355,#4A5D6E,#B8975A)',
  },
  {
    id: 'interior_texture',
    label: 'Interior Textures',
    shortLabel: 'Interior Textures',
    swatch: 'linear-gradient(135deg,#DDD2C2,#B7A38C)',
  },
  {
    id: 'metallic_special',
    label: 'Metallic & Pearl',
    shortLabel: 'Metallic & Pearl',
    swatch: 'linear-gradient(135deg,#E2C275,#B8975A,#7C6234)',
  },
  {
    id: 'exterior_texture',
    label: 'Exterior Stone & Grit',
    shortLabel: 'Exterior Stone',
    swatch: 'linear-gradient(135deg,#9E9689,#6E675F)',
  },
];

const BRAND_FILTERS: { id: 'all' | TextureBrand; label: string }[] = [
  { id: 'all', label: 'All Brands' },
  { id: 'Asian Paints', label: 'Asian Paints' },
  { id: 'Berger Paints', label: 'Berger Paints' },
];

const GROUP_ORDER: TextureFamilyGroup[] = [
  'Stucco & Marble',
  'Sand & Dune',
  'Velvet & Vintage',
  'Concrete & Stone',
  'Metallic & Pearl',
  'Exterior Stone & Grit',
];

function getWishlistShadeId(hex: string): string {
  return `shade_${(hex || '#D8CFC2').replace('#', '')}`;
}

function getCoatingSummaryLabel(finish: FinishMaterial): string {
  const mode: CoatingSystemMode = finish.coatingMode;
  if (mode === 'topcoat_any_color') return 'Top coat required · Any shade';
  if (mode === 'basecoat_plus_effect') {
    return finish.supportsAllBrandShades
      ? 'Over emulsion base · Any shade'
      : 'Over emulsion base · Curated shades';
  }
  if (mode === 'ready_stone_clear_coat') return 'Clear coat only · Fixed stone shades';
  return 'Self-tinted finish · No top coat';
}

function getBrandFullShadeCountLabel(brand: TextureBrand): string {
  return brand === 'Asian Paints' ? '2,200' : '2,316';
}

function getFinishCountLabel(finish: FinishMaterial, shadesCount: number): string {
  if (finish.coatingMode === 'topcoat_any_color') {
    return `${getBrandFullShadeCountLabel(finish.brand)} shades`;
  }
  if (finish.supportsAllBrandShades) {
    return 'All base shades';
  }
  return `${shadesCount} ${shadesCount === 1 ? 'shade' : 'shades'}`;
}

function copyTextFallback(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => {
      const input = document.createElement('input');
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    });
  }
  const input = document.createElement('input');
  input.value = text;
  document.body.appendChild(input);
  input.select();
  document.execCommand('copy');
  document.body.removeChild(input);
  return Promise.resolve();
}

interface TextureShadeSelection {
  name: string;
  shadeCode: string;
  hex: string;
  brand: string;
  previewImage?: string;
  tintWithHex?: boolean;
  colorUrl?: string;
  subNote?: string;
  family?: string;
}

/**
 * Full-Bleed Architectural Texture Swatch Tile (5 per row on desktop).
 * Brand, finish name, and shade count live crisply inside the tile itself.
 * Clicking opens the compact TextureMiniFrame modal.
 */
function TextureSwatchTile({
  finish,
  isFavorite,
  onSelect,
}: {
  finish: FinishMaterial;
  isFavorite: boolean;
  onSelect: (finish: FinishMaterial) => void;
}) {
  const scraped = SCRAPED_TEXTURE_CATALOG[finish.id];
  const shades = scraped?.applicableShades || [];
  const [imgFailed, setImgFailed] = useState(false);

  const primaryShade = shades[0];
  const previewSrc =
    primaryShade?.previewImage || scraped?.primaryPreviewImage || finish.previewImage || '';
  const fallbackHex = primaryShade?.hex || '#D8CFC2';
  const finishDetailUrl = `/textures/${finish.productSlug}`;
  const countLabel = getFinishCountLabel(finish, shades.length);

  return (
    <div className="group relative rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(26,54,93,0.28)] ring-1 ring-inset ring-black/[0.08] bg-royale-surface">
      <a
        href={finishDetailUrl}
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
            e.preventDefault();
            onSelect(finish);
          }
        }}
        className="relative aspect-[1/1] sm:aspect-[11/10] w-full p-2.5 sm:p-3.5 md:p-4 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ivory"
        aria-label={`${finish.name} by ${finish.brand} — open finish options`}
      >
        {/* Full-bleed texture imagery */}
        <div className="absolute inset-0 overflow-hidden">
          {previewSrc && !imgFailed ? (
            <img
              src={previewSrc}
              alt={`${finish.name} wall finish texture`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div
              className="w-full h-full"
              style={{
                backgroundColor: fallbackHex,
                backgroundImage: finish.swatchGradient,
              }}
            />
          )}
          {/* Measured architectural gradient scrim for guaranteed crisp legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/28 to-black/22" />
        </div>

        {/* Top Row inside tile: Brand caption + Saved heart */}
        <div className="relative z-10 flex items-start justify-between gap-1.5 min-h-[16px]">
          <span className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.09em] text-white/80 truncate">
            {finish.brand}
          </span>

          {isFavorite && (
            <Heart
              className="w-3.5 h-3.5 shrink-0 fill-white/95 text-white/95 drop-shadow-xs"
              aria-label="Saved in favorites"
            />
          )}
        </div>

        {/* Bottom Typography inside tile: Finish Name + Shade Count */}
        <div className="relative z-10 flex flex-col gap-0.5 min-w-0">
          <span className="text-[11px] sm:text-xs md:text-[13px] font-semibold leading-snug tracking-[-0.01em] text-white line-clamp-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
            {finish.name}
          </span>
          <span className="text-[10px] sm:text-[11px] font-mono tabular-nums tracking-tight text-white/80 truncate">
            {countLabel}
          </span>
        </div>
      </a>
    </div>
  );
}

/**
 * Full-Bleed Applicable Texture Shade Tile (5 per row on View A).
 * Shade name, code, and swatch chip live cleanly inside the texture tile.
 */
function ApplicableShadeTile({
  finish,
  shade,
  isFavorite,
  onSelect,
}: {
  finish: FinishMaterial;
  shade: ApplicableFinishShade;
  isFavorite: boolean;
  onSelect: (sel: TextureShadeSelection) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const targetUrl =
    shade.colorUrl ||
    `/visualizer?finish=${encodeURIComponent(finish.id)}&color=${shade.hex.replace('#', '')}`;
  const subNote =
    shade.variantName && shade.variantName.toLowerCase() !== shade.shadeName.toLowerCase()
      ? shade.variantName
      : shade.role || shade.coatSummary || '';

  return (
    <div className="group relative rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(26,54,93,0.28)] ring-1 ring-inset ring-black/[0.08] bg-royale-surface">
      <a
        href={targetUrl}
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
            e.preventDefault();
            onSelect({
              name: shade.shadeName,
              shadeCode: shade.shadeCode || finish.sheenLabel,
              hex: shade.hex,
              brand: shade.sourceBrand || finish.brand,
              previewImage: shade.previewImage,
              tintWithHex: false,
              colorUrl: shade.colorUrl,
              subNote,
              family: finish.textureGroup,
            });
          }
        }}
        className="relative aspect-[1/1] sm:aspect-[11/10] w-full p-2.5 sm:p-3.5 md:p-4 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ivory"
        aria-label={`${shade.shadeName} (${shade.shadeCode || finish.name}) — open shade options`}
      >
        <div className="absolute inset-0 overflow-hidden">
          {shade.previewImage && !imgFailed ? (
            <img
              src={shade.previewImage}
              alt={`${finish.name} in ${shade.shadeName}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div
              className="w-full h-full"
              style={{
                backgroundColor: shade.hex,
                backgroundImage: finish.swatchGradient,
              }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/26 to-black/18" />
        </div>

        {/* Top Row: Colour Chip + Saved Heart */}
        <div className="relative z-10 flex items-start justify-between gap-1.5">
          <span
            title={`Shade colour ${shade.hex.toUpperCase()}`}
            className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-white/90 shadow-xs shrink-0"
            style={{ backgroundColor: shade.hex }}
          />
          {isFavorite && (
            <Heart
              className="w-3.5 h-3.5 shrink-0 fill-white/95 text-white/95"
              aria-label="Saved in favorites"
            />
          )}
        </div>

        {/* Bottom Typography Inside Tile */}
        <div className="relative z-10 flex flex-col gap-0.5 min-w-0">
          <span className="text-[11px] sm:text-xs md:text-[13px] font-semibold leading-snug tracking-[-0.01em] text-white line-clamp-2">
            {shade.shadeName}
          </span>
          <span className="text-[10px] sm:text-[11px] font-mono tabular-nums tracking-tight text-white/80 truncate">
            {shade.shadeCode || shade.hex.toUpperCase()}
          </span>
        </div>
      </a>
    </div>
  );
}

/**
 * Full-Bleed Tinted Top-Coat / Base-Coat Brand Shade Tile (5 per row on View A).
 */
function BrandTopcoatShadeTile({
  finish,
  shade,
  textureHeroImage,
  isFavorite,
  onSelect,
}: {
  finish: FinishMaterial;
  shade: Shade;
  textureHeroImage: string;
  isFavorite: boolean;
  onSelect: (sel: TextureShadeSelection) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const shadeUrl = shadeService.getShadeUrl(shade);

  return (
    <div
      className="group relative rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(26,54,93,0.28)] ring-1 ring-inset ring-black/[0.08]"
      style={{ backgroundColor: shade.hex }}
    >
      <a
        href={shadeUrl}
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
            e.preventDefault();
            onSelect({
              name: shade.name,
              shadeCode: shade.shadeCode,
              hex: shade.hex,
              brand: shade.brand,
              previewImage: textureHeroImage,
              tintWithHex: true,
              colorUrl: shadeUrl,
              family: shade.family || 'Neutrals',
            });
          }
        }}
        className="relative aspect-[1/1] sm:aspect-[11/10] w-full p-2.5 sm:p-3.5 md:p-4 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ivory"
        aria-label={`${shade.name} (${shade.shadeCode}) with ${finish.name} — open shade options`}
      >
        <div className="absolute inset-0 overflow-hidden">
          {textureHeroImage && !imgFailed ? (
            <img
              src={textureHeroImage}
              alt={`${finish.name} in ${shade.name}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover grayscale contrast-125 brightness-110 mix-blend-multiply opacity-75 transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div
              className="w-full h-full opacity-40"
              style={{ backgroundImage: finish.swatchGradient }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/22 to-black/14" />
        </div>

        {/* Top Row: True Paint Swatch Dot + Saved Heart */}
        <div className="relative z-10 flex items-start justify-between gap-1.5">
          <span
            title={`Shade colour ${shade.hex.toUpperCase()}`}
            className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-white/90 shadow-xs shrink-0"
            style={{ backgroundColor: shade.hex }}
          />
          {isFavorite && (
            <Heart
              className="w-3.5 h-3.5 shrink-0 fill-white/95 text-white/95"
              aria-label="Saved in favorites"
            />
          )}
        </div>

        {/* Bottom Typography Inside Tile */}
        <div className="relative z-10 flex flex-col gap-0.5 min-w-0">
          <span className="text-[11px] sm:text-xs md:text-[13px] font-semibold leading-snug tracking-[-0.01em] text-white line-clamp-2">
            {shade.name}
          </span>
          <span className="text-[10px] sm:text-[11px] font-mono tabular-nums tracking-tight text-white/80 truncate">
            {shade.shadeCode}
          </span>
        </div>
      </a>
    </div>
  );
}

/**
 * Compact Texture Mini-Frame Modal (View B):
 * Matches ShadeMiniFrame on ColoursPage — clean, modern, compact actions,
 * interactive variant dots inside the preview, and direct native OS Web Share
 * (zero in-app share drawer).
 */
function TextureMiniFrame({
  finish,
  favoriteShadeIds,
  onToggleFavorite,
  onOpenDetails,
  onClose,
}: {
  finish: FinishMaterial;
  favoriteShadeIds: Set<string>;
  onToggleFavorite: (params: {
    hex: string;
    shadeCode: string;
    name: string;
    family: string;
  }) => void;
  onOpenDetails: (finishId: string) => void;
  onClose: () => void;
}) {
  const scraped = SCRAPED_TEXTURE_CATALOG[finish.id];
  const shades = scraped?.applicableShades || [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const cardFileRef = useRef<File | null>(null);

  const activeShade = shades[selectedIdx] || shades[0];
  const activeHex = activeShade?.hex || '#D8CFC2';
  const activeCode = activeShade?.shadeCode || finish.sheenLabel;
  const previewSrc =
    activeShade?.previewImage || scraped?.primaryPreviewImage || finish.previewImage || '';
  const shortLine = finish.brandLine.replace(`${finish.brand} `, '').trim();

  const detailUrl = `/textures/${finish.productSlug}`;
  const visUrl = `/visualizer?finish=${encodeURIComponent(finish.id)}&color=${activeHex.replace(
    '#',
    ''
  )}${activeShade?.shadeCode ? `&shade=${encodeURIComponent(activeShade.shadeCode)}` : ''}`;

  const isFavorite = favoriteShadeIds.has(getWishlistShadeId(activeHex));
  const shareUrl = `https://www.rainbowpaint.in${detailUrl}`;
  const shareTitle = `${finish.name}${activeShade ? ` — ${activeShade.shadeName}` : ''} (${finish.brand})`;
  const shareText = `Explore ${finish.name} by ${finish.brand}${
    activeShade ? ` in ${activeShade.shadeName}` : ''
  } on Rainbow Paints`;
  const fileName = `${finish.id.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-card.png`;

  useEffect(() => {
    setSelectedIdx(0);
    setImgFailed(false);
  }, [finish.id]);

  // Pre-build 1200x630 PNG card so navigator.share triggers synchronously inside click gesture
  useEffect(() => {
    let active = true;
    cardFileRef.current = null;
    buildTextureShareCardBlob({
      brand: finish.brand,
      brandLine: finish.brandLine,
      finishName: finish.name,
      shadeName: activeShade?.shadeName,
      shadeCode: activeCode,
      hex: activeHex,
      imageUrl: previewSrc || undefined,
    })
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
  }, [finish.brand, finish.brandLine, finish.name, activeShade?.shadeName, activeCode, activeHex, previewSrc, fileName]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleShareCardPress = () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      const file = cardFileRef.current;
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

    void copyTextFallback(shareUrl).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="texture-mini-frame-title"
      className="fixed inset-0 z-50 bg-ivory/40 backdrop-blur-[3px] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-[368px] rounded-t-3xl sm:rounded-2xl bg-white shadow-[0_28px_70px_-15px_rgba(26,54,93,0.34)] overflow-hidden ring-1 ring-royale-accent animate-in zoom-in-95 slide-in-from-bottom-4 sm:slide-in-from-bottom-0 duration-200"
      >
        {/* Full-Bleed Texture Preview Frame */}
        <div className="relative h-48 sm:h-52 p-5 flex flex-col justify-between overflow-hidden bg-royale-surface">
          {previewSrc && !imgFailed ? (
            <img
              src={previewSrc}
              alt={`${finish.name}${activeShade ? ` in ${activeShade.shadeName}` : ''}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: activeHex,
                backgroundImage: finish.swatchGradient,
              }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/32 to-black/30" />

          {/* Top Bar: Brand/Line + Close */}
          <div className="relative z-10 flex items-start justify-between gap-3">
            <span className="text-[10px] font-medium uppercase tracking-[0.12em] leading-snug text-white/85 truncate">
              {finish.brand}
              {shortLine ? ` · ${shortLine}` : ''}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close finish preview"
              className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-colors shrink-0 bg-white/[0.18] hover:bg-white/[0.3] text-white backdrop-blur-xs"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Typography + Live Sample Dots Inside Texture Frame */}
          <div className="relative z-10">
            <h2
              id="texture-mini-frame-title"
              className="text-xl sm:text-2xl font-serif font-medium leading-tight tracking-[-0.01em] text-white"
            >
              {finish.name}
            </h2>
            <p className="mt-1 text-[11px] font-mono tabular-nums tracking-wide text-white/85 truncate">
              {activeShade ? `${activeShade.shadeName} · ` : ''}
              {activeCode} <span aria-hidden="true">·</span> {activeHex.toUpperCase()}
            </p>

            {shades.length > 1 && (
              <div
                className="mt-2.5 flex items-center gap-1.5"
                role="group"
                aria-label={`Preview shades for ${finish.name}`}
              >
                {shades.slice(0, 6).map((sh, idx) => {
                  const isActive = idx === selectedIdx;
                  return (
                    <button
                      key={sh.id}
                      type="button"
                      title={`${sh.shadeName}${sh.shadeCode ? ` (${sh.shadeCode})` : ''}`}
                      aria-label={`Preview ${sh.shadeName}`}
                      onClick={() => {
                        setImgFailed(false);
                        setSelectedIdx(idx);
                      }}
                      className={`w-4 h-4 rounded-full cursor-pointer transition-transform ${
                        isActive
                          ? 'ring-2 ring-white ring-offset-1 ring-offset-black/40 scale-110'
                          : 'ring-1 ring-white/50 hover:scale-110'
                      }`}
                      style={{ backgroundColor: sh.hex }}
                    />
                  );
                })}
              </div>
            )}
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

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDetails(finish.id);
              }}
              className="h-9 px-3 rounded-lg bg-royale-surface hover:bg-royale-accent text-ivory text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-ivory/65" />
            </button>
          </div>

          {/* Secondary Micro-Action Pair */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                onToggleFavorite({
                  hex: activeHex,
                  shadeCode: activeShade?.shadeCode || finish.id,
                  name: activeShade ? `${finish.name} — ${activeShade.shadeName}` : finish.name,
                  family: finish.textureGroup,
                })
              }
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

/**
 * Compact Texture + Shade Mini-Frame Modal (View A):
 * Opens when clicking any applicable shade or top-coat colour tile on a finish detail page.
 */
function TextureShadeMiniFrame({
  finish,
  selection,
  isFavorite,
  onToggleFavorite,
  onClose,
}: {
  finish: FinishMaterial;
  selection: TextureShadeSelection;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onClose: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const cardFileRef = useRef<File | null>(null);

  const visUrl = `/visualizer?finish=${encodeURIComponent(finish.id)}&color=${selection.hex.replace(
    '#',
    ''
  )}${selection.shadeCode ? `&shade=${encodeURIComponent(selection.shadeCode)}` : ''}`;
  const secondaryUrl =
    selection.colorUrl ||
    (finish.hasStorePage !== false ? `/p/${finish.productSlug}` : '/colours');
  const secondaryLabel = selection.colorUrl
    ? 'View Colour'
    : finish.hasStorePage !== false
    ? 'Product Details'
    : 'Browse Colours';

  const sharePath = selection.colorUrl || `/textures/${finish.productSlug}`;
  const shareUrl = `https://www.rainbowpaint.in${sharePath}`;
  const shareTitle = `${finish.name} — ${selection.name} (${selection.shadeCode})`;
  const shareText = `${finish.name} in ${selection.name} (${selection.shadeCode}) by ${finish.brand} — explore on Rainbow Paints`;
  const fileName = `${finish.id}-${selection.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;

  useEffect(() => {
    setImgFailed(false);
  }, [selection]);

  useEffect(() => {
    let active = true;
    cardFileRef.current = null;
    buildTextureShareCardBlob({
      brand: selection.brand || finish.brand,
      brandLine: finish.brandLine,
      finishName: finish.name,
      shadeName: selection.name,
      shadeCode: selection.shadeCode,
      hex: selection.hex,
      imageUrl: selection.previewImage,
      tintWithHex: selection.tintWithHex,
    })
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
  }, [finish.brand, finish.brandLine, finish.name, selection, fileName]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleShareCardPress = () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      const file = cardFileRef.current;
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

    void copyTextFallback(shareUrl).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="texture-shade-mini-title"
      className="fixed inset-0 z-50 bg-ivory/40 backdrop-blur-[3px] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-[368px] rounded-t-3xl sm:rounded-2xl bg-white shadow-[0_28px_70px_-15px_rgba(26,54,93,0.34)] overflow-hidden ring-1 ring-royale-accent animate-in zoom-in-95 slide-in-from-bottom-4 sm:slide-in-from-bottom-0 duration-200"
      >
        {/* Full-Bleed Texture + Shade Preview */}
        <div
          className="relative h-48 sm:h-52 p-5 flex flex-col justify-between overflow-hidden"
          style={{ backgroundColor: selection.hex }}
        >
          {selection.previewImage && !imgFailed ? (
            <img
              src={selection.previewImage}
              alt={`${finish.name} in ${selection.name}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`absolute inset-0 w-full h-full object-cover ${
                selection.tintWithHex
                  ? 'grayscale contrast-125 brightness-110 mix-blend-multiply opacity-75'
                  : ''
              }`}
            />
          ) : (
            <div
              className="absolute inset-0 opacity-40"
              style={{ backgroundImage: finish.swatchGradient }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/28" />

          {/* Top Bar: Finish Name + Close */}
          <div className="relative z-10 flex items-start justify-between gap-3">
            <span className="text-[10px] font-medium uppercase tracking-[0.12em] leading-snug text-white/85 truncate">
              {selection.brand} · {finish.name}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close shade preview"
              className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-colors shrink-0 bg-white/[0.18] hover:bg-white/[0.3] text-white backdrop-blur-xs"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Shade Identity Inside Preview */}
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className="w-4 h-4 rounded-full border-2 border-white shadow-xs shrink-0"
                style={{ backgroundColor: selection.hex }}
              />
              {selection.subNote && (
                <span className="text-[10px] text-white/80 truncate">{selection.subNote}</span>
              )}
            </div>
            <h2
              id="texture-shade-mini-title"
              className="text-xl sm:text-2xl font-serif font-medium leading-tight tracking-[-0.01em] text-white"
            >
              {selection.name}
            </h2>
            <p className="mt-1 text-[11px] font-mono tabular-nums tracking-wide text-white/85">
              {selection.shadeCode} <span aria-hidden="true">·</span> {selection.hex.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Compact Action Bar */}
        <div className="p-4 bg-white space-y-2.5">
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
              to={secondaryUrl}
              onClick={onClose}
              className="h-9 px-3 rounded-lg bg-royale-surface hover:bg-royale-accent text-ivory text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>{secondaryLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-ivory/65" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onToggleFavorite}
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

/**
 * Balanced Fixed-12 Colour Family Grid (Zero Scrolling, Counts Below)
 * Used on View A for top-coatable & effect-over-base finishes.
 */
function ColourFamilyGrid({
  selectedFamily,
  totalCount,
  fallbackTotalLabel,
  familyCounts,
  loading,
  onSelect,
}: {
  selectedFamily: string;
  totalCount: number;
  fallbackTotalLabel: string;
  familyCounts: Record<string, number>;
  loading: boolean;
  onSelect: (slug: string) => void;
}) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5 sm:gap-2">
      <button
        type="button"
        onClick={() => onSelect('all')}
        className={`py-2 px-1.5 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
          selectedFamily === 'all'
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
            selectedFamily === 'all' ? 'text-white/75' : 'text-ivory/45'
          }`}
        >
          {totalCount > 0 ? totalCount.toLocaleString() : fallbackTotalLabel}
        </span>
      </button>

      {COLOR_FAMILY_META.map((fam) => {
        const isActive = selectedFamily === fam.slug;
        const count = familyCounts[fam.slug] || 0;
        const isEmpty = !loading && totalCount > 0 && count === 0;
        return (
          <button
            key={fam.slug}
            type="button"
            disabled={isEmpty}
            onClick={() => onSelect(fam.slug)}
            className={`py-2 px-1.5 rounded-xl flex flex-col items-center justify-center text-center transition-all ${
              isEmpty
                ? 'bg-white/50 text-ivory/35 border border-royale-accent/60 cursor-not-allowed'
                : isActive
                ? 'bg-ivory text-white shadow-[0_6px_16px_-8px_rgba(26,54,93,0.45)] cursor-pointer'
                : 'bg-white text-ivory/80 border border-royale-accent hover:border-gold/60 hover:text-ivory cursor-pointer'
            }`}
          >
            <span
              className={`w-3 h-3 rounded-full shrink-0 ring-1 ring-black/15 mb-1.5 ${
                isEmpty ? 'opacity-40' : ''
              }`}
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
              {totalCount > 0 ? count.toLocaleString() : '—'}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function TexturesPage() {
  const { textureSlug } = useParams<{ textureSlug?: string }>();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryFinishParam = searchParams.get('finish');

  const urlCategoryMeta = useMemo(
    () =>
      textureSlug
        ? TEXTURE_CATEGORY_META.find((c) => c.slug === textureSlug) || null
        : null,
    [textureSlug]
  );

  const urlFinishMeta = useMemo(
    () =>
      !urlCategoryMeta && textureSlug
        ? findTextureMetaBySlugOrId(textureSlug) || null
        : findTextureMetaBySlugOrId(queryFinishParam) || null,
    [urlCategoryMeta, textureSlug, queryFinishParam]
  );

  const activeFinishId = urlFinishMeta?.id || queryFinishParam || null;
  const category: 'all' | FinishMaterial['category'] = urlCategoryMeta?.id || 'all';
  const [brandFilter, setBrandFilter] = useState<'all' | TextureBrand>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shadeSearch, setShadeSearch] = useState('');
  const [selectedFamily, setSelectedFamily] = useState<string>('all');
  const [brandShades, setBrandShades] = useState<Shade[]>([]);
  const [loadingBrandShades, setLoadingBrandShades] = useState(false);
  const [visibleCount, setVisibleCount] = useState(SHADE_BATCH_SIZE);

  // Interactive preview & modal states
  const [heroShadeIdx, setHeroShadeIdx] = useState(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [copiedHeroShare, setCopiedHeroShare] = useState(false);
  const [copiedHeroHex, setCopiedHeroHex] = useState(false);
  const [miniFrameFinish, setMiniFrameFinish] = useState<FinishMaterial | null>(null);
  const [miniFrameShade, setMiniFrameShade] = useState<TextureShadeSelection | null>(null);

  const heroCardFileRef = useRef<File | null>(null);
  const prevFinishIdRef = useRef<string | null>(activeFinishId);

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

  const handleToggleFavorite = (params: {
    hex: string;
    shadeCode: string;
    name: string;
    family: string;
  }) => {
    const wishId = getWishlistShadeId(params.hex);
    const userId = user?.uid ?? null;
    if (favoriteShadeIds.has(wishId)) {
      void removeWishlistItem(wishId, userId);
    } else {
      void addWishlistItem(
        {
          type: 'shade',
          shadeCode: params.shadeCode,
          name: params.name,
          hex: params.hex,
          family: params.family || 'Textures',
        },
        userId
      );
    }
  };

  const selectedFinish = useMemo(
    () => (activeFinishId ? FINISH_CATALOG.find((f) => f.id === activeFinishId) || null : null),
    [activeFinishId]
  );

  const activeFinishEntry = selectedFinish
    ? SCRAPED_TEXTURE_CATALOG[selectedFinish.id]
    : undefined;

  // Scroll to top ONLY when navigating into or out of a specific finish detail view
  useEffect(() => {
    if (prevFinishIdRef.current !== activeFinishId) {
      prevFinishIdRef.current = activeFinishId;
      setShadeSearch('');
      setSelectedFamily('all');
      setVisibleCount(SHADE_BATCH_SIZE);
      setHeroShadeIdx(0);
      setHeroImgFailed(false);
      setMiniFrameShade(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeFinishId]);

  // Load full brand shades for topcoat_any_color or supportsAllBrandShades finishes
  useEffect(() => {
    let cancelled = false;
    if (!selectedFinish?.supportsAllBrandShades) {
      setBrandShades([]);
      setLoadingBrandShades(false);
      return;
    }

    const cached = shadeService.getCachedBrandShades(selectedFinish.brand);
    if (cached) {
      setBrandShades(cached);
      setLoadingBrandShades(false);
      return;
    }

    setLoadingBrandShades(true);
    shadeService
      .getShades({ brand: selectedFinish.brand, limit: 4000 })
      .then((res) => {
        if (!cancelled) {
          setBrandShades(res.shades);
          setLoadingBrandShades(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setBrandShades([]);
          setLoadingBrandShades(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedFinish]);

  // Pre-build View A Hero 1200x630 PNG card for native Web Share
  const heroShades = activeFinishEntry?.applicableShades || [];
  const activeHeroShade = heroShades[heroShadeIdx] || heroShades[0];
  const heroPreviewImg =
    activeHeroShade?.previewImage ||
    activeFinishEntry?.primaryPreviewImage ||
    selectedFinish?.previewImage ||
    '';
  const heroActiveHex = activeHeroShade?.hex || '#D8CFC2';
  const heroActiveCode = activeHeroShade?.shadeCode || selectedFinish?.sheenLabel || '';

  useEffect(() => {
    if (!selectedFinish) {
      heroCardFileRef.current = null;
      return;
    }
    let active = true;
    heroCardFileRef.current = null;
    const fileName = `${selectedFinish.id.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-card.png`;
    buildTextureShareCardBlob({
      brand: selectedFinish.brand,
      brandLine: selectedFinish.brandLine,
      finishName: selectedFinish.name,
      shadeName: activeHeroShade?.shadeName,
      shadeCode: heroActiveCode,
      hex: heroActiveHex,
      imageUrl: heroPreviewImg || undefined,
    })
      .then((blob) => {
        if (!active || !blob) return;
        if (typeof File !== 'undefined') {
          heroCardFileRef.current = new File([blob], fileName, { type: 'image/png' });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [
    selectedFinish,
    activeHeroShade?.shadeName,
    heroActiveCode,
    heroActiveHex,
    heroPreviewImg,
  ]);

  // Exact finish counts per brand (always reactive, zero scroll needed)
  const brandFinishCounts = useMemo(() => {
    const counts: Record<string, number> = { all: FINISH_CATALOG.length };
    for (const f of FINISH_CATALOG) {
      counts[f.brand] = (counts[f.brand] || 0) + 1;
    }
    return counts;
  }, []);

  // Exact finish counts per category for the active brand
  const categoryFinishCounts = useMemo(() => {
    const pool =
      brandFilter === 'all'
        ? FINISH_CATALOG
        : FINISH_CATALOG.filter((f) => f.brand === brandFilter);
    const counts: Record<string, number> = { all: pool.length };
    for (const f of pool) {
      counts[f.category] = (counts[f.category] || 0) + 1;
    }
    return counts;
  }, [brandFilter]);

  const trimmedQuery = searchQuery.trim();
  const isUniversalSearch = trimmedQuery.length > 0;

  // Universal search ignores brand & category filters; browsing filters by active brand & category
  const visibleFinishes = useMemo(() => {
    const q = trimmedQuery.toLowerCase();
    if (q) {
      const exactMatches: FinishMaterial[] = [];
      const otherMatches: FinishMaterial[] = [];

      for (const f of FINISH_CATALOG) {
        const nameLower = f.name.toLowerCase();
        const inMeta =
          nameLower.includes(q) ||
          f.brand.toLowerCase().includes(q) ||
          f.brandLine.toLowerCase().includes(q) ||
          f.textureGroup.toLowerCase().includes(q) ||
          f.topCoatInfo.toLowerCase().includes(q) ||
          f.desc.toLowerCase().includes(q);
        const shades = SCRAPED_TEXTURE_CATALOG[f.id]?.applicableShades || [];
        const inShades = shades.some(
          (s) =>
            s.shadeName.toLowerCase().includes(q) ||
            s.shadeCode.toLowerCase().includes(q) ||
            s.variantName.toLowerCase().includes(q)
        );
        if (inMeta || inShades) {
          if (nameLower.startsWith(q)) exactMatches.push(f);
          else otherMatches.push(f);
        }
      }
      return [...exactMatches, ...otherMatches];
    }

    return FINISH_CATALOG.filter((f) => {
      if (brandFilter !== 'all' && f.brand !== brandFilter) return false;
      if (category !== 'all' && f.category !== category) return false;
      return true;
    });
  }, [category, brandFilter, trimmedQuery]);

  const groupedSections = useMemo(() => {
    return GROUP_ORDER.map((groupName) => ({
      groupName,
      items: visibleFinishes.filter((f) => f.textureGroup === groupName),
    })).filter((g) => g.items.length > 0);
  }, [visibleFinishes]);

  // Exact per-family shade counts for View A brand shades
  const brandFamilyCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of brandShades) {
      const fam = normalizeFamilySlug(s.family || 'neutrals');
      counts[fam] = (counts[fam] || 0) + 1;
    }
    return counts;
  }, [brandShades]);

  const trimmedShadeSearch = shadeSearch.trim();
  const isUniversalShadeSearch = trimmedShadeSearch.length > 0;

  const filteredApplicableShades = useMemo(() => {
    const all = activeFinishEntry?.applicableShades || [];
    const q = trimmedShadeSearch.toLowerCase();
    if (!q) return all;
    return all.filter(
      (s) =>
        s.shadeName.toLowerCase().includes(q) ||
        s.shadeCode.toLowerCase().includes(q) ||
        s.variantName.toLowerCase().includes(q) ||
        (s.coatSummary || '').toLowerCase().includes(q)
    );
  }, [activeFinishEntry, trimmedShadeSearch]);

  // Universal shade search across ALL families of the finish's brand when typing
  const filteredBrandShades = useMemo(() => {
    const q = trimmedShadeSearch.toLowerCase();
    const wantedFam = normalizeFamilySlug(selectedFamily);
    return brandShades.filter((s) => {
      if (!q && wantedFam !== 'all' && normalizeFamilySlug(s.family) !== wantedFam) {
        return false;
      }
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.shadeCode.toLowerCase().includes(q) ||
        s.brand.toLowerCase().includes(q)
      );
    });
  }, [brandShades, selectedFamily, trimmedShadeSearch]);

  // =========================================================================
  // VIEW A: PER-FINISH ARCHITECTURAL HERO & APPLICABLE COLOURS (?finish=...)
  // =========================================================================
  if (selectedFinish) {
    const isTopCoatAny = selectedFinish.coatingMode === 'topcoat_any_color';
    const isEffectOverAnyBase =
      selectedFinish.coatingMode === 'basecoat_plus_effect' &&
      Boolean(selectedFinish.supportsAllBrandShades);

    const shortBrandLine = selectedFinish.brandLine
      .replace(`${selectedFinish.brand} `, '')
      .trim();

    const heroIsFavorite = favoriteShadeIds.has(getWishlistShadeId(heroActiveHex));
    const heroVisualizerUrl = `/visualizer?finish=${encodeURIComponent(
      selectedFinish.id
    )}&color=${heroActiveHex.replace('#', '')}${
      activeHeroShade?.shadeCode
        ? `&shade=${encodeURIComponent(activeHeroShade.shadeCode)}`
        : ''
    }`;

    const handleShareHeroFinish = () => {
      const shareUrl = `https://www.rainbowpaint.in/textures/${selectedFinish.productSlug}`;
      const shareTitle = `${selectedFinish.name}${
        activeHeroShade ? ` — ${activeHeroShade.shadeName}` : ''
      } (${selectedFinish.brand})`;
      const shareText = `Explore ${selectedFinish.name} by ${selectedFinish.brand} on Rainbow Paints`;

      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        const file = heroCardFileRef.current;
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

      void copyTextFallback(shareUrl).then(() => {
        setCopiedHeroShare(true);
        window.setTimeout(() => setCopiedHeroShare(false), 1800);
      });
    };

    const handleCopyHeroHex = () => {
      void copyTextFallback(heroActiveHex.toUpperCase()).then(() => {
        setCopiedHeroHex(true);
        window.setTimeout(() => setCopiedHeroHex(false), 1600);
      });
    };

    const curatedHeading =
      selectedFinish.coatingMode === 'ready_stone_clear_coat'
        ? `Fixed Stone & Clear-Coat Shades (${filteredApplicableShades.length})`
        : selectedFinish.coatingMode === 'basecoat_plus_effect'
        ? `Signature Effect Pairings (${filteredApplicableShades.length})`
        : `Curated Tintable Shades (${filteredApplicableShades.length})`;

    const curatedSubtext =
      selectedFinish.coatingMode === 'ready_stone_clear_coat'
        ? 'Manufactured in fixed natural mineral or oxide shades — cannot be over-painted with solid wall emulsion.'
        : 'Select any shade tile below to preview in visualizer, save to favorites, or share.';

    const topcoatProductName =
      selectedFinish.brand === 'Asian Paints'
        ? 'Apex Ultima / Exterior Emulsion'
        : 'WeatherCoat Exterior Emulsion';

    const availableShadesSpec = isTopCoatAny
      ? `All ${getBrandFullShadeCountLabel(selectedFinish.brand)} ${selectedFinish.brand} shades`
      : isEffectOverAnyBase
      ? `${heroShades.length} curated + all ${selectedFinish.brand} base shades`
      : `${heroShades.length} curated ${heroShades.length === 1 ? 'shade' : 'shades'}`;

    const activeFamilyMeta = COLOR_FAMILY_META.find((f) => f.slug === selectedFamily) || null;
    const finishSeoMeta =
      findTextureMetaBySlugOrId(selectedFinish.id) ||
      TEXTURE_FINISH_SEO_LIST.find((f) => f.id === selectedFinish.id) ||
      TEXTURE_FINISH_SEO_LIST[0];
    const finishSeo = getTextureFinishSeoData(finishSeoMeta);

    return (
      <div className="pt-20 sm:pt-24 pb-24 bg-royale-bg min-h-screen text-ivory">
        <SEO
          title={finishSeo.title}
          description={finishSeo.description}
          keywords={finishSeo.keywords}
          url={finishSeo.canonical}
          image={heroPreviewImg || finishSeo.image}
          schema={finishSeo.schemas}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Whisper-Quiet Single-Line Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-ivory/55 mb-4 h-5 overflow-hidden whitespace-nowrap"
          >
            <Link to="/" className="hover:text-ivory transition-colors shrink-0">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
            <Link to="/textures" className="hover:text-ivory transition-colors shrink-0">
              Textures &amp; Metallic
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
            <Link
              to={`/textures/${finishSeo.catMeta.slug}`}
              className="hover:text-ivory transition-colors shrink-0 hidden sm:inline"
            >
              {finishSeo.catMeta.label}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50 hidden sm:inline" />
            <span className="font-medium text-ivory truncate">{selectedFinish.name}</span>
          </nav>

          {/* Back to Catalogue */}
          <button
            type="button"
            onClick={() => navigate('/textures')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ivory/65 hover:text-ivory mb-6 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Textures &amp; Finishes</span>
          </button>

          {/* Main 12-Col Editorial Hero Split matching ColorDetailsPage */}
          <div className="grid md:grid-cols-12 gap-7 lg:gap-10 items-stretch pb-12 border-b border-royale-accent">
            {/* Left 6 Cols: Full-Bleed Architectural Finish Preview Card */}
            <div className="md:col-span-6 lg:col-span-6 flex">
              <div className="w-full min-h-[340px] sm:min-h-[420px] md:min-h-full rounded-3xl relative overflow-hidden ring-1 ring-inset ring-black/[0.08] shadow-[0_24px_60px_-24px_rgba(26,54,93,0.22)] p-6 sm:p-8 flex flex-col justify-between bg-royale-surface">
                {/* Edge-to-Edge Texture Photo */}
                {heroPreviewImg && !heroImgFailed ? (
                  <img
                    src={heroPreviewImg}
                    alt={`${selectedFinish.name}${
                      activeHeroShade ? ` in ${activeHeroShade.shadeName}` : ''
                    } wall finish`}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundColor: heroActiveHex,
                      backgroundImage: selectedFinish.swatchGradient,
                    }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/86 via-black/28 to-black/38" />

                {/* Top Bar Inside Finish Preview: Brand/Line + Quick Favorite & Share */}
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-white/85 block truncate">
                      {selectedFinish.brand}
                    </span>
                    <span className="text-[11px] text-white/70 mt-0.5 block truncate">
                      {shortBrandLine || selectedFinish.textureGroup}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        handleToggleFavorite({
                          hex: heroActiveHex,
                          shadeCode: activeHeroShade?.shadeCode || selectedFinish.id,
                          name: activeHeroShade
                            ? `${selectedFinish.name} — ${activeHeroShade.shadeName}`
                            : selectedFinish.name,
                          family: selectedFinish.textureGroup,
                        })
                      }
                      aria-label={heroIsFavorite ? 'Remove from favorites' : 'Add to favorites'}
                      title={heroIsFavorite ? 'Saved in Favorites' : 'Add to Favorites'}
                      className="h-9 w-9 rounded-full backdrop-blur-xs bg-white/[0.16] hover:bg-white/[0.28] text-white flex items-center justify-center cursor-pointer transition-all"
                    >
                      <Heart
                        className={`w-4 h-4 transition-transform ${
                          heroIsFavorite ? 'fill-white text-white scale-105' : ''
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={handleShareHeroFinish}
                      aria-label="Share finish card"
                      title="Share finish"
                      className="h-9 px-3.5 rounded-full backdrop-blur-xs bg-white/[0.16] hover:bg-white/[0.28] text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-all whitespace-nowrap"
                    >
                      {copiedHeroShare ? (
                        <>
                          <Check className="w-3.5 h-3.5 shrink-0" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Share</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Bottom Typography, Sample Switcher & Hairline Spec Strip Inside Preview */}
                <div className="relative z-10 mt-14 sm:mt-16">
                  <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-medium tracking-[-0.02em] leading-[1.08] text-white">
                    {selectedFinish.name}
                  </h1>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm sm:text-base text-white/85">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/85 shrink-0"
                      style={{ backgroundColor: heroActiveHex }}
                    />
                    <span className="font-medium truncate">
                      {activeHeroShade ? activeHeroShade.shadeName : selectedFinish.textureGroup}
                    </span>
                    {activeHeroShade?.shadeCode && (
                      <span className="font-mono tabular-nums text-white/75 text-xs sm:text-sm">
                        · {activeHeroShade.shadeCode}
                      </span>
                    )}
                  </div>

                  {/* Interactive Sample Shade Switcher Inside Hero Preview */}
                  {heroShades.length > 1 && (
                    <div
                      className="mt-3.5 flex items-center gap-2"
                      role="group"
                      aria-label={`Switch preview shade for ${selectedFinish.name}`}
                    >
                      {heroShades.slice(0, 7).map((sh, idx) => {
                        const active = idx === heroShadeIdx;
                        return (
                          <button
                            key={sh.id}
                            type="button"
                            title={`${sh.shadeName}${sh.shadeCode ? ` (${sh.shadeCode})` : ''}`}
                            aria-label={`Preview ${selectedFinish.name} in ${sh.shadeName}`}
                            onClick={() => {
                              setHeroImgFailed(false);
                              setHeroShadeIdx(idx);
                            }}
                            className={`w-5 h-5 rounded-full cursor-pointer transition-transform ${
                              active
                                ? 'ring-2 ring-white ring-offset-2 ring-offset-black/40 scale-110'
                                : 'ring-1 ring-white/55 hover:scale-110'
                            }`}
                            style={{ backgroundColor: sh.hex }}
                          />
                        );
                      })}
                    </div>
                  )}

                  {/* Hairline Spec Strip Inside the Preview */}
                  <div className="mt-5 pt-4 border-t border-white/20 grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={handleCopyHeroHex}
                      className="text-left group cursor-pointer focus:outline-none"
                      title="Click to copy HEX code"
                    >
                      <span className="text-[10px] uppercase tracking-[0.12em] text-white/70 flex items-center gap-1">
                        <span>HEX</span>
                        {copiedHeroHex ? (
                          <Check className="w-2.5 h-2.5" />
                        ) : (
                          <Copy className="w-2.5 h-2.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                        )}
                      </span>
                      <span className="mt-0.5 text-xs sm:text-[13px] font-mono font-medium tabular-nums text-white block">
                        {copiedHeroHex ? 'Copied' : heroActiveHex.toUpperCase()}
                      </span>
                    </button>

                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-[0.12em] text-white/70 block">
                        Code
                      </span>
                      <span className="mt-0.5 text-xs sm:text-[13px] font-mono font-medium tabular-nums text-white block truncate">
                        {activeHeroShade?.shadeCode || '—'}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-[0.12em] text-white/70 block">
                        Sheen
                      </span>
                      <span className="mt-0.5 text-xs sm:text-[13px] font-medium text-white block truncate">
                        {selectedFinish.sheenLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 6 Cols: Editorial Specifications Card & Clean Modern Action Controls */}
            <div className="md:col-span-6 lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="bg-white border border-royale-accent rounded-3xl p-6 sm:p-7 shadow-[0_8px_30px_-18px_rgba(26,54,93,0.12)]">
                <p className="text-ivory/75 text-sm leading-relaxed mb-3">
                  {selectedFinish.desc}
                </p>
                <p className="text-ivory/65 text-xs leading-relaxed mb-6">
                  {selectedFinish.topCoatInfo}
                </p>

                <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory/50 pb-3 border-b border-royale-accent mb-4">
                  Finish Specifications
                </h2>

                <dl className="divide-y divide-royale-accent/70 text-sm">
                  <div className="py-2.5 flex justify-between items-center gap-4">
                    <dt className="text-ivory/60">Brand</dt>
                    <dd className="font-medium text-ivory text-right">{selectedFinish.brand}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center gap-4">
                    <dt className="text-ivory/60">Collection</dt>
                    <dd className="font-medium text-ivory text-right">
                      {shortBrandLine || selectedFinish.brandLine}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center gap-4">
                    <dt className="text-ivory/60">Texture Style</dt>
                    <dd className="font-medium text-ivory text-right">
                      {selectedFinish.textureGroup}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center gap-4">
                    <dt className="text-ivory/60">Coating System</dt>
                    <dd className="font-medium text-ivory text-right max-w-[62%]">
                      {getCoatingSummaryLabel(selectedFinish)}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between items-center gap-4">
                    <dt className="text-ivory/60">Available Shades</dt>
                    <dd className="font-medium text-ivory text-right tabular-nums">
                      {availableShadesSpec}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Clean, Modern Action Controls matching ColorDetailsPage */}
              <div className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Link
                    to={heroVisualizerUrl}
                    className="h-11 px-4 rounded-xl bg-ivory hover:bg-[#122645] text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-2 shadow-[0_8px_20px_-10px_rgba(26,54,93,0.45)] transition-colors whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4 shrink-0" />
                    <span>Preview in Visualizer</span>
                  </Link>

                  {selectedFinish.hasStorePage !== false ? (
                    <Link
                      to={`/p/${selectedFinish.productSlug}`}
                      className="h-11 px-4 rounded-xl bg-royale-surface hover:bg-royale-accent text-ivory text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <Store className="w-4 h-4 shrink-0 text-ivory" />
                      <span>Product Details</span>
                    </Link>
                  ) : (
                    <Link
                      to="/colours"
                      className="h-11 px-4 rounded-xl bg-royale-surface hover:bg-royale-accent text-ivory text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <Palette className="w-4 h-4 shrink-0 text-ivory" />
                      <span>Browse Paint Colours</span>
                    </Link>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={handleShareHeroFinish}
                    className={`h-9 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ${
                      copiedHeroShare
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-white border-royale-accent text-ivory/80 hover:border-gold/60 hover:text-ivory'
                    }`}
                  >
                    {copiedHeroShare ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Share</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleToggleFavorite({
                        hex: heroActiveHex,
                        shadeCode: activeHeroShade?.shadeCode || selectedFinish.id,
                        name: activeHeroShade
                          ? `${selectedFinish.name} — ${activeHeroShade.shadeName}`
                          : selectedFinish.name,
                        family: selectedFinish.textureGroup,
                      })
                    }
                    className={`h-9 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ${
                      heroIsFavorite
                        ? 'bg-rose-50/80 border-rose-200 text-rose-700 hover:bg-rose-50'
                        : 'bg-white border-royale-accent text-ivory/80 hover:border-gold/60 hover:text-ivory'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 shrink-0 ${
                        heroIsFavorite ? 'fill-rose-500 text-rose-500' : 'text-ivory/55'
                      }`}
                    />
                    <span>{heroIsFavorite ? 'Saved' : 'Favorite'}</span>
                  </button>

                  <Link
                    to="/colours"
                    className="h-9 px-3 rounded-xl border border-royale-accent bg-white hover:border-gold/60 text-ivory/80 hover:text-ivory text-xs font-medium flex items-center justify-center gap-1.5 transition-all whitespace-nowrap"
                  >
                    <Palette className="w-3.5 h-3.5 shrink-0 text-gold" />
                    <span>Colours</span>
                  </Link>
                </div>

                <div className="pt-2 flex items-start gap-2.5 text-xs text-ivory/65 leading-relaxed">
                  <CheckCircle2 className="text-gold shrink-0 mt-0.5" size={15} />
                  <span>
                    Genuine {selectedFinish.brand} finish available with custom tinting at{' '}
                    <strong className="font-medium text-ivory">Rainbow Paints, Coimbatore</strong>.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Search Applicable Colours */}
          <div className="py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-ivory">
                {isTopCoatAny
                  ? `All ${selectedFinish.brand} Top Coat Colours`
                  : curatedHeading}
              </h2>
              <p className="text-xs sm:text-sm text-ivory/65 mt-0.5">
                {isTopCoatAny
                  ? `Apply ${selectedFinish.name} as your textured base, then paint over with 2 coats of ${topcoatProductName} in any shade below.`
                  : curatedSubtext}
              </p>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-ivory/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={shadeSearch}
                onChange={(e) => {
                  setShadeSearch(e.target.value);
                  setVisibleCount(SHADE_BATCH_SIZE);
                }}
                placeholder="Search any shade name or code..."
                className="w-full min-h-[44px] pl-10 pr-9 rounded-full bg-white border border-royale-accent text-sm text-ivory placeholder:text-ivory/40 shadow-[0_2px_10px_-4px_rgba(26,54,93,0.06)] focus:outline-none focus:border-ivory/50 transition-all"
              />
              {shadeSearch && (
                <button
                  type="button"
                  onClick={() => {
                    setShadeSearch('');
                    setVisibleCount(SHADE_BATCH_SIZE);
                  }}
                  aria-label="Clear shade search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ivory/45 hover:text-ivory cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* 1) TOP-COATABLE TEXTURES: Balanced Fixed-12 Family Grid + 5-Per-Row Tiles */}
          {isTopCoatAny && (
            <div className="space-y-6">
              {isUniversalShadeSearch ? (
                <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-royale-accent">
                  <div className="text-xs sm:text-sm text-ivory/70 tabular-nums">
                    <span className="font-semibold text-ivory">
                      {filteredBrandShades.length.toLocaleString()}
                    </span>{' '}
                    {filteredBrandShades.length === 1 ? 'shade' : 'shades'} matching{' '}
                    <span className="font-medium text-ivory">“{trimmedShadeSearch}”</span> across
                    all {selectedFinish.brand} families
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShadeSearch('');
                      setVisibleCount(SHADE_BATCH_SIZE);
                    }}
                    className="text-xs font-medium text-ivory hover:text-gold hover:underline cursor-pointer whitespace-nowrap transition-colors"
                  >
                    Back to {activeFamilyMeta ? activeFamilyMeta.label : 'All Colours'}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <ColourFamilyGrid
                    selectedFamily={selectedFamily}
                    totalCount={brandShades.length}
                    fallbackTotalLabel={getBrandFullShadeCountLabel(selectedFinish.brand)}
                    familyCounts={brandFamilyCounts}
                    loading={loadingBrandShades}
                    onSelect={(slug) => {
                      setSelectedFamily(slug);
                      setVisibleCount(SHADE_BATCH_SIZE);
                    }}
                  />
                  <div className="flex items-center justify-between text-xs text-ivory/55 tabular-nums h-4">
                    <span>
                      <span className="font-semibold text-ivory">
                        {filteredBrandShades.length.toLocaleString()}
                      </span>{' '}
                      shades
                    </span>
                    <span>{activeFamilyMeta ? activeFamilyMeta.label : 'All colour families'}</span>
                  </div>
                </div>
              )}

              <div className="min-h-[45vh]">
                {loadingBrandShades ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 lg:gap-3.5">
                    {Array.from({ length: 15 }).map((_, i) => (
                      <div
                        key={i}
                        className="aspect-[1/1] sm:aspect-[11/10] rounded-xl sm:rounded-2xl bg-royale-accent/80 animate-pulse"
                      />
                    ))}
                  </div>
                ) : filteredBrandShades.length === 0 ? (
                  <div className="py-16 text-center border-t border-royale-accent">
                    <p className="text-sm font-medium text-ivory">
                      No matching colours found in {selectedFinish.brand}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setShadeSearch('');
                        setSelectedFamily('all');
                        setVisibleCount(SHADE_BATCH_SIZE);
                      }}
                      className="mt-4 min-h-[42px] px-5 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs font-medium cursor-pointer transition-colors"
                    >
                      Show All {brandShades.length.toLocaleString()} Colours
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 lg:gap-3.5">
                      {filteredBrandShades.slice(0, visibleCount).map((sh) => (
                        <BrandTopcoatShadeTile
                          key={sh.id}
                          finish={selectedFinish}
                          shade={sh}
                          textureHeroImage={heroPreviewImg}
                          isFavorite={favoriteShadeIds.has(getWishlistShadeId(sh.hex))}
                          onSelect={setMiniFrameShade}
                        />
                      ))}
                    </div>

                    {visibleCount < filteredBrandShades.length && (
                      <div className="mt-10 flex flex-col items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setVisibleCount((c) => c + SHADE_BATCH_SIZE)}
                          className="min-h-[46px] px-8 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs sm:text-sm font-medium cursor-pointer shadow-[0_8px_22px_-10px_rgba(26,54,93,0.45)] transition-colors tabular-nums"
                        >
                          Load More Colours (
                          {(filteredBrandShades.length - visibleCount).toLocaleString()} remaining)
                        </button>
                        <span className="text-[11px] text-ivory/50 tabular-nums">
                          Showing {Math.min(visibleCount, filteredBrandShades.length).toLocaleString()}{' '}
                          of {filteredBrandShades.length.toLocaleString()} shades
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* 2) CURATED SHADES + OPTIONAL EFFECT-OVER-ANY-BASE SECTION */}
          {!isTopCoatAny && (
            <>
              <div className="min-h-[30vh]">
                {filteredApplicableShades.length === 0 && !isEffectOverAnyBase ? (
                  <div className="py-16 text-center border-t border-royale-accent">
                    <p className="text-sm font-medium text-ivory">
                      No matching colours found in {selectedFinish.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShadeSearch('')}
                      className="mt-4 min-h-[42px] px-5 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs font-medium cursor-pointer transition-colors"
                    >
                      Show All {activeFinishEntry?.applicableShades.length || 0} Colours
                    </button>
                  </div>
                ) : (
                  filteredApplicableShades.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 lg:gap-3.5">
                      {filteredApplicableShades.map((sh) => (
                        <ApplicableShadeTile
                          key={sh.id}
                          finish={selectedFinish}
                          shade={sh}
                          isFavorite={favoriteShadeIds.has(getWishlistShadeId(sh.hex))}
                          onSelect={setMiniFrameShade}
                        />
                      ))}
                    </div>
                  )
                )}
              </div>

              {/* Effect Glazes over ANY Base Emulsion Shade */}
              {isEffectOverAnyBase && (
                <section className="mt-14 pt-10 border-t border-royale-accent space-y-6">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-serif font-medium text-ivory">
                      All Compatible Base Coat Colours
                    </h2>
                    <p className="text-xs sm:text-sm text-ivory/65 mt-0.5">
                      {selectedFinish.name} can also be applied over any {selectedFinish.brand}{' '}
                      emulsion base colour below.
                    </p>
                  </div>

                  {isUniversalShadeSearch ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-royale-accent">
                      <div className="text-xs sm:text-sm text-ivory/70 tabular-nums">
                        <span className="font-semibold text-ivory">
                          {filteredBrandShades.length.toLocaleString()}
                        </span>{' '}
                        base colours matching{' '}
                        <span className="font-medium text-ivory">“{trimmedShadeSearch}”</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setShadeSearch('');
                          setVisibleCount(SHADE_BATCH_SIZE);
                        }}
                        className="text-xs font-medium text-ivory hover:text-gold hover:underline cursor-pointer whitespace-nowrap transition-colors"
                      >
                        Clear Search
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <ColourFamilyGrid
                        selectedFamily={selectedFamily}
                        totalCount={brandShades.length}
                        fallbackTotalLabel={getBrandFullShadeCountLabel(selectedFinish.brand)}
                        familyCounts={brandFamilyCounts}
                        loading={loadingBrandShades}
                        onSelect={(slug) => {
                          setSelectedFamily(slug);
                          setVisibleCount(SHADE_BATCH_SIZE);
                        }}
                      />
                      <div className="flex items-center justify-between text-xs text-ivory/55 tabular-nums h-4">
                        <span>
                          <span className="font-semibold text-ivory">
                            {filteredBrandShades.length.toLocaleString()}
                          </span>{' '}
                          base colours
                        </span>
                        <span>
                          {activeFamilyMeta ? activeFamilyMeta.label : 'All colour families'}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="min-h-[45vh]">
                    {loadingBrandShades ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 lg:gap-3.5">
                        {Array.from({ length: 15 }).map((_, i) => (
                          <div
                            key={i}
                            className="aspect-[1/1] sm:aspect-[11/10] rounded-xl sm:rounded-2xl bg-royale-accent/80 animate-pulse"
                          />
                        ))}
                      </div>
                    ) : filteredBrandShades.length === 0 ? (
                      <div className="py-12 text-center">
                        <p className="text-sm font-medium text-ivory">
                          No matching base colours found in {selectedFinish.brand}
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 lg:gap-3.5">
                          {filteredBrandShades.slice(0, visibleCount).map((sh) => (
                            <BrandTopcoatShadeTile
                              key={sh.id}
                              finish={selectedFinish}
                              shade={sh}
                              textureHeroImage={heroPreviewImg}
                              isFavorite={favoriteShadeIds.has(getWishlistShadeId(sh.hex))}
                              onSelect={setMiniFrameShade}
                            />
                          ))}
                        </div>

                        {visibleCount < filteredBrandShades.length && (
                          <div className="mt-10 flex flex-col items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setVisibleCount((c) => c + SHADE_BATCH_SIZE)}
                              className="min-h-[46px] px-8 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs sm:text-sm font-medium cursor-pointer shadow-[0_8px_22px_-10px_rgba(26,54,93,0.45)] transition-colors tabular-nums"
                            >
                              Load More Colours (
                              {(filteredBrandShades.length - visibleCount).toLocaleString()}{' '}
                              remaining)
                            </button>
                            <span className="text-[11px] text-ivory/50 tabular-nums">
                              Showing{' '}
                              {Math.min(visibleCount, filteredBrandShades.length).toLocaleString()}{' '}
                              of {filteredBrandShades.length.toLocaleString()} shades
                            </span>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </section>
              )}
            </>
          )}

          {/* Finish-specific FAQs */}
          <section className="mt-16 pt-10 border-t border-royale-accent">
            <h2 className="text-lg sm:text-xl font-serif font-medium text-ivory mb-4">
              {selectedFinish.name} — Application &amp; Shade FAQs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {finishSeo.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white border border-royale-accent p-5"
                >
                  <h3 className="text-sm font-semibold text-ivory leading-snug">{faq.question}</h3>
                  <p className="text-xs text-ivory/70 mt-2 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Texture + Shade Quick-Action Mini Frame */}
        {miniFrameShade && (
          <TextureShadeMiniFrame
            finish={selectedFinish}
            selection={miniFrameShade}
            isFavorite={favoriteShadeIds.has(getWishlistShadeId(miniFrameShade.hex))}
            onToggleFavorite={() =>
              handleToggleFavorite({
                hex: miniFrameShade.hex,
                shadeCode: miniFrameShade.shadeCode || selectedFinish.id,
                name: miniFrameShade.tintWithHex
                  ? miniFrameShade.name
                  : `${selectedFinish.name} — ${miniFrameShade.name}`,
                family: miniFrameShade.family || selectedFinish.textureGroup,
              })
            }
            onClose={() => setMiniFrameShade(null)}
          />
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW B: MAIN TEXTURES & METALLICS GALLERY (5 SWATCHES PER ROW)
  // =========================================================================
  const activeCategoryMeta = TEXTURE_CATEGORIES.find((c) => c.id === category);
  const mainSeo = getTexturesMainSeoData(urlCategoryMeta?.slug);

  return (
    <div className="pt-16 sm:pt-24 pb-24 bg-royale-bg min-h-screen text-ivory">
      <SEO
        title={mainSeo.title}
        description={mainSeo.description}
        keywords={mainSeo.keywords}
        url={mainSeo.canonical}
        schema={mainSeo.schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Whisper-Quiet Single-Line Breadcrumb (fixed height to prevent layout shift) */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-ivory/55 mb-5 h-5 overflow-hidden whitespace-nowrap"
        >
          <Link to="/" className="hover:text-ivory transition-colors shrink-0">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
          {urlCategoryMeta ? (
            <>
              <Link to="/textures" className="hover:text-ivory transition-colors shrink-0">
                Textures &amp; Metallic
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
              <span className="font-medium text-ivory truncate">{urlCategoryMeta.label}</span>
            </>
          ) : (
            <span className="font-medium text-ivory truncate">Textures &amp; Metallic</span>
          )}
        </nav>

        {/* Minimal Luxury Header matching ColoursPage */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-7">
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-[40px] font-serif font-medium tracking-[-0.02em] text-ivory leading-[1.12] truncate">
              {isUniversalSearch
                ? 'Search All Finishes'
                : urlCategoryMeta
                  ? urlCategoryMeta.h1
                  : 'Textures & Metallic Finishes'}
            </h1>
            <p className="text-xs sm:text-sm text-ivory/65 mt-2 max-w-2xl">
              {urlCategoryMeta
                ? urlCategoryMeta.intro
                : 'Browse interior wall texture designs, living room stucco, rustic plasters, metallic wall paint, and outdoor exterior stone textures across Asian Paints Royale Play and Berger Silk GlamArt.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              to="/services/texture-design-painting"
              className="min-h-[42px] px-4 rounded-full border border-royale-accent bg-white hover:border-gold/60 text-xs font-medium text-ivory flex items-center whitespace-nowrap transition-colors"
            >
              Book Texture Painting
            </Link>
            <Link
              to="/colours"
              className="min-h-[42px] px-4 rounded-full border border-royale-accent bg-white hover:border-gold/60 text-xs font-medium text-ivory flex items-center whitespace-nowrap transition-colors"
            >
              Browse Paint Colours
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

        {/* Universal Search Bar — Searches Every Brand, Category & Applicable Shade */}
        <div className="pb-6">
          <div className="relative w-full max-w-2xl">
            <Search className="w-[18px] h-[18px] text-ivory/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search all ${FINISH_CATALOG.length} textures, metallics & shades (e.g. Stucco, Velluto, Gold)...`}
              className="w-full min-h-[50px] pl-12 pr-11 rounded-full bg-white border border-royale-accent text-sm text-ivory placeholder:text-ivory/40 shadow-[0_2px_14px_-6px_rgba(26,54,93,0.08)] focus:outline-none focus:border-ivory/50 focus:shadow-[0_6px_24px_-8px_rgba(26,54,93,0.16)] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear texture search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-ivory/45 hover:text-ivory hover:bg-royale-surface cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Editorial Underline Brand Tabs + Balanced 4-Column Category Grid (Counts Below, Zero Scrolling) */}
        {isUniversalSearch ? (
          <div className="flex flex-wrap items-center justify-between gap-3 py-3.5 mb-6 border-y border-royale-accent">
            <div className="text-xs sm:text-sm text-ivory/70 tabular-nums">
              <span className="font-semibold text-ivory">{visibleFinishes.length}</span>{' '}
              {visibleFinishes.length === 1 ? 'finish' : 'finishes'} matching{' '}
              <span className="font-medium text-ivory">“{trimmedQuery}”</span> across all brands
              &amp; categories
            </div>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-medium text-ivory hover:text-gold hover:underline cursor-pointer whitespace-nowrap transition-colors"
            >
              Back to {brandFilter === 'all' ? 'All Brands' : brandFilter}
            </button>
          </div>
        ) : (
          <div className="mb-7 space-y-5">
            {/* Editorial Underline Brand Tabs — Counts Below, All Visible Without Scrolling */}
            <div
              role="tablist"
              aria-label="Texture Brands"
              className="grid grid-cols-3 sm:flex sm:items-end sm:gap-10 border-b border-royale-accent"
            >
              {BRAND_FILTERS.map((brand) => {
                const isActive = brandFilter === brand.id;
                const count = brandFinishCounts[brand.id] ?? 0;

                return (
                  <button
                    key={brand.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setBrandFilter(brand.id)}
                    className={`relative pb-3 pt-1 px-1 sm:px-0 flex flex-col items-center sm:items-start text-center sm:text-left cursor-pointer transition-colors ${
                      isActive ? 'text-ivory' : 'text-ivory/50 hover:text-ivory/85'
                    }`}
                  >
                    <span className="text-[11px] sm:text-sm font-semibold leading-tight whitespace-nowrap">
                      {brand.label}
                    </span>
                    <span
                      className={`text-[10px] sm:text-xs font-mono tabular-nums mt-0.5 leading-tight ${
                        isActive ? 'text-gold font-semibold' : 'text-ivory/45'
                      }`}
                    >
                      {count.toLocaleString()}
                    </span>
                    {isActive && (
                      <span
                        className="absolute left-1 right-1 sm:left-0 sm:right-0 bottom-0 h-[2px] bg-ivory rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Balanced Fixed-4 Finish Category Grid — Zero Scrolling, Counts Below, Zero Height Shift */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TEXTURE_CATEGORIES.map((cat) => {
                  const isActive = category === cat.id;
                  const count = categoryFinishCounts[cat.id] ?? 0;
                  const isEmpty = count === 0;
                  const catRouteMeta = TEXTURE_CATEGORY_META.find((m) => m.id === cat.id);
                  const targetHref = catRouteMeta ? `/textures/${catRouteMeta.slug}` : '/textures';

                  if (isEmpty) {
                    return (
                      <div
                        key={cat.id}
                        aria-disabled="true"
                        className="py-2.5 px-2.5 rounded-xl flex flex-col items-center justify-center text-center bg-white/50 text-ivory/35 border border-royale-accent/60 cursor-not-allowed"
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 ring-1 ring-black/15 mb-1.5 opacity-40"
                          style={{ background: cat.swatch }}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium leading-none truncate max-w-full">
                          {cat.label}
                        </span>
                        <span className="text-[10px] font-mono tabular-nums mt-1 leading-none text-ivory/45">
                          0
                        </span>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={cat.id}
                      to={targetHref}
                      state={{ preserveScroll: true }}
                      className={`py-2.5 px-2.5 rounded-xl flex flex-col items-center justify-center text-center transition-all ${
                        isActive
                          ? 'bg-ivory text-white shadow-[0_6px_16px_-8px_rgba(26,54,93,0.45)]'
                          : 'bg-white text-ivory/80 border border-royale-accent hover:border-gold/60 hover:text-ivory'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 ring-1 ring-black/15 mb-1.5"
                        style={{ background: cat.swatch }}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium leading-none truncate max-w-full">
                        {cat.label}
                      </span>
                      <span
                        className={`text-[10px] font-mono tabular-nums mt-1 leading-none ${
                          isActive ? 'text-white/75' : 'text-ivory/45'
                        }`}
                      >
                        {count.toLocaleString()}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-xs text-ivory/55 tabular-nums h-4">
                <span>
                  <span className="font-semibold text-ivory">{visibleFinishes.length}</span>{' '}
                  {visibleFinishes.length === 1 ? 'finish' : 'finishes'}
                </span>
                <span>
                  {activeCategoryMeta && category !== 'all'
                    ? activeCategoryMeta.label
                    : 'Grouped by texture style'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 5-Per-Row Full-Bleed Architectural Texture Swatches (min-height prevents scroll jump) */}
        <div className="min-h-[60vh]">
          {visibleFinishes.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-base font-medium text-ivory">
                {isUniversalSearch
                  ? `No texture finishes matched “${trimmedQuery}”`
                  : 'No matching texture finishes in this filter'}
              </p>
              <p className="text-sm text-ivory/60 mt-1.5 mb-6">
                {isUniversalSearch
                  ? 'Try searching by finish name (like Stucco, Metallics, Velluto) or a shade name.'
                  : 'Switch categories or browse all finishes across Asian Paints and Berger Paints.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setBrandFilter('all');
                  setSearchQuery('');
                  navigate('/textures');
                }}
                className="min-h-[44px] px-6 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs font-medium cursor-pointer transition-colors"
              >
                Show All Finishes
              </button>
            </div>
          ) : isUniversalSearch ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 lg:gap-3.5">
              {visibleFinishes.map((mat) => {
                const firstHex =
                  SCRAPED_TEXTURE_CATALOG[mat.id]?.applicableShades?.[0]?.hex || '#D8CFC2';
                return (
                  <TextureSwatchTile
                    key={mat.id}
                    finish={mat}
                    isFavorite={favoriteShadeIds.has(getWishlistShadeId(firstHex))}
                    onSelect={setMiniFrameFinish}
                  />
                );
              })}
            </div>
          ) : (
            <div className="space-y-11">
              {groupedSections.map((section) => (
                <section key={section.groupName} aria-labelledby={`tex-sec-${section.groupName}`}>
                  <div className="flex items-baseline justify-between gap-3 mb-3.5">
                    <h2
                      id={`tex-sec-${section.groupName}`}
                      className="text-lg sm:text-xl font-serif font-medium text-ivory"
                    >
                      {section.groupName}
                    </h2>
                    <span className="text-[11px] font-mono tabular-nums text-ivory/45">
                      {section.items.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 lg:gap-3.5">
                    {section.items.map((mat) => {
                      const firstHex =
                        SCRAPED_TEXTURE_CATALOG[mat.id]?.applicableShades?.[0]?.hex || '#D8CFC2';
                      return (
                        <TextureSwatchTile
                          key={mat.id}
                          finish={mat}
                          isFavorite={favoriteShadeIds.has(getWishlistShadeId(firstHex))}
                          onSelect={setMiniFrameFinish}
                        />
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>

        {/* Wall Texture Guide, Pricing & FAQs + Crawl Directory */}
        <section className="mt-16 pt-10 border-t border-royale-accent space-y-10">
          <div className="bg-white border border-royale-accent rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_-18px_rgba(26,54,93,0.1)]">
            <h2 className="text-xl sm:text-2xl font-serif font-medium text-ivory mb-3">
              Wall Texture Paint Designs, Price Guide &amp; Shade Catalogue
            </h2>
            <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed mb-6">
              Compare <strong>texture designs for interior walls</strong>, feature{' '}
              <strong>wall texture designs for living rooms</strong>, earthy{' '}
              <strong>rustic texture plasters</strong>, and weatherproof{' '}
              <strong>outdoor texture paints</strong> from Asian Paints Royale Play, Apex Duracast, and Berger Silk GlamArt. Click any finish above to inspect its online shade catalogue or test combinations free in our{' '}
              <Link to="/visualizer" className="underline text-ivory font-medium hover:text-gold">
                Room Colour Visualiser
              </Link>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mainSeo.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-royale-surface/60 border border-royale-accent/70 p-4"
                >
                  <h3 className="text-sm font-semibold text-ivory">{faq.question}</h3>
                  <p className="text-xs text-ivory/70 mt-1.5 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-ivory/55 mb-5">
              Texture Catalogue Directory
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TEXTURE_CATEGORY_META.map((cat) => {
                const items = FINISH_CATALOG.filter((f) => f.category === cat.id);
                return (
                  <div key={cat.id} className="space-y-2.5">
                    <Link
                      to={`/textures/${cat.slug}`}
                      className="text-sm font-semibold text-ivory hover:text-gold transition-colors flex items-center justify-between"
                    >
                      <span>
                        {cat.label}{' '}
                        <span className="text-xs font-mono font-normal text-ivory/50">
                          ({items.length})
                        </span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-ivory/40" />
                    </Link>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-ivory/60">
                      {items.map((item) => (
                        <Link
                          key={item.id}
                          to={`/textures/${item.productSlug}`}
                          className="hover:text-ivory hover:underline"
                        >
                          {item.name}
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

      {/* Texture Quick-Action Mini Frame Modal */}
      {miniFrameFinish && (
        <TextureMiniFrame
          finish={miniFrameFinish}
          favoriteShadeIds={favoriteShadeIds}
          onToggleFavorite={handleToggleFavorite}
          onOpenDetails={(finishId) => {
            const target = FINISH_CATALOG.find((f) => f.id === finishId);
            if (target) {
              navigate(`/textures/${target.productSlug}`);
            } else {
              setSearchParams({ finish: finishId });
            }
          }}
          onClose={() => setMiniFrameFinish(null)}
        />
      )}
    </div>
  );
}
