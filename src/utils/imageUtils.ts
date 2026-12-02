/**
 * Responsive Image Utility for optimizing mobile LCP and bandwidth.
 */

export function getOptimizedImageUrl(url: string, width?: number): string {
  if (!url) return '';
  
  // If it's an Unsplash image, append width & quality parameters
  if (url.includes('images.unsplash.com')) {
    const separator = url.includes('?') ? '&' : '?';
    const w = width || 600;
    return `${url}${separator}auto=format&fit=crop&q=75&w=${w}`;
  }

  // If it's Asian Paints static CDN or IndiaMART, return optimized format
  if (url.includes('static.asianpaints.com') || url.includes('5.imimg.com')) {
    return url;
  }

  return url;
}

export function generateSrcSet(url: string): string {
  if (!url) return '';
  if (url.includes('images.unsplash.com')) {
    const base = url.split('?')[0];
    return `${base}?auto=format&fit=crop&q=75&w=400 400w, ${base}?auto=format&fit=crop&q=75&w=800 800w, ${base}?auto=format&fit=crop&q=75&w=1200 1200w`;
  }
  return '';
}
