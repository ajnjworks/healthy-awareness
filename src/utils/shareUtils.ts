const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function getSiteOriginLabel(): string {
  if (typeof window === 'undefined') return BASE_PATH || '';
  return `${window.location.origin}${BASE_PATH}`;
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
