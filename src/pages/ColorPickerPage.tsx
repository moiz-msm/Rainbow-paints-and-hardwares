import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import ColorPickerMatcher from '../components/ColorPickerMatcher';
import { getColorPickerSeoData } from '../utils/toolSeo';

export default function ColorPickerPage() {
  const seoData = useMemo(() => getColorPickerSeoData(), []);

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
        {/* Whisper-Quiet Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-ivory/55 mb-5 h-5 overflow-hidden whitespace-nowrap"
        >
          <Link to="/" className="hover:text-ivory transition-colors shrink-0">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
          <Link to="/colours" className="hover:text-ivory transition-colors shrink-0">
            Browse Colours
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
          <span className="font-medium text-ivory truncate">Colour Picker &amp; Matcher</span>
        </nav>

        {/* Minimal Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-[40px] font-serif font-medium tracking-[-0.02em] text-ivory leading-[1.12]">
              Colour Picker &amp; Cross-Brand Matcher
            </h1>
            <p className="text-sm text-ivory/65 mt-2 leading-relaxed">
              Select a shade from any brand to find its closest equivalents across Asian Paints, Berger, MRF &amp; RAL Classic—or upload a photo to extract and match real colours instantly.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/colours"
              className="min-h-[42px] px-4 rounded-full border border-royale-accent bg-white hover:border-gold/60 text-xs font-medium text-ivory flex items-center whitespace-nowrap transition-colors"
            >
              Browse 5,850+ Shades
            </Link>
            <Link
              to="/visualizer"
              className="min-h-[42px] px-5 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shadow-[0_6px_18px_-8px_rgba(26,54,93,0.45)] transition-colors"
            >
              <span>Room Visualiser</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Main Interactive Colour Picker & Photo Matcher Studio */}
        <ColorPickerMatcher />

        {/* Clean SEO & Helpful FAQs Section */}
        <section className="mt-16 pt-12 border-t border-royale-accent">
          <h2 className="text-2xl sm:text-[28px] font-serif font-medium text-ivory mb-6">
            Colour Matching &amp; Photo Picker FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {seoData.faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-white border border-royale-accent rounded-2xl p-5 sm:p-6"
              >
                <h3 className="text-sm font-semibold text-ivory leading-snug">
                  {faq.question}
                </h3>
                <p className="text-xs text-ivory/65 mt-2 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
