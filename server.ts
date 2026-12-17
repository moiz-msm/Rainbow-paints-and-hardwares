import "dotenv/config";
import express from "express";
import path from "path";
import * as fs from "fs";
import { app } from "./server/apiApp.js";
import { handleNotFoundPageRequest, pageBotProtectionMiddleware } from "./server/botProtection.js";

declare const __PROD_BUNDLE__: boolean | undefined;
const IS_PROD_BUNDLE = typeof __PROD_BUNDLE__ !== "undefined" && __PROD_BUNDLE__ === true;

// Ensure dotenv (loaded above) runs before evaluating or defaulting NODE_ENV
if (IS_PROD_BUNDLE && (!process.env.NODE_ENV || !process.env.NODE_ENV.trim())) {
  process.env.NODE_ENV = "production";
}

export { app };

import { mockProducts } from "./src/data";
import { blogPosts } from "./src/data/blogPosts";
import { getProductSeoData, getBrandedProductName } from "./src/utils/productSeo";
import { formatPackSizeLabel } from "./src/utils/unitFormat";
import { HD_PACKSHOT_IMAGES, upgradeCdnImageUrl } from "./src/constants/hdPackshotImages";
import { getOptimizedImageUrl, generateSrcSet } from "./src/utils/imageUtils";
import {
  findTextureMetaBySlugOrId,
  getColorPickerSeoData,
  getColoursSeoData,
  getTextureFinishSeoData,
  getTextureServiceSeoData,
  getTexturesMainSeoData,
  getVisualizerSeoData,
  TEXTURE_CATEGORY_META,
} from "./src/utils/toolSeo";
import { COLOR_BRAND_META, COLOR_FAMILY_META } from "./src/services/shadeService";

let allShades: any[] = [];
try {
  const asianShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/shades/asian-paints.json"), "utf-8"));
  const nilayaShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/shades/nilaya-arc.json"), "utf-8"));
  const bergerShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/shades/berger-paints.json"), "utf-8"));
  const mrfShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/shades/mrf-paints.json"), "utf-8"));
  const ralShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/shades/ral-classic.json"), "utf-8"));
  allShades = [...asianShades, ...nilayaShades, ...bergerShades, ...mrfShades, ...ralShades];
} catch (e) {
  console.log("Error loading shades in server:", e);
}

const LEGACY_CATEGORY_REDIRECTS: Record<string, string> = {
  "interior-wall": "interior-paint",
  "exterior-wall": "exterior-paint",
  "undercoats": "primers",
  "metals-and-grills": "enamel-paint",
  "metal-and-grills": "enamel-paint",
  "pu-coatings": "pu-paint",
  "epoxy-coatings": "epoxy-paint",
};

const PRIVATE_NOINDEX_PATH_REGEX =
  /^\/(checkout|payment|order-success|my-orders|admin|account|account-dashboard|settings|track-order|order)(\/|$)/i;

const STATIC_ASSET_EXT_REGEX =
  /\.(js|mjs|cjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|eot|ttf|otf|xml|txt|json|webmanifest|br|gz)$/i;

const CATEGORY_SEO_MAP: Record<string, { title: string; desc: string }> = {
  "interior-paint": {
    title: "Interior Wall Paints in Coimbatore – Washable Emulsions & Luxury | Rainbow",
    desc: "Explore interior wall paints in Coimbatore for homes & commercial spaces. Compare washable emulsions, luxury finishes & stain-resistant paints at Rainbow Paints.",
  },
  "exterior-paint": {
    title: "Exterior Wall Paints in Coimbatore – Weatherproof Emulsions | Rainbow",
    desc: "Discover weatherproof exterior wall paints in Coimbatore designed for maximum durability. Compare exterior emulsions from leading brands with fast delivery!",
  },
  "pu-paint": {
    title: "PU Wood Coatings in Coimbatore – Sealer, Polish & Finish | Rainbow",
    desc: "Explore PU wood coatings, sealers, topcoats & polishes in Coimbatore for furniture, doors & wooden surfaces. Compare MRF & top brands at Rainbow Paints.",
  },
  "epoxy-paint": {
    title: "Industrial Epoxy Paints in Coimbatore – Floor Coatings | Rainbow",
    desc: "Industrial epoxy floor paints, primers & chemical-resistant protective systems in Coimbatore for concrete & metal surfaces. Request wholesale quotes today!",
  },
  "primers": {
    title: "Interior Primer & Exterior Primer – Wall & Metal Primers | Rainbow",
    desc: "Shop water-based interior primer, exterior primer & anti-rust metal primers from Asian Paints, Berger & MRF at wholesale prices in Coimbatore. Fast delivery!",
  },
  "waterproofing": {
    title: "Waterproofing in Coimbatore – Roof, Terrace & Wall Solutions | Rainbow",
    desc: "Shop waterproofing products in Coimbatore for roofs, terraces, bathrooms & exterior walls. Compare Dr. Fixit & SmartCare coatings at wholesale rates!",
  },
  "enamel-paint": {
    title: "Enamel Paint in Coimbatore – Gloss & Satin Metal Paint | Rainbow",
    desc: "Buy durable enamel paints in Coimbatore for metal, grills, doors & woodwork. High-gloss & satin synthetic enamels with long-lasting rust protection.",
  },
};

const BRAND_SEO_MAP: Record<string, { title: string; desc: string }> = {
  "asian-paints": {
    title: "Asian Paints Authorised Dealer in Coimbatore – Royale & Apex | Rainbow",
    desc: "Authorised Asian Paints dealer in Coimbatore. Buy Royale Glitz, Apex Ultima, primers & 4000+ shades at direct wholesale prices with fast doorstep delivery!",
  },
  "berger-paints": {
    title: "Berger Paints Dealer in Coimbatore – Silk & WeatherCoat | Rainbow",
    desc: "Authorised Berger Paints & Protecton dealer in Coimbatore. Shop Silk, WeatherCoat, Epilux industrial epoxies, HomeShield waterproofing & Imperia wood finishes!",
  },
  "mrf-vapocure": {
    title: "MRF Vapocure PU Paints in Coimbatore – WoodCoat & MetalCoat | Rainbow",
    desc: "Authorised MRF Vapocure dealer in Coimbatore. Buy 2K PU WoodCoat, AquaCoat, MetalCoat MC+, Epidec industrial epoxies, Durochlor, primers & thinners online!",
  },
  "dr-fixit": {
    title: "Dr. Fixit Waterproofing in Coimbatore – Roof, Terrace & Wall | Rainbow",
    desc: "Authorised Dr. Fixit dealer in Coimbatore. Complete terrace waterproofing, LW+, Crack-X, damp-proof coatings & sealants with direct expert technical advice!",
  },
  "fosroc": {
    title: "Fosroc Construction Chemicals & Waterproofing in Coimbatore | Rainbow",
    desc: "Authorised Fosroc dealer in Coimbatore. Buy Brushbond waterproofing, Conplast WL, Nitobond SBR, Conbextra GP2, Renderoc, Nitotile & Nitoflor epoxy coatings!",
  },
  "sika": {
    title: "Sika Construction Chemicals & Waterproofing in Coimbatore | Rainbow",
    desc: "Authorised Sika dealer in Coimbatore. Buy SikaLatex Power, SikaTop-107, SikaCeram tile adhesives, Sikaflex sealants, SikaGrout & Sika CoolCoat online!",
  },
  "ppg-asian-paints": {
    title: "Asian Paints PPG Industrial Paints, Epoxy & PU Coatings | Rainbow",
    desc: "Authorised Asian Paints PPG industrial dealer in Coimbatore. Buy Apcodur epoxy, Apcothane 2K PU, Apcoflor floorings, Apcozinc, Apcotherm & Sigma coatings!",
  },
  "birla-white": {
    title: "Birla White Cement & WallCare Putty in Coimbatore | Rainbow Paints",
    desc: "Authorised Birla White dealer in Coimbatore. Buy WallCare Putty, White Cement & Levelplast at direct wholesale rates with prompt same-day local dispatch!",
  },
  "sheenlac": {
    title: "Sheenlac Wood Finishes & Polish in Coimbatore | Rainbow Paints",
    desc: "Authorised Sheenlac dealer in Coimbatore. Explore premium wood finishes, stains, NC thinners, wood polishes & paint removers at wholesale rates with fast delivery!",
  },
  "fevicol": {
    title: "Fevicol Adhesives in Coimbatore – Wood Glue & Resin | Rainbow",
    desc: "Authorised Fevicol dealer in Coimbatore. Buy Marine, SH Synthetic Resin & contact adhesives for woodworking and laminates at wholesale prices with genuine stock!",
  },
  "just-spray": {
    title: "Just Spray Aerosol Paint Cans in Coimbatore | Rainbow Paints",
    desc: "Authorised Just Spray dealer in Coimbatore. Buy JS1 aerosol spray paint cans in classic, metallic & primer variations at wholesale prices with prompt local delivery!",
  },
  "ajax": {
    title: "Ajax Waterproof Sandpaper & Emery Paper in Coimbatore | Rainbow",
    desc: "Authorised Ajax dealer in Coimbatore. Buy waterproof water emery papers, red dry sanding rolls & abrasives at wholesale prices for smooth surface prep!",
  },
  "bawa": {
    title: "Paint Brushes & Tools in Coimbatore – Bawa & Jaya | Rainbow",
    desc: "Shop professional Bawa & Jaya painting brushes in Coimbatore: Joker, Prince & Diamond series. High-density bristle brushes for streak-free painting!",
  },
  "jaya": {
    title: "Paint Brushes & Tools in Coimbatore – Bawa & Jaya | Rainbow",
    desc: "Shop professional Bawa & Jaya painting brushes in Coimbatore: Joker, Prince & Diamond series. High-density bristle brushes for streak-free painting!",
  },
  "gorila": {
    title: "Gorila Cement Color Oxide Powders in Coimbatore | Rainbow",
    desc: "Buy vibrant Gorila cement color oxide powders in Coimbatore for flooring, mosaics & architectural mixes. Superior UV stability & high pigmentation at wholesale rates.",
  },
};

function resolvePrerenderedFile(distPath: string, cleanPath: string): string | null {
  if (!cleanPath || cleanPath === "/") return null;
  const relSegments = cleanPath.replace(/^\/+/, "").split("/").filter(Boolean);
  if (relSegments.some((seg) => seg === "." || seg === ".." || seg.includes("\0"))) {
    return null;
  }
  const candidate = path.resolve(distPath, ...relSegments, "index.html");
  if (!candidate.startsWith(distPath + path.sep)) {
    return null;
  }
  return fs.existsSync(candidate) ? candidate : null;
}

function getCacheHeaderForPage(cleanPath: string): string {
  if (PRIVATE_NOINDEX_PATH_REGEX.test(cleanPath)) {
    return "private, no-store";
  }
  if (cleanPath === "/") {
    return "public, max-age=0, s-maxage=1800, stale-while-revalidate=86400";
  }
  return "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
}

function registerProductionRoutes(distPath: string) {
  const validBlogSlugs = new Set(blogPosts.map((p) => p.slug));
  const distIndexPath = path.join(distPath, "index.html");
  if (!fs.existsSync(distIndexPath)) {
    throw new Error(
      `Production startup failed: missing "${distIndexPath}". Run "npm run build" before starting the server.`
    );
  }
  const baseIndexHtml = fs.readFileSync(distIndexPath, "utf-8");

  // Handle legacy category redirects with genuine HTTP 301 BEFORE static pre-rendered files
  app.get("/c/:catSlug", (req, res, next) => {
    const rawSlug = decodeURIComponent(req.params.catSlug || "").toLowerCase();
    const redirected = LEGACY_CATEGORY_REDIRECTS[rawSlug];
    if (redirected) {
      res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400");
      return res.redirect(301, `/c/${redirected}`);
    }
    return next();
  });

  // Handle numeric legacy / bot-invented blog routes (e.g. /blog/1) with genuine HTTP 404
  app.get("/blog/:slug", (req, res, next) => {
    const blogSlug = decodeURIComponent(req.params.slug || "").trim();
    if (/^\d+$/.test(blogSlug) || !validBlogSlugs.has(blogSlug)) {
      return handleNotFoundPageRequest(req, res, req.path);
    }
    return next();
  });

  // Apply noindex / private caching on checkout, account, and admin routes
  app.use((req, res, next) => {
    if (PRIVATE_NOINDEX_PATH_REGEX.test(req.path)) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
      res.setHeader("Cache-Control", "private, no-store");
    }
    next();
  });

  // Serve static files from dist/ WITHOUT directory auto-index or trailing-slash 301 redirects
  // so canonical paths like /p/royale-luxury-emulsion never redirect to /p/royale-luxury-emulsion/.
  app.use(
    express.static(distPath, {
      index: false,
      redirect: false,
      etag: true,
      lastModified: true,
      setHeaders: (res, filePath) => {
        const lower = filePath.toLowerCase();
        if (lower.endsWith("sitemap.xml") || lower.endsWith("feed.xml")) {
          res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400");
        } else if (lower.endsWith("robots.txt")) {
          res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=3600");
        } else if (lower.endsWith("site.webmanifest")) {
          res.setHeader("Content-Type", "application/manifest+json; charset=utf-8");
          res.setHeader("Cache-Control", "public, max-age=3600");
        } else if (
          lower.endsWith("favicon.ico") ||
          lower.endsWith("apple-touch-icon.png") ||
          /favicon-\d+x\d+\.png$/i.test(lower)
        ) {
          res.setHeader("Cache-Control", "public, max-age=86400, stale-while-revalidate=604800");
        } else if (
          filePath.includes(`${path.sep}assets${path.sep}`) ||
          /\.(js|css|png|jpg|jpeg|gif|svg|webp|avif|woff|woff2|eot|ttf|otf)$/i.test(lower)
        ) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        } else if (lower.endsWith("index.html")) {
          res.setHeader("Cache-Control", "public, max-age=0, s-maxage=1800, stale-while-revalidate=86400");
        } else {
          res.setHeader("Cache-Control", "public, max-age=86400");
        }
      },
    })
  );

  // Return genuine 404 for missing static assets instead of falling through to SPA HTML
  app.use((req, res, next) => {
    if (
      (req.method === "GET" || req.method === "HEAD") &&
      (req.path.startsWith("/assets/") || STATIC_ASSET_EXT_REGEX.test(req.path))
    ) {
      res.setHeader("Cache-Control", "private, no-store");
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
      return res.status(404).type("text/plain").send("Not Found");
    }
    return next();
  });

  app.get("*", (req, res) => {
    const url = req.path;
    const cleanPath = url === "/" ? "/" : url.replace(/\/+$/, "");
    const isPrivateRoute = PRIVATE_NOINDEX_PATH_REGEX.test(cleanPath);

    res.setHeader("Cache-Control", getCacheHeaderForPage(cleanPath));
    if (isPrivateRoute) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
    }

    // Fast path: serve post_build pre-rendered static HTML directly when present
    if (!isPrivateRoute) {
      const prerenderedPath = resolvePrerenderedFile(distPath, cleanPath);
      if (prerenderedPath) {
        return res.sendFile(prerenderedPath);
      }
    }

    try {
      let html = baseIndexHtml || fs.readFileSync(distIndexPath, "utf-8");

      if (isPrivateRoute) {
        html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"/i, '<meta name="robots" content="noindex, nofollow"');
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
        return res.send(html);
      }

      let title = "Rainbow Paints & Hardwares | Best Paint Shop in Coimbatore";
      let desc =
        "Buy paint online from the top paint shop in Coimbatore. Rainbow Paints & Hardwares offers best pricing, doorstep delivery in Coimbatore, and 4000+ color shades.";
      let img = "https://www.rainbowpaint.in/IMG_20260630_162408.webp";
      let canonicalUrl = `https://www.rainbowpaint.in${cleanPath === "/" ? "" : cleanPath}`;
      let routeKeywords: string | undefined;
      let extraSchemas: any[] = [];

      if (cleanPath.startsWith("/c/")) {
        const catSlug = decodeURIComponent(cleanPath.split("/")[2] || "").toLowerCase();
        if (CATEGORY_SEO_MAP[catSlug]) {
          title = CATEGORY_SEO_MAP[catSlug].title;
          desc = CATEGORY_SEO_MAP[catSlug].desc;
        } else {
          const catName = catSlug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
          title = `${catName} in Coimbatore | Buy Paints Online | Rainbow Paints`;
          desc = `Shop premium ${catName.toLowerCase()} in Coimbatore with fast local doorstep delivery. Authorized distributor offering 100% genuine products and wholesale rates.`;
        }
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath.startsWith("/brands/")) {
        const brandSlug = decodeURIComponent(cleanPath.split("/")[2] || "").toLowerCase();
        if (BRAND_SEO_MAP[brandSlug]) {
          title = BRAND_SEO_MAP[brandSlug].title;
          desc = BRAND_SEO_MAP[brandSlug].desc;
        } else {
          const brandName = brandSlug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
          title = `Buy ${brandName} in Coimbatore – Wholesale Paint Dealer | Rainbow`;
          desc = `Buy genuine ${brandName} products in Coimbatore at direct wholesale prices. Authorised dealer offering fast local delivery and 100% genuine stock.`;
        }
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/faqs") {
        title = "Painting & Ordering FAQs – Expert Paint Guide | Rainbow Paints";
        desc =
          "Got questions on paint coverage, color tinting, drying times, waterproofing or delivery? Read expert answers from Rainbow Paints & Hardwares in Coimbatore.";
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/visualizer") {
        const visSeo = getVisualizerSeoData();
        title = visSeo.title;
        desc = visSeo.description;
        routeKeywords = visSeo.keywords;
        canonicalUrl = visSeo.canonical;
        extraSchemas = visSeo.schemas;
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/color-picker") {
        const pickerSeo = getColorPickerSeoData();
        title = pickerSeo.title;
        desc = pickerSeo.description;
        routeKeywords = pickerSeo.keywords;
        canonicalUrl = pickerSeo.canonical;
        extraSchemas = pickerSeo.schemas;
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/textures" || cleanPath.startsWith("/textures/")) {
        const subSlug = cleanPath.startsWith("/textures/") ? cleanPath.slice("/textures/".length) : "";
        const queryFinish = typeof req.query.finish === "string" ? req.query.finish : "";
        const finishMeta =
          (subSlug ? findTextureMetaBySlugOrId(subSlug) : undefined) ||
          (queryFinish ? findTextureMetaBySlugOrId(queryFinish) : undefined);
        const catMeta = subSlug ? TEXTURE_CATEGORY_META.find((c) => c.slug === subSlug) : undefined;

        if (finishMeta) {
          const fSeo = getTextureFinishSeoData(finishMeta);
          title = fSeo.title;
          desc = fSeo.description;
          routeKeywords = fSeo.keywords;
          canonicalUrl = fSeo.canonical;
          img = fSeo.image;
          extraSchemas = fSeo.schemas;
        } else {
          const tSeo = getTexturesMainSeoData(catMeta?.slug);
          title = tSeo.title;
          desc = tSeo.description;
          routeKeywords = tSeo.keywords;
          canonicalUrl = tSeo.canonical;
          extraSchemas = tSeo.schemas;
        }
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/colours" || cleanPath.startsWith("/colours/")) {
        const segs = cleanPath.split("/").filter(Boolean);
        let cSeo;
        if (segs.length === 1) {
          cSeo = getColoursSeoData({ isRootIndex: true, shadeCount: 5850 });
        } else if (segs[1] === "family" && segs[2]) {
          const fam = COLOR_FAMILY_META.find((f) => f.slug === segs[2]);
          cSeo = getColoursSeoData({
            isFamilyOnly: true,
            familySlug: fam?.slug || segs[2],
            familyLabel: fam?.label || segs[2],
          });
        } else {
          const brand = COLOR_BRAND_META.find((b) => b.slug === segs[1]) || COLOR_BRAND_META[0];
          const fam = segs[2] ? COLOR_FAMILY_META.find((f) => f.slug === segs[2]) : undefined;
          cSeo = getColoursSeoData({
            brandSlug: brand.slug,
            brandName: brand.name,
            familySlug: fam?.slug,
            familyLabel: fam?.label,
          });
        }
        title = cSeo.title;
        desc = cSeo.description;
        routeKeywords = cSeo.keywords;
        canonicalUrl = cSeo.canonical;
        extraSchemas = cSeo.schemas;
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/buy-paint-online") {
        title = "Buy Paint Online in Coimbatore & India – Wholesale Prices | Rainbow";
        desc =
          "Shop Asian Paints, Berger, MRF Vapocure, Dr. Fixit & Birla White paints online at direct wholesale dealer prices with computerized tinting & pan-India delivery.";
        routeKeywords =
          "buy paint online, asian paints online price, berger paints online, wholesale paint store coimbatore, interior exterior paint online";
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/about") {
        title = "About Rainbow Paints & Hardwares – Authorised Dealer Since 1995";
        desc =
          "Learn about Rainbow Paints & Hardwares in Kattoor, Coimbatore — authorised dealer for Asian Paints, Berger, MRF Vapocure, Dr. Fixit, Birla White & industrial coatings.";
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/blog") {
        title = "Painting Tips, Colour Guides & Waterproofing Blog | Rainbow Paints";
        desc =
          "Read expert home painting guides, Coimbatore painting cost breakdowns, terrace waterproofing advice, and industrial coating tips from Rainbow Paints.";
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath.startsWith("/blog/")) {
        const blogSlug = decodeURIComponent(cleanPath.slice("/blog/".length)).split("/")[0];
        const matchedPost = blogPosts.find((p) => p.slug === blogSlug);
        if (!matchedPost || !validBlogSlugs.has(blogSlug)) {
          return handleNotFoundPageRequest(req, res, cleanPath);
        }
        title = `${matchedPost.seoTitle || matchedPost.title} | Rainbow Paints`;
        desc = matchedPost.excerpt;
        canonicalUrl = `https://www.rainbowpaint.in/blog/${matchedPost.slug}`;
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/painting-services") {
        title = "Professional House Painting Services in Coimbatore | Rainbow Paints";
        desc =
          "Book expert interior, exterior, texture design, waterproofing, wood polish & industrial floor painting services in Coimbatore with genuine Asian Paints & Berger materials.";
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (
        cleanPath === "/services/texture-design-painting" ||
        cleanPath.startsWith("/services/texture-design-painting/")
      ) {
        const locSlug = cleanPath.startsWith("/services/texture-design-painting/")
          ? cleanPath.slice("/services/texture-design-painting/".length)
          : undefined;
        const texSvcSeo = getTextureServiceSeoData(locSlug);
        title = texSvcSeo.title;
        desc = texSvcSeo.description;
        routeKeywords = texSvcSeo.keywords;
        canonicalUrl = texSvcSeo.canonical;
        img = texSvcSeo.image;
        extraSchemas = texSvcSeo.schemas;
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/calculator") {
        title = "Paint Cost Calculator & Estimator | Asian Paints | Rainbow Paints";
        desc =
          "Use our free home painting price calculator to estimate paint quantity and cost. Calculate exact Asian Paints & Berger costs for interior and exterior painting.";
        routeKeywords =
          "paint cost calculator, home painting price calculator, asian paints cost calculator, wall paint quantity estimator";
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath === "/compare-paints") {
        title = "Compare Paints – Asian Paints vs Berger vs MRF | Rainbow Paints";
        desc =
          "Compare Asian Paints Royale, Apex Ultima, Berger Silk & WeatherCoat side by side on coverage, washability, sheen, warranty, and price per litre.";
        routeKeywords =
          "compare paints, asian paints royale vs berger silk, exterior paint comparison, best washable interior paint india";
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath.startsWith("/p/")) {
        const slug = decodeURIComponent(cleanPath.split("/")[2] || "");
        const product: any = mockProducts.find(
          (p) => ((p as any).slug || p.name.replace(/\s+/g, "-").toLowerCase()) === slug
        );
        if (product) {
          const parseP = (str?: string) => {
            if (!str) return 0;
            const n = parseFloat(str.replace(/[^0-9.]/g, ""));
            return isNaN(n) ? 0 : n;
          };
          const firstSize = (product.sizes && product.sizes[0]) || 1;
          const startPrice =
            (product.sizePrices && product.sizePrices[firstSize]) ||
            product.basePrice ||
            parseP(product.price) ||
            850;
          const seoData = getProductSeoData(product, {
            sizeLabel: formatPackSizeLabel(firstSize, product.unit),
            price: startPrice,
          });
          title = seoData.title;
          desc = seoData.description;
          if (seoData.keywords) {
            routeKeywords = seoData.keywords;
          }
          let finalImage = product.image;

          const key = product.name ? product.name.trim().toLowerCase() : "";
          const accurateImagesMap: Record<string, string> = {
            "royale health shield":
              "https://5.imimg.com/data5/SELLER/Default/2023/7/326440889/MP/SF/RA/22649264/asian-paints-royale-health-shield-500x500.jpg",
            "apex tile guard matt":
              "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/exterior-walls-apex-tile-guard.png",
            "apex ultima stretch":
              "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/ultima-stretch-packshot-asian-paints.png",
            "weathercoat glow":
              "https://5.imimg.com/data5/SELLER/Default/2021/7/OI/YW/AW/102796245/berger-weathercoat-glow-exterior-emulsion.jpg",
            ...HD_PACKSHOT_IMAGES,
          };
          if (accurateImagesMap[key]) {
            finalImage = accurateImagesMap[key];
          }
          finalImage = upgradeCdnImageUrl(finalImage);

          img = finalImage
            ? finalImage.startsWith("http")
              ? finalImage
              : `https://www.rainbowpaint.in${finalImage.startsWith("/") ? "" : "/"}${finalImage}`
            : img;

          const lcpPreloadSrc = seoData.richContent?.gallery?.[0]?.src || finalImage;
          if (lcpPreloadSrc) {
            const href = getOptimizedImageUrl(lcpPreloadSrc, 800).replace(/"/g, "&quot;");
            const srcSet = generateSrcSet(lcpPreloadSrc);
            const preloadTag = srcSet
              ? `<link rel="preload" as="image" href="${href}" imagesrcset="${srcSet.replace(/"/g, "&quot;")}" imagesizes="(max-width: 768px) 92vw, 500px" fetchpriority="high" />`
              : `<link rel="preload" as="image" href="${href}" fetchpriority="high" />`;
            html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, preloadTag);
          }

          const ssrSchemas: any[] = [];
          if (seoData.faqs.length) {
            ssrSchemas.push({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: seoData.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            });
          }
          if (seoData.richContent?.applicationSteps?.steps?.length) {
            ssrSchemas.push({
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: `How to Apply ${getBrandedProductName(product.name, product.brand)}`,
              description: seoData.richContent.applicationSteps.subtitle,
              image: img,
              step: seoData.richContent.applicationSteps.steps.map((step, idx) => ({
                "@type": "HowToStep",
                position: idx + 1,
                name: step.title,
                text: `${step.detail} (${step.timing})`,
              })),
            });
          }
          if (ssrSchemas.length > 0) {
            extraSchemas = ssrSchemas;
          }
        } else {
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
        }
      } else if (cleanPath.startsWith("/color/")) {
        const parts = cleanPath.split("/");
        const shadeSlug = parts[parts.length - 1];
        const shade = allShades.find(
          (s) =>
            `${s.name}-${s.shadeCode}`
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "") === shadeSlug
        );
        if (shade) {
          const cleanHex = String(shade.hex || "#F5F0E6").replace("#", "");
          const r = parseInt(cleanHex.slice(0, 2), 16) || 200;
          const g = parseInt(cleanHex.slice(2, 4), 16) || 200;
          const b = parseInt(cleanHex.slice(4, 6), 16) || 200;
          const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
          const inkHex = lum > 0.56 ? "182230" : "FFFFFF";
          const cardLabel = encodeURIComponent(`${shade.name}\n${shade.shadeCode} · ${shade.brand}`);
          title = `${shade.name} (${shade.shadeCode}) | ${shade.brand} | Rainbow Paints`;
          desc = `${shade.brand} ${shade.name} (${shade.shadeCode}) — explore harmonious pairings and preview this shade in your room at Rainbow Paints.`;
          img = `https://placehold.co/1200x630/${cleanHex}/${inkHex}.png?text=${cardLabel}`;
        }
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      } else if (cleanPath !== "/" && cleanPath !== "/index.html") {
        html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, "");
      }

      if (routeKeywords) {
        const safeKw = routeKeywords.replace(/"/g, "&quot;");
        if (/<meta\s+name="keywords"/i.test(html)) {
          html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/g, `<meta name="keywords" content="${safeKw}"`);
        } else {
          html = html.replace("</head>", `<meta name="keywords" content="${safeKw}" />\n</head>`);
        }
      }
      if (extraSchemas.length > 0) {
        const scripts = extraSchemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n");
        html = html.replace("</head>", `${scripts}\n</head>`);
      }

      const safeTitle = title.replace(/"/g, "&quot;");
      const safeDesc = desc.replace(/"/g, "&quot;");
      html = html.replace(/<title>.*?<\/title>/g, `<title>${title}</title>`);
      html = html.replace(/<meta\s+name="description"\s+content="[^"]*"/g, `<meta name="description" content="${safeDesc}"`);
      html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"/g, `<meta property="og:title" content="${safeTitle}"`);
      html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"/g, `<meta property="og:description" content="${safeDesc}"`);
      html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"/g, `<meta property="og:image" content="${img}"`);
      html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"/g, `<meta property="og:url" content="${canonicalUrl}"`);
      html = html.replace(/<meta\s+(?:name|property)="twitter:title"\s+content="[^"]*"/g, `<meta name="twitter:title" content="${safeTitle}"`);
      html = html.replace(
        /<meta\s+(?:name|property)="twitter:description"\s+content="[^"]*"/g,
        `<meta name="twitter:description" content="${safeDesc}"`
      );
      html = html.replace(/<meta\s+(?:name|property)="twitter:image"\s+content="[^"]*"/g, `<meta name="twitter:image" content="${img}"`);
      if (/<link\s+rel="canonical"/i.test(html)) {
        html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"/g, `<link rel="canonical" href="${canonicalUrl}"`);
      } else {
        html = html.replace("</head>", `<link rel="canonical" href="${canonicalUrl}" />\n</head>`);
      }

      res.send(html);
    } catch {
      res.sendFile(distIndexPath);
    }
  });
}

function resolveListenTarget(): number | string {
  const rawPort = process.env.PORT;
  if (rawPort && /^\d+$/.test(rawPort.trim())) {
    return Number(rawPort.trim());
  }
  if (rawPort && rawPort.trim().length > 0) {
    return rawPort.trim();
  }
  return 3000;
}

function listenServer() {
  const listenTarget = resolveListenTarget();
  if (typeof listenTarget === "number") {
    app.listen(listenTarget, "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${listenTarget}`);
    });
  } else {
    app.listen(listenTarget, () => {
      console.log(`Server listening on socket ${listenTarget}`);
    });
  }
}

function applyBaseMiddleware() {
  // Security & crawler headers applied across both dev and production responses
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });

  // Enforce targeted bot controls (allow Googlebot/Google Favicon/OAI-SearchBot, throttle ShapBot, block GPTBot/training scrapers)
  app.use(pageBotProtectionMiddleware);
}

const normalizedNodeEnv = (process.env.NODE_ENV || "").trim().toLowerCase();

if (normalizedNodeEnv !== "test") {
  applyBaseMiddleware();

  if ((typeof __PROD_BUNDLE__ !== "undefined" && __PROD_BUNDLE__ === true) || normalizedNodeEnv === "production") {
    const distPath = path.join(process.cwd(), "dist");
    registerProductionRoutes(distPath);
    if (process.env.NO_LISTEN !== "1") {
      listenServer();
    }
  } else {
    (async () => {
      const vitePackage = "vite";
      const { createServer: createViteServer } = await import(vitePackage);
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);

      if (process.env.NO_LISTEN !== "1") {
        listenServer();
      }
    })().catch((err) => {
      console.error("Failed to start development server:", err);
      process.exit(1);
    });
  }
}

export default app;
