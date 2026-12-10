import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import VisualizerSection from '../components/VisualizerSection';
import UtilitySeoBlock from '../components/UtilitySeoBlock';
import { Info, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import { analytics, db } from '../lib/firebase';
import { logEvent } from 'firebase/analytics';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useAuthStore } from '../store/useAuthStore';
import { getVisualizerSeoData } from '../utils/toolSeo';

export default function VisualizerPage() {
  const seo = getVisualizerSeoData();

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'view_visualizer', {
        page_path: '/visualizer',
        page_title: 'Color Visualizer',
      });
    }

    const user = useAuthStore.getState().user;
    addDoc(collection(db, 'analytics_events'), {
      type: 'view_visualizer',
      userId: user ? user.uid : null,
      timestamp: serverTimestamp(),
    }).catch(console.warn);
  }, []);

  return (
    <div className="pt-16 sm:pt-22 pb-16 bg-royale-bg min-h-screen text-ivory">
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        url={seo.canonical}
        schema={seo.schemas}
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mb-5">
        {/* Clean Unboxed Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-ivory/55 mb-3"
        >
          <Link to="/" className="hover:text-ivory transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
          <span className="font-semibold text-ivory">Colour Visualiser</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-medium tracking-tight text-ivory leading-tight">
              Free AI Home Paint &amp; Colour Visualiser
            </h1>
            <p className="text-xs sm:text-sm text-ivory/70 mt-1">
              Paint your house online free — upload your own photo for one-tap AI wall detection with unlimited surfaces, test any #HEX colour code, or preview 32 interiors, facades, woodwork &amp; roof tiles with Asian Paints &amp; Berger shades and wall textures.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/colours"
              className="min-h-[40px] px-4 rounded-xl border border-royale-accent bg-white hover:border-gold/60 hover:bg-royale-surface text-xs font-semibold text-ivory flex items-center whitespace-nowrap transition-colors"
            >
              Browse Colours
            </Link>
            <Link
              to="/textures"
              className="min-h-[40px] px-4 rounded-xl border border-royale-accent bg-white hover:border-gold/60 hover:bg-royale-surface text-xs font-semibold text-ivory flex items-center whitespace-nowrap transition-colors"
            >
              Texture Catalogue
            </Link>
          </div>
        </div>
      </div>

      <VisualizerSection />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mt-6">
        <div className="flex items-start gap-2 px-4 py-3 rounded-xl bg-royale-surface border border-royale-accent text-xs text-ivory/75">
          <Info className="w-4 h-4 text-gold shrink-0 mt-0.5" />
          <p>
            Screen colours vary with brightness and wall texture. Confirm your final choice with a physical shade card before ordering.
          </p>
        </div>
      </div>

      <UtilitySeoBlock page="visualizer" />
    </div>
  );
}
