import React from 'react';
import { Link } from 'react-router-dom';

export default function PaintingServiceSeoBlock() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-16 bg-white border-t border-royale-accent/30">
      <div className="prose prose-sm sm:prose-base max-w-none text-royale-text/80">
        <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#1A365D] mb-6">
          Professional <span className="text-gold">Home &amp; Texture Painting Services</span> in Coimbatore
        </h2>
        <p className="mb-4">
          Upgrade your home's aesthetic with the <strong>best painting contractors in Coimbatore</strong>. At Rainbow Paints, we offer an end-to-end painting solution—from expert color consultation and digital visualization to mechanized, dust-free sanding and professional execution. Whether you need an <strong>interior wall painting service</strong> for your living room, bespoke{' '}
          <Link to="/services/texture-design-painting" className="text-gold font-semibold hover:underline">
            wall texture design painting (Limewash, Venetian Stucco, Royale Play &amp; Raw Concrete)
          </Link>
          , or a complete <strong>exterior painting and waterproofing</strong> overhaul, our trained painters deliver flawless results.
        </p>
        
        <h3 className="text-xl font-serif font-medium text-[#1A365D] mt-8 mb-4">
          Why Choose Our <span className="text-gold">Painting Contractors?</span>
        </h3>
        <p className="mb-4">
          Unlike unverified local painters, we are a trusted wholesale paint dealer providing 100% genuine, unadulterated products directly from our warehouse. Our <strong>professional painters near you</strong> are equipped with modern tools to ensure accurate application and minimal disruption to your daily life. We cover masking, painting, and post-painting cleanup.
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>Laser-Precise Measurement:</strong> No hidden costs; pay only for the exact square footage painted.</li>
          <li><strong>Direct Dealer Materials:</strong> Genuine products from Asian Paints, Berger, and Dr. Fixit at factory prices.</li>
          <li><strong>Mechanized Dust-Free Process:</strong> We use vacuum-assisted sanding to keep your home clean and healthy.</li>
        </ul>

        <h3 className="text-xl font-serif font-medium text-[#1A365D] mt-8 mb-4">
          Comprehensive <span className="text-gold">Texture, Painting &amp; Waterproofing</span>
        </h3>
        <p className="mb-4">
          From residential to commercial spaces, our team handles designer <strong>accent wall textures and exterior stone finishes</strong>, intricate <strong>wood and metal polishing</strong>, heavy-duty <strong>industrial flooring coatings</strong>, and advanced dampness treatments. Book a free site visit today, and let our experts provide a transparent estimate and digital color previews for your project.
        </p>
      </div>
    </div>
  );
}
