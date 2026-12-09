import React, { useMemo, useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Check, Eraser, Pencil, Trash2, X } from 'lucide-react';
import {
  EXTERIOR_CATEGORY_ORDER,
  INTERIOR_CATEGORY_ORDER,
  type SemanticWallSurface,
  type SurfaceCategoryId,
  type SurfaceCategoryMeta,
} from '../../lib/visualizer/semanticMaskLoader';
import { getSheenSpec, type PaintSheenId } from '../../lib/visualizer/multiSurfaceCompositor';
import type { Shade } from '../../services/shadeService';
import type { FinishMaterial } from '../../lib/visualizer/pbrTextures';

export interface AssignedSurfacePaint {
  hex: string;
  shade: Shade | null;
  finish: FinishMaterial;
  sheen?: PaintSheenId;
}

interface CategorizedSurfaceSelectorProps {
  roomId: string;
  isExterior: boolean;
  surfaces: SemanticWallSurface[];
  paintMap: Record<number, AssignedSurfacePaint>;
  selectedSurfaceIds: number[];
  onSelectSurface: (surfaceId: number) => void;
  onSelectCategoryAll: (surfaceIds: number[]) => void;
  onClearSurface: (surfaceId: number) => void;
  onClearCategory: (surfaceIds: number[]) => void;
  onRenameSurface?: (surfaceId: number, newLabel: string) => void;
  onDeleteSurface?: (surfaceId: number) => void;
  customHeading?: string;
}

interface CategoryGroup {
  meta: SurfaceCategoryMeta;
  items: SemanticWallSurface[];
}

export default function CategorizedSurfaceSelector({
  roomId,
  isExterior,
  surfaces,
  paintMap,
  selectedSurfaceIds,
  onSelectSurface,
  onSelectCategoryAll,
  onClearSurface,
  onClearCategory,
  onRenameSurface,
  onDeleteSurface,
  customHeading,
}: CategorizedSurfaceSelectorProps) {
  const groups = useMemo<CategoryGroup[]>(() => {
    const order = isExterior ? EXTERIOR_CATEGORY_ORDER : INTERIOR_CATEGORY_ORDER;
    const byCategory = new Map<SurfaceCategoryId, SemanticWallSurface[]>();

    for (const s of surfaces) {
      const list = byCategory.get(s.category) || [];
      list.push(s);
      byCategory.set(s.category, list);
    }

    const result: CategoryGroup[] = [];
    for (const meta of order) {
      const items = byCategory.get(meta.id);
      if (items && items.length > 0) {
        result.push({ meta, items });
      }
    }

    for (const [catId, items] of byCategory.entries()) {
      if (result.some((g) => g.meta.id === catId) || items.length === 0) continue;
      result.push({
        meta: {
          id: catId,
          label: catId.replace(/_/g, ' '),
          shortLabel: catId.replace(/_/g, ' '),
          description: '',
        },
        items,
      });
    }

    return result;
  }, [surfaces, isExterior]);

  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});
  const [editingSurfaceId, setEditingSurfaceId] = useState<number | null>(null);
  const [draftLabel, setDraftLabel] = useState<string>('');

  // Keep layout crisp: expand all categories for <= 8 surfaces; for 10+ surface models expand primary categories + Ceilings
  useEffect(() => {
    const next: Record<string, boolean> = {};
    const expandAllDefault = surfaces.length <= 8;
    groups.forEach((g, idx) => {
      next[g.meta.id] =
        expandAllDefault ||
        idx < 2 ||
        g.meta.id === 'ceiling' ||
        g.meta.id === 'roof_tiles' ||
        g.meta.id === 'woodwork';
    });
    setExpandedMap(next);
  }, [roomId, groups.length, surfaces.length]);

  // Automatically expand whichever category contains a directly tapped surface on the canvas
  useEffect(() => {
    if (selectedSurfaceIds.length === 0) return;
    const selectedSet = new Set(selectedSurfaceIds);
    setExpandedMap((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const g of groups) {
        if (g.items.some((i) => selectedSet.has(i.id)) && !next[g.meta.id]) {
          next[g.meta.id] = true;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [selectedSurfaceIds, groups]);

  const toggleExpand = (catId: string) => {
    setExpandedMap((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const allExpanded = groups.length > 0 && groups.every((g) => expandedMap[g.meta.id]);
  const handleToggleAll = () => {
    const target = !allExpanded;
    const next: Record<string, boolean> = {};
    for (const g of groups) next[g.meta.id] = target;
    setExpandedMap(next);
  };

  if (groups.length === 0) return null;

  const paintedTotal = surfaces.filter((s) => Boolean(paintMap[s.id])).length;

  return (
    <div className="space-y-2 pt-1">
      <div className="flex items-center justify-between gap-2 text-xs text-ivory/70">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-ivory truncate">
            {customHeading ||
              (isExterior ? 'Exterior Architectural Surfaces' : 'Interior Architectural Surfaces')}
          </span>
          <span className="tabular-nums text-[11px] text-ivory/55 shrink-0">
            · {surfaces.length} {surfaces.length === 1 ? 'surface' : 'surfaces'}
            {paintedTotal > 0 ? ` · ${paintedTotal} painted` : ''}
          </span>
        </div>

        <button
          type="button"
          onClick={handleToggleAll}
          className="text-[11px] font-semibold text-gold hover:text-ivory cursor-pointer whitespace-nowrap shrink-0 transition-colors"
        >
          {allExpanded ? 'Collapse All' : 'Expand All'}
        </button>
      </div>

      {/* Categorized Expandable Surface List — hairline dividers, zero pill clutter */}
      <div className="border border-royale-accent rounded-xl divide-y divide-royale-accent/80 bg-white overflow-hidden">
        {groups.map(({ meta, items }) => {
          const isOpen = expandedMap[meta.id] ?? true;
          const catIds = items.map((i) => i.id);
          const allCatSelected =
            catIds.length > 0 && catIds.every((id) => selectedSurfaceIds.includes(id));
          const someCatSelected = catIds.some((id) => selectedSurfaceIds.includes(id));
          const paintedInCat = items.filter((i) => Boolean(paintMap[i.id]));
          const uniqueHexes = Array.from(new Set(paintedInCat.map((i) => paintMap[i.id].hex)));

          return (
            <div key={meta.id} className="bg-white">
              {/* Category Header Row */}
              <div
                className={`flex items-center justify-between gap-2 px-3 py-2.5 transition-colors ${
                  someCatSelected
                    ? 'bg-royale-surface/90'
                    : 'bg-royale-surface/40 hover:bg-royale-surface/75'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(meta.id)}
                  aria-expanded={isOpen}
                  className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer py-0.5"
                >
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-ivory/60 shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-ivory/60 shrink-0" />
                  )}

                  <span className="text-xs font-semibold text-ivory truncate">{meta.label}</span>

                  <span className="text-[11px] text-ivory/50 tabular-nums shrink-0">
                    · {items.length}
                  </span>

                  {uniqueHexes.length > 0 && (
                    <span className="flex items-center -space-x-1 ml-1 shrink-0">
                      {uniqueHexes.slice(0, 4).map((hx) => (
                        <span
                          key={hx}
                          className="w-3.5 h-3.5 rounded-full border border-white shadow-xs"
                          style={{ backgroundColor: hx }}
                        />
                      ))}
                    </span>
                  )}
                </button>

                <div className="flex items-center gap-1.5 shrink-0">
                  {paintedInCat.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onClearCategory(catIds)}
                      title={`Reset all ${meta.label} to original neutral`}
                      aria-label={`Reset all ${meta.label}`}
                      className="h-7 px-2 rounded-md text-[11px] font-medium text-ivory/55 hover:text-ivory hover:bg-black/5 inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
                    >
                      <Eraser className="w-3 h-3" />
                      <span className="hidden sm:inline">Clear</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectCategoryAll(catIds)}
                    className={`h-7 px-2.5 rounded-md text-[11px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                      allCatSelected
                        ? 'bg-ivory text-white'
                        : 'bg-white border border-royale-accent text-ivory hover:border-gold/70'
                    }`}
                  >
                    {allCatSelected
                      ? 'Selected'
                      : items.length > 1
                      ? `Select All (${items.length})`
                      : 'Select'}
                  </button>
                </div>
              </div>

              {/* Expanded Individual Architectural Surfaces */}
              {isOpen && (
                <div className="divide-y divide-royale-accent/45">
                  {items.map((surf) => {
                    const isSel = selectedSurfaceIds.includes(surf.id);
                    const painted = paintMap[surf.id];
                    const showFinish =
                      painted?.finish &&
                      painted.finish.name !== 'Smooth Interior Matte' &&
                      painted.finish.id !== 'smooth_matte';
                    const sheenLabel =
                      painted && !showFinish && painted.sheen && painted.sheen !== 'matt'
                        ? getSheenSpec(painted.sheen).shortLabel
                        : null;

                    return (
                      <div
                        key={surf.id}
                        onClick={() => onSelectSurface(surf.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectSurface(surf.id);
                          }
                        }}
                        className={`min-h-[44px] pl-8 pr-3 py-2 flex items-center justify-between gap-2.5 cursor-pointer transition-colors select-none ${
                          isSel
                            ? 'bg-ivory text-white'
                            : 'bg-white text-ivory hover:bg-royale-surface/55'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <span
                            className={`w-6 h-6 rounded-md border shrink-0 flex items-center justify-center ${
                              painted
                                ? 'border-black/20 shadow-xs'
                                : isSel
                                ? 'border-white/45 bg-white/15'
                                : 'border-dashed border-ivory/35 bg-royale-surface/60'
                            }`}
                            style={painted ? { backgroundColor: painted.hex } : undefined}
                          >
                            {isSel && !painted && (
                              <Check className="w-3.5 h-3.5 text-white stroke-[2.75]" />
                            )}
                          </span>

                          <div className="min-w-0 flex-1">
                            {editingSurfaceId === surf.id && onRenameSurface ? (
                              <form
                                onClick={(e) => e.stopPropagation()}
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  const trimmed = draftLabel.trim();
                                  if (trimmed) onRenameSurface(surf.id, trimmed);
                                  setEditingSurfaceId(null);
                                }}
                                className="flex items-center gap-1.5"
                              >
                                <input
                                  type="text"
                                  value={draftLabel}
                                  maxLength={48}
                                  autoFocus
                                  onChange={(e) => setDraftLabel(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Escape') {
                                      e.stopPropagation();
                                      setEditingSurfaceId(null);
                                    }
                                  }}
                                  className="min-w-0 flex-1 h-7 px-2 rounded-md border border-gold bg-white text-xs font-semibold text-ivory focus:outline-none"
                                />
                                <button
                                  type="submit"
                                  aria-label="Save surface name"
                                  className="w-7 h-7 rounded-md bg-gold text-white flex items-center justify-center shrink-0 cursor-pointer"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingSurfaceId(null)}
                                  aria-label="Cancel rename"
                                  className="w-7 h-7 rounded-md bg-black/10 text-ivory flex items-center justify-center shrink-0 cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </form>
                            ) : (
                              <>
                                <p className="text-xs font-semibold truncate leading-tight">
                                  {surf.label}
                                </p>
                                <p
                                  className={`text-[11px] truncate mt-0.5 tabular-nums ${
                                    isSel ? 'text-white/80' : 'text-ivory/60'
                                  }`}
                                >
                                  {painted ? (
                                    <>
                                      {painted.shade
                                        ? `${painted.shade.name} · ${painted.shade.shadeCode}`
                                        : painted.hex.toUpperCase()}
                                      {showFinish ? ` · ${painted.finish.name}` : ''}
                                      {sheenLabel ? ` · ${sheenLabel}` : ''}
                                    </>
                                  ) : (
                                    'Original neutral'
                                  )}
                                </p>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5 shrink-0">
                          {onRenameSurface && editingSurfaceId !== surf.id && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingSurfaceId(surf.id);
                                setDraftLabel(surf.label);
                              }}
                              title={`Rename ${surf.label}`}
                              aria-label={`Rename ${surf.label}`}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                                isSel
                                  ? 'text-white/75 hover:text-white hover:bg-white/15'
                                  : 'text-ivory/45 hover:text-ivory hover:bg-black/5'
                              }`}
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {painted && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onClearSurface(surf.id);
                              }}
                              title={`Reset ${surf.label} to original neutral`}
                              aria-label={`Reset ${surf.label}`}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                                isSel
                                  ? 'text-white/75 hover:text-white hover:bg-white/15'
                                  : 'text-ivory/45 hover:text-ivory hover:bg-black/5'
                              }`}
                            >
                              <Eraser className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {onDeleteSurface && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onDeleteSurface(surf.id);
                              }}
                              title={`Remove ${surf.label} mask`}
                              aria-label={`Remove ${surf.label}`}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                                isSel
                                  ? 'text-white/75 hover:text-red-200 hover:bg-white/15'
                                  : 'text-ivory/45 hover:text-red-600 hover:bg-red-50'
                              }`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
