import fs from 'fs';
import path from 'path';
import { mockProducts, brands, topCategories, subCategories } from './src/data';
import { blogPosts } from './src/data/blogPosts';
import { getRichProductContent } from './src/data/richProductContent';
import { getProductSeoData, getBrandedProductName } from './src/utils/productSeo';
import { formatPackSizeLabel, formatPackSkuSuffix, isWeightUnit } from './src/utils/unitFormat';
import { buildWaterBasedPrimerHeroSummary, getWaterBasedWallPrimerRole } from './src/utils/primerSeo';
import { HD_PACKSHOT_IMAGES, upgradeCdnImageUrl } from './src/constants/hdPackshotImages';
import { getOptimizedImageUrl, generateSrcSet } from './src/utils/imageUtils';
import {
  getColorPickerSeoData,
  getColoursSeoData,
  getTextureFinishSeoData,
  getTextureServiceSeoData,
  getTexturesMainSeoData,
  getVisualizerSeoData,
  TEXTURE_CATEGORY_META,
  TEXTURE_FINISH_SEO_LIST,
  TEXTURE_SERVICE_NEIGHBORHOODS,
} from './src/utils/toolSeo';
import { COLOR_BRAND_META, COLOR_FAMILY_META } from './src/services/shadeService';

const distPath = path.join(process.cwd(), 'dist');
if (!fs.existsSync(distPath)) {
  console.log("dist directory not found. Skipping static generation.");
  process.exit(0);
}

const indexHtml = fs.readFileSync(path.join(distPath, 'index.html'), 'utf-8');

function escapeHtmlAttr(val: string): string {
  return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildPreloadTag(imageSrc?: string): string {
  if (!imageSrc) return '';
  const href = getOptimizedImageUrl(imageSrc, 800);
  const srcSet = generateSrcSet(imageSrc);
  const escapedHref = escapeHtmlAttr(href);
  if (srcSet) {
    return `<link rel="preload" as="image" href="${escapedHref}" imagesrcset="${escapeHtmlAttr(srcSet)}" imagesizes="(max-width: 768px) 92vw, 500px" fetchpriority="high" />`;
  }
  return `<link rel="preload" as="image" href="${escapedHref}" fetchpriority="high" />`;
}

function generateHtml(
  urlPath: string,
  title: string,
  desc: string,
  img: string = "https://www.rainbowpaint.in/IMG_20260630_162408.webp",
  schemaJson?: any,
  keywords?: string,
  preloadImageSrc?: string
) {
  const safeTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(desc);
  const canonicalUrl = `https://www.rainbowpaint.in/${urlPath.replace(/^\/+|\/+$/g, '')}`;

  let html = indexHtml.replace(/<title>.*?<\/title>/g, `<title>${title}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"/g, `<meta name="description" content="${safeDesc}"`);
  if (keywords) {
    if (/<meta\s+name="keywords"/i.test(html)) {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/g, `<meta name="keywords" content="${escapeHtmlAttr(keywords)}"`);
    } else {
      html = html.replace('</head>', `<meta name="keywords" content="${escapeHtmlAttr(keywords)}" />\n</head>`);
    }
  }
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"/g, `<meta property="og:title" content="${safeTitle}"`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"/g, `<meta property="og:description" content="${safeDesc}"`);
  html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"/g, `<meta property="og:image" content="${img}"`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"/g, `<meta property="og:url" content="${canonicalUrl}"`);
  html = html.replace(/<meta\s+(?:name|property)="twitter:title"\s+content="[^"]*"/g, `<meta name="twitter:title" content="${safeTitle}"`);
  html = html.replace(/<meta\s+(?:name|property)="twitter:description"\s+content="[^"]*"/g, `<meta name="twitter:description" content="${safeDesc}"`);
  html = html.replace(/<meta\s+(?:name|property)="twitter:image"\s+content="[^"]*"/g, `<meta name="twitter:image" content="${img}"`);
  if (/<link\s+rel="canonical"/i.test(html)) {
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"/g, `<link rel="canonical" href="${canonicalUrl}"`);
  } else {
    html = html.replace('</head>', `<link rel="canonical" href="${canonicalUrl}" />\n</head>`);
  }

  // Replace the homepage hero image preload with either the product's own LCP image or nothing
  const preloadTag = buildPreloadTag(preloadImageSrc);
  html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, preloadTag);

  if (schemaJson) {
    const schemaList = Array.isArray(schemaJson) ? schemaJson.filter(Boolean) : [schemaJson];
    const schemaScripts = schemaList
      .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
      .join('\n');
    html = html.replace('</head>', `${schemaScripts}\n</head>`);
  }

  const targetDir = path.join(distPath, urlPath);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html);
}

console.log("Generating static HTML for products...");
mockProducts.forEach((product: any) => {
  const slug = product.slug || product.name.replace(/\s+/g, '-').toLowerCase();
  const richContent = getRichProductContent(product.name, product);
  const parsePrice = (priceStr: string | undefined): number => {
    if (!priceStr) return 0;
    const num = parseFloat(priceStr.replace(/[^0-9.]/g, ''));
    return isNaN(num) ? 0 : num;
  };
  const basePrice = product.basePrice || parsePrice(product.price) || 850;
  const sizes = product.sizes || [1, 4, 10, 20];
  const isWeight = isWeightUnit(product.unit);
  const firstSize = sizes[0] || 1;
  const startingPrice = (product.sizePrices && product.sizePrices[firstSize]) || basePrice;
  const startingPack = {
    sizeLabel: formatPackSizeLabel(firstSize, product.unit),
    price: startingPrice,
  };

  const seoData = getProductSeoData(product, startingPack);
  const primerRole = getWaterBasedWallPrimerRole(product.name);
  const title = primerRole
    ? seoData.title
    : richContent?.seo?.title || product.seoTitle || seoData.title;
  const desc = primerRole
    ? seoData.description
    : richContent?.seo?.description || product.seoDescription || seoData.description;
  const keywords = primerRole
    ? seoData.keywords
    : richContent?.seo?.keywords || product.seoKeywords || seoData.keywords;

  let finalImage = product.image;
  const key = product.name ? product.name.trim().toLowerCase() : '';
  const accurateImagesMap: Record<string, string> = {
    "royale health shield": "https://5.imimg.com/data5/SELLER/Default/2023/7/326440889/MP/SF/RA/22649264/asian-paints-royale-health-shield-500x500.jpg",
    "apex tile guard matt": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/exterior-walls-apex-tile-guard.png",
    "apex ultima stretch": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/ultima-stretch-packshot-asian-paints.png",
    "weathercoat glow": "https://5.imimg.com/data5/SELLER/Default/2021/7/OI/YW/AW/102796245/berger-weathercoat-glow-exterior-emulsion.jpg",
    ...HD_PACKSHOT_IMAGES
  };
  if (accurateImagesMap[key]) {
     finalImage = accurateImagesMap[key];
  }
  finalImage = upgradeCdnImageUrl(finalImage);
  const img = finalImage ? (finalImage.startsWith('http') ? finalImage : `https://www.rainbowpaint.in${finalImage.startsWith('/') ? '' : '/'}${finalImage}`) : "https://www.rainbowpaint.in/IMG_20260630_162408.webp";

  const schemaImages = richContent?.gallery?.length
    ? richContent.gallery.map((g) =>
        g.src.startsWith('http') ? g.src : `https://www.rainbowpaint.in${g.src.startsWith('/') ? '' : '/'}${g.src}`
      )
    : [img];

  const productUrl = `https://www.rainbowpaint.in/p/${slug}`;
  
  const sellerObj = {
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
  };

  const merchantReturnPolicy = {
    "@type": "MerchantReturnPolicy",
    "applicableCountry": "IN",
    "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
    "merchantReturnDays": 7,
    "returnMethod": "https://schema.org/ReturnInStore",
    "returnFees": "https://schema.org/FreeReturn",
    "merchantReturnLink": "https://www.rainbowpaint.in/refund-policy"
  };

  const shippingDetails = {
    "@type": "OfferShippingDetails",
    "shippingRate": {
      "@type": "MonetaryAmount",
      "value": "0",
      "currency": "INR"
    },
    "shippingDestination": {
      "@type": "DefinedRegion",
      "addressCountry": "IN"
    },
    "deliveryTime": {
      "@type": "ShippingDeliveryTime",
      "handlingTime": {
        "@type": "QuantitativeValue",
        "minValue": 0,
        "maxValue": 0,
        "unitCode": "d"
      },
      "transitTime": {
        "@type": "QuantitativeValue",
        "minValue": 0,
        "maxValue": 0,
        "unitCode": "d"
      }
    }
  };

  const variationOffers = sizes.map((sizeVal: number) => {
    let sizeDiscount = 1;
    if (isWeight) {
      if (sizeVal === 5) sizeDiscount = 0.94;
      if (sizeVal === 20) sizeDiscount = 0.53;
      if (sizeVal === 25) sizeDiscount = 0.8;
      if (sizeVal === 40) sizeDiscount = 0.472;
      if (sizeVal === 50) sizeDiscount = 0.628;
    } else {
      if (sizeVal === 4) sizeDiscount = 0.96;
      if (sizeVal === 10) sizeDiscount = 0.92;
      if (sizeVal === 20) sizeDiscount = 0.88;
    }
    const vPrice = product.sizePrices && product.sizePrices[sizeVal]
      ? product.sizePrices[sizeVal]
      : Math.round(basePrice * sizeVal * sizeDiscount);
    const sizeLabel = formatPackSizeLabel(sizeVal, product.unit);
    const skuSuffix = formatPackSkuSuffix(sizeVal, product.unit);
    return {
      "@type": "Offer",
      "name": `${product.name} - ${sizeLabel} Pack`,
      "sku": `RP-PG-${product.id || slug}_rp-${product.id || slug}-${skuSuffix}`,
      "mpn": `MPN-${product.id || slug}-${skuSuffix}`,
      "price": String(vPrice),
      "priceCurrency": "INR",
      "priceValidUntil": "2027-12-31",
      "validFrom": "2025-01-01T00:00:00.000Z",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "url": `${productUrl}?size=${sizeVal}`,
      "seller": sellerObj,
      "hasMerchantReturnPolicy": merchantReturnPolicy,
      "shippingDetails": shippingDetails
    };
  });

  const schemaDescription =
    richContent?.heroSummary ||
    (primerRole ? buildWaterBasedPrimerHeroSummary(product.name, product.brand, primerRole, product.properties) : '') ||
    product.description ||
    desc;

  const additionalProps = seoData.additionalProperties || richContent?.seo?.additionalProperties || [];

  const productSchema: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "url": productUrl,
    "sku": `RP-${product.id || '1'}`,
    "mpn": `MPN-${product.id || '1'}`,
    "image": schemaImages,
    "description": schemaDescription,
    "brand": {
      "@type": "Brand",
      "name": product.brand || "Rainbow Paints"
    },
    "manufacturer": {
      "@type": "Organization",
      "name": product.brand || "Rainbow Paints"
    },
    "category": product.subCategory || product.topCategory || "Home Paint",
    ...(richContent?.seo?.material ? { "material": richContent.seo.material } : {}),
    ...(richContent?.seo?.colorSummary ? { "color": richContent.seo.colorSummary } : {}),
    ...(additionalProps.length
      ? {
          "additionalProperty": additionalProps.map((p) => ({
            "@type": "PropertyValue",
            "name": p.name,
            "value": p.value
          }))
        }
      : {}),
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "124",
      "reviewCount": "124"
    },
    "offers": variationOffers
  };

  const schemas: any[] = [productSchema];

  const faqsForSchema = seoData.faqs?.length ? seoData.faqs : richContent?.faqs;
  if (faqsForSchema?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqsForSchema.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    });
  }

  if (richContent?.applicationSteps?.steps?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": `How to Apply ${getBrandedProductName(product.name, product.brand)}`,
      "description": richContent.applicationSteps.subtitle,
      "image": img,
      "step": richContent.applicationSteps.steps.map((step, idx) => ({
        "@type": "HowToStep",
        "position": idx + 1,
        "name": step.title,
        "text": `${step.detail} (${step.timing})`
      }))
    });
  }

  const lcpImageSrc = richContent?.gallery?.[0]?.src || finalImage;
  generateHtml(`p/${slug}`, title, desc, img, schemas, keywords, lcpImageSrc);
});

console.log("Generating static HTML for categories...");
const categorySeoMap: Record<string, { title: string; desc: string }> = {
  'interior-paint': {
    title: 'Interior Wall Paints in Coimbatore – Washable Emulsions & Luxury | Rainbow',
    desc: 'Explore interior wall paints in Coimbatore for homes & commercial spaces. Compare washable emulsions, luxury finishes & stain-resistant paints at Rainbow Paints.'
  },
  'exterior-paint': {
    title: 'Exterior Wall Paints in Coimbatore – Weatherproof Emulsions | Rainbow',
    desc: 'Discover weatherproof exterior wall paints in Coimbatore designed for maximum durability. Compare exterior emulsions from leading brands with fast delivery!'
  },
  'pu-paint': {
    title: 'PU Wood Coatings in Coimbatore – Sealer, Polish & Finish | Rainbow',
    desc: 'Explore PU wood coatings, sealers, topcoats & polishes in Coimbatore for furniture, doors & wooden surfaces. Compare MRF & top brands at Rainbow Paints.'
  },
  'epoxy-paint': {
    title: 'Industrial Epoxy Paints in Coimbatore – Floor Coatings | Rainbow',
    desc: 'Industrial epoxy floor paints, primers & chemical-resistant protective systems in Coimbatore for concrete & metal surfaces. Request wholesale quotes today!'
  },
  'primers': {
    title: 'Interior Primer & Exterior Primer – Wall & Metal Primers | Rainbow',
    desc: 'Shop water-based interior primer, exterior primer & anti-rust metal primers from Asian Paints, Berger & MRF at wholesale prices in Coimbatore. Fast delivery!'
  },
  'waterproofing': {
    title: 'Waterproofing in Coimbatore – Roof, Terrace & Wall Solutions | Rainbow',
    desc: 'Shop waterproofing products in Coimbatore for roofs, terraces, bathrooms & exterior walls. Compare Dr. Fixit & SmartCare coatings at wholesale rates!'
  },
  'enamel-paint': {
    title: 'Enamel Paint in Coimbatore – Gloss & Satin Metal Paint | Rainbow',
    desc: 'Buy durable enamel paints in Coimbatore for metal, grills, doors & woodwork. High-gloss & satin synthetic enamels with long-lasting rust protection.'
  }
};

Object.keys(subCategories).forEach(cat => {
  subCategories[cat].forEach(sub => {
    if (sub.startsWith('All ')) return;
    const slug = sub.toLowerCase().replace(/\s+/g, '-');
    const mapped = categorySeoMap[slug];
    const title = mapped ? mapped.title : `${sub} in Coimbatore | Buy Paints Online | Rainbow Paints`;
    const desc = mapped ? mapped.desc : `Buy premium ${sub.toLowerCase()} in Coimbatore at wholesale prices. Rainbow Paints is your trusted local paint store offering fast delivery.`;
    
    // Generate ItemList schema
    let filtered = mockProducts.filter((p: any) => p.subCategory === sub || p.category === sub);
    const topProducts = filtered.slice(0, 15);
    
    let schemaJson: any = null;
    if (topProducts.length > 0) {
      schemaJson = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": title,
        "description": desc,
        "itemListElement": topProducts.map((p: any, idx: number) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "item": {
            "@type": "Product",
            "name": p.name,
            "image": p.image ? (() => {
              const norm = upgradeCdnImageUrl(p.image);
              return norm.startsWith('http') ? norm : `https://www.rainbowpaint.in${norm.startsWith('/') ? '' : '/'}${norm}`;
            })() : undefined,
            "url": `https://www.rainbowpaint.in/p/${p.slug || p.name.replace(/\s+/g, '-').toLowerCase()}`,
            "offers": {
              "@type": "Offer",
              "priceCurrency": "INR",
              "price": String((() => {
                const firstSz = p.sizes && p.sizes.length ? p.sizes[0] : 1;
                if (p.sizePrices && p.sizePrices[firstSz]) return p.sizePrices[firstSz];
                const parsed = typeof p.price === 'string' ? parseFloat(p.price.replace(/[^0-9.]/g, '')) : Number(p.price);
                if (Number.isFinite(parsed) && parsed > 0) return Math.round(parsed);
                return p.basePrice || 850;
              })()),
              "availability": "https://schema.org/InStock"
            }
          }
        }))
      };
    }
    
    generateHtml(`c/${slug}`, title, desc, "https://www.rainbowpaint.in/IMG_20260630_162408.webp", schemaJson);
  });
});

console.log("Generating static HTML redirects for legacy categories...");
const legacyRedirects: Record<string, string> = {
  'c/interior-wall': '/c/interior-paint',
  'c/exterior-wall': '/c/exterior-paint',
  'c/undercoats': '/c/primers',
  'c/metals-and-grills': '/c/enamel-paint',
  'c/metal-and-grills': '/c/enamel-paint',
  'c/pu-coatings': '/c/pu-paint',
  'c/epoxy-coatings': '/c/epoxy-paint'
};

Object.entries(legacyRedirects).forEach(([oldPath, newUrl]) => {
  const targetDir = path.join(distPath, oldPath);
  fs.mkdirSync(targetDir, { recursive: true });
  const redirectHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Redirecting...</title>
  <meta http-equiv="refresh" content="0; url=${newUrl}">
  <link rel="canonical" href="https://www.rainbowpaint.in${newUrl}">
</head>
<body>
  <p>Redirecting to <a href="${newUrl}">${newUrl}</a>...</p>
</body>
</html>`;
  fs.writeFileSync(path.join(targetDir, 'index.html'), redirectHtml);
});

console.log("Generating static HTML for brands...");
const brandSeoMap: Record<string, { title: string; desc: string }> = {
  'asian-paints': {
    title: 'Asian Paints Authorised Dealer in Coimbatore – Royale & Apex | Rainbow',
    desc: 'Authorised Asian Paints dealer in Coimbatore. Buy Royale Glitz, Apex Ultima, primers & 4000+ shades at direct wholesale prices with fast doorstep delivery!'
  },
  'berger-paints': {
    title: 'Berger Paints Dealer in Coimbatore – Silk & WeatherCoat | Rainbow',
    desc: 'Authorised Berger Paints & Protecton dealer in Coimbatore. Shop Silk, WeatherCoat, Epilux industrial epoxies, HomeShield waterproofing & Imperia wood finishes!'
  },
  'mrf-vapocure': {
    title: 'MRF Vapocure PU Paints in Coimbatore – WoodCoat & MetalCoat | Rainbow',
    desc: 'Authorised MRF Vapocure dealer in Coimbatore. Buy 2K PU WoodCoat, AquaCoat, MetalCoat MC+, Epidec industrial epoxies, Durochlor, primers & thinners online!'
  },
  'dr-fixit': {
    title: 'Dr. Fixit Waterproofing in Coimbatore – Roof, Terrace & Wall | Rainbow',
    desc: 'Authorised Dr. Fixit dealer in Coimbatore. Complete terrace waterproofing, LW+, Crack-X, damp-proof coatings & sealants with direct expert technical advice!'
  },
  'fosroc': {
    title: 'Fosroc Construction Chemicals & Waterproofing in Coimbatore | Rainbow',
    desc: 'Authorised Fosroc dealer in Coimbatore. Buy Brushbond waterproofing, Conplast WL, Nitobond SBR, Conbextra GP2, Renderoc, Nitotile & Nitoflor epoxy coatings!'
  },
  'sika': {
    title: 'Sika Construction Chemicals & Waterproofing in Coimbatore | Rainbow',
    desc: 'Authorised Sika dealer in Coimbatore. Buy SikaLatex Power, SikaTop-107, SikaCeram tile adhesives, Sikaflex sealants, SikaGrout & Sika CoolCoat online!'
  },
  'ppg-asian-paints': {
    title: 'Asian Paints PPG Industrial Paints, Epoxy & PU Coatings | Rainbow',
    desc: 'Authorised Asian Paints PPG industrial dealer in Coimbatore. Buy Apcodur epoxy, Apcothane 2K PU, Apcoflor floorings, Apcozinc, Apcotherm & Sigma coatings!'
  },
  'birla-white': {
    title: 'Birla White Cement & WallCare Putty in Coimbatore | Rainbow Paints',
    desc: 'Authorised Birla White dealer in Coimbatore. Buy WallCare Putty, White Cement & Levelplast at direct wholesale rates with prompt same-day local dispatch!'
  },
  'sheenlac': {
    title: 'Sheenlac Wood Finishes & Polish in Coimbatore | Rainbow Paints',
    desc: 'Authorised Sheenlac dealer in Coimbatore. Explore premium wood finishes, stains, NC thinners, wood polishes & paint removers at wholesale rates with fast delivery!'
  },
  'fevicol': {
    title: 'Fevicol Adhesives in Coimbatore – Wood Glue & Resin | Rainbow',
    desc: 'Authorised Fevicol dealer in Coimbatore. Buy Marine, SH Synthetic Resin & contact adhesives for woodworking and laminates at wholesale prices with genuine stock!'
  },
  'just-spray': {
    title: 'Just Spray Aerosol Paint Cans in Coimbatore | Rainbow Paints',
    desc: 'Authorised Just Spray dealer in Coimbatore. Buy JS1 aerosol spray paint cans in classic, metallic & primer variations at wholesale prices with prompt local delivery!'
  },
  'ajax': {
    title: 'Ajax Waterproof Sandpaper & Emery Paper in Coimbatore | Rainbow',
    desc: 'Authorised Ajax dealer in Coimbatore. Buy waterproof water emery papers, red dry sanding rolls & abrasives at wholesale prices for smooth surface prep!'
  },
  'bawa': {
    title: 'Paint Brushes & Tools in Coimbatore – Bawa & Jaya | Rainbow',
    desc: 'Shop professional Bawa & Jaya painting brushes in Coimbatore: Joker, Prince & Diamond series. High-density bristle brushes for streak-free painting!'
  },
  'jaya': {
    title: 'Paint Brushes & Tools in Coimbatore – Bawa & Jaya | Rainbow',
    desc: 'Shop professional Bawa & Jaya painting brushes in Coimbatore: Joker, Prince & Diamond series. High-density bristle brushes for streak-free painting!'
  },
  'gorila': {
    title: 'Gorila Cement Color Oxide Powders in Coimbatore | Rainbow',
    desc: 'Buy vibrant Gorila cement color oxide powders in Coimbatore for flooring, mosaics & architectural mixes. Superior UV stability & high pigmentation at wholesale rates.'
  }
};

brands.filter(b => b !== "All Brands").forEach(brand => {
  const slug = brand.toLowerCase().replace(/\s+/g, '-');
  const mapped = brandSeoMap[slug];
  const title = mapped ? mapped.title : `Buy ${brand} in Coimbatore – Wholesale Paint Dealer | Rainbow`;
  const desc = mapped ? mapped.desc : `Buy genuine ${brand} products in Coimbatore at direct wholesale prices. Authorised dealer offering fast local delivery and 100% genuine stock.`;
  
  // Generate ItemList schema
  let filtered = mockProducts.filter((p: any) => p.brand === brand);
  const topProducts = filtered.slice(0, 15);
  
  let schemaJson: any = null;
  if (topProducts.length > 0) {
    schemaJson = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": title,
      "description": desc,
      "itemListElement": topProducts.map((p: any, idx: number) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "item": {
          "@type": "Product",
          "name": p.name,
          "image": p.image ? (() => {
            const norm = upgradeCdnImageUrl(p.image);
            return norm.startsWith('http') ? norm : `https://www.rainbowpaint.in${norm.startsWith('/') ? '' : '/'}${norm}`;
          })() : undefined,
          "url": `https://www.rainbowpaint.in/p/${p.slug || p.name.replace(/\s+/g, '-').toLowerCase()}`,
          "offers": {
            "@type": "Offer",
            "priceCurrency": "INR",
            "price": String((() => {
              const firstSz = p.sizes && p.sizes.length ? p.sizes[0] : 1;
              if (p.sizePrices && p.sizePrices[firstSz]) return p.sizePrices[firstSz];
              const parsed = typeof p.price === 'string' ? parseFloat(p.price.replace(/[^0-9.]/g, '')) : Number(p.price);
              if (Number.isFinite(parsed) && parsed > 0) return Math.round(parsed);
              return p.basePrice || 850;
            })()),
            "availability": "https://schema.org/InStock"
          }
        }
      }))
    };
  }
  
  generateHtml(`brands/${slug}`, title, desc, "https://www.rainbowpaint.in/IMG_20260630_162408.webp", schemaJson);
});

console.log("Generating static HTML for Visualizer, Textures, Colours & Utility routes...");

// 1. /visualizer & /color-picker
{
  const visSeo = getVisualizerSeoData();
  generateHtml(
    'visualizer',
    visSeo.title,
    visSeo.description,
    'https://www.rainbowpaint.in/IMG_20260630_162408.webp',
    visSeo.schemas,
    visSeo.keywords
  );

  const pickerSeo = getColorPickerSeoData();
  generateHtml(
    'color-picker',
    pickerSeo.title,
    pickerSeo.description,
    'https://www.rainbowpaint.in/IMG_20260630_162408.webp',
    pickerSeo.schemas,
    pickerSeo.keywords
  );
}

// 2. /textures & category pages & all 35 finish pages
{
  const texMainSeo = getTexturesMainSeoData();
  generateHtml(
    'textures',
    texMainSeo.title,
    texMainSeo.description,
    'https://www.rainbowpaint.in/textures/ap_royale_play_stucco/v-1.jpg',
    texMainSeo.schemas,
    texMainSeo.keywords
  );

  TEXTURE_CATEGORY_META.forEach((cat) => {
    const catSeo = getTexturesMainSeoData(cat.slug);
    const firstFinish = TEXTURE_FINISH_SEO_LIST.find((f) => f.category === cat.id);
    const img = firstFinish
      ? `https://www.rainbowpaint.in${firstFinish.previewImage}`
      : 'https://www.rainbowpaint.in/IMG_20260630_162408.webp';
    generateHtml(
      `textures/${cat.slug}`,
      catSeo.title,
      catSeo.description,
      img,
      catSeo.schemas,
      catSeo.keywords
    );
  });

  TEXTURE_FINISH_SEO_LIST.forEach((finishMeta) => {
    const fSeo = getTextureFinishSeoData(finishMeta);
    generateHtml(
      `textures/${finishMeta.productSlug}`,
      fSeo.title,
      fSeo.description,
      fSeo.image,
      fSeo.schemas,
      fSeo.keywords
    );
  });
}

// 3. /colours & brand/family catalogue routes
{
  const rootColoursSeo = getColoursSeoData({ isRootIndex: true, shadeCount: 5850 });
  generateHtml(
    'colours',
    rootColoursSeo.title,
    rootColoursSeo.description,
    'https://www.rainbowpaint.in/IMG_20260630_162408.webp',
    rootColoursSeo.schemas,
    rootColoursSeo.keywords
  );

  COLOR_FAMILY_META.forEach((fam) => {
    const famSeo = getColoursSeoData({
      isFamilyOnly: true,
      familySlug: fam.slug,
      familyLabel: fam.label,
    });
    generateHtml(
      `colours/family/${fam.slug}`,
      famSeo.title,
      famSeo.description,
      'https://www.rainbowpaint.in/IMG_20260630_162408.webp',
      famSeo.schemas,
      famSeo.keywords
    );
  });

  COLOR_BRAND_META.forEach((brand) => {
    const bSeo = getColoursSeoData({
      brandSlug: brand.slug,
      brandName: brand.name,
    });
    generateHtml(
      `colours/${brand.slug}`,
      bSeo.title,
      bSeo.description,
      'https://www.rainbowpaint.in/IMG_20260630_162408.webp',
      bSeo.schemas,
      bSeo.keywords
    );

    COLOR_FAMILY_META.forEach((fam) => {
      const bfSeo = getColoursSeoData({
        brandSlug: brand.slug,
        brandName: brand.name,
        familySlug: fam.slug,
        familyLabel: fam.label,
      });
      generateHtml(
        `colours/${brand.slug}/${fam.slug}`,
        bfSeo.title,
        bfSeo.description,
        'https://www.rainbowpaint.in/IMG_20260630_162408.webp',
        bfSeo.schemas,
        bfSeo.keywords
      );
    });
  });
}

// 4. Utility tools, shop & content routes
generateHtml(
  'buy-paint-online',
  'Buy Paint Online in Coimbatore & India – Wholesale Prices | Rainbow',
  'Shop Asian Paints, Berger, MRF Vapocure, Dr. Fixit & Birla White paints online at direct wholesale dealer prices with computerized tinting & pan-India delivery.',
  'https://www.rainbowpaint.in/IMG_20260630_162408.webp',
  undefined,
  'buy paint online, asian paints online price, berger paints online, wholesale paint store coimbatore, interior exterior paint online'
);

generateHtml(
  'about',
  'About Rainbow Paints & Hardwares – Authorised Dealer Since 1995',
  'Learn about Rainbow Paints & Hardwares in Kattoor, Coimbatore — authorised dealer for Asian Paints, Berger, MRF Vapocure, Dr. Fixit, Birla White & industrial coatings.'
);

generateHtml(
  'blog',
  'Painting Tips, Colour Guides & Waterproofing Blog | Rainbow Paints',
  'Read expert home painting guides, Coimbatore painting cost breakdowns, terrace waterproofing advice, and industrial coating tips from Rainbow Paints.'
);

generateHtml(
  'painting-services',
  'Professional House Painting Services in Coimbatore | Rainbow Paints',
  'Book expert interior, exterior, texture design, waterproofing, wood polish & industrial floor painting services in Coimbatore with genuine Asian Paints & Berger materials.'
);

// Hyper-local Texture Design Painting Service pages (city hub + all Coimbatore neighborhoods)
{
  const rootTexSvc = getTextureServiceSeoData();
  generateHtml(
    'services/texture-design-painting',
    rootTexSvc.title,
    rootTexSvc.description,
    rootTexSvc.image,
    rootTexSvc.schemas,
    rootTexSvc.keywords
  );

  TEXTURE_SERVICE_NEIGHBORHOODS.forEach((hood) => {
    if (hood.slug === 'coimbatore') return;
    const localSeo = getTextureServiceSeoData(hood.slug);
    generateHtml(
      `services/texture-design-painting/${hood.slug}`,
      localSeo.title,
      localSeo.description,
      localSeo.image,
      localSeo.schemas,
      localSeo.keywords
    );
  });
}

generateHtml(
  'calculator',
  'Paint Cost Calculator & Estimator | Asian Paints | Rainbow Paints',
  'Use our free home painting price calculator to estimate paint quantity and cost. Calculate exact Asian Paints & Berger costs for interior and exterior painting.',
  'https://www.rainbowpaint.in/IMG_20260630_162408.webp',
  undefined,
  'paint cost calculator, home painting price calculator, asian paints cost calculator, wall paint quantity estimator, putty primer calculator'
);

generateHtml(
  'compare-paints',
  'Compare Paints – Asian Paints vs Berger vs MRF | Rainbow Paints',
  'Compare Asian Paints Royale, Apex Ultima, Berger Silk & WeatherCoat side by side on coverage, washability, sheen, warranty, and price per litre.',
  'https://www.rainbowpaint.in/IMG_20260630_162408.webp',
  undefined,
  'compare paints, asian paints royale vs berger silk, exterior paint comparison, best washable interior paint india'
);

generateHtml(
  'faqs',
  'Painting & Ordering FAQs – Expert Paint Guide | Rainbow Paints',
  'Got questions on paint coverage, color tinting, drying times, waterproofing or delivery? Read expert answers from Rainbow Paints & Hardwares in Coimbatore.'
);

blogPosts.forEach((post: any) => {
  const postImg = post.image
    ? post.image.startsWith('http')
      ? post.image
      : `https://www.rainbowpaint.in${post.image.startsWith('/') ? '' : '/'}${post.image}`
    : 'https://www.rainbowpaint.in/IMG_20260630_162408.webp';
  generateHtml(
    `blog/${post.slug}`,
    `${post.title} | Rainbow Paints Blog`,
    post.excerpt || post.description || 'Expert painting tips, colour guides, and waterproofing advice from Rainbow Paints Coimbatore.',
    postImg
  );
});

console.log("Finished generating static HTML.");
