import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { mockProducts, brands, brandDetails, subCategories } from './src/data';
import { blogPosts } from './src/data/blogPosts';
import { TEXTURE_CATEGORY_META, TEXTURE_FINISH_SEO_LIST } from './src/utils/toolSeo';
import { getBrandedProductName } from './src/utils/productSeo';
import { formatPackSizeLabel, formatPackSkuSuffix, isWeightUnit } from './src/utils/unitFormat';

const APP_URL = 'https://www.rainbowpaint.in';
const MANIFEST_PATH = path.join(process.cwd(), 'scripts', 'sitemap-lastmod.json');

interface LastmodEntry {
  hash: string;
  lastmod: string;
}

type LastmodManifest = Record<string, LastmodEntry>;

function shortHash(value: unknown): string {
  const str = typeof value === 'string' ? value : JSON.stringify(value);
  return crypto.createHash('sha256').update(str).digest('hex').slice(0, 12);
}

const fileHashCache = new Map<string, string>();
function getFileHash(relativePath: string): string {
  if (fileHashCache.has(relativePath)) {
    return fileHashCache.get(relativePath)!;
  }
  const fullPath = path.join(process.cwd(), relativePath);
  let hash = 'missing';
  try {
    const content = fs.readFileSync(fullPath, 'utf-8');
    hash = shortHash(content);
  } catch {
    hash = 'missing';
  }
  fileHashCache.set(relativePath, hash);
  return hash;
}

function getFileMtimeDate(relativePath: string, fallbackDate: string): string {
  try {
    const stat = fs.statSync(path.join(process.cwd(), relativePath));
    return stat.mtime.toISOString().split('T')[0];
  } catch {
    return fallbackDate;
  }
}

function parseBlogDate(rawDate: string | undefined, todayIso: string): string {
  if (!rawDate) return todayIso;
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return todayIso;
  const iso = parsed.toISOString().split('T')[0];
  // Never emit a future lastmod date in sitemap.xml
  return iso > todayIso ? todayIso : iso;
}

function loadManifest(): LastmodManifest {
  try {
    if (fs.existsSync(MANIFEST_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'));
      if (parsed && typeof parsed === 'object') {
        return parsed as LastmodManifest;
      }
    }
  } catch {
    // Fall back to empty manifest if unreadable
  }
  return {};
}

function generateSitemap() {
  const todayIso = new Date().toISOString().split('T')[0];
  const prevManifest = loadManifest();
  const nextManifest: LastmodManifest = {};

  interface SitemapUrlRecord {
    url: string;
    hash: string;
    initialDate: string;
  }

  const records: SitemapUrlRecord[] = [];
  const seen = new Set<string>();
  const addUrl = (url: string, hash: string, initialDate: string = todayIso) => {
    if (seen.has(url)) return;
    seen.add(url);
    records.push({ url, hash, initialDate });
  };

  // Core static & tool routes (hashed against their real page source files)
  const coreRoutes: Array<{ url: string; file: string }> = [
    { url: '/', file: 'src/pages/Home.tsx' },
    { url: '/buy-paint-online', file: 'src/pages/ProductsPage.tsx' },
    { url: '/about', file: 'src/pages/AboutPage.tsx' },
    { url: '/faqs', file: 'src/pages/FaqPage.tsx' },
    { url: '/colours', file: 'src/pages/ColoursPage.tsx' },
    { url: '/color-picker', file: 'src/pages/ColorPickerPage.tsx' },
    { url: '/textures', file: 'src/pages/TexturesPage.tsx' },
    { url: '/visualizer', file: 'src/pages/VisualizerPage.tsx' },
    { url: '/calculator', file: 'src/pages/CalculatorPage.tsx' },
    { url: '/compare-paints', file: 'src/pages/ComparePaintsPage.tsx' },
    { url: '/blog', file: 'src/pages/BlogPage.tsx' },
    { url: '/painting-services', file: 'src/pages/PaintingServiceSEOPage.tsx' },
  ];

  // Blog index changes whenever the list of blog slugs/titles changes
  const blogIndexHash = shortHash(blogPosts.map((p) => ({ slug: p.slug, title: p.title, date: p.date })));
  const latestBlogDate = blogPosts
    .map((p) => parseBlogDate(p.date, todayIso))
    .sort()
    .pop() || todayIso;

  coreRoutes.forEach(({ url, file }) => {
    if (url === '/blog') {
      addUrl(url, shortHash([getFileHash(file), blogIndexHash]), latestBlogDate);
    } else if (url === '/buy-paint-online') {
      const catalogDigest = shortHash(mockProducts.map((p: any) => `${p.slug || p.name}:${p.price}`));
      addUrl(url, shortHash([getFileHash(file), catalogDigest]), todayIso);
    } else {
      addUrl(url, getFileHash(file), getFileMtimeDate(file, todayIso));
    }
  });

  // Texture category & per-finish catalogue routes
  const texturesPageHash = getFileHash('src/pages/TexturesPage.tsx');
  TEXTURE_CATEGORY_META.forEach((cat) => {
    addUrl(`/textures/${cat.slug}`, shortHash([texturesPageHash, cat]), todayIso);
  });
  TEXTURE_FINISH_SEO_LIST.forEach((tex) => {
    addUrl(`/textures/${tex.productSlug}`, shortHash([texturesPageHash, tex]), todayIso);
  });

  // Load shade datasets once
  const asianShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/asian-paints.json'), 'utf-8'));
  const nilayaShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/nilaya-arc.json'), 'utf-8'));
  const bergerShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/berger-paints.json'), 'utf-8'));
  const mrfShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/mrf-paints.json'), 'utf-8'));
  let ralShades: any[] = [];
  try {
    ralShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/ral-classic.json'), 'utf-8'));
  } catch {
    ralShades = [];
  }

  const allShades = [...asianShades, ...nilayaShades, ...bergerShades, ...mrfShades, ...ralShades];
  const shadesByBrandSlug: Record<string, any[]> = {
    'asian-paints': asianShades,
    'nilaya-arc': nilayaShades,
    'berger-paints': bergerShades,
    'mrf-paints': mrfShades,
    'ral-classic': ralShades,
  };

  // Colour brand & family catalogue routes
  const colorBrands = ['asian-paints', 'nilaya-arc', 'berger-paints', 'mrf-paints', 'ral-classic'];
  const colorFamilies = ['whites', 'neutrals', 'greys', 'blues', 'greens', 'yellows', 'oranges', 'pinks', 'reds', 'purples', 'browns'];
  const coloursPageHash = getFileHash('src/pages/ColoursPage.tsx');

  colorFamilies.forEach((fam) => {
    const famCount = allShades.filter((s) => String(s.family || '').toLowerCase() === fam).length;
    addUrl(`/colours/family/${fam}`, shortHash([coloursPageHash, fam, famCount]), todayIso);
  });
  colorBrands.forEach((b) => {
    const brandShades = shadesByBrandSlug[b] || [];
    addUrl(`/colours/${b}`, shortHash([coloursPageHash, b, brandShades.length]), todayIso);
    colorFamilies.forEach((fam) => {
      const famCount = brandShades.filter((s) => String(s.family || '').toLowerCase() === fam).length;
      addUrl(`/colours/${b}/${fam}`, shortHash([coloursPageHash, b, fam, famCount]), todayIso);
    });
  });

  // Category routes (filtering out 'All ...' placeholders)
  Object.keys(subCategories).forEach((cat) => {
    subCategories[cat].forEach((sub) => {
      if (!sub.startsWith('All ')) {
        const subSlug = sub.toLowerCase().replace(/\s+/g, '-');
        const matchingProducts = mockProducts
          .filter((p: any) => p.subCategory === sub)
          .map((p: any) => `${p.slug || p.name}:${p.price}`);
        addUrl(`/c/${subSlug}`, shortHash([sub, matchingProducts]), todayIso);
      }
    });
  });

  // Brand routes
  brands
    .filter((b) => b !== 'All Brands')
    .forEach((brand) => {
      const brandSlug = brand.toLowerCase().replace(/\s+/g, '-');
      const detail = brandDetails.find((bd) => bd.name === brand);
      const matchingProducts = mockProducts
        .filter((p: any) => p.brand === brand)
        .map((p: any) => `${p.slug || p.name}:${p.price}`);
      addUrl(`/brands/${brandSlug}`, shortHash([brand, detail, matchingProducts]), todayIso);
    });

  // Blog routes (seeded with each post's actual publication date, updated only if post content changes)
  blogPosts.forEach((post) => {
    const postHash = shortHash({
      title: post.title,
      seoTitle: post.seoTitle,
      excerpt: post.excerpt,
      date: post.date,
      content: post.content,
      featuredProducts: post.featuredProducts,
      faqs: post.faqs,
    });
    addUrl(`/blog/${post.slug}`, postHash, parseBlogDate(post.date, todayIso));
  });

  // Shade routes (hashed by shade data so untouched shades retain their stable lastmod)
  const shadeDataMtime = getFileMtimeDate('src/data/shades/asian-paints.json', todayIso);
  allShades.forEach((shade) => {
    const brandSlug = shade.brand.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const familySlug = shade.family.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const shadeSlug = `${shade.name}-${shade.shadeCode}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const shadeHash = shortHash({
      brand: shade.brand,
      family: shade.family,
      name: shade.name,
      shadeCode: shade.shadeCode,
      hex: shade.hex,
    });
    addUrl(`/color/${brandSlug}/${familySlug}/${shadeSlug}`, shadeHash, shadeDataMtime);
  });

  // Hyperlocal service & store routes
  const serviceRouteFiles: Array<{ route: string; file: string }> = [
    { route: '/services/interior-wall-painting', file: 'src/pages/InteriorPaintingPage.tsx' },
    { route: '/services/exterior-wall-painting', file: 'src/pages/ExteriorPaintingPage.tsx' },
    { route: '/services/texture-design-painting', file: 'src/pages/TexturePaintingPage.tsx' },
    { route: '/services/waterproofing', file: 'src/pages/WaterproofingPage.tsx' },
    { route: '/services/wood-metal-painting', file: 'src/pages/WoodPaintingPage.tsx' },
    { route: '/services/industrial-flooring', file: 'src/pages/IndustrialFlooringPage.tsx' },
  ];
  serviceRouteFiles.forEach(({ route, file }) => {
    addUrl(route, getFileHash(file), getFileMtimeDate(file, todayIso));
  });

  const neighborhoods = [
    'coimbatore',
    'rs-puram-coimbatore',
    'race-course-coimbatore',
    'gandhipuram-coimbatore',
    'peelamedu-coimbatore',
    'saibaba-colony-coimbatore',
    'ramanathapuram-coimbatore',
    'saravanampatti-coimbatore',
    'thudiyalur-coimbatore',
    'vadavalli-coimbatore',
    'singanallur-coimbatore',
    'kovaipudur-coimbatore',
    'avinashi-road-coimbatore',
    'pollachi',
    'mettupalayam',
    'tiruppur',
  ];
  const locationPageHash = getFileHash('src/pages/LocationSEOPage.tsx');
  const paintingServicePageHash = getFileHash('src/pages/PaintingServiceSEOPage.tsx');
  const locationMtime = getFileMtimeDate('src/pages/LocationSEOPage.tsx', todayIso);

  neighborhoods.forEach((hood) => {
    addUrl(`/store/${hood}`, shortHash([locationPageHash, hood]), locationMtime);
    addUrl(`/painting-services/${hood}`, shortHash([paintingServicePageHash, hood]), locationMtime);
    serviceRouteFiles.forEach(({ route, file }) => {
      addUrl(`${route}/${hood}`, shortHash([getFileHash(file), hood]), getFileMtimeDate(file, todayIso));
    });
  });

  // Product routes (hashed per product so editing 1 product updates ONLY that product's lastmod)
  mockProducts.forEach((product: any) => {
    const slug = product.slug || product.name.replace(/\s+/g, '-').toLowerCase();
    const productHash = shortHash({
      name: product.name,
      seoTitle: product.seoTitle,
      seoDescription: product.seoDescription,
      description: product.description,
      brand: product.brand,
      topCategory: product.topCategory,
      subCategory: product.subCategory,
      price: product.price,
      sizes: product.sizes,
      sizePrices: product.sizePrices,
      unit: product.unit,
      image: product.image,
      properties: product.properties,
    });
    addUrl(`/p/${slug}`, productHash, todayIso);
  });

  // Resolve final lastmod per URL: preserve previous lastmod whenever content hash is unchanged
  let unchangedCount = 0;
  let updatedCount = 0;
  let manifestChanged = Object.keys(prevManifest).length !== records.length;

  const resolvedRecords = records.map(({ url, hash, initialDate }) => {
    const prev = prevManifest[url];
    let lastmod: string;
    if (prev && prev.hash === hash && prev.lastmod) {
      lastmod = prev.lastmod;
      unchangedCount += 1;
    } else if (prev && prev.hash !== hash) {
      // Actual content changed since last build
      lastmod = todayIso;
      updatedCount += 1;
      manifestChanged = true;
    } else {
      // Brand new URL entering the manifest
      lastmod = initialDate;
      updatedCount += 1;
      manifestChanged = true;
    }
    nextManifest[url] = { hash, lastmod };
    return { url, lastmod };
  });

  if (manifestChanged) {
    fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(nextManifest, null, 2) + '\n');
  }

  const getPriorityAndFreq = (url: string): { priority: string; changefreq: string } => {
    if (url === '/') return { priority: '1.0', changefreq: 'weekly' };
    if (url === '/buy-paint-online') return { priority: '0.9', changefreq: 'weekly' };
    if (url === '/visualizer' || url === '/textures' || url === '/colours' || url === '/color-picker' || url === '/services/texture-design-painting') {
      return { priority: '0.9', changefreq: 'monthly' };
    }
    if (url.startsWith('/services/texture-design-painting/')) return { priority: '0.85', changefreq: 'monthly' };
    if (url.startsWith('/c/') || url.startsWith('/brands/')) return { priority: '0.9', changefreq: 'weekly' };
    if (url.startsWith('/p/')) return { priority: '0.8', changefreq: 'monthly' };
    if (url.startsWith('/store/') || url.startsWith('/painting-services') || url.startsWith('/services/')) return { priority: '0.8', changefreq: 'monthly' };
    if (url.startsWith('/blog')) return { priority: '0.7', changefreq: 'monthly' };
    if (url.startsWith('/color/')) return { priority: '0.4', changefreq: 'yearly' };
    return { priority: '0.8', changefreq: 'monthly' };
  };

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${resolvedRecords
  .map(({ url, lastmod }) => {
    const { priority, changefreq } = getPriorityAndFreq(url);
    return `  <url>
    <loc>${APP_URL}${url.replace(/&/g, '&amp;')}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), sitemap);
  console.log(
    `Generated public/sitemap.xml (${resolvedRecords.length} URLs; ${unchangedCount} unchanged, ${updatedCount} updated)`
  );
}

function generateFeed() {
  const rss = `<?xml version="1.0"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Rainbow Paints Coimbatore</title>
    <link>${APP_URL}</link>
    <description>Premium architectural paints, industrial coatings, and hardware</description>
${mockProducts.flatMap((p: any) => {
  const slug = p.slug || p.name.replace(/\s+/g, '-').toLowerCase();
  const parsePrice = (priceStr: string | undefined): number => {
    if (!priceStr) return 0;
    const num = parseFloat(priceStr.replace(/[^0-9.]/g, ''));
    return isNaN(num) ? 0 : num;
  };
  const basePrice = p.basePrice || parsePrice(p.price) || 850;
  
  const sizes = p.sizes && p.sizes.length > 0 ? p.sizes : [1];
  const isWeight = isWeightUnit(p.unit);
  const displayName = getBrandedProductName(p.name, p.brand);

  return sizes.map((sizeVal: number) => {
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
    const finalPrice = p.sizePrices && p.sizePrices[sizeVal]
      ? p.sizePrices[sizeVal]
      : Math.round(basePrice * sizeVal * sizeDiscount);
    const sizeLabel = formatPackSizeLabel(sizeVal, p.unit);
    const pUrl = `${APP_URL}/p/${slug}?size=${sizeVal}`;
    const variantId = `RP-${p.id || slug}-${formatPackSkuSuffix(sizeVal, p.unit)}`;
    const title = `${displayName} - ${sizeLabel}`.replace(/&/g, '&amp;');

    return `    <item>
      <g:id>${variantId}</g:id>
      <g:item_group_id>${p.id || slug}</g:item_group_id>
      <g:title>${title}</g:title>
      <g:description>${(p.name || '').replace(/&/g, '&amp;')} by ${(p.brand || '').replace(/&/g, '&amp;')} - ${(p.category || '').replace(/&/g, '&amp;')} &gt; ${(p.subCategory || '').replace(/&/g, '&amp;')}. Available in ${sizeLabel} size.</g:description>
      <g:link>${pUrl.replace(/&/g, '&amp;')}</g:link>
      <g:image_link>${p.image ? (p.image.startsWith('http') ? p.image : APP_URL + p.image) : ''}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:price>${finalPrice}.00 INR</g:price>
      <g:brand>${(p.brand || '').replace(/&/g, '&amp;')}</g:brand>
      <g:google_product_category>Hardware &gt; Building Materials &gt; Paint</g:google_product_category>
      <g:shipping>
        <g:country>IN</g:country>
        <g:price>0 INR</g:price>
        <g:min_handling_time>0</g:min_handling_time>
        <g:max_handling_time>0</g:max_handling_time>
        <g:min_transit_time>0</g:min_transit_time>
        <g:max_transit_time>0</g:max_transit_time>
      </g:shipping>
    </item>`;
  });
}).join('\n')}
  </channel>
</rss>`;

  fs.writeFileSync(path.join(process.cwd(), 'public', 'feed.xml'), rss);
  console.log('Generated public/feed.xml');
}

generateSitemap();
generateFeed();
