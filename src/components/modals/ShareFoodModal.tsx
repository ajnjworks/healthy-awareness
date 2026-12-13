'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Share2,
  Copy,
  Check,
  Download,
  Mail,
  Link as LinkIcon,
  Star,
  ExternalLink,
} from 'lucide-react';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const withBasePath = (src: string) =>
  BASE_PATH && src && src.startsWith('/') && !src.startsWith(`${BASE_PATH}/`)
    ? `${BASE_PATH}${src}`
    : src;

export interface ShareFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  imageSrc: string;
  healthRating: number;
  category?: string;
}

function getShortDescription(raw: string, maxLen = 140): string {
  const clean = (raw || '').replace(/\s+/g, ' ').trim();
  if (!clean) return 'Whole food nutrition facts, health rating, and preparation tips on Healthy Awareness.';
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen).replace(/\s+\S*$/, '');
  return `${sliced}...`;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
) {
  const words = text.split(/\s+/);
  let line = '';
  let currentY = y;
  let linesRendered = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const { width } = ctx.measureText(testLine);
    if (width > maxWidth && line) {
      linesRendered += 1;
      if (linesRendered >= maxLines) {
        ctx.fillText(`${line}...`, x, currentY);
        return;
      }
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line && linesRendered < maxLines) {
    ctx.fillText(line, x, currentY);
  }
}

async function buildShareCardBlob(opts: {
  title: string;
  shortDesc: string;
  imageSrc: string;
  score: number;
}): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 880;
  canvas.height = 420;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Card background
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Inner white container
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(24, 24, canvas.width - 48, canvas.height - 48, 28);
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Small product image box on the left
  const imgBoxX = 56;
  const imgBoxY = 76;
  const imgBoxSize = 220;
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.roundRect(imgBoxX, imgBoxY, imgBoxSize, imgBoxSize, 22);
  ctx.fill();

  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Image load failed'));
      img.src = withBasePath(opts.imageSrc || '/fruits/images/apple.webp');
    });
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(imgBoxX + 10, imgBoxY + 10, imgBoxSize - 20, imgBoxSize - 20, 16);
    ctx.clip();
    const scale = Math.min(
      (imgBoxSize - 24) / img.width,
      (imgBoxSize - 24) / img.height
    );
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    ctx.drawImage(
      img,
      imgBoxX + (imgBoxSize - drawW) / 2,
      imgBoxY + (imgBoxSize - drawH) / 2,
      drawW,
      drawH
    );
    ctx.restore();
  } catch {
    // Keep clean placeholder tile if image fails to load onto canvas
  }

  // Right text column
  const textX = 310;
  const maxTextW = 505;

  // Brand tag
  ctx.fillStyle = '#059669';
  ctx.font = 'bold 16px system-ui, -apple-system, sans-serif';
  ctx.fillText('HEALTHY AWARENESS', textX, 82);

  // Food Title
  ctx.fillStyle = '#0f172a';
  ctx.font = '800 36px system-ui, -apple-system, sans-serif';
  wrapCanvasText(ctx, opts.title, textX, 130, maxTextW, 42, 2);

  // Health Rating Pill
  const isDanger = opts.score < 6;
  const isModerate = opts.score >= 6 && opts.score < 8;
  const pillBg = isDanger ? '#ffe4e6' : isModerate ? '#fef3c7' : '#d1fae5';
  const pillFg = isDanger ? '#be123c' : isModerate ? '#b45309' : '#047857';
  const ratingLabel = `★ ${opts.score.toFixed(1)} / 10 Health Rating`;

  ctx.font = 'bold 18px system-ui, -apple-system, sans-serif';
  const pillWidth = ctx.measureText(ratingLabel).width + 32;
  ctx.fillStyle = pillBg;
  ctx.beginPath();
  ctx.roundRect(textX, 198, pillWidth, 38, 19);
  ctx.fill();
  ctx.fillStyle = pillFg;
  ctx.fillText(ratingLabel, textX + 16, 223);

  // Short Description
  ctx.fillStyle = '#475569';
  ctx.font = '500 20px system-ui, -apple-system, sans-serif';
  wrapCanvasText(ctx, opts.shortDesc, textX, 276, maxTextW, 29, 3);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export const ShareFoodModal: React.FC<ShareFoodModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  imageSrc,
  healthRating,
  category,
}) => {
  const [copiedMode, setCopiedMode] = useState<'summary' | 'link' | null>(null);
  const [supportsNativeShare, setSupportsNativeShare] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const numericScore = Number.isFinite(healthRating) ? healthRating : 8.5;
  const isDanger = numericScore < 6;
  const isModerate = numericScore >= 6 && numericScore < 8;
  const shortDescription = getShortDescription(description, 145);

  const shareTextSummary = `${title} — Health Rating: ${numericScore.toFixed(1)}/10\n${shortDescription}`;

  useEffect(() => {
    if (!isOpen) return;
    setShareUrl(window.location.href);
    setSupportsNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
    setCopiedMode(null);

    const previousFocus = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(() => dialogRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const fullShareClipboardText = `${shareTextSummary}\n${shareUrl}`;

  const handleCopy = async (mode: 'summary' | 'link') => {
    const content = mode === 'summary' ? fullShareClipboardText : shareUrl;
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMode(mode);
      setTimeout(() => setCopiedMode(null), 2200);
    } catch {
      // Clipboard fallback omitted if blocked
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return;

    try {
      const blob = await buildShareCardBlob({
        title,
        shortDesc: shortDescription,
        imageSrc,
        score: numericScore,
      });

      if (blob && typeof navigator.canShare === 'function') {
        const safeSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const file = new File([blob], `${safeSlug || 'food'}-health-rating.png`, { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `${title} (${numericScore.toFixed(1)}/10 Health Rating)`,
            text: shareTextSummary,
            url: shareUrl,
            files: [file],
          });
          return;
        }
      }

      await navigator.share({
        title: `${title} (${numericScore.toFixed(1)}/10 Health Rating)`,
        text: shareTextSummary,
        url: shareUrl,
      });
    } catch {
      // User cancelled native share sheet
    }
  };

  const handleDownloadCard = async () => {
    setIsDownloading(true);
    try {
      const blob = await buildShareCardBlob({
        title,
        shortDesc: shortDescription,
        imageSrc,
        score: numericScore,
      });
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      a.href = url;
      a.download = `${safeSlug || 'food'}-share-card.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } finally {
      setIsDownloading(false);
    }
  };

  const ratingBadgeClass = isDanger
    ? 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800/80'
    : isModerate
    ? 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800/80'
    : 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800/80';

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`*${title}* (Health Rating: ${numericScore.toFixed(1)}/10)\n${shortDescription}\n${shareUrl}`)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title} — Health Rating: ${numericScore.toFixed(1)}/10\n${shortDescription}`)}&url=${encodeURIComponent(shareUrl)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const emailHref = `mailto:?subject=${encodeURIComponent(`${title} — Health Rating: ${numericScore.toFixed(1)}/10`)}&body=${encodeURIComponent(fullShareClipboardText)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-food-modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden focus:outline-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Share2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <h2 id="share-food-modal-title" className="text-base font-extrabold text-slate-900 dark:text-white">
              Share Food Details
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Rich Share Preview Card (Small Image + Title + Short Description + Health Rating) */}
        <div className="p-5 space-y-5">
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80">
            <div className="w-20 h-20 rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700 p-1 shrink-0 flex items-center justify-center">
              <img
                src={withBasePath(imageSrc)}
                alt={title}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = withBasePath('/fruits/images/apple.webp');
                }}
                className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                  {title}
                </h3>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-extrabold shrink-0 ${ratingBadgeClass}`}
                >
                  <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                  <span>{numericScore.toFixed(1)} Health Rating</span>
                </span>
              </div>
              {category && (
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {category}
                </div>
              )}
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                {shortDescription}
              </p>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {supportsNativeShare && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="sm:col-span-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>Share Now</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleCopy('summary')}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {copiedMode === 'summary' ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Summary Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Summary &amp; Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy('link')}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              {copiedMode === 'link' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Link Copied!</span>
                </>
              ) : (
                <>
                  <LinkIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Page Link</span>
                </>
              )}
            </button>
          </div>

          {/* Social Share & Card Image Download */}
          <div className="space-y-2 pt-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Share Directly To
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70 text-xs font-bold transition-colors"
              >
                <span>WhatsApp</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={xHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold transition-colors"
              >
                <span>X</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/50 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-sky-700 dark:text-sky-300 border border-sky-200/80 dark:border-sky-800/70 text-xs font-bold transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={emailHref}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/70 text-xs font-bold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>

            <button
              type="button"
              onClick={handleDownloadCard}
              disabled={isDownloading}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors cursor-pointer disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isDownloading ? 'Generating Share Card...' : 'Download Summary Card (PNG)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
