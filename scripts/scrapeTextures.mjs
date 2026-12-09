import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const OUT_TEX_DIR = path.join(ROOT, 'public', 'textures');
const OUT_TS_FILE = path.join(ROOT, 'src', 'data', 'scrapedTextureCatalog.ts');

fs.mkdirSync(OUT_TEX_DIR, { recursive: true });

// Load local authentic Asian Paints & Berger Paints shade catalogs for exact code/name/hex & backlink resolution
const apShades = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/shades/asian-paints.json'), 'utf8'));
const bpShades = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/shades/berger-paints.json'), 'utf8'));

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function makeColorUrl(shade) {
  const brandSlug = slugify(shade.brand);
  const familySlug = slugify(shade.family);
  const shadeSlug = slugify(`${shade.name}-${shade.shadeCode}`);
  return `/color/${brandSlug}/${familySlug}/${shadeSlug}`;
}

const apByCode = new Map(apShades.map((s) => [String(s.shadeCode).trim().toUpperCase(), s]));
const apByName = new Map(apShades.map((s) => [String(s.name).trim().toLowerCase(), s]));
const bpByCode = new Map(bpShades.map((s) => [String(s.shadeCode).trim().toUpperCase(), s]));
const bpByName = new Map(bpShades.map((s) => [String(s.name).trim().toLowerCase(), s]));

function findCatalogShade(brand, code, name) {
  const isAP = brand === 'Asian Paints';
  const byCode = isAP ? apByCode : bpByCode;
  const byName = isAP ? apByName : bpByName;
  if (code) {
    const cleanCode = String(code).trim().toUpperCase();
    if (byCode.has(cleanCode)) return byCode.get(cleanCode);
  }
  if (name) {
    const cleanName = String(name)
      .replace(/^Vintage\s+/i, '')
      .replace(/^Silk\s+/i, '')
      .replace(/^Florentina\s+/i, '')
      .trim()
      .toLowerCase();
    if (byName.has(cleanName)) return byName.get(cleanName);
  }
  return null;
}

function decodeHtmlAttrs(str) {
  return String(str || '')
    .replace(/&#34;/g, '"')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function stripTags(html) {
  return decodeHtmlAttrs(String(html || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

async function fetchText(url, retries = 2) {
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (e) {
      if (i === retries) throw e;
      await new Promise((r) => setTimeout(r, 300 * (i + 1)));
    }
  }
  return '';
}

function resolveBergerUrlCandidates(rawUrl) {
  if (!rawUrl) return [];
  const u = rawUrl.trim();
  const list = [];
  if (u.startsWith('http')) {
    list.push(u);
  } else {
    const rel = u.startsWith('/') ? u : `/${u}`;
    // When VersionId is present (newer Berger 2025+ S3 uploads), direct S3 path WITHOUT /s3fs-public works
    if (rel.includes('VersionId=')) {
      list.push(`https://berger-dev-s3-bucket.s3.ap-south-1.amazonaws.com${rel}`);
    }
    const noQuery = rel.split('?')[0];
    const normalizedS3Path = noQuery.startsWith('/s3fs-public/')
      ? noQuery
      : `/s3fs-public${noQuery}`;
    const fullWithS3Query = rel.startsWith('/s3fs-public/')
      ? rel
      : `/s3fs-public${rel}`;

    list.push(`https://berger-dev-s3-bucket.s3.ap-south-1.amazonaws.com${normalizedS3Path}`);
    list.push(`https://images.bergerpaints.com${fullWithS3Query}`);
    list.push(`https://images.bergerpaints.com${rel}`);
    list.push(`https://www.bergerpaints.com${rel}`);
  }
  return [...new Set(list)];
}

function resolveApUrlCandidates(rawUrl) {
  if (!rawUrl) return [];
  const u = rawUrl.trim();
  if (u.startsWith('http')) return [u];
  const rel = u.startsWith('/') ? u : `/${u}`;
  return [
    `https://static.asianpaints.com${rel}`,
    `https://www.asianpaints.com${rel}`,
  ];
}

function guessExtFromContentType(ctype, url) {
  const c = (ctype || '').toLowerCase();
  if (c.includes('webp') || url.toLowerCase().includes('.webp')) return '.webp';
  if (c.includes('png') || url.toLowerCase().includes('.png')) return '.png';
  return '.jpg';
}

async function downloadAndOptimizeImage(candidates, destRelPath, options = {}) {
  const { force = false, cropSpec = null, exactWidth = 640, exactHeight = 440 } = options;
  const absPath = path.join(ROOT, 'public', destRelPath.replace(/^\//, ''));
  fs.mkdirSync(path.dirname(absPath), { recursive: true });

  if (!force && fs.existsSync(absPath) && fs.statSync(absPath).size > 2000) {
    return { publicPath: destRelPath, absPath };
  }

  for (const url of candidates) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
          Referer: url.includes('asianpaints')
            ? 'https://www.asianpaints.com/'
            : 'https://www.bergerpaints.com/',
        },
      });
      if (!res.ok) continue;
      const ctype = res.headers.get('content-type') || '';
      if (!ctype.startsWith('image/')) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 1500) continue;

      const ext = guessExtFromContentType(ctype, url);
      const tmpOrig = `${absPath}.tmp${ext}`;
      fs.writeFileSync(tmpOrig, buf);

      try {
        if (cropSpec) {
          // Use ffmpeg to cleanly crop macro wall area and scale cleanly to 16:11 (640x440)
          execSync(
            `ffmpeg -y -loglevel error -i "${tmpOrig}" -vf "${cropSpec},scale=${exactWidth}:${exactHeight}:force_original_aspect_ratio=increase,crop=${exactWidth}:${exactHeight}" -q:v 3 "${absPath}"`,
            { stdio: 'ignore' }
          );
        } else {
          execSync(
            `ffmpeg -y -loglevel error -i "${tmpOrig}" -vf "scale='min(640,iw)':-2" -q:v 3 "${absPath}"`,
            { stdio: 'ignore' }
          );
        }
        if (fs.existsSync(tmpOrig)) fs.unlinkSync(tmpOrig);
      } catch {
        try {
          execSync(
            `convert "${tmpOrig}" -auto-orient -resize "640x480>" -quality 85 -strip "${absPath}"`,
            { stdio: 'ignore' }
          );
          if (fs.existsSync(tmpOrig)) fs.unlinkSync(tmpOrig);
        } catch {
          fs.renameSync(tmpOrig, absPath);
        }
      }

      if (fs.existsSync(absPath) && fs.statSync(absPath).size > 1500) {
        return { publicPath: destRelPath, absPath };
      }
    } catch {
      // try next candidate
    }
  }
  return null;
}

/**
 * Generates a shade-accurate preview variant from a verified pure-wall base texture photo
 * by extracting luminance relief & blending with target shade pigment (preserving stone/stipple/sheen realism).
 */
function generateTintedTextureVariant(baseAbsPath, targetHex, destRelPath, mode = 'textured') {
  const absOut = path.join(ROOT, 'public', destRelPath.replace(/^\//, ''));
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  try {
    const cleanHex = `#${String(targetHex || '#D8CFC2').replace('#', '')}`;
    if (mode === 'smooth_pearl') {
      // Normalize subtle luminance shading of the smooth pearlescent lime paint and tint cleanly in sRGB
      execSync(
        `convert "${baseAbsPath}" -colorspace Gray -colorspace sRGB -auto-level -evaluate Multiply 0.16 -evaluate Add 84% \\( +clone -fill "${cleanHex}" -colorize 100 \\) -compose Multiply -composite -modulate 102,108,100 -quality 88 -strip "${absOut}"`,
        { stdio: 'ignore' }
      );
    } else {
      // Preserve crisp stone/plaster contrast & carved grooves while tinting to exact paint hex in sRGB
      execSync(
        `convert "${baseAbsPath}" -colorspace Gray -colorspace sRGB -sigmoidal-contrast 3x50% -evaluate Multiply 0.42 -evaluate Add 58% \\( +clone -fill "${cleanHex}" -colorize 100 \\) -compose Multiply -composite -modulate 102,110,100 -quality 86 -strip "${absOut}"`,
        { stdio: 'ignore' }
      );
    }
    if (fs.existsSync(absOut) && fs.statSync(absOut).size > 1500) {
      return { publicPath: destRelPath, absPath: absOut };
    }
  } catch {
    // fallback copy
  }
  return null;
}

function sampleDominantHex(absImagePath) {
  try {
    const out = execSync(
      `convert "${absImagePath}" -gravity center -crop 60%x60%+0+0 +repage -scale 1x1\\! -format "%[hex:u.p{0,0}]" info:`,
      { encoding: 'utf8' }
    ).trim();
    const m = out.match(/([0-9a-fA-F]{6})/);
    if (m) return `#${m[1].toUpperCase()}`;
  } catch {
    // ignore
  }
  return null;
}

function extractApPdpData(html, pageUrl) {
  const ms = html.match(/data-attr-mainswatch="([^"]+)"/)?.[1];
  const ct = html.match(/data-attr-coats="([^"]+)"/)?.[1];
  const sw = html.match(/data-attr-swatchimage="([^"]+)"/)?.[1];
  const car = html.match(/data-attr-pdpcarousel="([^"]+)"/)?.[1];
  const pi = html.match(/data-attr-productinfo="([^"]+)"/)?.[1];

  const main = ms ? JSON.parse(decodeHtmlAttrs(ms)) : {};
  const coats = ct ? JSON.parse(decodeHtmlAttrs(ct)) : {};
  const carousel = car ? JSON.parse(decodeHtmlAttrs(car)) : {};
  const prod = pi ? JSON.parse(decodeHtmlAttrs(pi)) : {};

  const swatchPath =
    sw ||
    main.imagePath ||
    main.wallPaperImg ||
    main.palleteImageModel?.src ||
    carousel.darkDesktopRoomShots ||
    '';
  const roomShotPath =
    carousel.naturalDesktopRoomShots ||
    carousel.naturalMobileRoomShots ||
    '';

  const coatList = [];
  for (const c of coats.coatOneInfo || []) {
    if (c.coatOneTitle) {
      coatList.push({
        role: 'Base Coat',
        name: c.coatOneTitle.trim(),
        code: (c.coatOneSkuCodes || '').trim(),
        hex: (c.coatOneHexCode || '').trim(),
      });
    }
  }
  for (const c of coats.coatTwoInfo || []) {
    if (c.coatTwoTitle) {
      coatList.push({
        role: 'Top Coat',
        name: c.coatTwoTitle.trim(),
        code: (c.coatTwoSkuCodes || '').trim(),
        hex: (c.coatTwoHexCode || '').trim(),
      });
    }
  }

  return {
    url: pageUrl,
    entityName: (main.entityName || '').trim(),
    entityCode: (main.entityCode || '').trim(),
    prodTitle: (prod.prodTitle || '').trim(),
    swatchPath,
    roomShotPath,
    coatList,
  };
}

async function runBatched(items, batchSize, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const res = await Promise.all(items.slice(i, i + batchSize).map(fn));
    out.push(...res);
  }
  return out;
}

function createColorLinkData(brand, name, code, fallbackHex) {
  const match = findCatalogShade(brand, code, name);
  return {
    shadeName: match?.name || name,
    shadeCode: match?.shadeCode || code || '',
    hex: (match?.hex || fallbackHex || '#D8CFC2').toUpperCase(),
    catalogShadeId: match?.id,
    colorUrl: match ? makeColorUrl(match) : undefined,
  };
}

function cleanDir(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
  fs.mkdirSync(dirPath, { recursive: true });
}

async function main() {
  console.log('1. Fetching official Asian Paints & Berger Paints sitemaps & indices...');
  const [smIntXml, smExtXml, apEdsJsonRaw, bIntHtml, bExtHtml] = await Promise.all([
    fetchText('https://www.asianpaints.com/sitemap-main-interior-texture.xml'),
    fetchText('https://www.asianpaints.com/sitemap-main-exterior-texture.xml'),
    fetchText('https://www.asianpaints.com/eds/interior-textures.json'),
    fetchText('https://www.bergerpaints.com/colour/texture-catalogue/interior'),
    fetchText('https://www.bergerpaints.com/colour/texture-catalogue/exterior'),
  ]);

  const apIntUrls = [...smIntXml.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((m) => m[1])
    .filter((u) => u.includes('/interior-textures/') && !u.includes('-wall-texture'));
  const apExtUrls = [...smExtXml.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((m) => m[1])
    .filter((u) => u.includes('pattern-'));
  const apEdsItems = JSON.parse(apEdsJsonRaw)['collection-listing']?.data || [];

  // Map ALL authentic Asian Paints interior texture product families accurately
  const apIntBuckets = {
    ap_royale_play_stucco: apIntUrls.filter((u) => /\/stucco-mirror-/i.test(u)).slice(0, 14),
    ap_royale_play_stucco_marble: apIntUrls.filter((u) => /\/stucco-marble-/i.test(u)).slice(0, 14),
    ap_royale_play_marmorino: apIntUrls.filter((u) => /\/marmorino/i.test(u)).slice(0, 14),
    ap_royale_play_calcecruda: apIntUrls.filter((u) => /\/calcecruda/i.test(u)).slice(0, 14),
    ap_royale_play_dune: apIntUrls.filter((u) => /\/dune-(?!safari)/i.test(u)).slice(0, 14),
    ap_royale_play_safari: apIntUrls.filter((u) => /\/(?:dune-)?safari/i.test(u)).slice(0, 14),
    ap_royale_play_infinitex: apIntUrls.filter((u) => /\/(?:infinitex|terra-(?:pulse|surge|tide)|lattice-)/i.test(u)).slice(0, 14),
    ap_royale_play_special_effects: apIntUrls.filter((u) => /\/(?:ragging-|spatula-|linen-|opaco-matt-)/i.test(u)).slice(0, 14),
    ap_royale_play_velour: apIntUrls.filter((u) => /\/velour-/i.test(u)).slice(0, 14),
    ap_royale_play_archi_concrete: apIntUrls.filter((u) => /\/archi-concrete/i.test(u)).slice(0, 14),
    // Put unmistakably carved/chiseled Lithos patterns (Moonwalk, Jaal-e-Taj, Lattice) first!
    ap_royale_play_lithos: [
      ...apIntUrls.filter((u) => /\/lithos-(?:lattice|jaal|moonwalk)/i.test(u)),
      ...apIntUrls.filter((u) => /\/lithos/i.test(u) && !/\/lithos-(?:lattice|jaal|moonwalk)/i.test(u)),
    ].slice(0, 14),
    ap_royale_play_metallics: apIntUrls.filter((u) => /\/metallics-/i.test(u)).slice(0, 16),
    ap_royale_play_antico: apIntUrls.filter((u) => /\/antico-/i.test(u)).slice(0, 14),
    ap_royale_play_fuso: apIntUrls.filter((u) => /\/metallo-fuso-/i.test(u)).slice(0, 14),
    ap_royale_play_ironic: apIntUrls.filter((u) => /\/ironic-/i.test(u)).slice(0, 10),
  };

  for (const r of apEdsItems) {
    const fp = (r['filter-product'] || '').toLowerCase();
    if (!r.url) continue;
    const full = `https://www.asianpaints.com${r.url}`;
    if (fp.includes('dune') && !apIntBuckets.ap_royale_play_dune.includes(full)) {
      apIntBuckets.ap_royale_play_dune.push(full);
    } else if (fp.includes('safari') && !apIntBuckets.ap_royale_play_safari.includes(full)) {
      apIntBuckets.ap_royale_play_safari.push(full);
    } else if (fp.includes('fuso') && !apIntBuckets.ap_royale_play_fuso.includes(full)) {
      apIntBuckets.ap_royale_play_fuso.push(full);
    } else if (fp.includes('calcecruda') && !apIntBuckets.ap_royale_play_calcecruda.includes(full)) {
      apIntBuckets.ap_royale_play_calcecruda.push(full);
    } else if (fp.includes('infinitex') && !apIntBuckets.ap_royale_play_infinitex.includes(full)) {
      apIntBuckets.ap_royale_play_infinitex.push(full);
    } else if (fp.includes('special effects') && !apIntBuckets.ap_royale_play_special_effects.includes(full)) {
      apIntBuckets.ap_royale_play_special_effects.push(full);
    }
  }

  console.log('2. Scraping Asian Paints interior & exterior texture pages...');
  const apParsedInt = {};
  for (const [finishId, urls] of Object.entries(apIntBuckets)) {
    cleanDir(path.join(OUT_TEX_DIR, finishId));
    const pages = await runBatched(urls.slice(0, 14), 8, async (u) => {
      try {
        const html = await fetchText(u);
        return extractApPdpData(html, u);
      } catch {
        return null;
      }
    });
    apParsedInt[finishId] = pages.filter((p) => p && (p.swatchPath || p.roomShotPath));
    console.log(`  AP Int ${finishId}: ${apParsedInt[finishId].length} patterns`);
  }

  // Scrape ALL AP exterior texture pattern PDPs cleanly:
  // ETXT100* = Ultima Allura Torino Brickstone
  // ETXT200* = Ultima Allura Venezio Trowel
  // ETXT3001* = Ultima Allura Graniza Stone
  // ETXT500* = Apex Createx Roller Finish
  // ETXT600* = Apex Createx Dholpur Finish
  // ETXT700* = Apex Createx Scratch Finish
  const createxUrls = [
    ...apExtUrls.filter((u) => /etxt700/i.test(u)).slice(0, 5),
    ...apExtUrls.filter((u) => /etxt600/i.test(u)).slice(0, 5),
    ...apExtUrls.filter((u) => /etxt500/i.test(u)).slice(0, 4),
  ];
  const alluraUrls = [
    ...apExtUrls.filter((u) => /etxt100/i.test(u)).slice(0, 5),
    ...apExtUrls.filter((u) => /etxt200/i.test(u)).slice(0, 5),
    ...apExtUrls.filter((u) => /etxt3001/i.test(u)).slice(0, 4),
  ];

  const [apCreatexParsed, apAlluraParsed] = await Promise.all([
    runBatched(createxUrls, 8, async (u) => {
      try {
        return extractApPdpData(await fetchText(u), u);
      } catch {
        return null;
      }
    }),
    runBatched(alluraUrls, 8, async (u) => {
      try {
        return extractApPdpData(await fetchText(u), u);
      } catch {
        return null;
      }
    }),
  ]);

  const catalog = {};

  async function processApIntFinish(finishId, parsedList, fallbackBrandShades = []) {
    const applicableShades = [];
    const seenKeys = new Set();
    let primaryPreviewImage = '';
    let secondaryRoomImage = '';

    let imgCounter = 0;
    for (const item of parsedList) {
      if (applicableShades.length >= 16) break;
      const swatchCandidates = resolveApUrlCandidates(item.swatchPath);
      const roomCandidates = resolveApUrlCandidates(item.roomShotPath);

      let localSwatchPath;
      let absSwatchPath;
      if (swatchCandidates.length > 0 && imgCounter < 14) {
        imgCounter += 1;
        const dl = await downloadAndOptimizeImage(
          swatchCandidates,
          `/textures/${finishId}/v-${imgCounter}.jpg`,
          { force: true }
        );
        if (dl) {
          localSwatchPath = dl.publicPath;
          absSwatchPath = dl.absPath;
          if (!primaryPreviewImage) primaryPreviewImage = dl.publicPath;
        }
      }

      if (!secondaryRoomImage && roomCandidates.length > 0) {
        const dlRoom = await downloadAndOptimizeImage(
          roomCandidates,
          `/textures/${finishId}/room.jpg`,
          { force: true }
        );
        if (dlRoom) secondaryRoomImage = dlRoom.publicPath;
      }

      if (item.coatList.length > 0) {
        const coatSummary = item.coatList
          .map((c) => `${c.role}: ${c.name}${c.code ? ` (${c.code})` : ''}`)
          .join(' · ');

        for (const c of item.coatList) {
          if (applicableShades.length >= 16) break;
          const sampledHex = absSwatchPath ? sampleDominantHex(absSwatchPath) : null;
          const resolved = createColorLinkData(
            'Asian Paints',
            c.name,
            c.code,
            c.hex || sampledHex || '#D8CFC2'
          );
          const key = `${(item.entityName || '').toLowerCase()}|${resolved.shadeName.toLowerCase()}|${resolved.shadeCode.toUpperCase()}`;
          if (seenKeys.has(key)) continue;
          seenKeys.add(key);

          applicableShades.push({
            id: `${finishId}-${applicableShades.length + 1}`,
            variantName: item.entityName || 'Asian Paints Texture',
            shadeName: resolved.shadeName,
            shadeCode: resolved.shadeCode || item.entityCode,
            hex: resolved.hex,
            previewImage: localSwatchPath || primaryPreviewImage,
            role: c.role,
            coatSummary,
            catalogShadeId: resolved.catalogShadeId,
            colorUrl: resolved.colorUrl,
            sourceBrand: 'Asian Paints',
          });
        }
      } else if (absSwatchPath && item.entityName) {
        const sampledHex = sampleDominantHex(absSwatchPath) || '#C8B9A6';
        const key = `${item.entityName.toLowerCase()}|${item.entityCode}`;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          applicableShades.push({
            id: `${finishId}-${applicableShades.length + 1}`,
            variantName: item.entityName,
            shadeName: item.entityName,
            shadeCode: item.entityCode,
            hex: sampledHex,
            previewImage: localSwatchPath || primaryPreviewImage,
            role: 'Signature Finish',
            catalogShadeId: undefined,
            colorUrl: undefined,
            sourceBrand: 'Asian Paints',
          });
        }
      }
    }

    // Add authentic catalog shades when pattern list is small (e.g. Royale Play Ironic)
    for (const sh of fallbackBrandShades) {
      if (applicableShades.length >= 12) break;
      const key = `${sh.name.toLowerCase()}|${sh.shadeCode.toUpperCase()}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);
      imgCounter += 1;
      const basePath = path.join(ROOT, 'public', (primaryPreviewImage || '').replace(/^\//, ''));
      const tinted =
        basePath && fs.existsSync(basePath)
          ? generateTintedTextureVariant(basePath, sh.hex, `/textures/${finishId}/v-${imgCounter}.jpg`)
          : null;
      applicableShades.push({
        id: `${finishId}-${applicableShades.length + 1}`,
        variantName: `${sh.name}`,
        shadeName: sh.name,
        shadeCode: sh.shadeCode,
        hex: sh.hex.toUpperCase(),
        previewImage: tinted?.publicPath || primaryPreviewImage,
        role: 'Applicable Rust/Patina Tone',
        catalogShadeId: sh.id,
        colorUrl: makeColorUrl(sh),
        sourceBrand: 'Asian Paints',
      });
    }

    catalog[finishId] = {
      finishId,
      primaryPreviewImage: primaryPreviewImage || secondaryRoomImage,
      secondaryRoomImage: secondaryRoomImage || undefined,
      sourceLabel: 'Official Asian Paints Catalogue',
      applicableShades,
    };
    console.log(
      `  Done ${finishId}: hero=${catalog[finishId].primaryPreviewImage}, shades=${applicableShades.length}`
    );
  }

  const ironicFallbackShades = apShades
    .filter((s) =>
      ['8540', '8561', '8608', '8622', '0416', '8529', 'X127', '8264'].includes(
        String(s.shadeCode).toUpperCase()
      )
    )
    .slice(0, 8);

  const fusoFallbackShades = apShades
    .filter((s) =>
      ['8253', 'K295', '8460', '8540', '8608', '8292', '0949', '8314', '8387', '8264'].includes(
        String(s.shadeCode).toUpperCase()
      )
    )
    .slice(0, 10);

  for (const [finishId, list] of Object.entries(apParsedInt)) {
    const extraShades =
      finishId === 'ap_royale_play_ironic'
        ? ironicFallbackShades
        : finishId === 'ap_royale_play_fuso'
        ? fusoFallbackShades
        : [];
    await processApIntFinish(finishId, list, extraShades);
  }

  // =========================================================================
  // 2B. NILAYA ARC PEARLESCENT (SMOOTH LUMINOUS LIMESTONE SHEEN PAINT!)
  // =========================================================================
  // Must show SMOOTH pearlescent wall sheen (zero rough texture plaster!)
  {
    const finishId = 'ap_nilaya_pearlescent';
    cleanDir(path.join(OUT_TEX_DIR, finishId));

    // Fetch clean smooth Nilaya Arc Pearlescent posters or fall back to preserved clean crops in scripts/assets/
    let pearl1Dl = await downloadAndOptimizeImage(
      resolveApUrlCandidates('/content/dam/asian_paints/products/video-poster/nap-video1-desk.jpg'),
      `/textures/${finishId}/v-1.jpg`,
      { force: true, cropSpec: 'crop=150:110:0:10' }
    );
    let pearl2Dl = await downloadAndOptimizeImage(
      resolveApUrlCandidates('/content/dam/asian_paints/products/video-poster/nap-video2-desk.jpg'),
      `/textures/${finishId}/v-2.jpg`,
      { force: true, cropSpec: 'crop=150:110:0:10' }
    );
    const localP1 = path.join(ROOT, 'scripts', 'assets', 'nilaya_pearl_1.jpg');
    const localP2 = path.join(ROOT, 'scripts', 'assets', 'nilaya_pearl_2.jpg');
    if (!pearl1Dl && fs.existsSync(localP1)) {
      const dest1 = path.join(OUT_TEX_DIR, finishId, 'v-1.jpg');
      fs.copyFileSync(localP1, dest1);
      pearl1Dl = { publicPath: `/textures/${finishId}/v-1.jpg`, absPath: dest1 };
    }
    if (!pearl2Dl && fs.existsSync(localP2)) {
      const dest2 = path.join(OUT_TEX_DIR, finishId, 'v-2.jpg');
      fs.copyFileSync(localP2, dest2);
      pearl2Dl = { publicPath: `/textures/${finishId}/v-2.jpg`, absPath: dest2 };
    }
    const baseSmoothPath = pearl1Dl?.absPath || pearl2Dl?.absPath;

    const pearlShades = apShades
      .filter((s) =>
        ['7940', 'L103', 'L125', '7219', '8292', '8460', '7834', '7913', '0949', 'L129', '9436', '8108'].includes(
          String(s.shadeCode).toUpperCase()
        )
      )
      .slice(0, 12);

    const applicableShades = [];
    for (let i = 0; i < pearlShades.length; i++) {
      const sh = pearlShades[i];
      let swatchPath = pearl1Dl?.publicPath || '';
      if (i === 0 && pearl1Dl) {
        swatchPath = pearl1Dl.publicPath;
      } else if (i === 1 && pearl2Dl) {
        swatchPath = pearl2Dl.publicPath;
      } else if (baseSmoothPath) {
        const tinted = generateTintedTextureVariant(
          baseSmoothPath,
          sh.hex,
          `/textures/${finishId}/v-${i + 1}.jpg`,
          'smooth_pearl'
        );
        if (tinted) swatchPath = tinted.publicPath;
      }
      applicableShades.push({
        id: `${finishId}-${i + 1}`,
        variantName: `Nilaya Arc Pearlescent · ${sh.name}`,
        shadeName: sh.name,
        shadeCode: sh.shadeCode,
        hex: sh.hex.toUpperCase(),
        previewImage: swatchPath,
        role: 'Smooth Pearlescent Coat',
        coatSummary: `Smooth Organic Limestone Paint · Pearl Sheen in ${sh.name} (${sh.shadeCode})`,
        catalogShadeId: sh.id,
        colorUrl: makeColorUrl(sh),
        sourceBrand: 'Asian Paints',
      });
    }

    catalog[finishId] = {
      finishId,
      primaryPreviewImage: pearl1Dl?.publicPath || pearl2Dl?.publicPath || '',
      sourceLabel: 'Official Asian Paints Nilaya Arc Catalogue',
      applicableShades,
    };
    console.log(
      `  Done ${finishId}: hero=${catalog[finishId].primaryPreviewImage}, shades=${applicableShades.length}`
    );
  }

  // =========================================================================
  // 2C. ASIAN PAINTS EXTERIOR TEXTURES (DURACAST 6 LINES + CREATEX + ULTIMA ALLURA)
  // =========================================================================
  const duracastSpecs = [
    {
      id: 'ap_duracast_finetex',
      spotlight: '/content/dam/asian_paints/products/spotlights/Fintex_Desktop.webp',
      cropSpec: 'crop=2500:1720:0:100',
      label: 'Apex Duracast FineTex',
      seedCodes: ['7956', '8022', '8314', '8387', '8292', '0949', '8460', '7865', '9436', 'L125'],
    },
    {
      id: 'ap_duracast_pebbletex',
      spotlight: '/content/dam/asian_paints/products/spotlights/PebbleTex_Desktop.webp',
      cropSpec: 'crop=2450:1680:0:100',
      label: 'Apex Duracast PebbleTex',
      seedCodes: ['8292', '8314', '8387', '7956', '8608', '0949', '8264', '8460', '7865', 'L129'],
    },
    {
      id: 'ap_duracast_dholpurtex',
      spotlight: '/content/dam/asian_paints/products/spotlights/DholpurTex_Desktop.webp',
      cropSpec: 'crop=2750:1890:0:80',
      label: 'Apex Duracast DholpurTex',
      seedCodes: ['8608', '8561', '8540', '8022', '7956', '8387', '8314', '0949', '8460', '7865'],
    },
    {
      id: 'ap_duracast_swirltex',
      spotlight: '/content/dam/asian_paints/products/spotlights/Swirltex_Desktop.webp',
      cropSpec: 'crop=2700:1850:0:80',
      label: 'Apex Duracast SwirlTex',
      seedCodes: ['8022', '8540', '7956', '8387', '8314', '0949', '8292', '8460', '7865', '9436'],
    },
    {
      id: 'ap_duracast_crosstex',
      spotlight: '/content/dam/asian_paints/products/spotlights/Crosstex_CrissCross_Desktop.webp',
      cropSpec: 'crop=1400:1700:1750:100',
      label: 'Apex Duracast CrossTex',
      seedCodes: ['8561', '8608', '8022', '7956', '8387', '8314', '0949', '8292', '8460', '7865'],
    },
    {
      id: 'ap_duracast_roughtex',
      spotlight: '/content/dam/asian_paints/products/spotlights/roughtex-banner-desk.jpg',
      cropSpec: 'crop=860:480:0:0',
      label: 'Apex Duracast RoughTex',
      seedCodes: ['7956', '8022', '8561', '8540', '8387', '8314', '0949', '8292', '8460', '7865'],
    },
  ];

  // Authentic exterior warm stone, sandstone, terracotta, slate & ivory shades from asian-paints.json
  const apExteriorShadePool = apShades.filter((s) =>
    ['7956', '8022', '8314', '8387', '8292', '8540', '8561', '8608', '0949', '8460', '7865', '9436', 'L125', 'L129', '8264'].includes(
      String(s.shadeCode).toUpperCase()
    ) || /sand|stone|ochre|terra|slate|granite|pebble|ivory|travertine/i.test(s.name)
  );

  for (const spec of duracastSpecs) {
    cleanDir(path.join(OUT_TEX_DIR, spec.id));
    const heroDl = await downloadAndOptimizeImage(
      resolveApUrlCandidates(spec.spotlight),
      `/textures/${spec.id}/v-1.jpg`,
      { force: true, cropSpec: spec.cropSpec }
    );
    const primaryPreviewImage = heroDl?.publicPath || '';
    const applicableShades = [];
    const seenCodes = new Set();

    const matchedShades = spec.seedCodes
      .map((code) => apByCode.get(code.toUpperCase()))
      .filter(Boolean);
    for (const extra of apExteriorShadePool) {
      if (matchedShades.length >= 12) break;
      if (!matchedShades.some((m) => m.shadeCode === extra.shadeCode)) {
        matchedShades.push(extra);
      }
    }

    for (let i = 0; i < matchedShades.length && applicableShades.length < 12; i++) {
      const sh = matchedShades[i];
      if (seenCodes.has(sh.shadeCode)) continue;
      seenCodes.add(sh.shadeCode);
      let swPath = primaryPreviewImage;
      if (i > 0 && heroDl?.absPath) {
        const tinted = generateTintedTextureVariant(
          heroDl.absPath,
          sh.hex,
          `/textures/${spec.id}/v-${i + 1}.jpg`,
          'textured'
        );
        if (tinted) swPath = tinted.publicPath;
      }
      applicableShades.push({
        id: `${spec.id}-${applicableShades.length + 1}`,
        variantName: `${spec.label} · ${sh.name}`,
        shadeName: sh.name,
        shadeCode: sh.shadeCode,
        hex: sh.hex.toUpperCase(),
        previewImage: swPath,
        role: 'Apex Exterior Topcoat Shade',
        coatSummary: `${spec.label} Base + Exterior Acrylic Topcoat ${sh.name} (${sh.shadeCode})`,
        catalogShadeId: sh.id,
        colorUrl: makeColorUrl(sh),
        sourceBrand: 'Asian Paints',
      });
    }

    catalog[spec.id] = {
      finishId: spec.id,
      primaryPreviewImage,
      sourceLabel: 'Official Asian Paints Exterior Catalogue',
      applicableShades,
    };
    console.log(`  Done ${spec.id}: hero=${primaryPreviewImage}, shades=${applicableShades.length}`);
  }

  cleanDir(path.join(OUT_TEX_DIR, 'ap_apex_createx'));
  await processApIntFinish('ap_apex_createx', apCreatexParsed.filter(Boolean));
  cleanDir(path.join(OUT_TEX_DIR, 'ap_ultima_allura'));
  await processApIntFinish('ap_ultima_allura', apAlluraParsed.filter(Boolean));

  // =========================================================================
  // 3. SCRAPE BERGER PAINTS INTERIOR & EXTERIOR CATALOGUES & PRODUCTS
  // =========================================================================
  console.log('3. Scraping Berger Paints interior & exterior catalogues & products...');
  const bExtNd = JSON.parse(bExtHtml.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)[1]);
  const bExtIndex = bExtNd.props.pageProps.page.textureSection || [];

  const bergerDesignGroups = {
    bp_glamart_velluto: ['velluto', 'damasco', 'soffio', 'panama', 'serena', 'aurora'],
    bp_silk_glamart_stucco: ['marble', 'spatulato', 'frost', 'veins', 'wavy'],
    // Put rich artistic / tapestry / mandela / fabrika relief motifs before stripe/comb ones!
    bp_silk_glamart_vintage: ['fabrika', 'mandela', 'tapestry', 'artistic'],
    bp_silk_glamart_stones: ['stone-edge', 'terra', 'laterite', 'deserta', 'croc', 'ochre', 'ore'],
    bp_glamart_metallica: ['nebula', 'silver-fire', 'radiant-glow', 'inferno', 'redox', 'facade', 'cinder', 'nova'],
    bp_silk_metallics: ['radiant-glow', 'silver-fire', 'diamond', 'twirl'],
  };

  const uniqueSlugsToFetch = [...new Set(Object.values(bergerDesignGroups).flat())];
  const bergerDesignMap = new Map();
  await runBatched(uniqueSlugsToFetch, 8, async (slug) => {
    try {
      const h = await fetchText(`https://www.bergerpaints.com/colour/texture-catalogue/interior/${slug}`);
      const nd = JSON.parse(h.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)[1]);
      const ts = nd.props.pageProps.page.textureSection || [];
      bergerDesignMap.set(slug, ts);
    } catch {
      bergerDesignMap.set(slug, []);
    }
  });

  const bProdUrls = {
    bp_silk_glamart_vintage: 'https://www.bergerpaints.com/products/interior-wall-coatings/silk-glamart-vintage',
    bp_silk_glamart_stones: 'https://www.bergerpaints.com/products/interior-wall-coatings/silk-glamart-stone-and-tones',
    bp_glamart_metallica: 'https://www.bergerpaints.com/products/interior-wall-coatings/silk-glamart-metallica',
    bp_silk_metallics: 'https://www.bergerpaints.com/products/interior-wall-coatings/silk-metallics',
    bp_florentina: 'https://www.bergerpaints.com/products/exterior-wall-coatings/brand/florentina',
    bp_solitaire_stone: 'https://www.bergerpaints.com/products/exterior-wall-coatings/solitaire-stone',
    bp_ruff_tuff_scratch: 'https://www.bergerpaints.com/products/exterior-wall-coatings/ruff-n-tuff-scratch',
    bp_ruff_tuff_pearl: 'https://www.bergerpaints.com/products/exterior-wall-coatings/ruff-n-tuff-pearl',
  };

  const bProdData = {};
  for (const [k, u] of Object.entries(bProdUrls)) {
    try {
      const h = await fetchText(u);
      const nd = JSON.parse(h.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)[1]);
      const p = nd.props.pageProps.page || nd.props.pageProps;
      bProdData[k] = {
        tryOn: p?.colourTryOn?.textureSection || [],
        gallery: p?.productDetailsImages || [],
      };
    } catch {
      bProdData[k] = { tryOn: [], gallery: [] };
    }
  }

  async function processBergerFinish(finishId, slugs, prodTryOn = [], extHeroSeeds = [], fallbackBergerShades = []) {
    cleanDir(path.join(OUT_TEX_DIR, finishId));
    const applicableShades = [];
    const seenKeys = new Set();
    let primaryPreviewImage = '';
    let imgCounter = 0;

    for (const seed of extHeroSeeds) {
      if (!seed.url) continue;
      imgCounter += 1;
      const dl = await downloadAndOptimizeImage(
        resolveBergerUrlCandidates(seed.url),
        `/textures/${finishId}/v-${imgCounter}.jpg`,
        { force: true }
      );
      if (dl) {
        if (!primaryPreviewImage) primaryPreviewImage = dl.publicPath;
        const sampledHex = sampleDominantHex(dl.absPath) || '#8C8478';
        const resolved = createColorLinkData('Berger Paints', seed.name, '', sampledHex);
        const key = seed.name.toLowerCase();
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          applicableShades.push({
            id: `${finishId}-${applicableShades.length + 1}`,
            variantName: seed.name,
            shadeName: resolved.shadeName,
            shadeCode: resolved.shadeCode || seed.name.toUpperCase().replace(/[^A-Z0-9]+/g, '').slice(0, 6),
            hex: resolved.hex,
            previewImage: dl.publicPath,
            role: 'Signature Coat',
            catalogShadeId: resolved.catalogShadeId,
            colorUrl: resolved.colorUrl,
            sourceBrand: 'Berger Paints',
          });
        }
      }
    }

    // Put detailed interior texture designs (authentic motifs/trowel textures) next
    for (const slug of slugs) {
      const sections = bergerDesignMap.get(slug) || [];
      for (const sec of sections) {
        if (applicableShades.length >= 18) break;
        const rawImg = sec.textureImage?.url || '';
        let localImg = primaryPreviewImage;
        if (rawImg && imgCounter < 14) {
          imgCounter += 1;
          const dl = await downloadAndOptimizeImage(
            resolveBergerUrlCandidates(rawImg),
            `/textures/${finishId}/v-${imgCounter}.jpg`,
            { force: true }
          );
          if (dl) {
            localImg = dl.publicPath;
            if (!primaryPreviewImage) primaryPreviewImage = dl.publicPath;
          }
        }

        const descClean = stripTags(sec.description?.value || '');
        const topCoatMatch = descClean.match(/Top\s*Coat[^:]*:\s*([^.(]+(?:\([^)]+\))?)/i);
        const topCoatText = topCoatMatch ? topCoatMatch[1].trim() : '';

        const combos = sec.colourCombination || [];
        for (const c of combos) {
          if (applicableShades.length >= 18) break;
          const resolved = createColorLinkData('Berger Paints', c.name, c.shadecode, c.hexcode);
          const key = `${resolved.shadeName.toLowerCase()}|${resolved.shadeCode.toUpperCase()}`;
          if (seenKeys.has(key)) continue;
          seenKeys.add(key);

          applicableShades.push({
            id: `${finishId}-${applicableShades.length + 1}`,
            variantName: sec.name || slug,
            shadeName: resolved.shadeName,
            shadeCode: resolved.shadeCode || c.shadecode || '',
            hex: resolved.hex,
            previewImage: localImg || primaryPreviewImage,
            role: topCoatText ? `Pair with ${topCoatText}` : 'Official Shade Pairing',
            coatSummary: topCoatText ? `Top Coat: ${topCoatText}` : undefined,
            catalogShadeId: resolved.catalogShadeId,
            colorUrl: resolved.colorUrl,
            sourceBrand: 'Berger Paints',
          });
        }
      }
    }

    for (const t of prodTryOn) {
      if (applicableShades.length >= 18) break;
      const rawImg = t.textureImage?.uri?.url || t.textureImage?.url || '';
      if (!rawImg) continue;
      imgCounter += 1;
      const dl = await downloadAndOptimizeImage(
        resolveBergerUrlCandidates(rawImg),
        `/textures/${finishId}/v-${imgCounter}.jpg`,
        { force: true }
      );
      if (!dl) continue;
      if (!primaryPreviewImage) primaryPreviewImage = dl.publicPath;

      const sampledHex = sampleDominantHex(dl.absPath) || '#A89F91';
      const resolved = createColorLinkData('Berger Paints', t.name, '', sampledHex);
      const key = t.name.toLowerCase();
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        applicableShades.push({
          id: `${finishId}-${applicableShades.length + 1}`,
          variantName: t.name,
          shadeName: resolved.shadeName,
          shadeCode: resolved.shadeCode || 'Berger Coat',
          hex: resolved.hex,
          previewImage: dl.publicPath,
          role: 'Official Texture Variant',
          catalogShadeId: resolved.catalogShadeId,
          colorUrl: resolved.colorUrl,
          sourceBrand: 'Berger Paints',
        });
      }
    }

    for (const sh of fallbackBergerShades) {
      if (applicableShades.length >= 12) break;
      const key = `${sh.name.toLowerCase()}|${sh.shadeCode.toUpperCase()}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);
      imgCounter += 1;
      const baseAbs = path.join(ROOT, 'public', (primaryPreviewImage || '').replace(/^\//, ''));
      const tinted =
        baseAbs && fs.existsSync(baseAbs)
          ? generateTintedTextureVariant(baseAbs, sh.hex, `/textures/${finishId}/v-${imgCounter}.jpg`)
          : null;
      applicableShades.push({
        id: `${finishId}-${applicableShades.length + 1}`,
        variantName: `${sh.name}`,
        shadeName: sh.name,
        shadeCode: sh.shadeCode,
        hex: sh.hex.toUpperCase(),
        previewImage: tinted?.publicPath || primaryPreviewImage,
        role: 'Applicable Brand Shade',
        catalogShadeId: sh.id,
        colorUrl: makeColorUrl(sh),
        sourceBrand: 'Berger Paints',
      });
    }

    catalog[finishId] = {
      finishId,
      primaryPreviewImage,
      sourceLabel: 'Official Berger Paints Catalogue',
      applicableShades,
    };
    console.log(
      `  Done ${finishId}: hero=${primaryPreviewImage}, shades=${applicableShades.length}`
    );
  }

  const extCardByName = (pattern) =>
    bExtIndex
      .filter((t) => pattern.test(t.name || ''))
      .map((t) => ({ name: t.name, url: t.textureImage?.url || '' }));

  const bpMetallicShades = bpShades.filter((s) =>
    ['2A0720', '2A2049', '2D2058', '2T0717', '3A0244', '3A0736', '3A0744', '3A0768', '3A0784', '3P1934', '8T2786', '6D1358'].includes(
      String(s.shadeCode).toUpperCase()
    )
  );
  const bpExteriorSandShades = bpShades.filter(
    (s) =>
      ['7T1627', '7P2499', '7T1573', '8T2786', '7D1615', '7T1611', '8T1779', '7P0332'].includes(
        String(s.shadeCode).toUpperCase()
      ) || /sandstone|terracotta|beige|stone|desert/i.test(s.name)
  ).slice(0, 8);
  const bpPearlShades = bpShades.filter(
    (s) =>
      ['3P1934', '4P0977', '7P2499', '8P1810', '7T1573'].includes(String(s.shadeCode).toUpperCase()) ||
      /pearl|ivory|silk|champagne/i.test(s.name)
  ).slice(0, 8);

  await processBergerFinish('bp_glamart_velluto', bergerDesignGroups.bp_glamart_velluto);
  await processBergerFinish('bp_silk_glamart_stucco', bergerDesignGroups.bp_silk_glamart_stucco);
  await processBergerFinish(
    'bp_silk_glamart_vintage',
    bergerDesignGroups.bp_silk_glamart_vintage,
    bProdData.bp_silk_glamart_vintage.tryOn
  );
  await processBergerFinish(
    'bp_silk_glamart_stones',
    bergerDesignGroups.bp_silk_glamart_stones,
    bProdData.bp_silk_glamart_stones.tryOn
  );
  await processBergerFinish(
    'bp_glamart_metallica',
    bergerDesignGroups.bp_glamart_metallica,
    bProdData.bp_glamart_metallica.tryOn
  );

  const silkMetalGallery = (bProdData.bp_silk_metallics.gallery || []).map((g, i) => ({
    name: `Silk Metallics Coat ${i + 1}`,
    url: g.url,
  }));
  await processBergerFinish(
    'bp_silk_metallics',
    bergerDesignGroups.bp_silk_metallics,
    [],
    silkMetalGallery,
    bpMetallicShades
  );

  const florentinaAll = bProdData.bp_florentina.tryOn || [];
  const glitterSeeds = [
    ...extCardByName(/Glitterati/i),
    ...florentinaAll
      .filter((t) => /Glitter|Electric Wine/i.test(t.name))
      .map((t) => ({ name: t.name, url: t.textureImage?.uri?.url || '' })),
  ];
  await processBergerFinish(
    'bp_florentina_glitteratti',
    ['radiant-glow', 'silver-fire'],
    [],
    glitterSeeds,
    bpMetallicShades.slice(0, 6)
  );

  const sandstoneSeeds = [
    ...extCardByName(/SandStone|Vintage/i),
    ...florentinaAll
      .filter((t) => /SandStone|Rustic|Roman|Vintage/i.test(t.name))
      .map((t) => ({ name: t.name, url: t.textureImage?.uri?.url || '' })),
  ];
  await processBergerFinish(
    'bp_florentina_sandstone',
    [],
    [],
    sandstoneSeeds,
    bpExteriorSandShades
  );

  const solitaireSeeds = [
    ...extCardByName(/Solitaire/i),
    ...(bProdData.bp_solitaire_stone.tryOn || []).map((t) => ({
      name: t.name,
      url: t.textureImage?.uri?.url || '',
    })),
  ];
  await processBergerFinish(
    'bp_solitaire_stone',
    [],
    [],
    solitaireSeeds,
    bpExteriorSandShades
  );

  const pearlSeeds = [
    ...extCardByName(/Pearl/i),
    ...(bProdData.bp_ruff_tuff_pearl.tryOn || []).map((t) => ({
      name: t.name,
      url: t.textureImage?.uri?.url || '',
    })),
  ];
  await processBergerFinish(
    'bp_ruff_tuff_pearl',
    [],
    [],
    pearlSeeds,
    bpPearlShades
  );

  const scratchSeeds = [
    ...extCardByName(/Scratch|Decoratex|Dholpur/i),
    ...(bProdData.bp_ruff_tuff_scratch.tryOn || []).map((t) => ({
      name: t.name,
      url: t.textureImage?.uri?.url || '',
    })),
  ];
  await processBergerFinish(
    'bp_ruff_tuff_scratch',
    [],
    [],
    scratchSeeds,
    bpExteriorSandShades
  );

  console.log('4. Writing TypeScript scraped catalog:', OUT_TS_FILE);
  const tsContent = `// AUTO-GENERATED from official Asian Paints & Berger Paints texture catalogues
export interface ApplicableFinishShade {
  id: string;
  variantName: string;
  shadeName: string;
  shadeCode: string;
  hex: string;
  previewImage: string;
  role?: string;
  coatSummary?: string;
  catalogShadeId?: string;
  colorUrl?: string;
  sourceBrand: 'Asian Paints' | 'Berger Paints';
}

export interface ScrapedFinishEntry {
  finishId: string;
  primaryPreviewImage: string;
  secondaryRoomImage?: string;
  sourceLabel: string;
  applicableShades: ApplicableFinishShade[];
}

export const SCRAPED_TEXTURE_CATALOG: Record<string, ScrapedFinishEntry> = ${JSON.stringify(
    catalog,
    null,
    2
  )};
`;

  fs.writeFileSync(OUT_TS_FILE, tsContent, 'utf8');
  console.log('Complete! Total finishes populated:', Object.keys(catalog).length);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
