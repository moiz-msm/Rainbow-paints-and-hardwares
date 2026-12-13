import React, { useEffect, useState, useMemo, useRef } from "react";
import { LivingRoomSvg, BedroomSvg } from "../components/RoomSvgs";
import { useParams, Link, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import { shadeService, Shade } from "../services/shadeService";
import { buildArchitecturalHarmonies } from "../lib/visualizer/colorScience";
import { findCrossBrandMatches, type BrandMatchGroup } from "../utils/colorMatcher";
import { useWishlistStore } from "../store/useWishlistStore";
import { useAuthStore } from "../store/useAuthStore";
import { shouldUseDarkInk, buildShadeShareCardBlob } from "../utils/shadeCardUtils";
import {
  CheckCircle2,
  ChevronRight,
  Store,
  Eye,
  Layers,
  Share2,
  Heart,
  Check,
  Copy,
  ArrowRight,
  Pipette,
} from "lucide-react";

export default function ColorDetailsPage() {
  const { shadeSlug } = useParams<{ brandSlug?: string; familySlug?: string; shadeSlug: string }>();
  const navigate = useNavigate();
  const [shade, setShade] = useState<Shade | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedShare, setCopiedShare] = useState(false);
  const [copiedHex, setCopiedHex] = useState(false);
  const cardFileRef = useRef<File | null>(null);

  const wishlistItems = useWishlistStore((s) => s.items);
  const addWishlistItem = useWishlistStore((s) => s.addItem);
  const removeWishlistItem = useWishlistStore((s) => s.removeItem);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    async function loadShade() {
      setLoading(true);
      if (shadeSlug) {
        const found = await shadeService.getShadeBySlug(shadeSlug);
        if (found) {
          setShade(found);
          const properUrl = shadeService.getShadeUrl(found);
          if (window.location.pathname !== properUrl) {
            navigate(properUrl, { replace: true });
          }
        } else {
          setShade(null);
        }
      }
      setLoading(false);
    }
    loadShade();
  }, [shadeSlug, navigate]);

  const darkInk = shade ? shouldUseDarkInk(shade.hex) : true;
  const wishlistId = shade ? `shade_${shade.hex.replace('#', '')}` : '';
  const isFavorite = useMemo(
    () => Boolean(wishlistId && wishlistItems.some((item) => item.id === wishlistId)),
    [wishlistId, wishlistItems]
  );

  // Pre-build 1200x630 PNG card so native OS Web Share triggers synchronously on click
  useEffect(() => {
    if (!shade) return;
    let active = true;
    cardFileRef.current = null;
    const fileName = `${shade.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${shade.shadeCode.toLowerCase()}.png`;
    buildShadeShareCardBlob(shade, shouldUseDarkInk(shade.hex))
      .then((blob) => {
        if (!active || !blob) return;
        if (typeof File !== 'undefined') {
          cardFileRef.current = new File([blob], fileName, { type: 'image/png' });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [shade]);

  const handleToggleFavorite = () => {
    if (!shade) return;
    const userId = user?.uid ?? null;
    if (isFavorite) {
      void removeWishlistItem(wishlistId, userId);
    } else {
      void addWishlistItem(
        {
          type: 'shade',
          shadeCode: shade.shadeCode,
          name: shade.name,
          hex: shade.hex,
          family: shade.family || 'Neutrals',
        },
        userId
      );
    }
  };

  const copyToClipboard = async (text: string, onDone: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onDone();
    } catch {
      const input = document.createElement('input');
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      onDone();
    }
  };

  const handleShareShade = () => {
    if (!shade) return;
    const shareUrl = `https://www.rainbowpaint.in${shadeService.getShadeUrl(shade)}`;
    const shareTitle = `${shade.name} (${shade.shadeCode}) — ${shade.brand}`;
    const shareText = `${shade.name} (${shade.shadeCode}) by ${shade.brand} — explore this paint shade on Rainbow Paints`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      const file = cardFileRef.current;
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        void navigator
          .share({
            title: shareTitle,
            text: shareText,
            url: shareUrl,
            files: [file],
          })
          .catch(() => {});
      } else {
        void navigator
          .share({
            title: shareTitle,
            text: shareText,
            url: shareUrl,
          })
          .catch(() => {});
      }
      return;
    }

    void copyToClipboard(shareUrl, () => {
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 1800);
    });
  };

  const handleCopyHex = () => {
    if (!shade) return;
    void copyToClipboard(shade.hex.toUpperCase(), () => {
      setCopiedHex(true);
      window.setTimeout(() => setCopiedHex(false), 1600);
    });
  };

  // Determine cross-brand equivalents, harmonious pairings, and perceptually similar shades
  const [similarShades, setSimilarShades] = useState<Shade[]>([]);
  const [pairedShades, setPairedShades] = useState<Shade[]>([]);
  const [otherBrandMatches, setOtherBrandMatches] = useState<BrandMatchGroup[]>([]);
  useEffect(() => {
    if (!shade) return;
    let active = true;

    shadeService.getShades({ brand: 'all', limit: 30000 }).then(({ shades: pool }) => {
      if (!active) return;

      const harmonies = buildArchitecturalHarmonies(shade.hex, pool);
      const unique = new Map<string, Shade>();
      for (const h of harmonies) {
        const candidates = [h.shades.secondary, h.shades.accent, h.shades.trim];
        for (const cand of candidates) {
          if (cand && cand.id !== shade.id && !unique.has(cand.id)) {
            unique.set(cand.id, cand);
          }
        }
      }
      setPairedShades(Array.from(unique.values()).slice(0, 5));

      const crossResult = findCrossBrandMatches(shade.hex, pool, {
        perBrandLimit: 10,
        overallLimit: 10,
        excludeShadeId: shade.id,
      });

      const currentBrandLower = shade.brand.toLowerCase();
      const sameBrandGroup = crossResult.byBrand.find((g) =>
        currentBrandLower.includes(g.brandId)
      );
      if (sameBrandGroup && sameBrandGroup.matches.length > 0) {
        setSimilarShades(sameBrandGroup.matches.slice(0, 10).map((m) => m.shade));
      } else {
        setSimilarShades(
          pool
            .filter((s) => s.brand === shade.brand && s.id !== shade.id && s.family === shade.family)
            .slice(0, 10)
        );
      }

      const otherBrands = crossResult.byBrand
        .filter((g) => !currentBrandLower.includes(g.brandId) && g.matches.length > 0)
        .map((g) => ({
          ...g,
          matches: g.matches.slice(0, 2),
        }));
      setOtherBrandMatches(otherBrands);
    });

    return () => {
      active = false;
    };
  }, [shade]);

  const seoTitle = shade ? `${shade.name} ${shade.shadeCode} | ${shade.brand} Colour Shade Card 2026` : "Paint Shade Details | Rainbow Paints";
  const seoDescription = shade ? `${shade.name} ${shade.shadeCode} is one of the most loved shades in the ${shade.brand} palette. Visualize it in real homes, compare with similar tones, and get expert tips.` : "Explore a wide variety of paint shades from top brands.";

  const shadeImageUrl = useMemo(() => {
    if (!shade) return undefined;
    const cleanHex = shade.hex.replace('#', '');
    const r = parseInt(cleanHex.slice(0, 2), 16) || 200;
    const g = parseInt(cleanHex.slice(2, 4), 16) || 200;
    const b = parseInt(cleanHex.slice(4, 6), 16) || 200;
    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    const inkHex = lum > 0.56 ? '1A365D' : 'FFFFFF';
    const cardLabel = encodeURIComponent(`${shade.name}\n${shade.shadeCode} · ${shade.brand}`);
    return `https://placehold.co/1200x630/${cleanHex}/${inkHex}.png?text=${cardLabel}`;
  }, [shade]);

  const webPageSchema = useMemo(() => {
    if (!shade) return null;
    const shadeUrl = `https://www.rainbowpaint.in/color/${shade.shadeCode}`;
    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": `${shade.name} ${shade.shadeCode} - ${shade.brand} Colour Palette`,
      "image": shadeImageUrl ? [shadeImageUrl] : [],
      "description": seoDescription,
      "url": shadeUrl,
      "publisher": {
        "@type": ["LocalBusiness", "PaintStore", "Organization"],
        "@id": "https://www.rainbowpaint.in/#organization",
        "name": "Rainbow Paints & Hardwares",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "54 Cox Street, Kattoor",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "postalCode": "641009",
          "addressCountry": "IN"
        }
      },
      "mainEntity": {
        "@type": "CreativeWork",
        "name": `${shade.name} ${shade.shadeCode}`,
        "description": `${shade.brand} color shade ${shade.name} (${shade.shadeCode}). Hex code: ${shade.hex}, RGB: ${shade.rgb}.`
      }
    };
  }, [shade, seoDescription, shadeImageUrl]);

  const faqSchema = useMemo(() => {
    if (!shade) return null;
    const ans = getFaqAnswers(shade);
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": `What color is ${shade.name} (${shade.shadeCode}) by ${shade.brand}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `${shade.name} (${shade.shadeCode}) is a beautiful ${shade.family} color by ${shade.brand}. The HEX color code is ${shade.hex}, and its RGB value is RGB(${shade.rgb}).`
          }
        },
        {
          "@type": "Question",
          "name": `Which room walls are best suited for ${shade.name} paint?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": ans.q2
          }
        },
        {
          "@type": "Question",
          "name": `Which paint finishes are available for ${shade.name}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `${shade.name} is recommended for a ${shade.finish} finish, and is available in multiple interior and exterior emulsions (like Royale, Easy Clean, and Apex). Coverage usually ranges from 120-140 sq.ft/liter for two coats.`
          }
        },
        {
          "@type": "Question",
          "name": `Which colour shades pair well with ${shade.name}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": ans.q4
          }
        }
      ]
    };
  }, [shade]);

  const breadcrumbSchema = useMemo(() => {
    if (!shade) return null;
    const properUrl = `https://www.rainbowpaint.in${shadeService.getShadeUrl(shade)}`;
    const brandColoursUrl = `https://www.rainbowpaint.in${shadeService.getBrandColoursUrl(shade.brand)}`;
    const familyColoursUrl = `https://www.rainbowpaint.in${shadeService.getFamilyColoursUrl(shade.family, shade.brand)}`;
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.rainbowpaint.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Browse Colours",
          item: "https://www.rainbowpaint.in/colours",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: shade.brand,
          item: brandColoursUrl,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: shade.family || "Colors",
          item: familyColoursUrl,
        },
        {
          "@type": "ListItem",
          position: 5,
          name: `${shade.name} ${shade.shadeCode}`,
          item: properUrl,
        },
      ],
    };
  }, [shade]);


  // Dynamic images based on shade name hash
  ;

  function getRecommendedProducts(brand) {
    const b = brand.toLowerCase();
    if (b.includes('asian')) {
      return [
        { name: 'Royale Glitz', desc: 'Ultra matt luxury interior emulsion with crack-free performance. Perfect for achieving a rich look.', link: '/p/royale-glitz-ultra-matt' },
        { name: 'Apex Ultima', desc: 'High-performance exterior emulsion to protect your walls from harsh weather and UV fading.', link: '/p/apex-ultima' },
        { name: 'Apcolite Premium', desc: 'Rich, smooth finish for interior walls with long-lasting performance.', link: '/p/apcolite-premium-emulsion' }
      ];
    }
    if (b.includes('berger')) {
      return [
        { name: 'Silk Glamor', desc: 'Luxury interior emulsion with a high sheen finish that makes colors come alive.', link: '/p/silk-glamor-high-sheen' },
        { name: 'Easy Clean', desc: 'Washable interior paint that keeps your walls looking fresh and bright for years.', link: '/p/easy-clean-silky-touch' },
        { name: 'WeatherCoat Anti Dust', desc: 'Exterior paint with Dust Guard technology that does not allow dust to settle.', link: '/p/weathercoat-anti-dust' }
      ];
    }
    if (b.includes('mrf')) {
      return [
        { name: 'MRF Aquafresh', desc: 'Premium interior emulsion offering excellent washability and stain resistance.', link: '/p/mrf-aquafresh-interior-emulsion' },
        { name: 'MRF WoodCoat', desc: 'High quality PU finish for wood surfaces to complement your wall colors.', link: '/p/woodcoat-italia-pu-finish' },
        { name: 'MRF Wall Putty', desc: 'Super fine wall putty for a perfectly smooth base before painting.', link: '/p/mrf-acrylic-super-fine-wall-putty' }
      ];
    }
    return [
      { name: 'Royale Glitz', desc: 'Ultra matt luxury interior emulsion with crack-free performance.', link: '/p/royale-glitz-ultra-matt' },
      { name: 'Easy Clean', desc: 'Washable interior paint that keeps walls looking fresh and bright for years.', link: '/p/easy-clean-silky-touch' },
      { name: 'Apex Ultima', desc: 'High-performance exterior emulsion to protect from harsh weather.', link: '/p/apex-ultima' }
    ];
  };

  
  
  function getShadeCharacteristics(shade) {
    if (!shade) return { lrv: 0, undertone: "Neutral", suitedFor: "Interior Walls" };
    
    const hex = shade.hex.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16) || 0;
    const g = parseInt(hex.substring(2, 4), 16) || 0;
    const b = parseInt(hex.substring(4, 6), 16) || 0;
    
    // Approximate LRV (0-100) using relative luminance
    const rs = r / 255;
    const gs = g / 255;
    const bs = b / 255;
    
    // Convert to linear RGB
    const rl = rs <= 0.03928 ? rs / 12.92 : Math.pow((rs + 0.055) / 1.055, 2.4);
    const gl = gs <= 0.03928 ? gs / 12.92 : Math.pow((gs + 0.055) / 1.055, 2.4);
    const bl = bs <= 0.03928 ? bs / 12.92 : Math.pow((bs + 0.055) / 1.055, 2.4);
    
    const L = 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
    
    // Convert luminance to perceived lightness (L*) for a more accurate LRV representation 0-100
    const lrv = Math.max(0, Math.min(100, Math.round(L * 100)));
    
    let undertone = "Neutral";
    if (r > g + 15 && r > b + 15) undertone = "Warm (Red/Pink)";
    else if (g > r + 15 && g > b + 15) undertone = "Cool (Green)";
    else if (b > r + 15 && b > g + 15) undertone = "Cool (Blue)";
    else if (r > b + 15 && g > b + 15 && Math.abs(r - g) < 20) undertone = "Warm (Yellow/Gold)";
    else if (r > g && g > b && r - b > 30) undertone = "Warm (Orange/Peach)";
    else if (b > r && b > g && Math.abs(r - g) < 15) undertone = "Cool (Purple)";
    
    let suitedFor = "Interior Walls";
    if (lrv > 70) suitedFor = "Living Rooms, Hallways, Ceilings";
    else if (lrv < 30) suitedFor = "Accent Walls, Home Theaters";
    else suitedFor = "Bedrooms, Dining Rooms, Exteriors";

    return { lrv, undertone, suitedFor };
  }

  function getDescription(shade) {
    if (!shade) return "";
    const family = (shade.family || "color").toLowerCase();
    
    // Lightness check
    const hex = shade.hex.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16) || 0;
    const g = parseInt(hex.substring(2, 4), 16) || 0;
    const b = parseInt(hex.substring(4, 6), 16) || 0;
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    
    const isLight = brightness > 180;
    const isDark = brightness < 100;

    let trait = "versatile";
    if (isLight) trait = "bright and airy";
    else if (isDark) trait = "deep and sophisticated";
    else trait = "balanced and inviting";

    let vibe = "welcoming atmosphere";
    let pairing = "wooden furniture and subtle metallic accents";

    if (family.includes("blue")) {
      vibe = "calming, serene environment";
      pairing = "crisp whites and warm wood tones";
    } else if (family.includes("green") || family.includes("teal")) {
      vibe = "refreshing, nature-inspired feel";
      pairing = "natural textures and earthy neutrals";
    } else if (family.includes("red") || family.includes("pink") || family.includes("magenta")) {
      vibe = "vibrant and energetic space";
      pairing = "muted neutrals and gold accents";
    } else if (family.includes("yellow") || family.includes("orange") || family.includes("gold")) {
      vibe = "cheerful and warm ambiance";
      pairing = "cool grays and soft whites";
    } else if (family.includes("grey") || family.includes("gray") || family.includes("neutral") || family.includes("brown") || family.includes("beige")) {
      vibe = "modern, sophisticated look";
      pairing = "bold accent colors and sleek furnishings";
    } else if (family.includes("white") || family.includes("off-white") || family.includes("cream")) {
      vibe = "clean and spacious feel";
      pairing = "virtually any color palette";
    } else if (family.includes("purple") || family.includes("violet")) {
      vibe = "luxurious and creative mood";
      pairing = "silver accents and soft greys";
    }

    return `${shade.name} (${shade.shadeCode}) is a ${trait} ${family} shade that brings a distinct character to your space. It works wonderfully to create a ${vibe} in your home. This color pairs exceptionally well with ${pairing}, making it a highly adaptable choice from the ${shade.brand} collection.`;
  };

  
  function getFaqAnswers(shade) {
    if (!shade) return { q2: "", q3: "", q4: "" };
    
    const hex = shade.hex.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16) || 0;
    const g = parseInt(hex.substring(2, 4), 16) || 0;
    const b = parseInt(hex.substring(4, 6), 16) || 0;
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    const isLight = brightness > 150;
    
    let rooms = isLight 
      ? "It is highly recommended for living rooms, puja rooms, and hallways as it reflects light beautifully, but also works nicely as a calming backdrop in bedrooms."
      : "Darker shades like this add depth and drama. It is highly recommended for bedrooms, home theaters, accent walls, or dining rooms to create an intimate atmosphere.";
      
    let pairings = isLight
      ? "crisp whites, contrasting dark tones, and natural wood or brass accents"
      : "soft whites, warm metallics like gold or copper, and light oak or ash wood";

    let family = (shade.family || "").toLowerCase();
    if (family.includes("blue") || family.includes("green")) {
      pairings = "warm neutrals, natural timber, and metallic accents";
    } else if (family.includes("red") || family.includes("yellow") || family.includes("orange")) {
      pairings = "cool greys, crisp whites, and muted earth tones";
    }

    return {
      q2: `${isLight ? 'Light' : 'Deep'} shades like ${shade.name} make spaces feel ${isLight ? 'welcoming and spacious' : 'cozy and sophisticated'}. ${rooms}`,
      q4: `${shade.name} pairs beautifully with ${pairings}. You can try our Color Visualizer to see combinations.`
    };
  };

    const faqAns = getFaqAnswers(shade);
  const char = getShadeCharacteristics(shade);
  const recommended = shade ? getRecommendedProducts(shade.brand) : [];

  const fallbackTitle = (shadeSlug || "Color").replace(/-/g, ' ').toUpperCase();

  if (loading) {
    return (
      <div className="pt-24 pb-12 bg-royale-bg min-h-screen flex items-center justify-center">
        <SEO 
          type="product"
          title={`${fallbackTitle} - Paint Color Shade | Buy Online`}
          description={`Explore ${fallbackTitle} paint color shade. Get matching products and buy online at wholesale prices.`}
          url={`https://www.rainbowpaint.in/color/${shadeSlug || ''}`}
        />
        <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!shade) {
    return (
      <div className="pt-24 pb-12 bg-royale-bg min-h-screen flex flex-col items-center justify-center text-ivory">
        <h1 className="text-3xl font-display mb-4">Shade Not Found</h1>
        <p className="text-ivory/60 mb-8">
          The color code or shade name you entered does not exist in our catalog.
        </p>
        <Link
          to="/visualizer"
          className="px-6 py-2 bg-gradient-gold text-white font-bold rounded"
        >
          Go to Visualizer
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-20 sm:pt-24 pb-20 bg-royale-bg min-h-screen text-ivory relative">
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={shadeImageUrl}
        url={`https://www.rainbowpaint.in${shadeService.getShadeUrl(shade)}`}
        type="website"
        schema={[webPageSchema, breadcrumbSchema, faqSchema].filter(Boolean)}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Whisper-Quiet Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center text-xs text-ivory/55 mb-6 sm:mb-8 gap-1.5"
        >
          <Link to="/" className="hover:text-ivory transition-colors whitespace-nowrap">
            Home
          </Link>
          <ChevronRight size={13} className="shrink-0 opacity-50" />
          <Link to="/colours" className="hover:text-ivory transition-colors whitespace-nowrap">
            Browse Colours
          </Link>
          <ChevronRight size={13} className="shrink-0 opacity-50" />
          <Link
            to={shadeService.getBrandColoursUrl(shade.brand)}
            className="hover:text-ivory transition-colors whitespace-nowrap"
          >
            {shade.brand}
          </Link>
          <ChevronRight size={13} className="shrink-0 opacity-50" />
          <Link
            to={shadeService.getFamilyColoursUrl(shade.family, shade.brand)}
            className="hover:text-ivory transition-colors whitespace-nowrap capitalize"
          >
            {shade.family || "Colors"}
          </Link>
          <ChevronRight size={13} className="shrink-0 opacity-50" />
          <span className="text-ivory font-medium whitespace-nowrap">
            {shade.name} {shade.shadeCode}
          </span>
        </nav>

        {/* Main Editorial Split: Architectural Colour Swatch Hero + Clean Specifications */}
        <div className="grid md:grid-cols-12 gap-7 lg:gap-10 items-stretch">
          {/* Full-Bleed Architectural Colour Preview Card (Brand, Name, Code, HEX, RGB & LRV inside) */}
          <div className="md:col-span-6 lg:col-span-6 flex">
            <div
              className="w-full min-h-[340px] sm:min-h-[420px] md:min-h-full rounded-3xl relative overflow-hidden ring-1 ring-inset ring-black/[0.07] shadow-[0_24px_60px_-24px_rgba(26,54,93,0.22)] p-6 sm:p-8 flex flex-col justify-between"
              style={{ backgroundColor: shade.hex }}
            >
              {/* Hidden image for Google Images crawler */}
              {shadeImageUrl && (
                <img
                  src={shadeImageUrl}
                  alt={`${shade.name} ${shade.shadeCode} - ${shade.brand} Color Shade`}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 pointer-events-none"
                  loading="eager"
                />
              )}

              {/* Top Bar Inside Colour Preview: Brand + Quick Share/Favorite Controls */}
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span
                    className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] block ${
                      darkInk ? "text-ivory/75" : "text-white/80"
                    }`}
                  >
                    {shade.brand}
                  </span>
                  <span
                    className={`text-[11px] capitalize mt-0.5 block ${
                      darkInk ? "text-ivory/60" : "text-white/65"
                    }`}
                  >
                    {shade.family || "Colour"} Collection
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleToggleFavorite}
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                    title={isFavorite ? "Saved in Favorites" : "Add to Favorites"}
                    className={`h-9 w-9 rounded-full backdrop-blur-xs flex items-center justify-center cursor-pointer transition-all ${
                      darkInk
                        ? "bg-ivory/[0.08] hover:bg-ivory/[0.16] text-ivory"
                        : "bg-white/[0.15] hover:bg-white/[0.26] text-white"
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 transition-transform ${
                        isFavorite
                          ? darkInk
                            ? "fill-rose-600 text-rose-600 scale-105"
                            : "fill-white text-white scale-105"
                          : ""
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={handleShareShade}
                    aria-label="Share colour card"
                    title="Share colour"
                    className={`h-9 px-3.5 rounded-full backdrop-blur-xs text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ${
                      darkInk
                        ? "bg-ivory/[0.08] hover:bg-ivory/[0.16] text-ivory"
                        : "bg-white/[0.15] hover:bg-white/[0.26] text-white"
                    }`}
                  >
                    {copiedShare ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Bottom Typography & Technical Specs Inside Colour Preview */}
              <div className="relative z-10 mt-16 sm:mt-20">
                <h1
                  className={`text-3xl sm:text-4xl lg:text-[42px] font-serif font-medium tracking-[-0.02em] leading-[1.08] ${
                    darkInk ? "text-ivory" : "text-white"
                  }`}
                >
                  {shade.name}
                </h1>

                <div
                  className={`mt-2 text-sm sm:text-base font-mono tabular-nums tracking-wide ${
                    darkInk ? "text-ivory/80" : "text-white/85"
                  }`}
                >
                  {shade.shadeCode}
                </div>

                {/* Hairline Spec Strip Inside the Swatch */}
                <div
                  className={`mt-5 pt-4 border-t grid grid-cols-3 gap-3 ${
                    darkInk ? "border-ivory/15" : "border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={handleCopyHex}
                    className="text-left group cursor-pointer focus:outline-none"
                    title="Click to copy HEX code"
                  >
                    <span
                      className={`text-[10px] uppercase tracking-[0.12em] flex items-center gap-1 ${
                        darkInk ? "text-ivory/60" : "text-white/65"
                      }`}
                    >
                      <span>HEX</span>
                      {copiedHex ? (
                        <Check className="w-2.5 h-2.5" />
                      ) : (
                        <Copy className="w-2.5 h-2.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                      )}
                    </span>
                    <span
                      className={`mt-0.5 text-xs sm:text-[13px] font-mono font-medium tabular-nums block ${
                        darkInk ? "text-ivory" : "text-white"
                      }`}
                    >
                      {copiedHex ? "Copied" : shade.hex.toUpperCase()}
                    </span>
                  </button>

                  <div>
                    <span
                      className={`text-[10px] uppercase tracking-[0.12em] block ${
                        darkInk ? "text-ivory/60" : "text-white/65"
                      }`}
                    >
                      RGB
                    </span>
                    <span
                      className={`mt-0.5 text-xs sm:text-[13px] font-mono font-medium tabular-nums block truncate ${
                        darkInk ? "text-ivory" : "text-white"
                      }`}
                    >
                      {shade.rgb}
                    </span>
                  </div>

                  <div>
                    <span
                      className={`text-[10px] uppercase tracking-[0.12em] block ${
                        darkInk ? "text-ivory/60" : "text-white/65"
                      }`}
                    >
                      LRV
                    </span>
                    <span
                      className={`mt-0.5 text-xs sm:text-[13px] font-mono font-medium tabular-nums block ${
                        darkInk ? "text-ivory" : "text-white"
                      }`}
                    >
                      {char.lrv}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Summary, Specifications & Clean Modern Actions */}
          <div className="md:col-span-6 lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="bg-white border border-royale-accent rounded-3xl p-6 sm:p-7 shadow-[0_8px_30px_-18px_rgba(26,54,93,0.12)]">
              <p className="text-ivory/75 text-sm leading-relaxed mb-6">
                {getDescription(shade)}
              </p>

              <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory/50 pb-3 border-b border-royale-accent mb-4">
                Colour Specifications
              </h2>

              <dl className="divide-y divide-royale-accent/70 text-sm">
                <div className="py-2.5 flex justify-between items-center gap-4">
                  <dt className="text-ivory/60">Brand</dt>
                  <dd className="font-medium text-ivory text-right">{shade.brand}</dd>
                </div>
                <div className="py-2.5 flex justify-between items-center gap-4">
                  <dt className="text-ivory/60">Colour Family</dt>
                  <dd className="font-medium text-ivory capitalize text-right">{shade.family}</dd>
                </div>
                <div className="py-2.5 flex justify-between items-center gap-4">
                  <dt className="text-ivory/60">Undertone</dt>
                  <dd className="font-medium text-ivory text-right">{char.undertone}</dd>
                </div>
                <div className="py-2.5 flex justify-between items-center gap-4">
                  <dt className="text-ivory/60">Best Suited For</dt>
                  <dd className="font-medium text-ivory text-right max-w-[62%]">{char.suitedFor}</dd>
                </div>
                <div className="py-2.5 flex justify-between items-center gap-4">
                  <dt className="text-ivory/60">Recommended Finish</dt>
                  <dd className="font-medium text-ivory text-right">{shade.finish}</dd>
                </div>
              </dl>
            </div>

            {/* Clean, Modern Action Controls */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  to={shadeService.getVisualizerUrl(shade)}
                  className="h-11 px-4 rounded-xl bg-ivory hover:bg-[#122645] text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-2 shadow-[0_8px_20px_-10px_rgba(26,54,93,0.45)] transition-colors whitespace-nowrap"
                >
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>Preview in Visualizer</span>
                </Link>

                {(() => {
                  const codeUpper = (shade.shadeCode || '').toUpperCase();
                  const buyHref = codeUpper.startsWith('NM')
                    ? `/p/nilaya-arc-matt?shade=${encodeURIComponent(codeUpper)}`
                    : codeUpper.startsWith('NP')
                      ? `/p/nilaya-arc-pearlescent?shade=${encodeURIComponent(codeUpper)}`
                      : '/buy-paint-online';
                  const buyLabel = codeUpper.startsWith('NM')
                    ? `Buy Nilaya Arc Matt (${codeUpper})`
                    : codeUpper.startsWith('NP')
                      ? `Buy Nilaya Arc Pearlescent (${codeUpper})`
                      : 'Buy in This Shade';
                  return (
                    <Link
                      to={buyHref}
                      className="h-11 px-4 rounded-xl bg-royale-surface hover:bg-royale-accent text-ivory text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <Store className="w-4 h-4 shrink-0 text-ivory" />
                      <span>{buyLabel}</span>
                    </Link>
                  );
                })()}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <Link
                  to={`/color-picker?shade=${encodeURIComponent(shade.id)}`}
                  className="h-9 px-3 rounded-xl border border-royale-accent bg-white hover:border-gold/60 text-ivory/80 hover:text-ivory text-xs font-medium flex items-center justify-center gap-1.5 transition-all whitespace-nowrap"
                >
                  <Pipette className="w-3.5 h-3.5 shrink-0 text-gold" />
                  <span>Match Brands</span>
                </Link>

                <button
                  type="button"
                  onClick={handleShareShade}
                  className={`h-9 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ${
                    copiedShare
                      ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                      : "bg-white border-royale-accent text-ivory/80 hover:border-gold/60 hover:text-ivory"
                  }`}
                >
                  {copiedShare ? (
                    <>
                      <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Share</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleToggleFavorite}
                  className={`h-9 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap ${
                    isFavorite
                      ? "bg-rose-50/80 border-rose-200 text-rose-700 hover:bg-rose-50"
                      : "bg-white border-royale-accent text-ivory/80 hover:border-gold/60 hover:text-ivory"
                  }`}
                >
                  <Heart
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isFavorite ? "fill-rose-500 text-rose-500" : "text-ivory/55"
                    }`}
                  />
                  <span>{isFavorite ? "Saved" : "Favorite"}</span>
                </button>

                <Link
                  to={`/textures?color=${shade.hex.replace("#", "")}`}
                  className="h-9 px-3 rounded-xl border border-royale-accent bg-white hover:border-gold/60 text-ivory/80 hover:text-ivory text-xs font-medium flex items-center justify-center gap-1.5 transition-all whitespace-nowrap"
                >
                  <Layers className="w-3.5 h-3.5 shrink-0 text-gold" />
                  <span>Textures</span>
                </Link>
              </div>

              <div className="pt-3 flex items-start gap-2.5 text-xs text-ivory/65 leading-relaxed">
                <CheckCircle2 className="text-gold shrink-0 mt-0.5" size={15} />
                <span>
                  Tinted on-demand at <strong className="font-medium text-ivory">Rainbow Paints, Coimbatore</strong> using automated tinting machines for exact shade accuracy ({shade.shadeCode}).
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Closest Equivalent Shades in Other Brands */}
        {otherBrandMatches.length > 0 && (
          <section className="mt-16 pt-14 border-t border-royale-accent">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold block mb-1">
                  Cross-Brand Shade Equivalence
                </span>
                <h2 className="text-2xl sm:text-[28px] font-serif font-medium text-ivory">
                  Closest Matches for {shade.name} in Other Brands
                </h2>
              </div>
              <Link
                to={`/color-picker?shade=${encodeURIComponent(shade.id)}`}
                className="text-xs font-medium text-ivory hover:text-gold hover:underline flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <span>Open Full Colour Picker &amp; Matcher</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherBrandMatches.map((group) => (
                <div
                  key={group.brandId}
                  className="bg-white border border-royale-accent rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5"
                >
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-royale-accent/70">
                    <h3 className="text-sm font-semibold text-ivory">{group.brandName}</h3>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-ivory/50">
                      Closest Matches
                    </span>
                  </div>

                  <div className="space-y-3">
                    {group.matches.map((m) => {
                      const matchDark = shouldUseDarkInk(m.shade.hex);
                      return (
                        <Link
                          key={m.shade.id}
                          to={shadeService.getShadeUrl(m.shade)}
                          className="group/card block rounded-xl overflow-hidden border border-royale-accent/80 hover:border-gold/60 transition-all hover:shadow-[0_12px_26px_-14px_rgba(26,54,93,0.2)]"
                        >
                          <div className="flex h-20 w-full">
                            <div
                              className="w-[30%] h-full p-2 flex items-end"
                              style={{ backgroundColor: shade.hex }}
                              title={`${shade.brand} ${shade.name}`}
                            >
                              <span
                                className={`text-[9px] font-semibold uppercase tracking-[0.08em] truncate ${
                                  darkInk ? "text-ivory/65" : "text-white/75"
                                }`}
                              >
                                Current
                              </span>
                            </div>
                            <div
                              className="flex-1 h-full p-2.5 flex flex-col justify-between"
                              style={{ backgroundColor: m.shade.hex }}
                            >
                              <div className="flex items-center justify-end">
                                <span
                                  className={`text-[10px] font-mono font-semibold tabular-nums ${
                                    matchDark ? "text-ivory/85" : "text-white/90"
                                  }`}
                                >
                                  {m.matchPercent}%
                                </span>
                              </div>
                              <div className="min-w-0">
                                <p
                                  className={`text-xs font-semibold leading-tight truncate ${
                                    matchDark ? "text-ivory" : "text-white"
                                  }`}
                                >
                                  {m.shade.name}
                                </p>
                                <p
                                  className={`text-[10px] font-mono tabular-nums truncate ${
                                    matchDark ? "text-ivory/75" : "text-white/80"
                                  }`}
                                >
                                  {m.shade.shadeCode}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="px-3 py-2 bg-white flex items-center justify-between text-[11px] text-ivory/65">
                            <span>
                              {m.matchLabel} <span className="opacity-40">·</span>{" "}
                              <span className="font-mono tabular-nums">ΔE {m.deltaE.toFixed(1)}</span>
                            </span>
                            <span className="font-mono text-[10px] text-ivory/50">
                              {m.shade.hex.toUpperCase()}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Room Inspiration */}
        <section className="mt-16 pt-14 border-t border-royale-accent">
          <h2 className="text-2xl sm:text-[28px] font-serif font-medium text-ivory mb-7">
            Room Inspiration with {shade.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_18px_40px_-20px_rgba(26,54,93,0.22)] ring-1 ring-royale-accent bg-white group">
              <LivingRoomSvg wallColor={shade.hex} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 pointer-events-none">
                <h3 className="text-white font-serif text-lg mb-0.5">Living Room</h3>
                <p className="text-white/85 text-xs sm:text-sm font-light">
                  See how {shade.name} transforms the main living space with a {shade.finish.toLowerCase()} finish.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_18px_40px_-20px_rgba(26,54,93,0.22)] ring-1 ring-royale-accent bg-white group">
              <BedroomSvg wallColor={shade.hex} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 pointer-events-none">
                <h3 className="text-white font-serif text-lg mb-0.5">Bedroom</h3>
                <p className="text-white/85 text-xs sm:text-sm font-light">
                  Create a calming atmosphere using {shade.name} on your bedroom walls.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Recommended Products */}
        <section className="mt-16 pt-14 border-t border-royale-accent">
          <h2 className="text-2xl sm:text-[28px] font-serif font-medium text-ivory mb-7">
            Recommended Products for {shade.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recommended.map((prod, i) => (
              <Link
                key={i}
                to={prod.link}
                className="bg-white border border-royale-accent rounded-2xl p-6 hover:border-gold/60 hover:shadow-[0_14px_30px_-16px_rgba(26,54,93,0.16)] transition-all flex flex-col group"
              >
                <h3 className="font-serif text-ivory text-lg mb-2 group-hover:text-gold transition-colors">
                  {prod.name}
                </h3>
                <p className="text-ivory/65 text-xs sm:text-sm leading-relaxed mb-5 flex-grow">
                  {prod.desc}
                </p>
                <div className="text-xs font-medium text-ivory flex items-center gap-1.5">
                  <span>View Product</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Harmonious Pairing Shades — Matching Full-Bleed Architectural Swatches */}
        {pairedShades.length > 0 && (
          <section className="mt-16 pt-14 border-t border-royale-accent">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
              <h2 className="text-2xl sm:text-[28px] font-serif font-medium text-ivory">
                Wall Combinations for {shade.name}
              </h2>
              <Link
                to={`/visualizer?palette=${[shade.hex, ...pairedShades.slice(0, 2).map((p) => p.hex)].map((h) => h.replace('#', '')).join(',')}`}
                className="text-xs font-medium text-ivory hover:text-gold hover:underline flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <span>Try 3-Colour Combo in Visualizer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {pairedShades.map((s) => {
                const pairDark = shouldUseDarkInk(s.hex);
                return (
                  <Link
                    key={s.id}
                    to={shadeService.getShadeUrl(s)}
                    className="group aspect-[11/10] rounded-2xl p-3.5 flex flex-col justify-between ring-1 ring-inset ring-black/[0.06] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-14px_rgba(26,54,93,0.22)]"
                    style={{ backgroundColor: s.hex }}
                  >
                    <span
                      className={`text-[9px] font-medium uppercase tracking-[0.1em] truncate ${
                        pairDark ? "text-ivory/60" : "text-white/65"
                      }`}
                    >
                      {s.brand}
                    </span>
                    <div>
                      <p
                        className={`text-xs sm:text-[13px] font-semibold leading-snug line-clamp-2 ${
                          pairDark ? "text-ivory" : "text-white"
                        }`}
                      >
                        {s.name}
                      </p>
                      <p
                        className={`text-[10px] sm:text-[11px] font-mono tabular-nums mt-0.5 ${
                          pairDark ? "text-ivory/70" : "text-white/75"
                        }`}
                      >
                        {s.shadeCode}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Similar Shades — Matching Full-Bleed Architectural Swatches */}
        {similarShades.length > 0 && (
          <section className="mt-16 pt-14 border-t border-royale-accent">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
              <h2 className="text-2xl sm:text-[28px] font-serif font-medium text-ivory">
                Similar Shades in {shade.brand}
              </h2>
              <Link
                to={shadeService.getFamilyColoursUrl(shade.family, shade.brand)}
                className="text-xs font-medium text-ivory hover:text-gold hover:underline flex items-center gap-1 capitalize whitespace-nowrap transition-colors"
              >
                <span>Browse All {shade.family}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {similarShades.map((s) => {
                const simDark = shouldUseDarkInk(s.hex);
                return (
                  <Link
                    key={s.id}
                    to={shadeService.getShadeUrl(s)}
                    className="group aspect-[11/10] rounded-2xl p-3.5 flex flex-col justify-end ring-1 ring-inset ring-black/[0.06] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-14px_rgba(26,54,93,0.22)]"
                    style={{ backgroundColor: s.hex }}
                  >
                    <p
                      className={`text-xs sm:text-[13px] font-semibold leading-snug line-clamp-2 ${
                        simDark ? "text-ivory" : "text-white"
                      }`}
                    >
                      {s.name}
                    </p>
                    <p
                      className={`text-[10px] sm:text-[11px] font-mono tabular-nums mt-0.5 ${
                        simDark ? "text-ivory/70" : "text-white/75"
                      }`}
                    >
                      {s.shadeCode}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Color FAQs for AEO */}
        <section className="mt-16 pt-14 border-t border-royale-accent">
          <h2 className="text-2xl sm:text-[28px] font-serif font-medium text-ivory mb-7">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-royale-accent rounded-2xl p-6">
              <h3 className="font-medium text-ivory mb-2 text-sm">
                What color is {shade.name} ({shade.shadeCode}) by {shade.brand}?
              </h3>
              <p className="text-ivory/65 text-xs leading-relaxed">
                {shade.name} ({shade.shadeCode}) is a {shade.family} shade by {shade.brand}. Its HEX code is {shade.hex.toUpperCase()} and its RGB value is RGB({shade.rgb}).
              </p>
            </div>
            <div className="bg-white border border-royale-accent rounded-2xl p-6">
              <h3 className="font-medium text-ivory mb-2 text-sm">
                Which room walls are best suited for {shade.name} paint?
              </h3>
              <p className="text-ivory/65 text-xs leading-relaxed">{faqAns.q2}</p>
            </div>
            <div className="bg-white border border-royale-accent rounded-2xl p-6">
              <h3 className="font-medium text-ivory mb-2 text-sm">
                Which paint finishes are available for {shade.name}?
              </h3>
              <p className="text-ivory/65 text-xs leading-relaxed">
                {shade.name} is recommended in a {shade.finish} finish and is available across interior and exterior emulsions (Royale, Easy Clean, and Apex). Typical coverage is 120–140 sq.ft/litre for two coats.
              </p>
            </div>
            <div className="bg-white border border-royale-accent rounded-2xl p-6">
              <h3 className="font-medium text-ivory mb-2 text-sm">
                Which colour shades pair well with {shade.name}?
              </h3>
              <p className="text-ivory/65 text-xs leading-relaxed">{faqAns.q4}</p>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
