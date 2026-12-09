import type { Shade } from '../services/shadeService';

const darkInkCache = new Map<string, boolean>();

/**
 * Computes true WCAG relative luminance to pick crisp dark or light text
 * inside any colour swatch or preview card with guaranteed legibility.
 */
export function shouldUseDarkInk(hex: string): boolean {
  const cached = darkInkCache.get(hex);
  if (cached !== undefined) return cached;

  const clean = (hex || '').replace('#', '').trim();
  let r = 200;
  let g = 200;
  let b = 200;

  if (clean.length === 6) {
    r = parseInt(clean.slice(0, 2), 16);
    g = parseInt(clean.slice(2, 4), 16);
    b = parseInt(clean.slice(4, 6), 16);
  } else if (clean.length === 3) {
    r = parseInt(clean[0] + clean[0], 16);
    g = parseInt(clean[1] + clean[1], 16);
    b = parseInt(clean[2] + clean[2], 16);
  }

  const linearize = (channel: number) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };

  const lum = 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
  const useDark = lum > 0.34;
  darkInkCache.set(hex, useDark);
  return useDark;
}

/**
 * Renders a crisp 1200x630 social share card PNG for a shade using Canvas
 * so Web Share can attach a rich branded colour card natively.
 */
export function buildShadeShareCardBlob(shade: Shade, darkInk: boolean): Promise<Blob | null> {
  return new Promise((resolve) => {
    if (typeof document === 'undefined') {
      resolve(null);
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve(null);
      return;
    }

    // Full-bleed shade colour canvas
    ctx.fillStyle = shade.hex;
    ctx.fillRect(0, 0, 1200, 630);

    // Subtle hairline editorial inset frame
    const ink = darkInk ? '#1A365D' : '#FFFFFF';
    const subtleInk = darkInk ? 'rgba(26,54,93,0.65)' : 'rgba(255,255,255,0.74)';
    ctx.strokeStyle = darkInk ? 'rgba(26,54,93,0.14)' : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, 1128, 558);

    // Top-left brand eyebrow
    ctx.fillStyle = subtleInk;
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${shade.brand.toUpperCase()}  ·  RAINBOW PAINTS`, 72, 98);

    // Bottom-left shade name
    ctx.fillStyle = ink;
    ctx.font = '500 66px Georgia, serif';
    ctx.fillText(shade.name, 72, 495, 1056);

    // Bottom-left code & hex
    ctx.fillStyle = subtleInk;
    ctx.font = '500 28px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText(`${shade.shadeCode}   ·   ${shade.hex.toUpperCase()}`, 72, 546);

    // Bottom-right domain signature
    ctx.textAlign = 'right';
    ctx.font = '500 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('rainbowpaint.in', 1128, 546);

    canvas.toBlob((blob) => resolve(blob), 'image/png', 0.96);
  });
}

export interface TextureShareCardOptions {
  brand: string;
  brandLine?: string;
  finishName: string;
  shadeName?: string;
  shadeCode?: string;
  hex: string;
  imageUrl?: string;
  tintWithHex?: boolean;
}

/**
 * Renders a crisp 1200x630 social share card PNG for a texture or metallic finish
 * (with optional texture photo or tinted finish overlay) so native Web Share can
 * attach a rich branded card image directly.
 */
export function buildTextureShareCardBlob(
  options: TextureShareCardOptions
): Promise<Blob | null> {
  return new Promise((resolve) => {
    if (typeof document === 'undefined') {
      resolve(null);
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve(null);
      return;
    }

    const safeHex = options.hex && options.hex.startsWith('#') ? options.hex : '#D8CFC2';
    const shortLine = options.brandLine
      ? options.brandLine.replace(new RegExp(`^${options.brand}\\s*`, 'i'), '').trim()
      : '';

    const drawOverlayAndExport = (hasPhotoBackdrop: boolean) => {
      const darkInk = hasPhotoBackdrop ? false : shouldUseDarkInk(safeHex);
      const ink = darkInk ? '#1A365D' : '#FFFFFF';
      const subtleInk = darkInk ? 'rgba(26,54,93,0.68)' : 'rgba(255,255,255,0.82)';

      if (hasPhotoBackdrop) {
        const topGrad = ctx.createLinearGradient(0, 0, 0, 200);
        topGrad.addColorStop(0, 'rgba(15, 23, 42, 0.56)');
        topGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = topGrad;
        ctx.fillRect(0, 0, 1200, 200);

        const bottomGrad = ctx.createLinearGradient(0, 260, 0, 630);
        bottomGrad.addColorStop(0, 'rgba(15, 23, 42, 0)');
        bottomGrad.addColorStop(0.55, 'rgba(15, 23, 42, 0.52)');
        bottomGrad.addColorStop(1, 'rgba(15, 23, 42, 0.88)');
        ctx.fillStyle = bottomGrad;
        ctx.fillRect(0, 260, 1200, 370);
      }

      // Subtle hairline editorial inset frame
      ctx.strokeStyle = darkInk ? 'rgba(26,54,93,0.16)' : 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 36, 1128, 558);

      // Top-left brand eyebrow
      ctx.textAlign = 'left';
      ctx.fillStyle = subtleInk;
      ctx.font = '600 22px system-ui, -apple-system, sans-serif';
      const eyebrowParts = [options.brand.toUpperCase()];
      if (shortLine) eyebrowParts.push(shortLine.toUpperCase());
      eyebrowParts.push('RAINBOW PAINTS');
      ctx.fillText(eyebrowParts.join('  ·  '), 72, 98, 1056);

      // Bottom-left finish title
      ctx.fillStyle = ink;
      ctx.font = '500 62px Georgia, serif';
      const primaryTitle = options.shadeName
        ? `${options.finishName} — ${options.shadeName}`
        : options.finishName;
      ctx.fillText(primaryTitle, 72, 492, 1056);

      // Bottom-left swatch dot + shade code & HEX
      ctx.save();
      ctx.beginPath();
      ctx.arc(84, 536, 11, 0, Math.PI * 2);
      ctx.fillStyle = safeHex;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = darkInk ? 'rgba(26,54,93,0.35)' : 'rgba(255,255,255,0.85)';
      ctx.stroke();
      ctx.restore();

      const metaParts: string[] = [];
      if (options.shadeCode) metaParts.push(options.shadeCode);
      metaParts.push(safeHex.toUpperCase());
      ctx.fillStyle = subtleInk;
      ctx.font = '500 26px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText(metaParts.join('   ·   '), 108, 545, 760);

      // Bottom-right domain signature
      ctx.textAlign = 'right';
      ctx.font = '500 22px system-ui, -apple-system, sans-serif';
      ctx.fillText('rainbowpaint.in', 1128, 545);

      try {
        canvas.toBlob((blob) => resolve(blob), 'image/png', 0.94);
      } catch {
        // Fallback if external image tainted canvas
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.fillStyle = safeHex;
        ctx.fillRect(0, 0, 1200, 630);
        try {
          canvas.toBlob((blob) => resolve(blob), 'image/png', 0.94);
        } catch {
          resolve(null);
        }
      }
    };

    const drawSolidFallback = () => {
      ctx.fillStyle = safeHex;
      ctx.fillRect(0, 0, 1200, 630);
      drawOverlayAndExport(false);
    };

    if (!options.imageUrl) {
      drawSolidFallback();
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const iw = img.naturalWidth || img.width || 1200;
        const ih = img.naturalHeight || img.height || 630;
        const scale = Math.max(1200 / iw, 630 / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (1200 - dw) / 2;
        const dy = (630 - dh) / 2;

        if (options.tintWithHex) {
          ctx.fillStyle = safeHex;
          ctx.fillRect(0, 0, 1200, 630);
          ctx.save();
          ctx.globalCompositeOperation = 'multiply';
          ctx.globalAlpha = 0.78;
          ctx.drawImage(img, dx, dy, dw, dh);
          ctx.restore();
        } else {
          ctx.drawImage(img, dx, dy, dw, dh);
        }

        drawOverlayAndExport(true);
      } catch {
        drawSolidFallback();
      }
    };
    img.onerror = () => {
      drawSolidFallback();
    };
    img.src = options.imageUrl;
  });
}

