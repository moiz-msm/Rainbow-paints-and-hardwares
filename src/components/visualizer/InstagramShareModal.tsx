import React, { useEffect, useState, useCallback, useRef } from 'react';
import { X, Download, Share2, Check, SlidersHorizontal } from 'lucide-react';
import type { StageCaptureFn } from './HDArchitecturalStage';
import { exportCanvasAsImage } from '../../lib/exportUtils';

export type PortfolioFormat = 'ig_feed' | 'ig_story' | 'hd_16_9';

export interface PortfolioSwatchItem {
  wallLabel: string;
  hex: string;
  shadeName: string;
  brand?: string;
  shadeCode?: string;
  finishName?: string;
}

interface InstagramShareModalProps {
  open: boolean;
  onClose: () => void;
  roomName: string;
  categoryLabel: string;
  swatches: PortfolioSwatchItem[];
  captureStage: StageCaptureFn | null;
  fallbackCanvasGetter?: () => HTMLCanvasElement | null;
  onShareSuccess?: (message: string) => void;
}

interface FormatSpec {
  id: PortfolioFormat;
  label: string;
  shortLabel: string;
  dimsLabel: string;
  width: number;
  height: number;
}

const FORMAT_SPECS: FormatSpec[] = [
  {
    id: 'ig_feed',
    label: 'Instagram Feed',
    shortLabel: 'Feed 4:5',
    dimsLabel: '1080 × 1350',
    width: 1080,
    height: 1350,
  },
  {
    id: 'ig_story',
    label: 'Instagram Story',
    shortLabel: 'Story 9:16',
    dimsLabel: '1080 × 1920',
    width: 1080,
    height: 1920,
  },
  {
    id: 'hd_16_9',
    label: 'HD Portfolio',
    shortLabel: 'HD 16:9',
    dimsLabel: '1920 × 1080',
    width: 1920,
    height: 1080,
  },
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawTruncatedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number
) {
  if (ctx.measureText(text).width <= maxWidth) {
    ctx.fillText(text, x, y);
    return;
  }
  let truncated = text;
  while (truncated.length > 2 && ctx.measureText(`${truncated}…`).width > maxWidth) {
    truncated = truncated.slice(0, -1);
  }
  ctx.fillText(`${truncated}…`, x, y);
}

/** Zero-distortion cover draw fallback (for custom uploaded photo canvases) */
function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  src: HTMLCanvasElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  panX01: number
) {
  const sw = src.width || 1;
  const sh = src.height || 1;
  const srcAspect = sw / sh;
  const dstAspect = dw / dh;

  let sx = 0;
  let sy = 0;
  let sWidth = sw;
  let sHeight = sh;

  if (srcAspect > dstAspect) {
    sWidth = sh * dstAspect;
    sx = Math.max(0, Math.min(1, panX01)) * (sw - sWidth);
  } else if (srcAspect < dstAspect) {
    sHeight = sw / dstAspect;
    sy = 0.5 * (sh - sHeight);
  }

  ctx.drawImage(src, sx, sy, sWidth, sHeight, dx, dy, dw, dh);
}

function renderPortfolioCanvas(
  format: FormatSpec,
  roomName: string,
  categoryLabel: string,
  swatches: PortfolioSwatchItem[],
  captureStage: StageCaptureFn | null,
  fallbackCanvasGetter: (() => HTMLCanvasElement | null) | undefined,
  panX: number
): HTMLCanvasElement | null {
  const out = document.createElement('canvas');
  out.width = format.width;
  out.height = format.height;
  const ctx = out.getContext('2d');
  if (!ctx) return null;

  const W = format.width;
  const H = format.height;

  // Editorial warm ivory canvas background
  ctx.fillStyle = '#FAF8F5';
  ctx.fillRect(0, 0, W, H);

  const visibleSwatches = swatches.slice(0, 3);

  const drawHeroPhoto = (dx: number, dy: number, dw: number, dh: number) => {
    const captured = captureStage?.({ width: dw, height: dh, panX });
    if (captured) {
      ctx.drawImage(captured, dx, dy, dw, dh);
      return;
    }
    const fb = fallbackCanvasGetter?.();
    if (fb) {
      drawCoverImage(ctx, fb, dx, dy, dw, dh, panX);
    }
  };

  if (format.id === 'ig_feed') {
    // 1080 x 1350 (4:5 Instagram Feed)
    const photoH = 920;
    drawHeroPhoto(0, 0, W, photoH);

    // Subtle hairline gold architectural divider
    ctx.fillStyle = '#B8975A';
    ctx.fillRect(0, photoH, W, 3);

    const padX = 52;
    const headerY = photoH + 56;

    // Room Title & Category
    ctx.fillStyle = '#8B7344';
    ctx.font = '600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(categoryLabel.toUpperCase(), padX, headerY);

    ctx.fillStyle = '#1A365D';
    ctx.font = '700 32px Georgia, "Times New Roman", serif';
    drawTruncatedText(ctx, roomName, padX, headerY + 38, W - padX * 2 - 260);

    // Rainbow Paints Branding (Top Right of Footer)
    ctx.textAlign = 'right';
    ctx.fillStyle = '#1A365D';
    ctx.font = '700 24px Georgia, "Times New Roman", serif';
    ctx.fillText('RAINBOW PAINTS', W - padX, headerY + 12);

    ctx.fillStyle = '#6B7A90';
    ctx.font = '500 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('rainbowpaint.in', W - padX, headerY + 38);
    ctx.textAlign = 'left';

    // Swatch Cards Grid
    const cardsY = photoH + 132;
    const cardH = 242;
    const gap = 22;

    if (visibleSwatches.length === 0) {
      drawRoundedRect(ctx, padX, cardsY, W - padX * 2, 180, 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#E5DFD5';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#1A365D';
      ctx.font = '600 22px Georgia, serif';
      ctx.fillText('Original Architectural Neutral Canvas', padX + 34, cardsY + 80);
      ctx.fillStyle = '#6B7A90';
      ctx.font = '400 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(
        'Visualized in Rainbow Paints Studio · Select shades to customize walls',
        padX + 34,
        cardsY + 118
      );
    } else {
      const count = visibleSwatches.length;
      const cardW = (W - padX * 2 - gap * (count - 1)) / count;

      visibleSwatches.forEach((sw, idx) => {
        const cx = padX + idx * (cardW + gap);
        drawRoundedRect(ctx, cx, cardsY, cardW, cardH, 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = '#E5DFD5';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Colour chip top panel inside card
        const chipPad = 14;
        const chipH = 104;
        drawRoundedRect(ctx, cx + chipPad, cardsY + chipPad, cardW - chipPad * 2, chipH, 10);
        ctx.fillStyle = sw.hex;
        ctx.fill();
        ctx.strokeStyle = 'rgba(26, 54, 93, 0.12)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Text metadata
        const tx = cx + 18;
        const maxTW = cardW - 36;
        ctx.fillStyle = '#8B7344';
        ctx.font = '700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        drawTruncatedText(ctx, sw.wallLabel.toUpperCase(), tx, cardsY + chipH + 40, maxTW);

        ctx.fillStyle = '#1A365D';
        ctx.font = '700 21px Georgia, "Times New Roman", serif';
        drawTruncatedText(ctx, sw.shadeName, tx, cardsY + chipH + 72, maxTW);

        const metaParts = [
          sw.brand || '',
          sw.shadeCode || sw.hex.toUpperCase(),
        ].filter(Boolean);
        ctx.fillStyle = '#5B6B82';
        ctx.font = '600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        drawTruncatedText(ctx, metaParts.join(' · '), tx, cardsY + chipH + 99, maxTW);

        if (sw.finishName && sw.finishName !== 'Smooth Interior Matte') {
          ctx.fillStyle = '#8B7344';
          ctx.font = '500 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          drawTruncatedText(ctx, sw.finishName, tx, cardsY + chipH + 120, maxTW);
        }
      });
    }
  } else if (format.id === 'ig_story') {
    // 1080 x 1920 (9:16 Instagram Story)
    const topBarH = 178;
    const photoH = 1140;

    // Top Editorial Masthead
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8B7344';
    ctx.font = '700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('RAINBOW PAINTS  ·  COLOUR VISUALIZER', W / 2, 64);

    ctx.fillStyle = '#1A365D';
    ctx.font = '700 38px Georgia, "Times New Roman", serif';
    drawTruncatedText(ctx, roomName, W / 2, 118, W - 100);

    ctx.fillStyle = '#6B7A90';
    ctx.font = '500 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(categoryLabel, W / 2, 150);
    ctx.textAlign = 'left';

    // Gold hairline above & below hero photo
    ctx.fillStyle = '#B8975A';
    ctx.fillRect(0, topBarH - 3, W, 3);
    drawHeroPhoto(0, topBarH, W, photoH);
    ctx.fillStyle = '#B8975A';
    ctx.fillRect(0, topBarH + photoH, W, 3);

    // Bottom Swatch Showcase
    const padX = 56;
    const listTop = topBarH + photoH + 46;

    ctx.fillStyle = '#8B7344';
    ctx.font = '700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('SELECTED COLOUR PALETTE', padX, listTop);

    if (visibleSwatches.length === 0) {
      drawRoundedRect(ctx, padX, listTop + 28, W - padX * 2, 140, 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#E5DFD5';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#1A365D';
      ctx.font = '700 24px Georgia, serif';
      ctx.fillText('Original Architectural Neutral Canvas', padX + 32, listTop + 92);
      ctx.fillStyle = '#6B7A90';
      ctx.font = '400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Explore 10,000+ shades at rainbowpaint.in', padX + 32, listTop + 128);
    } else {
      const rowH = 128;
      const rowGap = 20;
      visibleSwatches.forEach((sw, idx) => {
        const ry = listTop + 26 + idx * (rowH + rowGap);
        drawRoundedRect(ctx, padX, ry, W - padX * 2, rowH, 18);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = '#E5DFD5';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Crisp square colour swatch
        drawRoundedRect(ctx, padX + 18, ry + 18, 92, 92, 12);
        ctx.fillStyle = sw.hex;
        ctx.fill();
        ctx.strokeStyle = 'rgba(26, 54, 93, 0.14)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const tx = padX + 132;
        const maxTW = W - padX * 2 - 156;
        ctx.fillStyle = '#8B7344';
        ctx.font = '700 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        drawTruncatedText(ctx, sw.wallLabel.toUpperCase(), tx, ry + 40, maxTW);

        ctx.fillStyle = '#1A365D';
        ctx.font = '700 26px Georgia, "Times New Roman", serif';
        drawTruncatedText(ctx, sw.shadeName, tx, ry + 75, maxTW);

        const codeLine = [
          sw.brand || '',
          sw.shadeCode || '',
          sw.hex.toUpperCase(),
          sw.finishName && sw.finishName !== 'Smooth Interior Matte' ? sw.finishName : '',
        ]
          .filter(Boolean)
          .join('  ·  ');
        ctx.fillStyle = '#5B6B82';
        ctx.font = '600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        drawTruncatedText(ctx, codeLine, tx, ry + 104, maxTW);
      });
    }

    // Story Bottom Brand Signature
    ctx.textAlign = 'center';
    ctx.fillStyle = '#1A365D';
    ctx.font = '700 22px Georgia, "Times New Roman", serif';
    ctx.fillText('RAINBOW PAINTS', W / 2, H - 62);
    ctx.fillStyle = '#6B7A90';
    ctx.font = '500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('Try this shade in your own room at rainbowpaint.in', W / 2, H - 32);
    ctx.textAlign = 'left';
  } else {
    // 1920 x 1080 (HD Widescreen Portfolio)
    const photoH = 856;
    drawHeroPhoto(0, 0, W, photoH);

    ctx.fillStyle = '#B8975A';
    ctx.fillRect(0, photoH, W, 3);

    const padX = 56;
    const footerCenterY = photoH + (H - photoH) / 2;

    // Left: Room Title
    ctx.fillStyle = '#8B7344';
    ctx.font = '700 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(categoryLabel.toUpperCase(), padX, photoH + 64);

    ctx.fillStyle = '#1A365D';
    ctx.font = '700 32px Georgia, "Times New Roman", serif';
    drawTruncatedText(ctx, roomName, padX, photoH + 106, 440);

    ctx.fillStyle = '#6B7A90';
    ctx.font = '500 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('Rainbow Paints Architectural Visualizer', padX, photoH + 144);

    // Center: Painted Swatches
    const swatchAreaX = 530;
    const swatchAreaW = 1040;
    if (visibleSwatches.length > 0) {
      const gap = 20;
      const cardW = Math.min(330, (swatchAreaW - gap * (visibleSwatches.length - 1)) / visibleSwatches.length);
      const cardH = 140;
      const cardY = footerCenterY - cardH / 2 + 2;

      visibleSwatches.forEach((sw, idx) => {
        const cx = swatchAreaX + idx * (cardW + gap);
        drawRoundedRect(ctx, cx, cardY, cardW, cardH, 14);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = '#E5DFD5';
        ctx.lineWidth = 2;
        ctx.stroke();

        drawRoundedRect(ctx, cx + 16, cardY + 20, 88, 100, 10);
        ctx.fillStyle = sw.hex;
        ctx.fill();
        ctx.strokeStyle = 'rgba(26, 54, 93, 0.14)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const tx = cx + 120;
        const maxTW = cardW - 136;
        ctx.fillStyle = '#8B7344';
        ctx.font = '700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        drawTruncatedText(ctx, sw.wallLabel.toUpperCase(), tx, cardY + 42, maxTW);

        ctx.fillStyle = '#1A365D';
        ctx.font = '700 20px Georgia, "Times New Roman", serif';
        drawTruncatedText(ctx, sw.shadeName, tx, cardY + 72, maxTW);

        const meta = [sw.brand || '', sw.shadeCode || sw.hex.toUpperCase()]
          .filter(Boolean)
          .join(' · ');
        ctx.fillStyle = '#5B6B82';
        ctx.font = '600 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        drawTruncatedText(ctx, meta, tx, cardY + 98, maxTW);

        if (sw.finishName && sw.finishName !== 'Smooth Interior Matte') {
          ctx.fillStyle = '#8B7344';
          ctx.font = '500 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          drawTruncatedText(ctx, sw.finishName, tx, cardY + 120, maxTW);
        }
      });
    }

    // Right: Rainbow Paints Brand Mark
    ctx.textAlign = 'right';
    ctx.fillStyle = '#1A365D';
    ctx.font = '700 28px Georgia, "Times New Roman", serif';
    ctx.fillText('RAINBOW PAINTS', W - padX, photoH + 106);
    ctx.fillStyle = '#6B7A90';
    ctx.font = '500 17px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('rainbowpaint.in', W - padX, photoH + 140);
    ctx.textAlign = 'left';
  }

  return out;
}

export default function InstagramShareModal({
  open,
  onClose,
  roomName,
  categoryLabel,
  swatches,
  captureStage,
  fallbackCanvasGetter,
  onShareSuccess,
}: InstagramShareModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<PortfolioFormat>('ig_feed');
  const [exportPanX, setExportPanX] = useState<number>(0.5);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [actionDone, setActionDone] = useState<'shared' | 'downloaded' | null>(null);
  const renderedCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeSpec =
    FORMAT_SPECS.find((f) => f.id === selectedFormat) || FORMAT_SPECS[0];

  const regeneratePreview = useCallback(() => {
    if (!open) return;
    const canvas = renderPortfolioCanvas(
      activeSpec,
      roomName,
      categoryLabel,
      swatches,
      captureStage,
      fallbackCanvasGetter,
      exportPanX
    );
    renderedCanvasRef.current = canvas;
    if (canvas) {
      setPreviewDataUrl(canvas.toDataURL('image/jpeg', 0.9));
    }
  }, [
    open,
    activeSpec,
    roomName,
    categoryLabel,
    swatches,
    captureStage,
    fallbackCanvasGetter,
    exportPanX,
  ]);

  useEffect(() => {
    if (!open) return;
    setActionDone(null);
    const raf = window.requestAnimationFrame(regeneratePreview);
    return () => window.cancelAnimationFrame(raf);
  }, [open, regeneratePreview]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const slug = roomName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const filename = `rainbowpaints-${slug}-${activeSpec.id}.png`;

  const handleDownload = async () => {
    const canvas =
      renderedCanvasRef.current ||
      renderPortfolioCanvas(
        activeSpec,
        roomName,
        categoryLabel,
        swatches,
        captureStage,
        fallbackCanvasGetter,
        exportPanX
      );
    if (!canvas) return;
    setIsExporting(true);
    try {
      await exportCanvasAsImage(canvas, filename);
      setActionDone('downloaded');
      onShareSuccess?.(`Saved ${activeSpec.dimsLabel} high-res portfolio PNG.`);
    } finally {
      setIsExporting(false);
    }
  };

  const handleNativeShare = async () => {
    const canvas =
      renderedCanvasRef.current ||
      renderPortfolioCanvas(
        activeSpec,
        roomName,
        categoryLabel,
        swatches,
        captureStage,
        fallbackCanvasGetter,
        exportPanX
      );
    if (!canvas) return;
    setIsExporting(true);

    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/png', 1.0)
      );
      if (!blob) throw new Error('Could not prepare image');

      const file = new File([blob], filename, { type: 'image/png' });
      const shadeSummary =
        swatches.length > 0
          ? swatches
              .slice(0, 3)
              .map((s) => `${s.shadeName}${s.shadeCode ? ` (${s.shadeCode})` : ''}`)
              .join(', ')
          : 'Neutral Architectural Palette';

      const shareText = `${roomName} painted with ${shadeSummary} on Rainbow Paints Studio — rainbowpaint.in`;

      if (
        typeof navigator !== 'undefined' &&
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: `${roomName} · Rainbow Paints`,
          text: shareText,
          files: [file],
        });
        setActionDone('shared');
        onShareSuccess?.('Shared portfolio card cleanly.');
      } else {
        // Desktop browsers without File Web Share -> download high-res PNG immediately
        await exportCanvasAsImage(canvas, filename);
        setActionDone('downloaded');
        onShareSuccess?.(
          `Downloaded ${activeSpec.dimsLabel} PNG — ready to post to Instagram or WhatsApp.`
        );
      }
    } catch (err: unknown) {
      if ((err as { name?: string })?.name !== 'AbortError') {
        await exportCanvasAsImage(canvas, filename);
        setActionDone('downloaded');
        onShareSuccess?.('Downloaded high-res PNG for sharing.');
      }
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-royale-accent rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl text-ivory"
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-royale-accent flex items-center justify-between gap-3 bg-royale-surface/60">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-gold">
              Portfolio Export &amp; Share
            </p>
            <h3 className="text-base sm:text-lg font-serif font-semibold text-ivory">
              Share Finished Look
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share preview"
            className="w-9 h-9 rounded-full bg-white border border-royale-accent text-ivory hover:bg-royale-surface flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {/* Format Selector Tabs */}
          <div className="grid grid-cols-3 gap-2">
            {FORMAT_SPECS.map((spec) => {
              const active = spec.id === selectedFormat;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => {
                    setSelectedFormat(spec.id);
                    setActionDone(null);
                  }}
                  className={`px-3 py-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    active
                      ? 'bg-ivory text-white border-ivory shadow-xs'
                      : 'bg-royale-surface/60 text-ivory border-royale-accent hover:border-gold/60'
                  }`}
                >
                  <p className="text-xs font-semibold leading-tight">{spec.shortLabel}</p>
                  <p
                    className={`text-[11px] mt-0.5 ${
                      active ? 'text-white/75' : 'text-ivory/60'
                    }`}
                  >
                    {spec.dimsLabel}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Live Portfolio Card Preview */}
          <div className="rounded-xl bg-royale-surface border border-royale-accent p-3 sm:p-4 flex items-center justify-center min-h-[260px]">
            {previewDataUrl ? (
              <img
                src={previewDataUrl}
                alt={`${roomName} ${activeSpec.label} portfolio card`}
                className="max-h-[420px] w-auto max-w-full rounded-lg shadow-lg border border-black/10 object-contain"
              />
            ) : (
              <div className="w-7 h-7 rounded-full border-2 border-ivory/20 border-t-gold animate-spin" />
            )}
          </div>

          {/* Framing Pan Adjustment for Portrait / Story Formats */}
          {selectedFormat !== 'hd_16_9' && (
            <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-royale-surface/60 border border-royale-accent">
              <SlidersHorizontal className="w-4 h-4 text-gold shrink-0" />
              <span className="text-xs font-medium text-ivory whitespace-nowrap">
                Frame Focus
              </span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={exportPanX}
                onChange={(e) => setExportPanX(parseFloat(e.target.value))}
                aria-label="Adjust horizontal framing for export"
                className="flex-1 h-1.5 accent-[#B8975A] cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-4 sm:px-6 py-4 border-t border-royale-accent bg-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <p className="text-xs text-ivory/65 hidden sm:block">
            Includes painted wall swatches, shade codes &amp; Rainbow Paints watermark.
          </p>
          <div className="grid grid-cols-2 sm:flex items-center gap-2">
            <button
              type="button"
              disabled={isExporting}
              onClick={handleDownload}
              className="min-h-[42px] px-4 rounded-xl border border-royale-accent bg-royale-surface hover:bg-royale-accent/50 text-ivory text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
            >
              {actionDone === 'downloaded' ? (
                <Check className="w-4 h-4 text-emerald-700" />
              ) : (
                <Download className="w-4 h-4 text-gold" />
              )}
              <span>Download PNG</span>
            </button>

            <button
              type="button"
              disabled={isExporting}
              onClick={handleNativeShare}
              className="min-h-[42px] px-5 rounded-xl bg-ivory hover:bg-[#122645] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors disabled:opacity-50"
            >
              {actionDone === 'shared' ? (
                <Check className="w-4 h-4 text-gold" />
              ) : (
                <Share2 className="w-4 h-4 text-gold" />
              )}
              <span>Share to Instagram / WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
