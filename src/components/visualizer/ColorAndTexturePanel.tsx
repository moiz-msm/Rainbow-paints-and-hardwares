import React, { useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  Heart,
  Check,
  ArrowUpRight,
  Pipette,
  Layers,
  Palette,
  Camera,
  Sparkles,
  RotateCcw,
  Plus,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { normalizeBrandKey, shadeService, type Shade } from '../../services/shadeService';
import {
  findNearestCatalogShade,
  extractDominantColorsFromImageData,
  buildTonalLadder,
} from '../../lib/visualizer/colorScience';
import {
  FINISH_CATALOG,
  STANDARD_FLAT_FINISH,
  type FinishMaterial,
  type TextureBrand,
} from '../../lib/visualizer/pbrTextures';
import { type RoomPreset } from '../../lib/visualizer/roomPresets';
import { SCRAPED_TEXTURE_CATALOG } from '../../data/scrapedTextureCatalog';
import TextureSwatchImage from './TextureSwatchImage';

export type SimplePanelTab = 'colors' | 'textures' | 'ideas' | 'match';

export interface WorkingPaletteItem {
  hex: string;
  name: string;
  shadeCode?: string;
  brand?: string;
  shade?: Shade | null;
}

interface ColorAndTexturePanelProps {
  activeTab: SimplePanelTab;
  onTabChange: (tab: SimplePanelTab) => void;
  shades: Shade[];
  allPool: Shade[];
  loadingShades: boolean;
  sBrand: string;
  onBrandChange: (b: string) => void;
  sFamily: string;
  onFamilyChange: (f: string) => void;
  sSearch: string;
  onSearchChange: (q: string) => void;
  activeHex: string;
  activeShade: Shade | null;
  activeFinish: FinishMaterial;
  activeScale: number;
  activeRelief: number;
  onScaleChange: (v: number) => void;
  onReliefChange: (v: number) => void;
  trayHexes: string[];
  workingPalette: WorkingPaletteItem[];
  onTogglePaletteItem: (item: WorkingPaletteItem) => void;
  onAddToPalette?: (item: WorkingPaletteItem) => void;
  onSelectPaletteItem?: (item: WorkingPaletteItem) => void;
  onClearPalette: () => void;
  onAddMultipleToPalette?: (items: WorkingPaletteItem[]) => void;
  onDoneSelecting?: () => void;
  favorites: string[];
  recentShades: Shade[];
  room: RoomPreset;
  onSelectShade: (shade: Shade) => void;
  onSelectCustomHex: (hex: string) => void;
  onSelectFinish: (finish: FinishMaterial) => void;
  onApplyRoomColors: (
    zoneHexes: [string, string, string],
    zoneFinishIds?: [string, string, string]
  ) => void;
  onToggleFavorite: (e: React.MouseEvent, shade: Shade) => void;
}

const BRANDS = [
  { id: 'all', label: 'All Brands' },
  { id: 'asian', label: 'Asian Paints' },
  { id: 'nilaya', label: 'Nilaya Arc (NM/NP)' },
  { id: 'berger', label: 'Berger' },
  { id: 'mrf', label: 'MRF' },
  { id: 'ral', label: 'RAL' },
];

const COLOR_FAMILY_DOTS: { id: string; label: string; dot: string }[] = [
  { id: 'all', label: 'Popular', dot: 'linear-gradient(135deg,#e63946,#f4a261,#2a9d8f,#457b9d)' },
  { id: 'whites', label: 'Whites', dot: '#f8f7f2' },
  { id: 'neutrals', label: 'Neutrals', dot: '#e8dcc8' },
  { id: 'yellows', label: 'Yellows', dot: '#f4c430' },
  { id: 'oranges', label: 'Oranges', dot: '#e76f51' },
  { id: 'pinks', label: 'Pinks', dot: '#e5989b' },
  { id: 'reds', label: 'Reds', dot: '#c1121f' },
  { id: 'greens', label: 'Greens', dot: '#4f772d' },
  { id: 'blues', label: 'Blues', dot: '#2b59c3' },
  { id: 'purples', label: 'Purples', dot: '#6d597a' },
  { id: 'browns', label: 'Browns', dot: '#7f5539' },
  { id: 'greys', label: 'Greys', dot: '#7d8597' },
  { id: 'favorites', label: 'Saved', dot: '#d90429' },
];

function isDarkHex(hex: string): boolean {
  const c = hex.replace('#', '');
  const toLin = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const r = toLin(parseInt(c.slice(0, 2), 16) || 0);
  const g = toLin(parseInt(c.slice(2, 4), 16) || 0);
  const b = toLin(parseInt(c.slice(4, 6), 16) || 0);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.36;
}

export default function ColorAndTexturePanel({
  activeTab,
  onTabChange,
  shades,
  allPool,
  loadingShades,
  sBrand,
  onBrandChange,
  sFamily,
  onFamilyChange,
  sSearch,
  onSearchChange,
  activeHex,
  activeShade,
  activeFinish,
  activeScale,
  activeRelief,
  onScaleChange,
  onReliefChange,
  trayHexes,
  workingPalette,
  onTogglePaletteItem,
  onAddToPalette,
  onClearPalette,
  onAddMultipleToPalette,
  onDoneSelecting,
  favorites,
  recentShades,
  room,
  onSelectShade,
  onSelectCustomHex,
  onSelectFinish,
  onApplyRoomColors,
  onToggleFavorite,
}: ColorAndTexturePanelProps) {
  const [visibleCount, setVisibleCount] = useState(40);
  const [nilayaFinish, setNilayaFinish] = useState<'all' | 'nm' | 'np'>('all');
  const [textureCategory, setTextureCategory] = useState<
    'all' | FinishMaterial['category']
  >('all');
  const [textureBrand, setTextureBrand] = useState<'all' | TextureBrand>('all');

  // Inspected shade inside the browser for Lighter / Darker variations (never closes drawer)
  const [inspectedShade, setInspectedShade] = useState<WorkingPaletteItem | null>(null);
  const [toneFeedback, setToneFeedback] = useState<string | null>(null);

  // Match From Photo + Custom colour picker state
  const [inspoImgSrc, setInspoImgSrc] = useState<string | null>(null);
  const [extractedSwatches, setExtractedSwatches] = useState<
    { hex: string; nearest: Shade | null }[]
  >([]);
  const [customPickerHex, setCustomPickerHex] = useState<string>(activeHex);
  const inspoCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const inspoFileRef = useRef<HTMLInputElement | null>(null);

  const addItemToPalette = (item: WorkingPaletteItem) => {
    if (onAddToPalette) {
      onAddToPalette(item);
    } else if (onAddMultipleToPalette) {
      onAddMultipleToPalette([item]);
    } else if (!workingPalette.some((p) => p.hex.toLowerCase() === item.hex.toLowerCase())) {
      onTogglePaletteItem(item);
    }
  };

  const currentInspected = useMemo<WorkingPaletteItem | null>(() => {
    if (inspectedShade) return inspectedShade;
    if (workingPalette.length > 0) return workingPalette[workingPalette.length - 1];
    if (activeShade) {
      return {
        hex: activeShade.hex,
        name: activeShade.name,
        shadeCode: activeShade.shadeCode,
        brand: activeShade.brand,
        shade: activeShade,
      };
    }
    return null;
  }, [inspectedShade, workingPalette, activeShade]);

  const tonalBaseHex = currentInspected?.hex || activeHex;
  const tonalLadder = useMemo(() => buildTonalLadder(tonalBaseHex), [tonalBaseHex]);

  const customNearest = useMemo(
    () => findNearestCatalogShade(customPickerHex, allPool)?.shade || null,
    [customPickerHex, allPool]
  );

  const sortedShades = useMemo(() => {
    if (sFamily === 'recent') return recentShades;
    let list = shades;
    if (sBrand === 'nilaya' && nilayaFinish !== 'all') {
      const prefix = nilayaFinish === 'nm' ? 'NM' : 'NP';
      list = list.filter((s) => (s.shadeCode || '').toUpperCase().startsWith(prefix));
    }
    if (sFamily === 'all' && !sSearch) {
      const pop = list.filter((s) => s.popular);
      if (pop.length > 12) return pop;
    }
    return list;
  }, [shades, recentShades, sFamily, sSearch, sBrand, nilayaFinish]);

  const filteredTextures = useMemo(() => {
    return FINISH_CATALOG.filter((f) => {
      if (textureCategory !== 'all' && f.category !== textureCategory) return false;
      if (textureBrand !== 'all' && f.brand !== textureBrand) return false;
      return true;
    });
  }, [textureCategory, textureBrand]);

  const isTextured = activeFinish.patternSeed !== 'smooth';
  const activeFinishShades = useMemo(
    () => SCRAPED_TEXTURE_CATALOG[activeFinish.id]?.applicableShades || [],
    [activeFinish.id]
  );

  const handleInspoUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setInspoImgSrc(url);
    const img = new Image();
    img.onload = () => {
      const c = inspoCanvasRef.current;
      if (!c) return;
      const sc = Math.min(1, 480 / img.naturalWidth);
      c.width = Math.round(img.naturalWidth * sc);
      c.height = Math.round(img.naturalHeight * sc);
      const ctx = c.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      const hexes = extractDominantColorsFromImageData(data, 6);
      setExtractedSwatches(
        hexes.map((hex) => ({
          hex,
          nearest: findNearestCatalogShade(hex, allPool)?.shade || null,
        }))
      );
    };
    img.src = url;
  };

  const handleInspoTap = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const c = inspoCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const rect = c.getBoundingClientRect();
    const x = Math.min(
      c.width - 1,
      Math.max(0, Math.floor(((e.clientX - rect.left) / rect.width) * c.width))
    );
    const y = Math.min(
      c.height - 1,
      Math.max(0, Math.floor(((e.clientY - rect.top) / rect.height) * c.height))
    );
    const px = ctx.getImageData(x, y, 1, 1).data;
    const hex = `#${px[0].toString(16).padStart(2, '0')}${px[1]
      .toString(16)
      .padStart(2, '0')}${px[2].toString(16).padStart(2, '0')}`;
    const hit = findNearestCatalogShade(hex, allPool);
    const item: WorkingPaletteItem = hit
      ? {
          hex: hit.shade.hex,
          name: hit.shade.name,
          shadeCode: hit.shade.shadeCode,
          brand: hit.shade.brand,
          shade: hit.shade,
        }
      : { hex, name: hex.toUpperCase(), shade: null };
    addItemToPalette(item);
    setInspectedShade(item);
  };

  return (
    <div className="bg-white flex flex-col gap-5 text-ivory">
      {/* Clean Mode Switcher */}
      <div className="flex flex-wrap items-center gap-2 border-b border-royale-accent pb-3">
        {[
          { id: 'colors', label: 'Browse Colours', icon: Palette },
          { id: 'textures', label: 'Textures & Metallic', icon: Layers },
          { id: 'match', label: 'Match Photo', icon: Camera },
          { id: 'ideas', label: 'Curated Ideas', icon: Sparkles },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id as SimplePanelTab)}
              className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-ivory text-white'
                  : 'bg-royale-surface text-ivory/80 hover:bg-royale-accent hover:text-ivory'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: COLOURS (Palette-First Workflow) */}
      {activeTab === 'colors' && (
        <div className="space-y-4">
          {/* Step 1: Selected Palette Summary Bar */}
          <div className="rounded-xl border border-royale-accent bg-royale-surface/80 p-3 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-ivory">
                  Selected for My Palette ({workingPalette.length})
                </p>
                <p className="text-[11px] text-ivory/65 mt-0.5 leading-snug">
                  Tap colours below to add or remove from your palette, then apply them onto walls from <span className="font-semibold text-ivory">My Palette</span> under the room.
                </p>
              </div>
              {workingPalette.length > 0 && (
                <button
                  type="button"
                  onClick={onClearPalette}
                  className="text-[11px] font-semibold text-ivory/60 hover:text-ivory shrink-0 cursor-pointer transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>

            {workingPalette.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-0.5 hide-scrollbar">
                {workingPalette.map((item) => (
                  <div
                    key={item.hex.toLowerCase()}
                    onClick={() => {
                      setInspectedShade(item);
                      setToneFeedback(null);
                    }}
                    className={`shrink-0 inline-flex items-center gap-2 pl-1.5 pr-1.5 py-1 rounded-lg border bg-white cursor-pointer transition-colors ${
                      currentInspected?.hex.toLowerCase() === item.hex.toLowerCase()
                        ? 'border-ivory ring-1 ring-ivory'
                        : 'border-royale-accent hover:border-gold'
                    }`}
                    title={`${item.name}${item.shadeCode ? ` (${item.shadeCode})` : ''}`}
                  >
                    <span
                      className="w-6 h-6 rounded-md border border-black/15 shrink-0"
                      style={{ backgroundColor: item.hex }}
                    />
                    <span className="text-[11px] font-semibold text-ivory max-w-[92px] truncate">
                      {item.name}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePaletteItem(item);
                      }}
                      aria-label={`Remove ${item.name} from palette`}
                      className="w-5 h-5 rounded-full text-ivory/50 hover:text-ivory hover:bg-royale-surface flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {onDoneSelecting && (
              <button
                type="button"
                onClick={onDoneSelecting}
                className="w-full min-h-[40px] px-4 rounded-xl bg-ivory hover:bg-[#122645] text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Check className="w-4 h-4 text-gold" />
                <span>
                  {workingPalette.length > 0
                    ? `Done — Apply From My Palette (${workingPalette.length})`
                    : 'Done — Back to Room'}
                </span>
              </button>
            )}
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-ivory/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search colour name or shade code (e.g. Ivory, L152, NM028, NP034)"
              value={sSearch}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setVisibleCount(40);
              }}
              className="w-full min-h-[44px] pl-10 pr-9 rounded-full bg-royale-surface border border-royale-accent text-sm text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-ivory/50 focus:bg-white"
            />
            {sSearch && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear colour search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ivory/45 hover:text-ivory cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Colour Family Circles Row */}
          <div className="flex items-center gap-2.5 overflow-x-auto py-1 hide-scrollbar">
            {COLOR_FAMILY_DOTS.map((fam) => {
              const active = sFamily === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => {
                    onFamilyChange(fam.id);
                    setVisibleCount(40);
                  }}
                  className="shrink-0 flex flex-col items-center gap-1 cursor-pointer group"
                >
                  <span
                    className={`w-10 h-10 rounded-full border flex items-center justify-center transition-transform group-hover:scale-105 ${
                      active
                        ? 'ring-2 ring-ivory ring-offset-2 border-black/20'
                        : 'border-black/15'
                    }`}
                    style={{ background: fam.dot }}
                  >
                    {active && (
                      <Check
                        className={`w-4 h-4 ${
                          fam.id === 'whites' || fam.id === 'neutrals' || fam.id === 'yellows'
                            ? 'text-ivory'
                            : 'text-white'
                        }`}
                      />
                    )}
                  </span>
                  <span
                    className={`text-[11px] whitespace-nowrap ${
                      active ? 'font-bold text-ivory' : 'font-medium text-ivory/60'
                    }`}
                  >
                    {fam.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Clean Brand Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar">
            {BRANDS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  onBrandChange(b.id);
                  if (b.id !== 'nilaya') setNilayaFinish('all');
                  setVisibleCount(40);
                }}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                  sBrand === b.id
                    ? 'bg-ivory text-white border-ivory'
                    : 'bg-white text-ivory/80 border-royale-accent hover:border-gold/60 hover:text-ivory'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          {/* Nilaya Arc Matt (NM) / Pearlescent (NP) Sub-Filter */}
          {sBrand === 'nilaya' && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'all' as const, label: 'All Nilaya Arc (216)' },
                { id: 'nm' as const, label: 'Matt · NM (108)' },
                { id: 'np' as const, label: 'Pearlescent · NP (108)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setNilayaFinish(opt.id);
                    setVisibleCount(60);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer border transition-colors ${
                    nilayaFinish === opt.id
                      ? 'bg-gold text-white border-gold'
                      : 'bg-royale-surface text-ivory/80 border-royale-accent hover:border-gold/60 hover:text-ivory'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {/* Clear Lighter / Darker Shade Variations for the Inspected Colour (never closes drawer) */}
          {currentInspected && (
            <div className="rounded-xl border border-royale-accent bg-white p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-6 h-6 rounded-md border border-black/15 shrink-0"
                    style={{ backgroundColor: currentInspected.hex }}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-ivory truncate">
                      {currentInspected.name}
                      {currentInspected.shadeCode && (
                        <span className="font-mono font-normal text-ivory/55 ml-1.5">
                          {currentInspected.shadeCode}
                        </span>
                      )}
                    </p>
                    {toneFeedback && (
                      <p className="text-[11px] font-semibold text-gold">{toneFeedback}</p>
                    )}
                  </div>
                </div>
                {currentInspected.shade && (
                  <Link
                    to={shadeService.getShadeUrl(currentInspected.shade)}
                    className="text-xs text-ivory hover:text-gold hover:underline font-semibold inline-flex items-center gap-0.5 shrink-0 transition-colors"
                  >
                    <span>Shade Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-medium text-ivory/65">
                  <span>Lighter</span>
                  <span className="text-ivory/80 font-semibold">
                    Tap a lighter or darker shade to add to My Palette
                  </span>
                  <span>Darker</span>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {tonalLadder.map((stepHex, idx) => {
                    const hit = findNearestCatalogShade(stepHex, allPool);
                    const stepLabel = hit
                      ? `${hit.shade.name} (${hit.shade.shadeCode})`
                      : stepHex.toUpperCase();
                    const stepInPal = workingPalette.some(
                      (p) => p.hex.toLowerCase() === (hit?.shade.hex || stepHex).toLowerCase()
                    );
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          const pickedItem: WorkingPaletteItem = hit
                            ? {
                                hex: hit.shade.hex,
                                name: hit.shade.name,
                                shadeCode: hit.shade.shadeCode,
                                brand: hit.shade.brand,
                                shade: hit.shade,
                              }
                            : {
                                hex: stepHex,
                                name: stepHex.toUpperCase(),
                                shade: null,
                              };
                          addItemToPalette(pickedItem);
                          setInspectedShade(pickedItem);
                          setToneFeedback(`Added ${pickedItem.name} to My Palette`);
                        }}
                        title={`Add ${stepLabel} to My Palette`}
                        aria-label={`Add ${stepLabel} to My Palette`}
                        className={`h-8 rounded-md border cursor-pointer transition-transform hover:scale-[1.04] relative flex items-center justify-center ${
                          stepInPal ? 'ring-2 ring-ivory border-black/20' : 'border-black/15'
                        }`}
                        style={{ backgroundColor: stepHex }}
                      >
                        {stepInPal && (
                          <Check
                            className={`w-3.5 h-3.5 stroke-[2.5] ${
                              isDarkHex(stepHex) ? 'text-white' : 'text-ivory'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Swatch Grid — Clicking a swatch adds/removes it from My Palette */}
          {loadingShades ? (
            <div className="py-14 text-center text-sm text-ivory/60">Loading paint colours...</div>
          ) : sortedShades.length === 0 ? (
            <div className="py-12 text-center text-sm text-ivory/60">
              No matching shades found. Try clearing your search or tapping another colour family.
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-[440px] overflow-y-auto pr-1 custom-scrollbar">
              {sortedShades.slice(0, visibleCount).map((shade) => {
                const dark = isDarkHex(shade.hex);
                const isPinned = workingPalette.some(
                  (p) => p.hex.toLowerCase() === shade.hex.toLowerCase()
                );
                const isInRoom = trayHexes.some(
                  (h) => h.toLowerCase() === shade.hex.toLowerCase()
                );
                const isFav = favorites.includes(shade.id);

                return (
                  <div
                    key={shade.id}
                    onClick={() => {
                      const item: WorkingPaletteItem = {
                        hex: shade.hex,
                        name: shade.name,
                        shadeCode: shade.shadeCode,
                        brand: shade.brand,
                        shade,
                      };
                      onTogglePaletteItem(item);
                      setInspectedShade(item);
                      setToneFeedback(
                        isPinned
                          ? `Removed ${shade.name} from My Palette`
                          : `Added ${shade.name} to My Palette`
                      );
                    }}
                    title={
                      isPinned
                        ? `Click to remove ${shade.name} from My Palette`
                        : `Click to add ${shade.name} to My Palette`
                    }
                    className={`group relative aspect-[5/4] rounded-xl cursor-pointer overflow-hidden border transition-all flex flex-col items-center justify-center p-2 pt-5 text-center select-none ${
                      isPinned
                        ? 'ring-2 ring-ivory ring-offset-1 border-black/25 shadow-xs'
                        : 'border-black/10 hover:-translate-y-0.5 hover:shadow-sm'
                    }`}
                    style={{
                      backgroundColor: shade.hex,
                      color: dark ? '#FFFFFF' : '#1A365D',
                    }}
                  >
                    {(shade.shadeCode || '').toUpperCase().startsWith('NP') && (
                      <span
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.16) 100%)',
                        }}
                      />
                    )}
                    <span className="relative text-[11px] font-semibold uppercase tracking-wide leading-tight line-clamp-2">
                      {shade.name}
                    </span>
                    <span
                      className={`text-[10px] mt-0.5 ${
                        dark ? 'text-white/80' : 'text-ivory/75'
                      }`}
                    >
                      {shade.shadeCode}
                    </span>

                    {/* Top-Left Status Badge: Added vs + Add */}
                    <span
                      className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wide inline-flex items-center gap-0.5 transition-opacity shadow-2xs ${
                        isPinned
                          ? 'bg-ivory text-white opacity-100'
                          : isInRoom
                          ? dark
                            ? 'bg-white/90 text-ivory opacity-95'
                            : 'bg-ivory/85 text-white opacity-95'
                          : dark
                          ? 'bg-black/35 text-white opacity-85 sm:opacity-0 sm:group-hover:opacity-100'
                          : 'bg-white/85 text-ivory opacity-85 sm:opacity-0 sm:group-hover:opacity-100'
                      }`}
                    >
                      {isPinned ? (
                        <>
                          <Check className="w-2.5 h-2.5 text-gold stroke-[2.75]" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-2.5 h-2.5 stroke-[2.75]" />
                          <span>Add</span>
                        </>
                      )}
                    </span>

                    {/* Top-Right Save / Wishlist */}
                    <button
                      type="button"
                      onClick={(e) => onToggleFavorite(e, shade)}
                      aria-label={`Save ${shade.name}`}
                      className={`absolute top-1.5 right-1.5 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-opacity ${
                        isFav
                          ? 'bg-white text-red-500 opacity-100 shadow-xs'
                          : dark
                          ? 'bg-black/25 text-white opacity-0 group-hover:opacity-100'
                          : 'bg-white/75 text-ivory opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <Heart className={`w-3 h-3 ${isFav ? 'fill-red-500' : ''}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {visibleCount < sortedShades.length && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 40)}
                className="min-h-[42px] px-5 rounded-xl border border-royale-accent bg-white hover:border-gold/60 hover:bg-royale-surface text-xs font-semibold text-ivory cursor-pointer transition-colors"
              >
                Show More Colours ({sortedShades.length - visibleCount} more)
              </button>
              <Link
                to="/colours"
                className="text-xs font-semibold text-ivory/80 hover:text-gold inline-flex items-center gap-1 transition-colors"
              >
                <span>Open Full Colour Catalogue</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: TEXTURES & METALLIC FINISHES (Strictly Asian Paints & Berger Paints) */}
      {activeTab === 'textures' && (
        <div className="space-y-4">
          {/* Top Reset + Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: 'All Textures & Effects' },
                { id: 'interior_texture', label: 'Interior Textures' },
                { id: 'metallic_special', label: 'Metallic & Pearl' },
                { id: 'exterior_texture', label: 'Exterior Stone' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setTextureCategory(cat.id as 'all' | FinishMaterial['category'])
                  }
                  className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer border transition-colors ${
                    textureCategory === cat.id
                      ? 'bg-ivory text-white border-ivory'
                      : 'bg-white text-ivory/80 border-royale-accent hover:border-gold/60 hover:text-ivory'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onSelectFinish(STANDARD_FLAT_FINISH)}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer border transition-colors ${
                !isTextured
                  ? 'bg-royale-surface border-gold text-ivory'
                  : 'bg-white border-royale-accent text-ivory/80 hover:bg-royale-surface'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Plain Wall (No Texture)</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5">
              {[
                { id: 'all', label: 'All Brands' },
                { id: 'Asian Paints', label: 'Asian Paints' },
                { id: 'Berger Paints', label: 'Berger Paints' },
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setTextureBrand(b.id as 'all' | TextureBrand)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer border transition-colors ${
                    textureBrand === b.id
                      ? 'bg-royale-surface border-ivory text-ivory'
                      : 'bg-white border-royale-accent text-ivory/65 hover:border-gold/60 hover:text-ivory'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            <Link
              to="/textures"
              className="text-xs font-semibold text-ivory/80 hover:text-gold inline-flex items-center gap-1 transition-colors"
            >
              <span>Full Texture Catalogue</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Simple Pattern Size / Depth + Official Coating System & Applicable Colours */}
          {isTextured && (
            <div className="p-3 rounded-xl bg-royale-surface border border-royale-accent space-y-3">
              <p className="text-[11px] font-medium text-ivory/70 leading-snug">
                {activeFinish.topCoatInfo}
              </p>

              <div className="grid grid-cols-2 gap-4">
                <label className="text-xs font-semibold text-ivory flex flex-col gap-1">
                  <span>Pattern Size</span>
                  <input
                    type="range"
                    min={0.4}
                    max={2.4}
                    step={0.1}
                    value={activeScale}
                    onChange={(e) => onScaleChange(Number(e.target.value))}
                    className="w-full accent-ivory"
                  />
                </label>
                <label className="text-xs font-semibold text-ivory flex flex-col gap-1">
                  <span>Texture Depth</span>
                  <input
                    type="range"
                    min={0.2}
                    max={2.2}
                    step={0.1}
                    value={activeRelief}
                    onChange={(e) => onReliefChange(Number(e.target.value))}
                    className="w-full accent-ivory"
                  />
                </label>
              </div>

              {activeFinish.supportsAllBrandShades && (
                <div className="pt-2 border-t border-royale-accent flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-ivory/70">
                    {activeFinish.coatingMode === 'topcoat_any_color'
                      ? `Paint over in any ${activeFinish.brand} exterior shade`
                      : `Use any ${activeFinish.brand} shade as your base coat`}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onBrandChange(normalizeBrandKey(activeFinish.brand));
                      onFamilyChange('all');
                      onSearchChange('');
                      onTabChange('colors');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-ivory hover:bg-[#122645] text-white text-[11px] font-semibold cursor-pointer transition-colors"
                  >
                    Browse All {activeFinish.brand} Colours
                  </button>
                </div>
              )}

              {activeFinishShades.length > 0 && (
                <div className="pt-2 border-t border-royale-accent">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-semibold text-ivory/85">
                      {activeFinish.coatingMode === 'topcoat_any_color'
                        ? `Popular Top Coat Samples`
                        : activeFinish.coatingMode === 'ready_stone_clear_coat'
                        ? `Fixed Authentic Shades (${activeFinishShades.length}) · Clear Coat Only`
                        : `Official Shades for ${activeFinish.name}`}
                    </span>
                    <Link
                      to={`/textures/${activeFinish.productSlug}`}
                      className="text-[11px] font-medium text-ivory/65 hover:text-gold hover:underline whitespace-nowrap transition-colors"
                    >
                      {activeFinish.coatingMode === 'topcoat_any_color'
                        ? `Browse all ${activeFinish.brand === 'Asian Paints' ? '2,200' : '2,316'}`
                        : `View all ${activeFinishShades.length}`}
                    </Link>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto py-1 hide-scrollbar">
                    {activeFinishShades.slice(0, 10).map((sh) => {
                      const active = activeHex.toLowerCase() === sh.hex.toLowerCase();
                      return (
                        <button
                          key={sh.id}
                          type="button"
                          title={`${sh.shadeName} (${sh.shadeCode})`}
                          aria-label={`Apply ${sh.shadeName} (${sh.shadeCode})`}
                          onClick={() => {
                            const matched = sh.catalogShadeId
                              ? allPool.find((p) => p.id === sh.catalogShadeId)
                              : undefined;
                            if (matched) onSelectShade(matched);
                            else onSelectCustomHex(sh.hex);
                          }}
                          className={`w-7 h-7 rounded-full shrink-0 cursor-pointer transition-transform ${
                            active
                              ? 'ring-2 ring-ivory ring-offset-1 scale-110'
                              : 'ring-1 ring-black/15 hover:scale-105'
                          }`}
                          style={{ backgroundColor: sh.hex }}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Clean Live Texture Swatch Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[440px] overflow-y-auto pr-1 custom-scrollbar">
            {filteredTextures.map((mat) => {
              const isSelected = activeFinish.id === mat.id;
              return (
                <div
                  key={mat.id}
                  onClick={() => onSelectFinish(mat)}
                  className={`group rounded-xl overflow-hidden border cursor-pointer transition-all bg-white text-left flex flex-col ${
                    isSelected
                      ? 'ring-2 ring-ivory border-ivory'
                      : 'border-royale-accent hover:border-gold/60'
                  }`}
                >
                  <div className="aspect-[16/10] w-full relative overflow-hidden bg-royale-surface">
                    <TextureSwatchImage
                      finish={mat}
                      hex={activeHex}
                      width={240}
                      height={150}
                    />
                    {isSelected && (
                      <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-ivory text-white flex items-center justify-center shadow-sm">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                    )}
                  </div>
                  <div className="p-2.5 flex items-start justify-between gap-1.5">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-gold truncate">
                        {mat.brand}
                      </p>
                      <p className="text-xs font-bold text-ivory leading-snug mt-0.5 truncate">
                        {mat.name}
                      </p>
                    </div>
                    <Link
                      to={
                        mat.hasStorePage !== false
                          ? `/p/${mat.productSlug}`
                          : `/textures/${mat.productSlug}`
                      }
                      onClick={(e) => e.stopPropagation()}
                      title={`View ${mat.name} details`}
                      aria-label={`View ${mat.name} details`}
                      className="p-1.5 rounded-lg text-ivory/45 hover:text-ivory hover:bg-royale-surface shrink-0"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: MATCH FROM PHOTO */}
      {activeTab === 'match' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-ivory">
                Match Shade from Any Photo
              </h3>
              <p className="text-xs text-ivory/65 mt-0.5">
                Upload a photo of your sofa, cushion, curtain, or tile to find the closest brand paint shades.
              </p>
            </div>
          </div>

          <input
            ref={inspoFileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleInspoUpload(f);
            }}
          />

          {!inspoImgSrc ? (
            <button
              type="button"
              onClick={() => inspoFileRef.current?.click()}
              className="w-full py-10 px-6 rounded-2xl border-2 border-dashed border-royale-accent bg-royale-surface hover:bg-royale-accent/50 hover:border-gold/60 transition-colors flex flex-col items-center justify-center gap-2.5 cursor-pointer"
            >
              <span className="w-11 h-11 rounded-full bg-ivory text-white flex items-center justify-center">
                <Pipette className="w-5 h-5 text-gold" />
              </span>
              <span className="text-sm font-semibold text-ivory">
                Upload Inspiration Photo
              </span>
              <span className="text-xs text-ivory/60">
                Your photo stays private on your device. Tap to browse image.
              </span>
            </button>
          ) : (
            <div className="space-y-3">
              <canvas
                ref={inspoCanvasRef}
                onClick={handleInspoTap}
                className="max-h-64 rounded-xl border border-royale-accent mx-auto block cursor-crosshair"
              />
                <div className="flex items-center justify-between text-xs text-ivory/65">
                  <span>Tap anywhere on your image to add that matched shade to My Palette</span>
                  <button
                    type="button"
                    onClick={() => inspoFileRef.current?.click()}
                    className="font-semibold text-ivory hover:text-gold hover:underline cursor-pointer"
                  >
                    Choose Another Photo
                  </button>
                </div>
              </div>
            )}

            {extractedSwatches.length > 0 && (
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="text-xs font-semibold text-ivory/80">
                    Closest Paint Shades (Tap to add to My Palette):
                  </p>
                  {onAddMultipleToPalette && (
                    <button
                      type="button"
                      onClick={() =>
                        onAddMultipleToPalette(
                          extractedSwatches.map((item) => ({
                            hex: item.nearest?.hex || item.hex,
                            name: item.nearest?.name || item.hex.toUpperCase(),
                            shadeCode: item.nearest?.shadeCode,
                            brand: item.nearest?.brand,
                            shade: item.nearest,
                          }))
                        )
                      }
                      className="text-[11px] font-semibold text-ivory hover:text-gold inline-flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add All to Palette</span>
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {extractedSwatches.map((item, i) => {
                    const swatchHex = item.nearest?.hex || item.hex;
                    const pinned = workingPalette.some(
                      (p) => p.hex.toLowerCase() === swatchHex.toLowerCase()
                    );
                    const palItem: WorkingPaletteItem = {
                      hex: swatchHex,
                      name: item.nearest?.name || swatchHex.toUpperCase(),
                      shadeCode: item.nearest?.shadeCode,
                      brand: item.nearest?.brand,
                      shade: item.nearest,
                    };
                    return (
                      <div
                        key={i}
                        onClick={() => {
                          onTogglePaletteItem(palItem);
                          setInspectedShade(palItem);
                        }}
                        className={`flex items-center justify-between gap-2 p-2 rounded-xl border text-left cursor-pointer bg-white transition-colors ${
                          pinned
                            ? 'border-ivory ring-1 ring-ivory'
                            : 'border-royale-accent hover:border-gold/60'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-8 h-8 rounded-lg border border-black/10 shrink-0"
                            style={{ backgroundColor: swatchHex }}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-ivory truncate">
                              {item.nearest?.name || item.hex}
                            </p>
                            <p className="text-[10px] font-mono text-ivory/55 truncate">
                              {item.nearest?.shadeCode || 'Custom Match'}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            pinned
                              ? 'bg-ivory text-gold border-ivory'
                              : 'bg-royale-surface text-ivory border-royale-accent'
                          }`}
                        >
                          {pinned ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-royale-accent flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="color"
                  value={customPickerHex}
                  onChange={(e) => setCustomPickerHex(e.target.value)}
                  aria-label="Pick any custom colour"
                  className="w-11 h-11 rounded-xl border border-royale-accent cursor-pointer shrink-0"
                />
                <div className="text-xs text-ivory/65 min-w-0">
                  <p className="font-semibold text-ivory">Custom Colour Picker</p>
                  <p className="truncate">
                    {customNearest
                      ? `Closest match: ${customNearest.name} (${customNearest.shadeCode})`
                      : `Custom colour ${customPickerHex.toUpperCase()}`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const item: WorkingPaletteItem = customNearest
                    ? {
                        hex: customNearest.hex,
                        name: customNearest.name,
                        shadeCode: customNearest.shadeCode,
                        brand: customNearest.brand,
                        shade: customNearest,
                      }
                    : {
                        hex: customPickerHex,
                        name: customPickerHex.toUpperCase(),
                        shade: null,
                      };
                  addItemToPalette(item);
                  setInspectedShade(item);
                }}
                className="min-h-[36px] px-3.5 rounded-lg bg-ivory hover:bg-[#122645] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              >
                <Plus className="w-3.5 h-3.5 text-gold" />
                <span>Add to My Palette</span>
              </button>
            </div>
          </div>
        )}

      {/* TAB 4: CURATED ROOM IDEAS */}
      {activeTab === 'ideas' && (
        <div className="space-y-3">
          <p className="text-xs text-ivory/65">
            Select a designer combination to preview on <span className="font-semibold text-ivory">{room.name}</span>:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {room.curatedPairings.map((preset) => (
              <div
                key={preset.name}
                onClick={() => onApplyRoomColors(preset.zoneColors, preset.zoneFinishes)}
                className="text-left rounded-xl bg-white border border-royale-accent hover:border-gold/60 p-3.5 transition-all cursor-pointer flex flex-col gap-2.5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-20 h-14 rounded-lg overflow-hidden border border-black/10 flex shrink-0">
                    {preset.zoneColors.map((hex, i) => (
                      <div key={i} className="flex-1 h-full" style={{ backgroundColor: hex }} />
                    ))}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-ivory">{preset.name}</p>
                    <p className="text-[11px] text-ivory/60 mt-1 leading-snug">{preset.desc}</p>
                  </div>
                </div>
                {onAddMultipleToPalette && (
                  <div className="flex justify-end pt-1 border-t border-royale-accent/50">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddMultipleToPalette(
                          preset.zoneColors.map((hex) => {
                            const hit = findNearestCatalogShade(hex, allPool);
                            return {
                              hex,
                              name: hit?.shade.name || hex.toUpperCase(),
                              shadeCode: hit?.shade.shadeCode,
                              brand: hit?.shade.brand,
                              shade: hit?.shade || null,
                            };
                          })
                        );
                      }}
                      className="text-[11px] font-semibold text-ivory/80 hover:text-gold inline-flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3 h-3 text-gold" />
                      <span>Add Trio to My Palette</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
