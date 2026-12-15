'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Share2,
  Copy,
  Check,
  Download,
  Link as LinkIcon,
  Star,
  ExternalLink,
  Smartphone,
} from 'lucide-react';

import {
  getSiteOriginLabel,
  withBasePath,
  resolveAbsoluteAssetUrl,
} from '../../utils/shareUtils';

export interface ShareFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  imageSrc: string;
  healthRating: number;
  category?: string;
  tags?: string[];
  sharePath?: string;
  useStatusCard?: boolean;
}

function escapeHtml(raw: string): string {
  return (raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildShareTemplateHtml(opts: {
  title: string;
  shortDesc: string;
  imageUrl: string;
  score: number;
  category?: string;
  tags: string[];
  shareUrl: string;
  siteUrlLabel: string;
}): string {
  const isDanger = opts.score < 6;
  const isModerate = opts.score >= 6 && opts.score < 8;
  const tierLabel = isDanger ? 'Poor' : isModerate ? 'Moderate' : 'Excellent';
  const tierBg = isDanger ? '#dc2626' : isModerate ? '#d97706' : '#059669';
  const pillBorder = isDanger ? '#fecdd3' : isModerate ? '#fde68a' : '#a7f3d0';
  const pillBg = isDanger ? '#fff1f2' : isModerate ? '#fffbeb' : '#ecfdf5';

  const catHtml = opts.category
    ? `<span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#f1f5f9;border:1px solid #cbd5e1;color:#334155;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px;margin-right:6px;">${escapeHtml(opts.category)}</span>`
    : '';

  const tagsHtml = opts.tags.slice(0, 4).length
    ? `<div style="margin-top:12px;">${opts.tags
        .slice(0, 4)
        .map(
          (tag) =>
            `<span style="display:inline-block;padding:4px 10px;margin:3px;border-radius:999px;background-color:#f0fdf4;border:1px solid #bbf7d0;color:#166534;font-size:11px;font-weight:700;">${escapeHtml(tag)}</span>`
        )
        .join('')}</div>`
    : '';

  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:420px;border-collapse:separate;background-color:#ecfdf5;border:1px solid #a7f3d0;border-radius:20px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
  <tr>
    <td style="padding:16px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-bottom:12px;">
        <tr>
          <td style="text-align:left;vertical-align:middle;">
            <span style="font-size:15px;font-weight:800;color:#0f172a;">Healthy</span>
            <span style="font-size:13px;font-weight:700;color:#059669;margin-left:4px;">Awareness</span>
          </td>
          <td style="text-align:right;vertical-align:middle;">
            <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#ffffff;border:1px solid #a7f3d0;color:#047857;font-size:10px;font-weight:800;letter-spacing:0.6px;">FOOD FACT CARD</span>
          </td>
        </tr>
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:16px;">
        <tr>
          <td style="padding:18px;text-align:center;">
            <a href="${escapeHtml(opts.shareUrl)}" style="text-decoration:none;display:inline-block;">
              <img src="${escapeHtml(opts.imageUrl)}" alt="${escapeHtml(opts.title)}" width="136" height="136" style="display:block;margin:0 auto 12px;width:136px;height:136px;object-fit:contain;border-radius:14px;background-color:#f8fafc;border:1px solid #e2e8f0;padding:8px;" />
            </a>
            <div style="margin-bottom:10px;line-height:1.6;">
              ${catHtml}<span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:${pillBg};border:1px solid ${pillBorder};font-size:11px;font-weight:700;color:#334155;">Health Rating <span style="color:#eab308;">&#9733;</span> <strong style="color:#0f172a;">${opts.score.toFixed(1)}/10</strong> <span style="display:inline-block;padding:2px 8px;border-radius:999px;background-color:${tierBg};color:#ffffff;font-size:10px;font-weight:800;margin-left:4px;">${tierLabel}</span></span>
            </div>
            <h2 style="margin:0 0 8px;font-size:22px;font-weight:900;color:#0f172a;line-height:1.2;">${escapeHtml(opts.title)}</h2>
            <p style="margin:0;font-size:13px;line-height:1.55;color:#475569;">${escapeHtml(opts.shortDesc)}</p>
            ${tagsHtml}
          </td>
        </tr>
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-top:12px;background-color:#065f46;border-radius:14px;">
        <tr>
          <td style="padding:12px 16px;text-align:center;">
            <a href="${escapeHtml(opts.shareUrl)}" style="color:#ffffff;text-decoration:none;font-size:14px;font-weight:800;display:block;">${escapeHtml(opts.siteUrlLabel)}</a>
            <div style="color:#a7f3d0;font-size:11px;font-weight:600;margin-top:2px;">Discover ${escapeHtml(opts.title)} &amp; 1,000+ whole food nutrition guides &rarr;</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
}

function getShortDescription(raw: string, maxLen = 130): string {
  const clean = (raw || '').replace(/\s+/g, ' ').trim();
  if (!clean) return 'Whole food nutrition facts, health rating, and culinary tips on Healthy Awareness.';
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

function loadCanvasImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = withBasePath(src);
  });
}

async function buildThumbnailPngBlob(imageSrc: string): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;
  try {
    const img = await loadCanvasImage(imageSrc || '/fruits/images/apple.webp');
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 512, 512);
    const scale = Math.min(460 / img.width, 460 / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, (512 - dw) / 2, (512 - dh) / 2, dw, dh);
    return await new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/png'));
  } catch {
    return null;
  }
}

function drawCanvasStar(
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

async function buildStatusCardBlob(opts: {
  title: string;
  shortDesc: string;
  imageSrc: string;
  score: number;
  category?: string;
  tags: string[];
  siteUrlLabel: string;
}): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Soft vertical wellness gradient background (9:16 Status / Story)
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1920);
  bgGrad.addColorStop(0, '#ecfdf5');
  bgGrad.addColorStop(0.45, '#f8fafc');
  bgGrad.addColorStop(1, '#dcfce7');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1920);

  // Subtle decorative botanical circles
  ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
  ctx.beginPath();
  ctx.arc(980, 160, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(80, 1740, 280, 0, Math.PI * 2);
  ctx.fill();

  // Top Header: Brand Logo + Name
  const headerY = 92;
  try {
    const logoImg = await loadCanvasImage('/images/logo-icon.svg');
    ctx.drawImage(logoImg, 84, headerY, 108, 108);
  } catch {
    // Skip if SVG load fails
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#0f172a';
  ctx.font = '800 44px system-ui, -apple-system, sans-serif';
  ctx.fillText('Healthy', 212, headerY + 54);
  ctx.fillStyle = '#059669';
  ctx.font = '700 30px system-ui, -apple-system, sans-serif';
  ctx.fillText('Awareness', 212, headerY + 94);

  // Top-right badge pill
  ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
  const topPill = 'FOOD FACT CARD';
  const topPillW = ctx.measureText(topPill).width + 44;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(1080 - 84 - topPillW, headerY + 26, topPillW, 54, 27);
  ctx.fill();
  ctx.strokeStyle = '#a7f3d0';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#047857';
  ctx.textAlign = 'center';
  ctx.fillText(topPill, 1080 - 84 - topPillW / 2, headerY + 62);

  // Main White Showcase Card
  const cardX = 72;
  const cardY = 256;
  const cardW = 936;
  const cardH = 1400;

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.08)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 52);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 52);
  ctx.stroke();

  // Product Image Showcase Box
  const imgBoxSize = 540;
  const imgBoxX = (1080 - imgBoxSize) / 2;
  const imgBoxY = cardY + 64;
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(imgBoxX, imgBoxY, imgBoxSize, imgBoxSize, 40);
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();

  try {
    const prodImg = await loadCanvasImage(opts.imageSrc || '/fruits/images/apple.webp');
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(imgBoxX + 18, imgBoxY + 18, imgBoxSize - 36, imgBoxSize - 36, 30);
    ctx.clip();
    const scale = Math.min(
      (imgBoxSize - 56) / prodImg.width,
      (imgBoxSize - 56) / prodImg.height
    );
    const dw = prodImg.width * scale;
    const dh = prodImg.height * scale;
    ctx.drawImage(
      prodImg,
      imgBoxX + (imgBoxSize - dw) / 2,
      imgBoxY + (imgBoxSize - dh) / 2,
      dw,
      dh
    );
    ctx.restore();
  } catch {
    // Non-fatal fallback
  }

  // Category + Health Rating Badges row
  const isDanger = opts.score < 6;
  const isModerate = opts.score >= 6 && opts.score < 8;
  const tierLabel = isDanger ? 'Poor' : isModerate ? 'Moderate' : 'Excellent';
  const tierBg = isDanger ? '#dc2626' : isModerate ? '#d97706' : '#059669';
  const pillBorder = isDanger ? '#fecdd3' : isModerate ? '#fde68a' : '#a7f3d0';
  const pillBg = isDanger ? '#fff1f2' : isModerate ? '#fffbeb' : '#ecfdf5';

  const labelText = 'Health Rating';
  const scoreText = `${opts.score.toFixed(1)}/10`;

  const labelFont = '700 22px system-ui, -apple-system, sans-serif';
  const scoreFont = '800 24px system-ui, -apple-system, sans-serif';
  const tierFont = '800 21px system-ui, -apple-system, sans-serif';
  const catFont = '800 22px system-ui, -apple-system, sans-serif';

  ctx.font = labelFont;
  const labelW = ctx.measureText(labelText).width;
  ctx.font = scoreFont;
  const scoreW = ctx.measureText(scoreText).width;
  ctx.font = tierFont;
  const tierPillW = ctx.measureText(tierLabel).width + 28;

  const starDiameter = 26;
  const ratingW = 22 + labelW + 10 + starDiameter + 8 + scoreW + 14 + tierPillW + 10;

  const catLabel = (opts.category || 'WHOLE FOOD').toUpperCase();
  ctx.font = catFont;
  const catW = ctx.measureText(catLabel).width + 38;

  const pillH = 56;
  const drawCategoryPill = (x: number, y: number) => {
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.roundRect(x, y, catW, pillH, pillH / 2);
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.textAlign = 'center';
    ctx.font = catFont;
    ctx.fillText(catLabel, x + catW / 2, y + 36);
  };

  const drawHealthRatingPill = (x: number, y: number) => {
    ctx.fillStyle = pillBg;
    ctx.beginPath();
    ctx.roundRect(x, y, ratingW, pillH, pillH / 2);
    ctx.fill();
    ctx.strokeStyle = pillBorder;
    ctx.lineWidth = 2;
    ctx.stroke();

    let cx = x + 22;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#334155';
    ctx.font = labelFont;
    ctx.fillText(labelText, cx, y + 36);
    cx += labelW + 10;

    drawCanvasStar(ctx, cx + starDiameter / 2, y + pillH / 2 - 1, 13, 5.8, '#eab308');
    cx += starDiameter + 8;

    ctx.fillStyle = '#0f172a';
    ctx.font = scoreFont;
    ctx.fillText(scoreText, cx, y + 36);
    cx += scoreW + 14;

    ctx.fillStyle = tierBg;
    ctx.beginPath();
    ctx.roundRect(cx, y + 8, tierPillW, pillH - 16, (pillH - 16) / 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = tierFont;
    ctx.fillText(tierLabel, cx + tierPillW / 2, y + 35);
  };

  let rowY = imgBoxY + imgBoxSize + 52;
  const totalBadgeW = catW + 16 + ratingW;

  if (totalBadgeW > 840) {
    drawCategoryPill((1080 - catW) / 2, rowY);
    rowY += 66;
    drawHealthRatingPill((1080 - ratingW) / 2, rowY);
  } else {
    const badgeStartX = (1080 - totalBadgeW) / 2;
    drawCategoryPill(badgeStartX, rowY);
    drawHealthRatingPill(badgeStartX + catW + 16, rowY);
  }

  // Title
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 72px system-ui, -apple-system, sans-serif';
  const afterTitleY = wrapCanvasText(ctx, opts.title, 540, rowY + 144, 820, 82, 2, 'center');

  // Short Description (3-4 lines for Status Card readability)
  ctx.fillStyle = '#475569';
  ctx.font = '500 33px system-ui, -apple-system, sans-serif';
  const afterDescY = wrapCanvasText(
    ctx,
    opts.shortDesc,
    540,
    afterTitleY + 18,
    800,
    46,
    4,
    'center'
  );

  // 3–4 Highlight Tags (centered wrapped rows)
  const displayTags = opts.tags.slice(0, 4);
  if (displayTags.length > 0) {
    const tagFont = '700 28px system-ui, -apple-system, sans-serif';
    ctx.font = tagFont;
    const tagPadX = 36;
    const tagH = 60;
    const tagGap = 16;

    const measured = displayTags.map((t) => ({
      text: t,
      w: ctx.measureText(t).width + tagPadX * 2,
    }));

    // Build rows up to card inner width (820px)
    const rows: Array<typeof measured> = [];
    let currentRow: typeof measured = [];
    let currentW = 0;
    for (const item of measured) {
      const nextW = currentRow.length === 0 ? item.w : currentW + tagGap + item.w;
      if (nextW > 820 && currentRow.length > 0) {
        rows.push(currentRow);
        currentRow = [item];
        currentW = item.w;
      } else {
        currentRow.push(item);
        currentW = nextW;
      }
    }
    if (currentRow.length > 0) rows.push(currentRow);

    let tagY = Math.max(afterDescY + 26, cardY + cardH - 210);
    if (rows.length > 1) {
      tagY = Math.max(afterDescY + 20, cardY + cardH - 250);
    }

    for (const row of rows) {
      const rowWidth =
        row.reduce((acc, t) => acc + t.w, 0) + tagGap * Math.max(0, row.length - 1);
      let tx = (1080 - rowWidth) / 2;
      for (const tag of row) {
        ctx.fillStyle = '#f0fdf4';
        ctx.beginPath();
        ctx.roundRect(tx, tagY, tag.w, tagH, 30);
        ctx.fill();
        ctx.strokeStyle = '#bbf7d0';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#166534';
        ctx.font = tagFont;
        ctx.textAlign = 'center';
        ctx.fillText(tag.text, tx + tag.w / 2, tagY + 40);
        tx += tag.w + tagGap;
      }
      tagY += tagH + 16;
    }
  }

  // Bottom Promotional Website Bar
  const footerY = 1716;
  const footerH = 128;
  ctx.fillStyle = '#065f46';
  ctx.beginPath();
  ctx.roundRect(72, footerY, 936, footerH, 36);
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 34px system-ui, -apple-system, sans-serif';
  ctx.fillText(opts.siteUrlLabel, 540, footerY + 58, 860);

  ctx.fillStyle = '#a7f3d0';
  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(`Discover ${opts.title} & 1,000+ whole food nutrition guides`, 540, footerY + 98, 860);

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
  tags = [],
  sharePath,
  useStatusCard = false,
}) => {
  const [copiedMode, setCopiedMode] = useState<'template' | 'link' | null>(null);
  const [supportsMobileShare, setSupportsMobileShare] = useState(false);
  const [supportsFileShare, setSupportsFileShare] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [siteOrigin, setSiteOrigin] = useState('');
  const [siteUrlLabel, setSiteUrlLabel] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [statusPreviewUrl, setStatusPreviewUrl] = useState<string | null>(null);
  const [isRenderingPreview, setIsRenderingPreview] = useState(false);
  const statusBlobRef = useRef<Blob | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const numericScore = Number.isFinite(healthRating) ? healthRating : 8.5;
  const isDanger = numericScore < 6;
  const isModerate = numericScore >= 6 && numericScore < 8;
  const tierLabel = isDanger ? 'Poor' : isModerate ? 'Moderate' : 'Excellent';
  const shortDescription = getShortDescription(description, 210);
  const displayTags = tags.filter(Boolean).slice(0, 4);
  const tagsKey = displayTags.join('|');

  const shareTextSummary = `${title} — Health Rating: ${numericScore.toFixed(1)}/10 (${tierLabel})\n\n${shortDescription}`;

  useEffect(() => {
    if (!isOpen) return;
    const resolvedUrl = sharePath
      ? `${window.location.origin}${withBasePath(sharePath)}`
      : window.location.href;
    setShareUrl(resolvedUrl);
    setSiteOrigin(window.location.origin);
    setSiteUrlLabel(getSiteOriginLabel());

    const hasShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
    const isTouchDevice =
      ('ontouchstart' in window || navigator.maxTouchPoints > 0) && window.innerWidth < 1024;
    setSupportsMobileShare(hasShare && isTouchDevice);

    let canFiles = false;
    if (hasShare && typeof navigator.canShare === 'function') {
      try {
        canFiles = navigator.canShare({
          files: [new File([''], 'status-card.png', { type: 'image/png' })],
        });
      } catch {
        canFiles = false;
      }
    }
    setSupportsFileShare(canFiles);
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
  }, [isOpen, onClose, sharePath]);

  useEffect(() => {
    if (!isOpen || !useStatusCard) {
      statusBlobRef.current = null;
      setStatusPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
      return;
    }

    let cancelled = false;
    let objectUrl: string | null = null;
    setIsRenderingPreview(true);

    buildStatusCardBlob({
      title,
      shortDesc: shortDescription,
      imageSrc,
      score: numericScore,
      category,
      tags: displayTags,
      siteUrlLabel,
    })
      .then((blob) => {
        if (cancelled || !blob) return;
        statusBlobRef.current = blob;
        objectUrl = URL.createObjectURL(blob);
        setStatusPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return objectUrl;
        });
      })
      .finally(() => {
        if (!cancelled) setIsRenderingPreview(false);
      });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, useStatusCard, title, shortDescription, imageSrc, numericScore, category, tagsKey, siteUrlLabel]);

  if (!isOpen) return null;

  const tagsLine = displayTags.length > 0 ? `\nHighlights: ${displayTags.join(' • ')}` : '';
  const fullShareText = `${shareTextSummary}${tagsLine}\n\n${shareUrl}`;
  const fullEmailBody = `${title} — Health Rating: ${numericScore.toFixed(1)}/10 (${tierLabel})\r\n\r\n${shortDescription}${displayTags.length > 0 ? `\r\nHighlights: ${displayTags.join(' • ')}` : ''}\r\n\r\n${shareUrl}`;

  const absoluteImageUrl = resolveAbsoluteAssetUrl(imageSrc, siteOrigin);

  const getStatusCardBlob = () => {
    if (statusBlobRef.current) {
      return Promise.resolve(statusBlobRef.current);
    }
    return buildStatusCardBlob({
      title,
      shortDesc: shortDescription,
      imageSrc,
      score: numericScore,
      category,
      tags: displayTags,
      siteUrlLabel,
    });
  };

  const handleCopyTemplate = async () => {
    const htmlTemplate = buildShareTemplateHtml({
      title,
      shortDesc: shortDescription,
      imageUrl: absoluteImageUrl,
      score: numericScore,
      category,
      tags: displayTags,
      shareUrl,
      siteUrlLabel,
    });

    try {
      if (typeof ClipboardItem !== 'undefined' && typeof navigator.clipboard.write === 'function') {
        const htmlBlob = new Blob([htmlTemplate], { type: 'text/html' });
        const textBlob = new Blob([fullShareText], { type: 'text/plain' });
        await navigator.clipboard.write([
          new ClipboardItem({ 'text/html': htmlBlob, 'text/plain': textBlob }),
        ]);
      } else {
        await navigator.clipboard.writeText(fullShareText);
      }
      setCopiedMode('template');
      setTimeout(() => setCopiedMode(null), 2600);
    } catch {
      try {
        await navigator.clipboard.writeText(fullShareText);
        setCopiedMode('template');
        setTimeout(() => setCopiedMode(null), 2600);
      } catch {
        // Clipboard blocked
      }
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedMode('link');
      setTimeout(() => setCopiedMode(null), 2200);
    } catch {
      // Clipboard fallback omitted if blocked
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return;

    const shareTitle = `${title} (${numericScore.toFixed(1)}/10 Health Rating)`;

    try {
      const safeSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

      if (useStatusCard) {
        const blob = await getStatusCardBlob();
        if (blob && typeof navigator.canShare === 'function') {
          const file = new File([blob], `${safeSlug || 'food'}-status-card.png`, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: shareTitle,
              text: fullShareText,
              url: shareUrl,
              files: [file],
            });
            return;
          }
        }
      } else {
        // Attach the food thumbnail PNG on mobile/touch Web Share sheets that support image+link sharing,
        // while keeping desktop share sheets focused on URL+text so browser Gmail/link targets remain visible.
        const isTouchDevice =
          typeof window !== 'undefined' &&
          ('ontouchstart' in window || navigator.maxTouchPoints > 0) &&
          window.innerWidth < 1024;
        if (isTouchDevice && typeof navigator.canShare === 'function') {
          const thumbBlob = await buildThumbnailPngBlob(imageSrc);
          if (thumbBlob) {
            const thumbFile = new File([thumbBlob], `${safeSlug || 'food'}-thumbnail.png`, {
              type: 'image/png',
            });
            if (navigator.canShare({ files: [thumbFile] })) {
              await navigator.share({
                title: shareTitle,
                text: fullShareText,
                url: shareUrl,
                files: [thumbFile],
              });
              return;
            }
          }
        }
      }

      await navigator.share({
        title: shareTitle,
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
      const blob = await getStatusCardBlob();
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      a.href = url;
      a.download = `${safeSlug || 'food'}-status-card.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } finally {
      setIsDownloading(false);
    }
  };

  const tierBadgeClass = isDanger
    ? 'bg-red-600 text-white'
    : isModerate
    ? 'bg-amber-600 text-white'
    : 'bg-emerald-600 text-white';

  const ratingPillTintClass = isDanger
    ? 'bg-rose-50 border-rose-200 dark:bg-rose-950/60 dark:border-rose-800/80'
    : isModerate
    ? 'bg-amber-50 border-amber-200 dark:bg-amber-950/60 dark:border-amber-800/80'
    : 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/60 dark:border-emerald-800/80';

  const emailSubject = `${title} (${numericScore.toFixed(1)}/10 Health Rating) — Healthy Awareness`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`*${title}* (Health Rating: ${numericScore.toFixed(1)}/10)\n${shortDescription}\n${shareUrl}`)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(fullEmailBody)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title} — Health Rating: ${numericScore.toFixed(1)}/10\n${shortDescription}`)}&url=${encodeURIComponent(shareUrl)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-food-modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden focus:outline-hidden my-auto"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              {useStatusCard ? (
                <Smartphone className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Share2 className="w-4 h-4" aria-hidden="true" />
              )}
            </div>
            <h2 id="share-food-modal-title" className="text-base font-extrabold text-slate-900 dark:text-white">
              {useStatusCard ? 'WhatsApp / Instagram Status Card' : 'Share Food Details'}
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

        <div className="p-5 space-y-4">
          {useStatusCard ? (
            /* Exact 9:16 Rendered PNG Status Card Preview + Clean Actions */
            <>
              <div className="flex items-center justify-center bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-3 border border-slate-200/70 dark:border-slate-800">
                {statusPreviewUrl ? (
                  <img
                    src={statusPreviewUrl}
                    alt={`${title} 9:16 Status Card preview`}
                    className="h-auto max-h-[60vh] w-auto max-w-full aspect-[9/16] rounded-xl shadow-md border border-slate-200/80 dark:border-slate-700/80 object-contain"
                  />
                ) : (
                  <div className="w-full max-w-[260px] aspect-[9/16] rounded-xl bg-emerald-50/70 dark:bg-slate-800 animate-pulse flex items-center justify-center text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    {isRenderingPreview ? 'Generating preview...' : 'Preparing Status Card...'}
                  </div>
                )}
              </div>

              <div className={`grid gap-2.5 ${supportsFileShare ? 'grid-cols-2' : 'grid-cols-1'}`}>
                <button
                  type="button"
                  onClick={handleDownloadCard}
                  disabled={isDownloading || isRenderingPreview}
                  aria-label="Download Mobile Status Card"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{isDownloading ? 'Saving...' : 'Mobile Status Card'}</span>
                </button>

                {supportsFileShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    disabled={isRenderingPreview}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>Share</span>
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Rich HTML Share Card Template Preview (separate editable elements, not a flat image) */}
              <div className="rounded-2xl bg-gradient-to-b from-emerald-50 via-slate-50 to-emerald-100/70 dark:from-slate-800 dark:via-slate-900 dark:to-emerald-950/40 border border-emerald-200/80 dark:border-slate-700 p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">Healthy</span>
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">Awareness</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 text-[9px] font-extrabold tracking-wider text-emerald-700 dark:text-emerald-300">
                    FOOD FACT CARD
                  </span>
                </div>

                <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 p-3 text-center space-y-2 shadow-2xs">
                  <div className="w-20 h-20 mx-auto rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 p-1.5 flex items-center justify-center">
                    <img
                      src={withBasePath(imageSrc)}
                      alt={title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = withBasePath('/fruits/images/apple.webp');
                      }}
                      className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {category && (
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        {category}
                      </span>
                    )}
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold text-slate-700 dark:text-slate-200 ${ratingPillTintClass}`}>
                      <span>Health Rating</span>
                      <Star className="w-2.5 h-2.5 text-yellow-500 fill-yellow-500" aria-hidden="true" />
                      <strong className="text-slate-900 dark:text-white">{numericScore.toFixed(1)}/10</strong>
                      <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold leading-none ${tierBadgeClass}`}>
                        {tierLabel}
                      </span>
                    </span>
                  </div>

                  <h3 className="text-base font-black text-slate-900 dark:text-white leading-tight">
                    {title}
                  </h3>

                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {shortDescription}
                  </p>

                  {displayTags.length > 0 && (
                    <div className="flex flex-wrap items-center justify-center gap-1 pt-0.5">
                      {displayTags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/70 text-[10px] font-bold text-emerald-800 dark:text-emerald-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-xl bg-emerald-800 dark:bg-emerald-900 px-3 py-2 text-center">
                  <div className="text-xs font-extrabold text-white">{siteUrlLabel}</div>
                  <div className="text-[10px] font-medium text-emerald-200 truncate">
                    Discover {title} &amp; 1,000+ whole food nutrition guides &rarr;
                  </div>
                </div>
              </div>

              {/* Primary Action Row */}
              <div className="space-y-1.5">
                <div className={`grid gap-2 ${supportsMobileShare ? 'grid-cols-3' : 'grid-cols-2'}`}>
                  <button
                    type="button"
                    onClick={handleCopyTemplate}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors cursor-pointer"
                  >
                    {copiedMode === 'template' ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Template Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Card Template</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold transition-colors cursor-pointer"
                  >
                    {copiedMode === 'link' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <LinkIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  {supportsMobileShare && (
                    <button
                      type="button"
                      onClick={handleNativeShare}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Share</span>
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
                  Paste (<kbd className="font-bold">Ctrl+V</kbd>) the copied template in Gmail or Email for the full card with thumbnail &amp; link.
                </p>
              </div>

              {/* Direct Social Share */}
              <div className="space-y-2 pt-0.5">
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
                    href={gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      void handleCopyTemplate();
                    }}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/70 text-xs font-bold transition-colors"
                  >
                    <span>Gmail</span>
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
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
