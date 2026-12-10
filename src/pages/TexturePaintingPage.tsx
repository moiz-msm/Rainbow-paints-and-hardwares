import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  Layers,
  MapPin,
  MessageSquare,
  Paintbrush,
  Pipette,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import ServiceInfo from '../components/ServiceInfo';
import LeadCaptureForm from '../components/LeadCaptureForm';
import { FaqAccordion } from '../components/FaqSection';
import TrustStats from '../components/TrustStats';
import PaintingServiceSeoBlock from '../components/PaintingServiceSeoBlock';
import {
  getTextureServiceSeoData,
  TEXTURE_SERVICE_NEIGHBORHOODS,
} from '../utils/toolSeo';

interface TrendingTextureStyle {
  id: string;
  title: string;
  eyebrow: string;
  priceRange: string;
  bestFor: string;
  products: string;
  description: string;
  image: string;
  catalogueLink: string;
  visualizerLink: string;
}

const TRENDING_TEXTURE_STYLES: TrendingTextureStyle[] = [
  {
    id: 'limewash',
    title: 'Organic Limewash & Wabi-Sabi Plaster',
    eyebrow: 'Most Searched 2026 Trend',
    priceRange: '₹70 – ₹120 / sq.ft',
    bestFor: 'Bedrooms · Minimalist Living Rooms · Dining Spaces',
    products: 'Asian Paints Calcecruda · Nilaya Arc Pearlescent & Matt',
    description:
      'Breathable, low-VOC mineral lime finishes with soft cloud-like brush movement and warm earthy patina that bounces natural light calmly across rooms.',
    image: '/textures/ap_royale_play_calcecruda/v-1.jpg',
    catalogueLink: '/textures/royale-play-calcecruda',
    visualizerLink: '/visualizer?finish=ap_royale_play_calcecruda',
  },
  {
    id: 'stucco',
    title: 'Italian Venetian Stucco & Mirror Marble',
    eyebrow: 'Luxury Villa Signature',
    priceRange: '₹95 – ₹160 / sq.ft',
    bestFor: 'Double-Height Foyers · Living Halls · Hotel Lobbies',
    products: 'Royale Play Stucco Mirror & Marble · Marmorino · Silk GlamArt Stucco',
    description:
      'Multi-layered slaked-lime mineral plaster burnished with a Venetian steel trowel for seamless veined stone depth and luminous polished marble sheen.',
    image: '/textures/ap_royale_play_stucco/v-1.jpg',
    catalogueLink: '/textures/royale-play-stucco-mirror',
    visualizerLink: '/visualizer?finish=ap_royale_play_stucco',
  },
  {
    id: 'concrete',
    title: 'Raw Architectural Concrete & Microcement',
    eyebrow: 'Modern Accent Walls',
    priceRange: '₹75 – ₹130 / sq.ft',
    bestFor: 'TV Unit Backdrops · Executive Offices · Loft Studios',
    products: 'Royale Play Archi Concrete · Lithos · Antico',
    description:
      'Authentic shuttered-cement character with tactile micro-pitting and subtle grey tonal depth—pairs effortlessly with teak wood slats and warm cove LEDs.',
    image: '/textures/ap_royale_play_archi_concrete/v-1.jpg',
    catalogueLink: '/textures/royale-play-archi-concrete',
    visualizerLink: '/visualizer?finish=ap_royale_play_archi_concrete',
  },
  {
    id: 'metallic',
    title: 'Royale Play Metallic, Dune & Safari Effects',
    eyebrow: 'Statement Feature Walls',
    priceRange: '₹55 – ₹115 / sq.ft',
    bestFor: 'Sofa Feature Walls · Pooja Alcoves · Reception Areas',
    products: 'Royale Play Dune · Safari · Metallo Fuso · Ironic · Silk Metallica',
    description:
      'Swept desert quartz grains, liquid-bronze ripples, oxidized patina, and brushed metallic glazes that shift tone gracefully from morning sun to evening lights.',
    image: '/textures/ap_royale_play_dune/v-1.jpg',
    catalogueLink: '/textures/royale-play-dune',
    visualizerLink: '/visualizer?finish=ap_royale_play_dune',
  },
  {
    id: 'velvet',
    title: 'Italian Suede Velvet & Heritage Vintage',
    eyebrow: 'Soft Tactile Interiors',
    priceRange: '₹65 – ₹110 / sq.ft',
    bestFor: 'Master Bedrooms · Dressing Lounges · Boutique Stores',
    products: 'Berger GlamArt Italian Velluto · Royale Play Velour · Silk GlamArt Vintage',
    description:
      'Silky directional velvet fabric-feel strokes and artisan trowel reliefs that give bedrooms warm acoustic softness and understated European elegance.',
    image: '/textures/bp_glamart_velluto/v-1.jpg',
    catalogueLink: '/textures/glamart-italian-collection-velluto',
    visualizerLink: '/visualizer?finish=bp_glamart_velluto',
  },
  {
    id: 'exterior',
    title: 'Exterior Elevation Stone, Dholpur & Rustic Grit',
    eyebrow: 'Monsoon & UV Engineered',
    priceRange: '₹45 – ₹140 / sq.ft',
    bestFor: 'Villa Front Elevations · Pillars · Compound Walls',
    products: 'Apex Duracast DholpurTex & PebbleTex · Ultima Allura · Florentina Sandstone',
    description:
      'High-build quartz and stone-aggregate exterior plasters engineered to bridge hairline masonry cracks and withstand Coimbatore summer heat and monsoon rain.',
    image: '/textures/ap_duracast_dholpurtex/v-1.jpg',
    catalogueLink: '/textures/exterior-wall-textures',
    visualizerLink: '/visualizer?finish=ap_duracast_dholpurtex',
  },
];

const ROOM_GUIDES = [
  {
    room: 'Living Room & TV Unit Accent Wall',
    trend: 'Architectural Concrete, Stucco Marble & Metallic Dune',
    detail:
      'Creates a seamless, zero-joint focal point behind your sofa or TV console that outlasts wallpaper by 8–10 years and highlights warm indirect cove lighting.',
    palettes: 'Warm Greige · Travertine Cream · Burnished Bronze · Charcoal Concrete',
  },
  {
    room: 'Master & Guest Bedrooms',
    trend: 'Organic Limewash, Nilaya Arc Pearlescent & Suede Velvet',
    detail:
      'Low-VOC, breathable chalky textures with cloud-like movement promote restful ambiance without glossy glare—ideal for compact and sunlit Coimbatore bedrooms.',
    palettes: 'Soft Sage · Bone Ivory · Dusty Clay · Muted Sand',
  },
  {
    room: 'Villa Exterior Facade & Compound Walls',
    trend: 'Dholpur Stone Relief, PebbleTex & Vertical Scratch Grit',
    detail:
      'Hides plaster undulations, bridges hairline exterior cracks, resists dust build-up, and delivers dramatic architectural shadows across pillars and balconies.',
    palettes: 'Dholpur Sandstone · Warm Terracotta · Dressed Limestone · Slate Grey',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free Laser Site Visit & Texture Board Preview',
    desc: 'Our supervisor visits your home with physical Asian Paints & Berger texture panels, measures exact wall area with laser accuracy, and checks moisture levels.',
  },
  {
    step: '02',
    title: 'Complete Masking & Dust-Free Wall Prep',
    desc: 'Floors, switches, and furniture are sealed in protective sheeting before vacuum-assisted sanding, 2 coats of smooth wall putty, and alkali-resistant primer.',
  },
  {
    step: '03',
    title: 'Brand-Trained Artisan Texture Application',
    desc: 'Skilled texture applicators execute multi-layer steel-trowel stucco, cross-brushed limewash, quartz roller relief, or metallic glaze to match your approved swatch.',
  },
  {
    step: '04',
    title: 'Protective Glaze, Burnishing & Topcoat',
    desc: 'Clear protective sealers, metallic waxes, or weatherproof exterior emulsions lock in washability, colour depth, and long-term crack resistance.',
  },
  {
    step: '05',
    title: 'Cove-Light Quality Check & Spotless Cleanup',
    desc: 'Every textured surface is inspected under both daylight and indoor warm lighting before unmasking and leaving your room spotless.',
  },
];

export default function TexturePaintingPage() {
  const { locationSlug } = useParams<{ locationSlug?: string }>();
  const [showStickyCTA, setShowStickyCTA] = useState(false);

  const seoData = useMemo(() => getTextureServiceSeoData(locationSlug), [locationSlug]);
  const { loc } = seoData;

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCTA(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Painting Services', href: '/painting-services' },
    {
      label: loc.slug
        ? `Texture Design Painting in ${loc.locationName}`
        : 'Texture Design Painting in Coimbatore',
    },
  ];

  const locationSuffix = locationSlug ? `/${locationSlug}` : '';

  return (
    <div className="min-h-screen bg-royale-bg text-ivory">
      <SEO
        title={seoData.title}
        description={seoData.description}
        keywords={seoData.keywords}
        image={seoData.image}
        url={seoData.canonical}
        type="website"
        schema={seoData.schemas}
      />

      {/* Editorial Hyper-Local Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 relative overflow-hidden border-b border-royale-accent/40 bg-royale-surface">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-royale-surface/85 mix-blend-multiply z-10" />
          <img
            src="/textures/ap_royale_play_stucco/v-1.jpg"
            alt={`Wall texture design painting finish in ${loc.locationName}`}
            className="w-full h-full object-cover opacity-35"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-royale-surface z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="mb-8">
            <Breadcrumb items={breadcrumbItems} />
          </div>

          <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-start lg:items-center">
            <div className="flex-1 text-center lg:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold mb-4">
                Authorised Asian Paints Royale Play &amp; Berger GlamArt Applicators · {loc.shortLabel}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium mb-5 tracking-[-0.02em] leading-[1.12] text-ivory">
                Wall Texture Design Painting Services in{' '}
                <span className="text-gold">{loc.locationName}</span>
              </h1>

              <p className="text-ivory/75 text-base sm:text-lg mb-7 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Elevate {loc.localContext} with handcrafted{' '}
                <strong className="font-medium text-ivory">
                  Limewash, Italian Venetian Stucco, Raw Concrete, Royale Play Metallics, Velvet Suede
                </strong>
                , and weatherproof{' '}
                <strong className="font-medium text-ivory">Exterior Stone Textures</strong>. Genuine
                wholesale dealer materials, laser measurement, and free on-site texture swatch visits.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-8">
                <Link
                  to="/textures"
                  className="min-h-[44px] px-5 rounded-full bg-ivory hover:bg-[#122645] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shadow-[0_8px_22px_-10px_rgba(26,54,93,0.45)]"
                >
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>Explore 35+ Texture Finishes</span>
                </Link>
                <Link
                  to="/visualizer"
                  className="min-h-[44px] px-5 rounded-full bg-white border border-royale-accent hover:border-gold/60 text-ivory text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Eye className="w-4 h-4 shrink-0 text-gold" />
                  <span>Preview on Your Wall</span>
                </Link>
                <Link
                  to="/color-picker"
                  className="min-h-[44px] px-4 rounded-full bg-white border border-royale-accent hover:border-gold/60 text-ivory/85 hover:text-ivory text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Pipette className="w-3.5 h-3.5 shrink-0 text-gold" />
                  <span>Match Shade</span>
                </Link>
              </div>

              <TrustStats />
            </div>

            <div className="w-full lg:w-5/12 xl:w-4/12 relative z-20">
              <LeadCaptureForm
                locationName={loc.locationName}
                defaultService="Texture Design Painting"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trending 2026 Wall Texture Finishes Showcase */}
      <section className="py-16 sm:py-20 bg-royale-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold mb-2">
                Trending Wall Texture Designs in {loc.shortLabel}
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif font-medium text-ivory tracking-tight">
                Signature Interior &amp; Exterior Texture Painting Systems
              </h2>
              <p className="text-sm text-ivory/65 mt-2 leading-relaxed">
                From calm wabi-sabi limewash bedrooms to statement living room TV unit walls and
                monsoon-proof villa elevations—executed with factory-sealed Asian Paints and Berger
                materials.
              </p>
            </div>
            <Link
              to="/textures"
              className="text-xs sm:text-sm font-medium text-ivory hover:text-gold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <span>View Complete Texture Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRENDING_TEXTURE_STYLES.map((style) => (
              <article
                key={style.id}
                className="bg-white rounded-2xl border border-royale-accent overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(26,54,93,0.2)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-royale-surface relative">
                  <img
                    src={style.image}
                    alt={`${style.title} wall texture painting in ${loc.locationName}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] mb-2">
                      <span className="uppercase tracking-[0.11em] font-semibold text-gold truncate">
                        {style.eyebrow}
                      </span>
                      <span className="font-mono font-semibold text-ivory tabular-nums shrink-0">
                        {style.priceRange}
                      </span>
                    </div>

                    <h3 className="text-lg font-serif font-medium text-ivory leading-snug">
                      {style.title}
                    </h3>

                    <p className="text-xs text-ivory/65 mt-2 leading-relaxed">
                      {style.description}
                    </p>

                    <div className="mt-3.5 pt-3 border-t border-royale-accent/70 space-y-1 text-[11px]">
                      <p className="text-ivory/80">
                        <span className="text-ivory/50">Best for:</span> {style.bestFor}
                      </p>
                      <p className="text-ivory/80">
                        <span className="text-ivory/50">Systems:</span> {style.products}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <Link
                      to={style.catalogueLink}
                      className="h-9 px-3 rounded-xl bg-royale-surface hover:bg-royale-accent text-ivory text-xs font-medium flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
                    >
                      <span>View Designs</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                    <Link
                      to={style.visualizerLink}
                      className="h-9 px-3 rounded-xl bg-ivory hover:bg-[#122645] text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5 shrink-0" />
                      <span>Try on Wall</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Room-Wise Trending Application Guide */}
      <section className="py-16 bg-white border-y border-royale-accent/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold mb-2">
              Room-By-Room Design Guide
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-medium text-ivory">
              Where Texture Painting Transforms {loc.shortLabel} Homes Most
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROOM_GUIDES.map((guide) => (
              <div
                key={guide.room}
                className="rounded-2xl bg-royale-bg/60 border border-royale-accent p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="text-lg font-serif font-medium text-ivory mb-1.5">
                    {guide.room}
                  </h3>
                  <p className="text-xs font-semibold text-gold mb-3">{guide.trend}</p>
                  <p className="text-xs sm:text-sm text-ivory/70 leading-relaxed">
                    {guide.detail}
                  </p>
                </div>
                <div className="pt-3 border-t border-royale-accent/80 text-[11px] text-ivory/60">
                  <span className="font-semibold text-ivory/80 block mb-0.5">
                    Trending Palettes:
                  </span>
                  {guide.palettes}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Authorised Painters Value Prop + Transparent Texture Rates Table */}
      <ServiceInfo serviceType="texture" />

      {/* 5-Step Artisan Application Workflow */}
      <section className="py-16 bg-royale-bg border-t border-royale-accent/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold mb-2">
              Precision Execution Standard
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-medium text-ivory">
              How Our Texture Painting Service Works in {loc.locationName}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-royale-accent rounded-2xl p-5 flex flex-col gap-2.5"
              >
                <span className="font-mono text-xs font-semibold text-gold tracking-wider">
                  STEP {item.step}
                </span>
                <h3 className="text-sm font-semibold text-ivory leading-snug">{item.title}</h3>
                <p className="text-xs text-ivory/65 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hyper-Local Coimbatore Service Areas Grid */}
      <section className="py-16 bg-white border-t border-royale-accent/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold mb-2">
                Hyper-Local Service Coverage · Coimbatore &amp; Surrounding Towns
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif font-medium text-ivory">
                Wall Texture Painting Contractors Near You
              </h2>
              <p className="text-xs sm:text-sm text-ivory/65 mt-1.5 max-w-2xl">
                Direct dispatch of genuine texture materials from our Kattoor store (54 Cox Street,
                Coimbatore 641009) with site visits across every major neighborhood.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-ivory/70 shrink-0">
              <MapPin className="w-4 h-4 text-gold shrink-0" />
              <span>Same-day site visits within 25 km of Kattoor</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {TEXTURE_SERVICE_NEIGHBORHOODS.map((hood) => {
              const isCurrent =
                (!locationSlug && hood.slug === 'coimbatore') || locationSlug === hood.slug;
              const targetUrl =
                hood.slug === 'coimbatore'
                  ? '/services/texture-design-painting'
                  : `/services/texture-design-painting/${hood.slug}`;
              return (
                <Link
                  key={hood.slug}
                  to={targetUrl}
                  className={`min-h-[42px] px-3 py-2 rounded-xl border text-center text-xs font-medium flex items-center justify-center transition-colors ${
                    isCurrent
                      ? 'bg-ivory border-ivory text-white'
                      : 'bg-royale-bg/60 border-royale-accent text-ivory/80 hover:border-gold/60 hover:bg-white hover:text-ivory'
                  }`}
                >
                  {hood.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Texture Design Painting FAQs (1:1 synced with FAQPage JSON-LD) */}
      <section className="py-16 bg-royale-bg border-t border-royale-accent/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold mb-2">
              Transparent Pricing &amp; Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-medium text-ivory">
              Texture Design Painting FAQs ({loc.shortLabel})
            </h2>
          </div>
          <FaqAccordion items={seoData.faqs} />
        </div>
      </section>

      {/* Internal Links to Other Hyper-Local Services & Tools */}
      <section className="bg-white border-t border-royale-accent/40 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-serif font-medium text-ivory mb-6 text-center">
            Explore Other Painting Services in {loc.locationName}
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to={`/services/interior-wall-painting${locationSuffix}`}
              className="min-h-[40px] px-4 py-2 bg-royale-bg rounded-full border border-royale-accent hover:border-gold/60 hover:bg-white text-ivory/90 font-medium inline-flex items-center transition-all text-xs whitespace-nowrap"
            >
              Interior Wall Painting
            </Link>
            <Link
              to={`/services/exterior-wall-painting${locationSuffix}`}
              className="min-h-[40px] px-4 py-2 bg-royale-bg rounded-full border border-royale-accent hover:border-gold/60 hover:bg-white text-ivory/90 font-medium inline-flex items-center transition-all text-xs whitespace-nowrap"
            >
              Exterior Wall Painting
            </Link>
            <Link
              to={`/services/wood-metal-painting${locationSuffix}`}
              className="min-h-[40px] px-4 py-2 bg-royale-bg rounded-full border border-royale-accent hover:border-gold/60 hover:bg-white text-ivory/90 font-medium inline-flex items-center transition-all text-xs whitespace-nowrap"
            >
              Wood &amp; Metal Painting
            </Link>
            <Link
              to={`/services/waterproofing${locationSuffix}`}
              className="min-h-[40px] px-4 py-2 bg-royale-bg rounded-full border border-royale-accent hover:border-gold/60 hover:bg-white text-ivory/90 font-medium inline-flex items-center transition-all text-xs whitespace-nowrap"
            >
              Waterproofing Services
            </Link>
            <Link
              to={`/services/industrial-flooring${locationSuffix}`}
              className="min-h-[40px] px-4 py-2 bg-royale-bg rounded-full border border-royale-accent hover:border-gold/60 hover:bg-white text-ivory/90 font-medium inline-flex items-center transition-all text-xs whitespace-nowrap"
            >
              Industrial Flooring
            </Link>
            <Link
              to={`/painting-services${locationSuffix}`}
              className="min-h-[40px] px-4 py-2 bg-royale-bg rounded-full border border-royale-accent hover:border-gold/60 hover:bg-white text-ivory/90 font-medium inline-flex items-center transition-all text-xs whitespace-nowrap"
            >
              All Painting Services
            </Link>
          </div>
        </div>
      </section>

      {/* Rich Local Editorial Authority Block */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 bg-royale-bg border-t border-royale-accent/30">
        <div className="max-w-5xl mx-auto space-y-5 text-sm text-ivory/75 leading-relaxed">
          <h2 className="text-2xl font-serif font-medium text-ivory">
            Why Homeowners &amp; Architects in {loc.locationName} Choose Rainbow Paints for Wall
            Texture Designs
          </h2>
          <p>
            Unlike flat emulsions or peel-prone vinyl wallpapers, architectural{' '}
            <strong className="font-medium text-ivory">wall texture designs</strong> bring lasting
            three-dimensional movement, acoustic warmth, and crack-bridging durability to{' '}
            {loc.localContext}. As an authorised wholesale dealer in Kattoor, Coimbatore for{' '}
            <strong className="font-medium text-ivory">
              Asian Paints Royale Play, Nilaya Arc, Apex Duracast, and Berger Silk GlamArt
            </strong>
            , we supply 100% factory-sealed base coats, mineral lime plasters, and computerized
            tinted topcoats directly at dealer rates—paired with specialist texture applicators.
          </p>
          <p>
            Whether you are planning a minimalist{' '}
            <strong className="font-medium text-ivory">wabi-sabi limewash bedroom</strong>, a raw{' '}
            <strong className="font-medium text-ivory">concrete TV unit accent wall</strong>, a
            high-gloss <strong className="font-medium text-ivory">Italian Venetian stucco</strong>{' '}
            foyer, or weatherproof{' '}
            <strong className="font-medium text-ivory">DholpurTex &amp; Sandstone exterior</strong>{' '}
            cladding in {loc.locationName}, our team helps you visualise finishes digitally, compare
            physical sample boards in your room lighting, and finish cleanly on schedule.
          </p>
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-medium text-ivory">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-gold" /> Direct Dealer Material Pricing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-gold" /> Brand-Trained Texture Artisans
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Paintbrush className="w-4 h-4 text-gold" /> 35+ Interior, Metallic &amp; Exterior Finishes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-gold" /> Free Laser Measurement in {loc.shortLabel}
            </span>
          </div>
        </div>
      </section>

      <PaintingServiceSeoBlock />

      {/* Mobile Sticky WhatsApp Booking Bar */}
      <div
        className={`fixed bottom-0 left-0 w-full bg-white border-t border-royale-accent/40 shadow-[0_-4px_16px_rgba(26,54,93,0.08)] p-3.5 lg:hidden z-50 transition-transform duration-300 ${
          showStickyCTA ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex gap-3 max-w-7xl mx-auto">
          <a
            href={`https://wa.me/918072442930?text=${encodeURIComponent(
              `Hi Rainbow Paints, I would like to book a Free Site Visit for Texture Design Painting Services in ${loc.locationName}.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="w-full min-h-[44px] bg-ivory hover:bg-[#122645] text-white px-4 py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Book Free Texture Consultation</span>
          </a>
        </div>
      </div>
    </div>
  );
}
