const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const PUBLIC_SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://healthyfoodawareness.com'
).replace(/\/$/, '');
const DISPLAY_SITE_DOMAIN = 'www.HealthyFoodAwareness.com';

export function getSiteOriginLabel(): string {
  if (typeof window === 'undefined') return DISPLAY_SITE_DOMAIN;
  const { hostname, origin } = window.location;
  // Format official domain in CamelCase with www. for clear readability on Status & Share cards
  if (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname.endsWith('.github.io') ||
    hostname.replace(/^www\./i, '').toLowerCase() === 'healthyfoodawareness.com' ||
    PUBLIC_SITE_URL.toLowerCase().includes('healthyfoodawareness.com')
  ) {
    return DISPLAY_SITE_DOMAIN;
  }
  return `${origin.replace(/^https?:\/\//i, '')}${BASE_PATH}`;
}

export function withBasePath(src: string): string {
  return BASE_PATH && src && src.startsWith('/') && !src.startsWith(`${BASE_PATH}/`)
    ? `${BASE_PATH}${src}`
    : src;
}

export function escapeHtml(raw: string): string {
  return (raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface RatingTierInfo {
  label: 'Excellent' | 'Moderate' | 'Poor';
  tierBgHex: string;
  pillBorderHex: string;
  pillBgHex: string;
  badgeClass: string;
  pillTintClass: string;
}

export function getRatingTierInfo(rawScore: number): RatingTierInfo {
  const score = Number.isFinite(rawScore) ? rawScore : 8.5;
  if (score < 6) {
    return {
      label: 'Poor',
      tierBgHex: '#dc2626',
      pillBorderHex: '#fecdd3',
      pillBgHex: '#fff1f2',
      badgeClass: 'bg-red-600 text-white',
      pillTintClass: 'bg-rose-50 border-rose-200 dark:bg-rose-950/60 dark:border-rose-800/80',
    };
  }
  if (score < 8) {
    return {
      label: 'Moderate',
      tierBgHex: '#d97706',
      pillBorderHex: '#fde68a',
      pillBgHex: '#fffbeb',
      badgeClass: 'bg-amber-600 text-white',
      pillTintClass: 'bg-amber-50 border-amber-200 dark:bg-amber-950/60 dark:border-amber-800/80',
    };
  }
  return {
    label: 'Excellent',
    tierBgHex: '#059669',
    pillBorderHex: '#a7f3d0',
    pillBgHex: '#ecfdf5',
    badgeClass: 'bg-emerald-600 text-white',
    pillTintClass: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/60 dark:border-emerald-800/80',
  };
}

/**
 * Copies both rich HTML and plain-text fallback so pasting into Gmail / Email / Docs
 * preserves formatted card layouts while plain-text targets still receive readable text.
 */
export async function copyHtmlTemplateAndText(html: string, plainText: string): Promise<boolean> {
  try {
    if (typeof ClipboardItem !== 'undefined' && typeof navigator.clipboard.write === 'function') {
      const htmlBlob = new Blob([html], { type: 'text/html' });
      const textBlob = new Blob([plainText], { type: 'text/plain' });
      await navigator.clipboard.write([
        new ClipboardItem({ 'text/html': htmlBlob, 'text/plain': textBlob }),
      ]);
      return true;
    }
    await navigator.clipboard.writeText(plainText);
    return true;
  } catch {
    try {
      await navigator.clipboard.writeText(plainText);
      return true;
    } catch {
      return false;
    }
  }
}

export function resolveAbsoluteAssetUrl(src: string, siteOrigin: string): string {
  const path = withBasePath(src || '/fruits/images/apple.webp');
  if (path.startsWith('http') || !siteOrigin) return path;
  return `${siteOrigin}${path}`;
}

/**
 * Resolves a thumbnail image URL for HTML clipboard templates:
 * - On live HTTPS domains, uses the public HTTPS asset URL.
 * - On localhost/local HTTP (where external email clients like Gmail cannot fetch localhost),
 *   embeds a compact 180x180 PNG data URI so pasted card thumbnails render immediately.
 */
export async function resolveTemplateImageSrc(src: string, siteOrigin: string): Promise<string> {
  const absUrl = resolveAbsoluteAssetUrl(src, siteOrigin);
  if (siteOrigin.startsWith('https://') && !/localhost|127\.0\.0\.1/i.test(siteOrigin)) {
    return absUrl;
  }
  if (typeof document === 'undefined') return absUrl;

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('load failed'));
      el.src = withBasePath(src || '/fruits/images/apple.webp');
    });

    const size = 180;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return absUrl;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    const scale = Math.min((size - 16) / img.width, (size - 16) / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
    return canvas.toDataURL('image/png');
  } catch {
    return absUrl;
  }
}

export function getShortDescription(
  raw: string,
  maxLen = 130,
  fallback = 'Whole food nutrition facts, health rating, and culinary tips on Healthy Awareness.'
): string {
  const clean = (raw || '').replace(/\s+/g, ' ').trim();
  if (!clean) return fallback;
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen).replace(/\s+\S*$/, '');
  return `${sliced}...`;
}

export function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
  align: CanvasTextAlign = 'left'
): number {
  ctx.textAlign = align;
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
        return currentY + lineHeight;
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
    currentY += lineHeight;
  }
  return currentY;
}

export function loadCanvasImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = withBasePath(src);
  });
}

export function drawCanvasStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  fill: string
) {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

export function downloadBlobFile(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
