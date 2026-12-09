import React, { useMemo, useState } from 'react';
import { Camera, Check, ArrowUpRight, Sparkles } from 'lucide-react';
import {
  PREVIEW_CATEGORIES,
  ROOM_PRESETS,
  type PreviewCategoryId,
  type RoomPreset,
} from '../../lib/visualizer/roomPresets';

interface PreviewModelLibraryProps {
  activeRoomId: string;
  isPhotoMode: boolean;
  onSelectRoom: (room: RoomPreset) => void;
  onUploadOwnPhoto: () => void;
}

export default function PreviewModelLibrary({
  activeRoomId,
  isPhotoMode,
  onSelectRoom,
  onUploadOwnPhoto,
}: PreviewModelLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<PreviewCategoryId>('all');

  const categoryCounts = useMemo(() => {
    const counts: Record<PreviewCategoryId, number> = {
      all: ROOM_PRESETS.length,
      living: 0,
      bedroom: 0,
      kitchen: 0,
      other_interiors: 0,
      exterior: 0,
      commercial: 0,
    };
    for (const r of ROOM_PRESETS) {
      counts[r.category] += 1;
    }
    return counts;
  }, []);

  const visibleScenes = useMemo(() => {
    if (activeCategory === 'all') return ROOM_PRESETS;
    return ROOM_PRESETS.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="space-y-6">
      {/* Editorial Header + Upload Own Photo Action */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Architectural Preview Library · {ROOM_PRESETS.length} Blank-Canvas Scenes</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-medium tracking-tight text-ivory leading-tight">
            Select a Space to Visualize
          </h2>
          <p className="text-xs sm:text-sm text-ivory/70 max-w-2xl leading-relaxed">
            Every interior, facade, and commercial scene starts with neutral matte-white walls so every shade renders true under natural daylight and shadows.
          </p>
        </div>

        <button
          type="button"
          onClick={onUploadOwnPhoto}
          className="min-h-[46px] px-5 py-2.5 rounded-xl bg-ivory hover:bg-[#122645] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-xs transition-colors shrink-0"
        >
          <Camera className="w-4 h-4 text-gold shrink-0" />
          <span>Upload Your Own Photo</span>
        </button>
      </div>

      {/* Category Filter Tabs — Zero horizontal scroll, stacked numeric counts, zero scroll jump */}
      <div
        role="tablist"
        aria-label="Preview scene categories"
        className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2 border-y border-royale-accent/80 py-3"
      >
        {PREVIEW_CATEGORIES.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(tab.id)}
              className={`min-h-[54px] px-2.5 py-2 rounded-xl border text-center flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
                isActive
                  ? 'bg-ivory border-ivory text-white shadow-xs'
                  : 'bg-royale-surface/65 border-royale-accent text-ivory hover:border-gold/60 hover:bg-royale-surface'
              }`}
            >
              <span className="text-xs font-semibold leading-tight tracking-tight">
                {tab.label}
              </span>
              <span
                className={`text-[11px] font-mono tabular-nums ${
                  isActive ? 'text-gold font-bold' : 'text-ivory/55'
                }`}
              >
                {categoryCounts[tab.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Image-First Grid: 2-col on mobile, 2-col on sm, 3-col on lg */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {visibleScenes.map((scene) => {
          const isCurrent = !isPhotoMode && activeRoomId === scene.id;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onSelectRoom(scene)}
              className={`group text-left rounded-2xl overflow-hidden bg-white border transition-all duration-300 cursor-pointer flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                isCurrent
                  ? 'border-ivory ring-2 ring-ivory shadow-md'
                  : 'border-royale-accent hover:border-gold/70 hover:shadow-md hover:-translate-y-0.5'
              }`}
            >
              {/* Landscape Architectural Thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-royale-surface">
                <img
                  src={scene.thumbUrl}
                  alt={scene.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Minimal Category Label */}
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-white/92 backdrop-blur-xs text-[10px] font-semibold uppercase tracking-wider text-ivory shadow-xs">
                  {scene.categoryLabel}
                </span>

                {/* Active or Hover Launch Indicator */}
                {isCurrent ? (
                  <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-ivory text-white flex items-center justify-center shadow-sm">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                ) : (
                  <span className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/95 text-ivory flex items-center justify-center shadow-sm opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>

              {/* Clean Editorial Caption */}
              <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between gap-1">
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-ivory leading-snug group-hover:text-gold transition-colors line-clamp-2">
                    {scene.name}
                  </h3>
                  <p className="hidden sm:block text-xs text-ivory/60 mt-1 line-clamp-1">
                    {scene.subtitle}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
