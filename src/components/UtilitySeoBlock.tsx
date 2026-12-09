import React from 'react';
import { Link } from 'react-router-dom';
import { VISUALIZER_FAQS } from '../utils/toolSeo';

interface UtilitySeoBlockProps {
  page: 'visualizer' | 'calculator' | 'compare';
}

export default function UtilitySeoBlock({ page }: UtilitySeoBlockProps) {
  const contentMap = {
    visualizer: (
      <>
        <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#1A365D] mb-4">
          Free AI <span className="text-gold">Home Paint &amp; Colour Visualiser</span> Online
        </h2>
        <p className="mb-4">
          Paint your house online free before buying a single tin. Our browser-based{' '}
          <strong>AI paint colour visualiser</strong> lets homeowners, architects, and interior designers preview real paint shades and wall textures across 32 high-resolution living rooms, bedrooms, kitchens, home exteriors, compound walls, woodwork doors, and pitched roof tiles — with zero app download required.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 not-prose">
          <div className="rounded-xl border border-royale-accent/60 bg-royale-surface/40 p-5">
            <h3 className="text-base font-serif font-semibold text-[#1A365D] mb-2">
              Upload Your Room Photo &amp; Mask Surfaces
            </h3>
            <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
              Use the <strong>Upload Photo</strong> studio to test colours directly on your own wall photos. Drop smart surface pins on living room walls, ceilings, pillars, or house elevations and switch shades in real time while preserving natural shadows and lighting.
            </p>
          </div>
          <div className="rounded-xl border border-royale-accent/60 bg-royale-surface/40 p-5">
            <h3 className="text-base font-serif font-semibold text-[#1A365D] mb-2">
              Colour Visualizer from HEX &amp; Official Shade Cards
            </h3>
            <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
              Preview any custom <strong>#HEX colour code</strong> alongside 5,850+ official{' '}
              <Link to="/colours/asian-paints" className="underline hover:text-gold">
                Asian Paints
              </Link>
              ,{' '}
              <Link to="/colours/berger-paints" className="underline hover:text-gold">
                Berger Paints
              </Link>
              , MRF, and RAL Classic shades, plus 35+{' '}
              <Link to="/textures" className="underline hover:text-gold">
                wall texture designs
              </Link>{' '}
              including Royale Play Stucco, Dune, Velvet, and Apex Duracast.
            </p>
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-serif font-medium text-[#1A365D] mt-8 mb-3">
          Frequently Asked Questions — Online Paint Colour Visualiser
        </h3>
        <div className="space-y-4 not-prose">
          {VISUALIZER_FAQS.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-royale-accent/60 bg-royale-surface/25 p-4"
            >
              <h4 className="text-sm font-semibold text-[#1A365D]">{faq.question}</h4>
              <p className="text-xs sm:text-sm text-ivory/75 mt-1.5 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </>
    ),
    calculator: (
      <>
        <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#1A365D] mb-6">
          Accurate <span className="text-gold">Paint Cost Calculator</span> & Estimator
        </h2>
        <p className="mb-4">
          Planning a home makeover? Use our free <strong>paint cost calculator</strong> to accurately estimate the amount of paint required and the total budget for your project. Whether you are painting a single accent wall or calculating the <strong>wall painting cost per square foot</strong> for a full exterior renovation, our tool provides precise wholesale pricing.
        </p>
        <h3 className="text-xl font-serif font-medium text-[#1A365D] mt-8 mb-4">
          Calculate <span className="text-gold">Square Footage & Paint Required</span>
        </h3>
        <p className="mb-4">
          Stop over-buying or running out of paint mid-project. By entering your room dimensions (length, width, and height) and subtracting doors and windows, our <strong>home painting price calculator</strong> accurately calculates the square footage and recommends the exact number of liters required for primer, putty, and topcoats.
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>Asian Paints Cost Calculator:</strong> Get instant price estimates based on live wholesale rates for products like Royale Glitz and Ultima Protek.</li>
          <li><strong>Material Breakdown:</strong> See exactly how much putty, primer, and emulsion you will need.</li>
          <li><strong>Budget Management:</strong> Compare costs between luxury finishes and standard emulsions to stay within budget.</li>
        </ul>
      </>
    ),
    compare: (
      <>
        <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#1A365D] mb-6">
          <span className="text-gold">Compare Paints</span>: Asian Paints vs Berger vs MRF
        </h2>
        <p className="mb-4">
          Finding the perfect paint can be overwhelming with so many options on the market. Our <strong>paint comparison tool</strong> lets you evaluate industry-leading products side-by-side. If you have ever wondered about <strong>Asian Paints Royale vs Berger Silk Glamour</strong> or need to find the best exterior emulsion, this tool breaks down the specifications for you.
        </p>
        <h3 className="text-xl font-serif font-medium text-[#1A365D] mt-8 mb-4">
          Make an <span className="text-gold">Informed Decision</span>
        </h3>
        <p className="mb-4">
          Don't just buy based on brand names; compare the actual properties that matter. You can evaluate coverage area, washability, finish (matte, soft sheen, or high gloss), warranty periods, and <strong>paint price comparisons</strong> directly on one screen.
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>Best Emulsion Paint Comparison:</strong> See which interior paint offers the highest stain resistance and washability.</li>
          <li><strong>Price vs. Value:</strong> Analyze cost-per-liter versus coverage area to find the most economical choice.</li>
          <li><strong>Feature Breakdown:</strong> Compare anti-algal properties, mold resistance, and durability ratings.</li>
        </ul>
      </>
    )
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-16 bg-white rounded-xl shadow-sm border border-royale-accent/30 mt-12 mb-8">
      <div className="prose prose-sm sm:prose-base max-w-none text-royale-text/80">
        {contentMap[page]}
      </div>
    </div>
  );
}
