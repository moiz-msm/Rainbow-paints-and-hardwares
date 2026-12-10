import fs from 'fs';
import path from 'path';
import { mockProducts, brands, subCategories } from './src/data';
import { blogPosts } from './src/data/blogPosts';
import { TEXTURE_CATEGORY_META, TEXTURE_FINISH_SEO_LIST } from './src/utils/toolSeo';

const APP_URL = 'https://www.rainbowpaint.in';

function generateSitemap() {
  const urls = [
    '/',
    '/buy-paint-online',
    '/about',
    '/faqs',
    '/colours',
    '/color-picker',
    '/textures',
    '/visualizer',
    '/calculator',
    '/compare-paints',
    '/blog',
    '/painting-services'
  ];

  // Add texture category & per-finish catalogue routes
  TEXTURE_CATEGORY_META.forEach((cat) => {
    urls.push(`/textures/${cat.slug}`);
  });
  TEXTURE_FINISH_SEO_LIST.forEach((tex) => {
    urls.push(`/textures/${tex.productSlug}`);
  });

  // Add colour brand & family catalogue routes
  const colorBrands = ['asian-paints', 'berger-paints', 'mrf-paints', 'ral-classic'];
  const colorFamilies = ['whites', 'neutrals', 'greys', 'blues', 'greens', 'yellows', 'oranges', 'pinks', 'reds', 'purples', 'browns'];
  colorFamilies.forEach((fam) => {
    urls.push(`/colours/family/${fam}`);
  });
  colorBrands.forEach((b) => {
    urls.push(`/colours/${b}`);
    colorFamilies.forEach((fam) => {
      urls.push(`/colours/${b}/${fam}`);
    });
  });

  // Add category routes (filtering out 'All ...' placeholders)
  Object.keys(subCategories).forEach(cat => {
    subCategories[cat].forEach(sub => {
       if (!sub.startsWith('All ')) {
         urls.push(`/c/${sub.toLowerCase().replace(/\s+/g, '-')}`);
       }
    });
  });

  // Add brand routes
  brands.filter(b => b !== "All Brands").forEach(brand => {
     urls.push(`/brands/${brand.toLowerCase().replace(/\s+/g, '-')}`);
  });

  // Add blog routes
  blogPosts.forEach(post => {
     urls.push(`/blog/${post.slug}`);
  });

  // Add shade routes
  const asianShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/asian-paints.json'), 'utf-8'));
  const bergerShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/berger-paints.json'), 'utf-8'));
  const mrfShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/mrf-paints.json'), 'utf-8'));
  let ralShades = [];
  try {
    ralShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/ral-classic.json'), 'utf-8'));
  } catch(e) {}
  
  const allShades = [...asianShades, ...bergerShades, ...mrfShades, ...ralShades];
  allShades.forEach((shade) => {
    const brandSlug = shade.brand.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const familySlug = shade.family.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const shadeSlug = `${shade.name}-${shade.shadeCode}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    urls.push(`/color/${brandSlug}/${familySlug}/${shadeSlug}`);
  });

  // Add hyperlocal location routes
  const serviceRoutes = [
    '/services/interior-wall-painting',
    '/services/exterior-wall-painting',
    '/services/texture-design-painting',
    '/services/waterproofing',
    '/services/wood-metal-painting',
    '/services/industrial-flooring'
  ];
  serviceRoutes.forEach(route => {
    urls.push(route);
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
    'tiruppur'
  ];
  neighborhoods.forEach(hood => {
    urls.push(`/store/${hood}`);
    urls.push(`/painting-services/${hood}`);
    serviceRoutes.forEach(route => {
      urls.push(`${route}/${hood}`);
    });
  });

  // Add product routes
  mockProducts.forEach((product: any) => {
     const slug = product.slug || product.name.replace(/\s+/g, '-').toLowerCase();
     urls.push(`/p/${slug}`);
  });

  const uniqueUrls = Array.from(new Set(urls));
  const lastMod = new Date().toISOString().split('T')[0];

  const getPriorityAndFreq = (url: string): { priority: string; changefreq: string } => {
    if (url === '/') return { priority: '1.0', changefreq: 'daily' };
    if (url === '/buy-paint-online' || url === '/visualizer' || url === '/textures' || url === '/colours' || url === '/color-picker' || url === '/services/texture-design-painting') return { priority: '0.9', changefreq: 'daily' };
    if (url.startsWith('/services/texture-design-painting/')) return { priority: '0.85', changefreq: 'weekly' };
    if (url.startsWith('/c/') || url.startsWith('/brands/')) return { priority: '0.9', changefreq: 'weekly' };
    if (url.startsWith('/p/')) return { priority: '0.8', changefreq: 'weekly' };
    if (url.startsWith('/store/') || url.startsWith('/painting-services') || url.startsWith('/services/')) return { priority: '0.8', changefreq: 'weekly' };
    if (url.startsWith('/blog')) return { priority: '0.7', changefreq: 'monthly' };
    if (url.startsWith('/color/')) return { priority: '0.4', changefreq: 'monthly' };
    return { priority: '0.8', changefreq: 'weekly' };
  };

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls.map(url => {
  const { priority, changefreq } = getPriorityAndFreq(url);
  return `  <url>
    <loc>${APP_URL}${url.replace(/&/g, '&amp;')}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), sitemap);
  console.log(`Generated public/sitemap.xml (${uniqueUrls.length} URLs)`);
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
  const unitSymbol = p.unit === 'kg' ? 'kg' : 'L';
  
  return sizes.map((sizeVal: number) => {
    let sizeDiscount = 1;
    if (p.unit === 'kg') {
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
    const sizeLabel = sizeVal < 1 && unitSymbol === 'L' ? `${Math.round(sizeVal * 1000)}ml` : `${sizeVal}${unitSymbol}`;
    const pUrl = `${APP_URL}/p/${slug}?size=${sizeVal}`;
    const variantId = `RP-${p.id || slug}-${String(sizeVal).toLowerCase()}${unitSymbol.toLowerCase()}`;
    const title = `${p.brand ? p.brand + ' ' : ''}${p.name} - ${sizeLabel}`.replace(/&/g, '&amp;');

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
