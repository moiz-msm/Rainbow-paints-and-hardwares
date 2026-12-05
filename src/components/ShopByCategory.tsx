import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

import ResponsiveImage from './ResponsiveImage';
import { mockProducts, categoryImages } from '../data';

const baseCategories = [
  { name: 'Interior Paint', slug: 'interior-paint' },
  { name: 'Exterior Paint', slug: 'exterior-paint' },
  { name: 'Primers', slug: 'primers' },
  { name: 'Waterproofing', slug: 'waterproofing' },
  { name: 'Wood Finishes', slug: 'wood-finishes' },
  { name: 'Enamel Paint', slug: 'enamel-paint' },
  { name: 'Industrial Paint and Coatings', slug: 'industrial-paint-and-coatings' },
  { name: 'Painting Tools', slug: 'painting-tools' },
  { name: 'Thinners & Solvents', slug: 'thinners-&-solvents' },
  { name: 'Tile Adhesives', slug: 'tile-adhesives' },
  { name: 'PU Paint', slug: 'pu-paint' },
  { name: 'Epoxy Paint', slug: 'epoxy-paint' },
  { name: 'Synthetic Enamels', slug: 'synthetic-enamels' },
  { name: 'Power Tools', slug: 'power-tools' }
];

const categories = baseCategories.map((cat) => {
  const image = categoryImages[cat.name] || 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=600';
  return {
    ...cat,
    image,
  };
});

export default function ShopByCategory() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

  React.useEffect(() => {
    const checkScroll = () => {
      if (scrollRef.current) {
        setCanScroll(scrollRef.current.scrollWidth > scrollRef.current.clientWidth);
      }
    };
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
    if (scrollWidth > clientWidth) {
      const progress = scrollLeft / (scrollWidth - clientWidth);
      setScrollProgress(progress);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -250 : 250;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-8 sm:py-12 border-t border-gold/10 overflow-hidden bg-gradient-to-b from-white/60 to-royale-surface">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8 flex flex-col items-center text-center"
        >
          <h2 className="text-xl sm:text-2xl font-serif font-medium mb-2 tracking-tight leading-tight text-center text-[#1A365D]">
            Shop By <span className="text-gradient italic">Category</span>
          </h2>
          <p className="text-[10px] sm:text-xs text-[#1A365D]/70 max-w-xl mx-auto font-sans font-light leading-relaxed">
            Wall painting, industrial paint & coatings, waterproofing, wood and hardwares.
          </p>
        </motion.div>
        
        <div className="relative mt-2 flex items-center group">
          <button 
            onClick={() => scroll('left')}
            className="absolute -left-2 sm:-left-4 z-10 w-8 h-8 rounded-full bg-white border border-zinc-200 text-ivory flex items-center justify-center hover:bg-zinc-50 hover:border-gold/50 hover:text-gold transition-all opacity-0 group-hover:opacity-100 shadow-sm"
            aria-label="Scroll left"
          >
            <ChevronLeft size={16} />
          </button>
          
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto gap-4 sm:gap-6 lg:gap-8 px-2 py-4 scroll-smooth w-full"
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          >
            <style>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            {categories.map((category, index) => (
              <Link 
                key={`${category.slug}-${index}`} 
                to={`/c/${category.slug}`}
                className="flex-shrink-0 flex flex-col items-center gap-3 w-[110px] sm:w-[130px] lg:w-[150px] group/cat"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-sm border border-zinc-200/50 group-hover/cat:shadow-[0_12px_30px_rgba(184,151,90,0.2)] group-hover/cat:border-gold/50 transition-all duration-300 relative bg-white">
                  <ResponsiveImage
                    src={category.image}
                    alt={category.name}
                    width={150}
                    height={150}
                    sizes="(max-width: 640px) 110px, 150px"
                    className="w-full h-full object-contain p-2 group-hover/cat:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/cat:opacity-100 transition-opacity duration-300" />
                </div>
                <span className="font-serif font-medium text-[11px] sm:text-xs lg:text-sm text-center leading-tight text-[#1A365D] group-hover/cat:text-gold transition-colors">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>

          <button 
            onClick={() => scroll('right')}
            className="absolute -right-2 sm:-right-4 z-10 w-8 h-8 rounded-full bg-white border border-zinc-200 text-ivory flex items-center justify-center hover:bg-zinc-50 hover:border-gold/50 hover:text-gold transition-all opacity-0 group-hover:opacity-100 shadow-sm"
            aria-label="Scroll right"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
