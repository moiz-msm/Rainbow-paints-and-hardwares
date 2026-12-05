/**
 * Responsive Image Utility for optimizing mobile LCP, WebP delivery, and bandwidth.
 */

export function normalizeLocalAssetUrl(url: string): string {
  if (!url) return '';
  if (url.includes('/assets/aistudio/') && !url.toLowerCase().endsWith('.svg')) {
    return url.replace(/\.(png|jpe?g|webp)$/i, '.webp');
  }
  return url;
}

export function getOptimizedImageUrl(url: string, width?: number): string {
  if (!url) return '';
  const normalized = normalizeLocalAssetUrl(url);

  // Local studio WebP assets (serve -480.webp when compact width <= 480 requested)
  if (normalized.includes('/assets/aistudio/') && normalized.endsWith('.webp')) {
    if (width && width <= 480 && !normalized.endsWith('-480.webp')) {
      return normalized.replace(/\.webp$/i, '-480.webp');
    }
    return normalized;
  }

  // If it's an Unsplash image, update/append width & quality parameters cleanly
  if (normalized.includes('images.unsplash.com')) {
    const base = normalized.split('?')[0];
    const w = width || 640;
    return `${base}?auto=format&fit=crop&q=75&w=${w}`;
  }

  // If it's Berger Paints CDN
  if (normalized.includes('images.bergerpaints.com')) {
    const w = width || 640;
    if (/width=\d+/.test(normalized)) {
      return normalized.replace(/width=\d+/g, `width=${w}`).replace(/quality=\d+/g, 'quality=80');
    }
    return normalized;
  }

  return normalized;
}

export function generateSrcSet(url: string): string {
  if (!url) return '';
  const normalized = normalizeLocalAssetUrl(url);

  if (
    normalized.includes('/assets/aistudio/') &&
    normalized.endsWith('.webp') &&
    !normalized.endsWith('-480.webp')
  ) {
    const mobileUrl = normalized.replace(/\.webp$/i, '-480.webp');
    return `${mobileUrl} 480w, ${normalized} 1000w`;
  }

  if (normalized.includes('images.unsplash.com')) {
    const base = normalized.split('?')[0];
    return `${base}?auto=format&fit=crop&q=75&w=400 400w, ${base}?auto=format&fit=crop&q=75&w=800 800w`;
  }

  if (normalized.includes('images.bergerpaints.com') && /width=\d+/.test(normalized)) {
    const small = normalized.replace(/width=\d+/g, 'width=480').replace(/quality=\d+/g, 'quality=78');
    const large = normalized.replace(/width=\d+/g, 'width=900').replace(/quality=\d+/g, 'quality=82');
    return `${small} 480w, ${large} 900w`;
  }

  if (normalized.includes('5.imimg.com') && /-(500x500|1000x1000)\.(jpe?g|png|webp)$/i.test(normalized)) {
    const small = normalized.replace(/-(500x500|1000x1000)\./i, '-500x500.');
    const large = normalized.replace(/-(500x500|1000x1000)\./i, '-1000x1000.');
    return `${small} 500w, ${large} 1000w`;
  }

  return '';
}
