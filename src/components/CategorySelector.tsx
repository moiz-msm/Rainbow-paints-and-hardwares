import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, Award } from 'lucide-react';
import { brandDetails } from '../data';

interface CategorySelectorProps {
  categories: { name: string; slug: string; image?: string }[];
  activeCategory: string;
  onSelectCategory: (categoryName: string) => void;
  brands: string[];
  activeBrand: string;
  onSelectBrand: (brandName: string) => void;
}

export default function CategorySelector({
  categories,
  activeCategory,
  onSelectCategory,
  brands,
  activeBrand,
  onSelectBrand,
}: CategorySelectorProps) {
  const catScrollRef = useRef<HTMLDivElement>(null);
  const brandScrollRef = useRef<HTMLDivElement>(null);

  const scrollContainer = (direction: 'left' | 'right', ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -280 : 280;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-white/80 backdrop-blur-md border border-zinc-200/80 rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] mb-6">
      {/* Categories Row (Swiggy / Blinkit Style Horizontal Tabs) */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2 px-1">
          <h3 className="text-xs font-display font-bold uppercase tracking-[0.15em] text-zinc-500">
            Explore Categories
          </h3>
          <div className="flex items-center gap-1">
            <button
              onClick={() => scrollContainer('left', catScrollRef)}
              className="w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-colors shadow-xs"
              aria-label="Scroll left"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={() => scrollContainer('right', catScrollRef)}
              className="w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-colors shadow-xs"
              aria-label="Scroll right"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div
          ref={catScrollRef}
          className="flex items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth py-1 px-0.5"
          style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
        >
          {/* All Categories Pill */}
          <button
            onClick={() => onSelectCategory('All Categories')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-sans text-xs font-medium whitespace-nowrap transition-all shrink-0 ${
              activeCategory === 'All Categories'
                ? 'bg-[#1A365D] text-white shadow-md shadow-[#1A365D]/20 font-bold scale-[1.02]'
                : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-700'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>All Categories</span>
          </button>

          {categories.map((cat) => {
            const isSelected =
              activeCategory === cat.name ||
              activeCategory === 'All ' + cat.name ||
              (cat.name === 'Industrial Paint and Coatings' &&
                (activeCategory === 'Industrial' || activeCategory === 'All Industrial'));

            return (
              <button
                key={cat.slug}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-sans text-xs font-medium whitespace-nowrap transition-all shrink-0 ${
                  isSelected
                    ? 'bg-[#C59B47] text-white shadow-md shadow-[#C59B47]/25 font-bold scale-[1.02]'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-700'
                }`}
              >
                {cat.image && (
                  <img src={cat.image} alt="" className="w-4 h-4 object-contain shrink-0" />
                )}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brands Row */}
      <div>
        <div className="flex items-center justify-between mb-2 px-1 pt-2 border-t border-zinc-100">
          <h3 className="text-xs font-display font-bold uppercase tracking-[0.15em] text-zinc-500">
            Top Brands
          </h3>
          <div className="flex items-center gap-1">
            <button
              onClick={() => scrollContainer('left', brandScrollRef)}
              className="w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-colors shadow-xs"
              aria-label="Scroll left"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={() => scrollContainer('right', brandScrollRef)}
              className="w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-colors shadow-xs"
              aria-label="Scroll right"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div
          ref={brandScrollRef}
          className="flex items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth py-1 px-0.5"
          style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
        >
          {/* All Brands Pill */}
          <button
            onClick={() => onSelectBrand('All Brands')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-sans text-xs font-medium whitespace-nowrap transition-all shrink-0 ${
              activeBrand === 'All Brands'
                ? 'bg-[#1A365D] text-white shadow-md shadow-[#1A365D]/20 font-bold'
                : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-700'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>All Brands</span>
          </button>

          {brandDetails.map((brand) => {
            const isSelected = activeBrand === brand.name;
            return (
              <button
                key={brand.name}
                onClick={() => onSelectBrand(brand.name)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-sans text-xs font-medium whitespace-nowrap transition-all shrink-0 ${
                  isSelected
                    ? 'bg-[#C59B47] text-white shadow-md shadow-[#C59B47]/25 font-bold'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-700'
                }`}
              >
                {brand.logo ? (
                  <img src={brand.logo} alt="" className="w-4 h-4 object-contain bg-white rounded-xs p-0.5 shrink-0" />
                ) : null}
                <span>{brand.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
