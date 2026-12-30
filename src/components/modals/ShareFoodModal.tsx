'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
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
import { getLocaleFromPathname, type SupportedLocale } from '@/i18n/config';

import {
  getSiteOriginLabel,
  withBasePath,
  resolveAbsoluteAssetUrl,
  resolveTemplateImageSrc,
  getShortDescription,
  wrapCanvasText,
  loadCanvasImage,
  drawCanvasStar,
  downloadBlobFile,
} from '../../utils/shareUtils';
import { trackAnalyticsEvent } from '../../utils/analytics';

export interface ShareFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  imageSrc: string;
  healthRating?: number;
  category?: string;
  tags?: string[];
  sharePath?: string;
  useStatusCard?: boolean;
  modalTitle?: string;
  cardLabel?: string;
  footerPrefix?: string;
  footerSubtext?: string;
  downloadLabel?: string;
  locale?: SupportedLocale;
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
  score?: number;
  category?: string;
  tags: string[];
  shareUrl: string;
  siteUrlLabel: string;
  cardLabel?: string;
  isEs?: boolean;
  isHi?: boolean;
  isTa?: boolean;
}): string {
  const hasScore = typeof opts.score === 'number' && Number.isFinite(opts.score);
  const safeScore = hasScore ? opts.score! : 8.5;
  const isDanger = safeScore < 6;
  const isModerate = safeScore >= 6 && safeScore < 8;
  const tierLabel = isDanger
    ? opts.isTa ? 'குறைவு' : opts.isHi ? 'निम्न' : opts.isEs ? 'Bajo' : 'Poor'
    : isModerate
    ? opts.isTa ? 'நடுத்தரம்' : opts.isHi ? 'मध्यम' : opts.isEs ? 'Moderado' : 'Moderate'
    : opts.isTa ? 'மிகச்சிறந்தது' : opts.isHi ? 'उत्कृष्ट' : opts.isEs ? 'Excelente' : 'Excellent';
  const tierBg = isDanger ? '#dc2626' : isModerate ? '#d97706' : '#059669';
  const pillBorder = isDanger ? '#fecdd3' : isModerate ? '#fde68a' : '#a7f3d0';
  const pillBg = isDanger ? '#fff1f2' : isModerate ? '#fffbeb' : '#ecfdf5';

  const catHtml = opts.category
    ? `<span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#f1f5f9;border:1px solid #cbd5e1;color:#334155;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.5px;margin-right:6px;">${escapeHtml(opts.category)}</span>`
    : '';

  const ratingLabel = opts.isTa ? 'ஆரோக்கிய மதிப்பீடு' : opts.isHi ? 'स्वास्थ्य स्कोर' : opts.isEs ? 'Puntuación' : 'Health Rating';
  const scoreHtml = hasScore
    ? `<span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:${pillBg};border:1px solid ${pillBorder};font-size:11px;font-weight:700;color:#334155;">${ratingLabel} <span style="color:#eab308;">&#9733;</span> <strong style="color:#0f172a;">${safeScore.toFixed(1)}/10</strong> <span style="display:inline-block;padding:2px 8px;border-radius:999px;background-color:${tierBg};color:#ffffff;font-size:10px;font-weight:800;margin-left:4px;">${tierLabel}</span></span>`
    : '';

  const imgStyle = hasScore
    ? 'display:block;margin:0 auto 12px;width:136px;height:136px;object-fit:contain;border-radius:14px;background-color:#f8fafc;border:1px solid #e2e8f0;padding:8px;'
    : 'display:block;margin:0 auto 12px;width:240px;height:140px;object-fit:cover;border-radius:14px;border:1px solid #e2e8f0;';

  const tagsHtml = opts.tags.slice(0, 4).length
    ? `<div style="margin-top:12px;">${opts.tags
        .slice(0, 4)
        .map(
          (tag) =>
            `<span style="display:inline-block;padding:4px 10px;margin:3px;border-radius:999px;background-color:#f0fdf4;border:1px solid #bbf7d0;color:#166534;font-size:11px;font-weight:700;">${escapeHtml(tag)}</span>`
        )
        .join('')}</div>`
    : '';

  const defaultCardLabel = hasScore
    ? opts.isTa ? 'ஊட்டச்சத்து தகவல் அட்டை' : opts.isHi ? 'पोषण तथ्य कार्ड' : opts.isEs ? 'FICHA NUTRICIONAL' : 'FOOD FACT CARD'
    : opts.isTa ? 'ஆரோக்கிய வழிகாட்டி' : opts.isHi ? 'स्वास्थ्य मार्गदर्शिका' : opts.isEs ? 'GUÍA DE SALUD' : 'HEALTH GUIDE';
  const footerLine = hasScore
    ? opts.isTa
      ? `${escapeHtml(opts.title)} மற்றும் முழு உணவு ஊட்டச்சத்து வழிகாட்டிகளைக் காண்க &rarr;`
      : opts.isHi
      ? `${escapeHtml(opts.title)} और संपूर्ण आहार पोषण मार्गदर्शिकाएँ देखें &rarr;`
      : opts.isEs
      ? `Descubre ${escapeHtml(opts.title)} y guías de nutrición natural &rarr;`
      : `Discover ${escapeHtml(opts.title)} &amp; whole food nutrition guides &rarr;`
    : opts.isTa
    ? `Healthy Awareness தளத்தில் ${escapeHtml(opts.title)} மேலும் படிக்க... &rarr;`
    : opts.isHi
    ? `Healthy Awareness पर ${escapeHtml(opts.title)} आगे पढ़ें... &rarr;`
    : opts.isEs
    ? `Leer más... ${escapeHtml(opts.title)} en Healthy Awareness &rarr;`
    : `Read more... ${escapeHtml(opts.title)} on Healthy Awareness &rarr;`;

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
            <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#ffffff;border:1px solid #a7f3d0;color:#047857;font-size:10px;font-weight:800;letter-spacing:0.6px;">${escapeHtml(opts.cardLabel || defaultCardLabel)}</span>
          </td>
        </tr>
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:16px;">
        <tr>
          <td style="padding:18px;text-align:center;">
            <a href="${escapeHtml(opts.shareUrl)}" style="text-decoration:none;display:inline-block;">
              <img src="${escapeHtml(opts.imageUrl)}" alt="${escapeHtml(opts.title)}" style="${imgStyle}" />
            </a>
            <div style="margin-bottom:10px;line-height:1.6;">
              ${catHtml}${scoreHtml}
            </div>
            <h2 style="margin:0 0 8px;font-size:20px;font-weight:900;color:#0f172a;line-height:1.25;">${escapeHtml(opts.title)}</h2>
            <p style="margin:0;font-size:13px;line-height:1.55;color:#475569;">${escapeHtml(opts.shortDesc)}</p>
            ${tagsHtml}
          </td>
        </tr>
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-top:12px;background-color:#065f46;border-radius:14px;">
        <tr>
          <td style="padding:12px 16px;text-align:center;">
            <a href="${escapeHtml(opts.shareUrl)}" style="color:#ffffff;text-decoration:none;font-size:14px;font-weight:800;display:block;">${escapeHtml(opts.siteUrlLabel)}</a>
            <div style="color:#a7f3d0;font-size:11px;font-weight:600;margin-top:2px;">${footerLine}</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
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

async function buildStatusCardBlob(opts: {
  title: string;
  shortDesc: string;
  imageSrc: string;
  score?: number;
  category?: string;
  tags: string[];
  siteUrlLabel: string;
  cardLabel?: string;
  footerPrefix?: string;
  footerSubtext?: string;
  isEs?: boolean;
  isHi?: boolean;
  isTa?: boolean;
}): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;

  const upperLabel = (opts.cardLabel || '').toUpperCase();
  const rawLabel = opts.cardLabel || '';
  const isDidYouKnow =
    upperLabel.includes('DID YOU KNOW') ||
    upperLabel.includes('SABÍAS QUE') ||
    upperLabel.includes('SABIAS QUE') ||
    rawLabel.includes('क्या आप जानते हैं') ||
    rawLabel.includes('உங்களுக்குத் தெரியுமா');
  const isTipCard =
    upperLabel.includes('TIP') ||
    upperLabel.includes('CONSEJO') ||
    rawLabel.includes('सुझाव') ||
    rawLabel.includes('குறிப்பு');
  const isWarmCard =
    isDidYouKnow ||
    upperLabel.includes('TIP OF THE DAY') ||
    upperLabel.includes('CONSEJO DEL DÍA') ||
    rawLabel.includes('आज का सुझाव') ||
    rawLabel.includes('இன்றைய குறிப்பு');
  const hasScore = typeof opts.score === 'number' && Number.isFinite(opts.score);
  const safeScore = hasScore ? opts.score! : 8.5;
  const cleanSiteName =
    (opts.siteUrlLabel || '').replace(/^https?:\/\//i, '').trim() || 'Healthy Awareness';

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Soft vertical wellness gradient background (9:16 Status / Story)
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1920);
  if (isWarmCard) {
    bgGrad.addColorStop(0, '#fffbeb');
    bgGrad.addColorStop(0.5, '#fefce8');
    bgGrad.addColorStop(1, '#ecfdf5');
  } else {
    bgGrad.addColorStop(0, '#ecfdf5');
    bgGrad.addColorStop(0.45, '#f8fafc');
    bgGrad.addColorStop(1, '#dcfce7');
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1920);

  // Subtle decorative botanical circles
  ctx.fillStyle = isWarmCard ? 'rgba(245, 158, 11, 0.10)' : 'rgba(16, 185, 129, 0.08)';
  ctx.beginPath();
  ctx.arc(980, 160, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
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
  const defaultPill = hasScore
    ? opts.isTa ? 'ஊட்டச்சத்து தகவல் அட்டை' : opts.isHi ? 'पोषण तथ्य कार्ड' : opts.isEs ? 'FICHA NUTRICIONAL' : 'FOOD FACT CARD'
    : opts.isTa ? 'ஆரோக்கிய வழிகாட்டி' : opts.isHi ? 'स्वास्थ्य मार्गदर्शिका' : opts.isEs ? 'GUÍA DE SALUD' : 'HEALTH GUIDE';
  const topPill = (opts.cardLabel || defaultPill).toUpperCase();
  const topPillW = ctx.measureText(topPill).width + 44;
  ctx.fillStyle = isWarmCard ? '#fef3c7' : '#ffffff';
  ctx.beginPath();
  ctx.roundRect(1080 - 84 - topPillW, headerY + 26, topPillW, 54, 27);
  ctx.fill();
  ctx.strokeStyle = isWarmCard ? '#fcd34d' : '#a7f3d0';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = isWarmCard ? '#b45309' : '#047857';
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

  ctx.strokeStyle = isWarmCard ? '#fde68a' : '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 52);
  ctx.stroke();

  // Image Showcase Box (wider cover crop for landscape Healthy Tip photos, square contain for food cutouts)
  const imgBoxW = isTipCard ? 780 : isDidYouKnow ? 460 : 540;
  const imgBoxH = isTipCard ? 430 : isDidYouKnow ? 460 : 540;
  const imgBoxX = (1080 - imgBoxW) / 2;
  const imgBoxY = cardY + (isDidYouKnow || isTipCard ? 54 : 64);
  ctx.fillStyle = isWarmCard ? '#fffbeb' : '#f8fafc';
  ctx.beginPath();
  ctx.roundRect(imgBoxX, imgBoxY, imgBoxW, imgBoxH, 40);
  ctx.fill();
  ctx.strokeStyle = isWarmCard ? '#fde68a' : '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();

  try {
    const prodImg = await loadCanvasImage(opts.imageSrc || '/fruits/images/apple.webp');
    ctx.save();
    ctx.beginPath();
    const pad = isTipCard ? 0 : 18;
    ctx.roundRect(imgBoxX + pad, imgBoxY + pad, imgBoxW - pad * 2, imgBoxH - pad * 2, isTipCard ? 40 : 30);
    ctx.clip();
    const scale = isTipCard
      ? Math.max(imgBoxW / prodImg.width, imgBoxH / prodImg.height)
      : Math.min((imgBoxW - 56) / prodImg.width, (imgBoxH - 56) / prodImg.height);
    const dw = prodImg.width * scale;
    const dh = prodImg.height * scale;
    ctx.drawImage(
      prodImg,
      imgBoxX + (imgBoxW - dw) / 2,
      imgBoxY + (imgBoxH - dh) / 2,
      dw,
      dh
    );
    ctx.restore();
  } catch {
    // Non-fatal fallback
  }

  // Category + Health Rating Badges row
  const isDanger = safeScore < 6;
  const isModerate = safeScore >= 6 && safeScore < 8;
  const tierLabel = isDanger
    ? opts.isTa ? 'குறைவு' : opts.isHi ? 'निम्न' : opts.isEs ? 'Bajo' : 'Poor'
    : isModerate
    ? opts.isTa ? 'நடுத்தரம்' : opts.isHi ? 'मध्यम' : opts.isEs ? 'Moderado' : 'Moderate'
    : opts.isTa ? 'மிகச்சிறந்தது' : opts.isHi ? 'उत्कृष्ट' : opts.isEs ? 'Excelente' : 'Excellent';
  const tierBg = isDanger ? '#dc2626' : isModerate ? '#d97706' : '#059669';
  const pillBorder = isDanger ? '#fecdd3' : isModerate ? '#fde68a' : '#a7f3d0';
  const pillBg = isDanger ? '#fff1f2' : isModerate ? '#fffbeb' : '#ecfdf5';

  const labelText = opts.isTa ? 'ஆரோக்கிய மதிப்பீடு' : opts.isHi ? 'स्वास्थ्य स्कोर' : opts.isEs ? 'Puntuación' : 'Health Rating';
  const scoreText = `${safeScore.toFixed(1)}/10`;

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

  const catLabel = (opts.category || (opts.isTa ? 'இயற்கை உணவு' : opts.isHi ? 'प्राकृतिक आहार' : opts.isEs ? 'ALIMENTO INTEGRAL' : 'WHOLE FOOD')).toUpperCase();
  ctx.font = catFont;
  const catW = ctx.measureText(catLabel).width + 38;

  const pillH = 56;
  const drawCategoryPill = (x: number, y: number) => {
    ctx.fillStyle = isWarmCard ? '#fef3c7' : '#f1f5f9';
    ctx.beginPath();
    ctx.roundRect(x, y, catW, pillH, pillH / 2);
    ctx.fill();
    ctx.strokeStyle = isWarmCard ? '#fcd34d' : '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = isWarmCard ? '#92400e' : '#334155';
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

  let rowY = imgBoxY + imgBoxH + (isDidYouKnow || isTipCard ? 40 : 52);
  if (!hasScore) {
    drawCategoryPill((1080 - catW) / 2, rowY);
  } else {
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
  }

  // Title
  const isLongCopyCard = isDidYouKnow || isTipCard;
  ctx.fillStyle = '#0f172a';
  ctx.font = isLongCopyCard
    ? '900 54px system-ui, -apple-system, sans-serif'
    : '900 72px system-ui, -apple-system, sans-serif';
  const afterTitleY = wrapCanvasText(
    ctx,
    opts.title,
    540,
    rowY + (isLongCopyCard ? 124 : 144),
    820,
    isLongCopyCard ? 64 : 82,
    2,
    'center'
  );

  // Short Description (longer readability for Did You Know & Healthy Tip cards)
  ctx.fillStyle = '#334155';
  ctx.font = isLongCopyCard
    ? '500 35px system-ui, -apple-system, sans-serif'
    : '500 33px system-ui, -apple-system, sans-serif';
  const afterDescY = wrapCanvasText(
    ctx,
    opts.shortDesc,
    540,
    afterTitleY + 18,
    800,
    isLongCopyCard ? 48 : 46,
    isLongCopyCard ? 6 : 4,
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
        ctx.fillStyle = isWarmCard ? '#fffbeb' : '#f0fdf4';
        ctx.beginPath();
        ctx.roundRect(tx, tagY, tag.w, tagH, 30);
        ctx.fill();
        ctx.strokeStyle = isWarmCard ? '#fde68a' : '#bbf7d0';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = isWarmCard ? '#92400e' : '#166534';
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
  ctx.font = '800 33px system-ui, -apple-system, sans-serif';
  const footerHeadline = opts.footerPrefix
    ? `${opts.footerPrefix}${cleanSiteName}`
    : opts.siteUrlLabel;
  ctx.fillText(footerHeadline, 540, footerY + 58, 880);

  ctx.fillStyle = '#a7f3d0';
  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(
    opts.footerSubtext ||
      (opts.isTa
        ? `${opts.title} மற்றும் 1,000+ ஊட்டச்சத்து வழிகாட்டிகளைக் காண்க`
        : opts.isHi
        ? `${opts.title} और 1,000+ पोषण मार्गदर्शिकाएँ देखें`
        : opts.isEs
        ? `Descubre ${opts.title} y más de 1,000 guías de nutrición`
        : `Discover ${opts.title} & 1,000+ whole food nutrition guides`),
    540,
    footerY + 98,
    880
  );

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
  modalTitle,
  cardLabel,
  footerPrefix,
  footerSubtext,
  downloadLabel,
  locale: propLocale,
}) => {
  const pathname = usePathname() || '/';
  const activeLocale = propLocale ?? getLocaleFromPathname(pathname);
  const isEs = activeLocale === 'es';
  const isHi = activeLocale === 'hi';
  const isTa = activeLocale === 'ta';
  const [copiedMode, setCopiedMode] = useState<'template' | 'link' | null>(null);
  const [supportsMobileShare, setSupportsMobileShare] = useState(false);
  const [supportsFileShare, setSupportsFileShare] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [siteOrigin, setSiteOrigin] = useState('');
  const [siteUrlLabel, setSiteUrlLabel] = useState(() => getSiteOriginLabel());
  const [isDownloading, setIsDownloading] = useState(false);
  const [statusPreviewUrl, setStatusPreviewUrl] = useState<string | null>(null);
  const [isRenderingPreview, setIsRenderingPreview] = useState(false);
  const [templateImgSrc, setTemplateImgSrc] = useState('');
  const statusBlobRef = useRef<Blob | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const hasHealthRating = typeof healthRating === 'number' && Number.isFinite(healthRating);
  const numericScore = hasHealthRating ? healthRating : 8.5;
  const isDanger = numericScore < 6;
  const isModerate = numericScore >= 6 && numericScore < 8;
  const tierLabel = isDanger
    ? isTa ? 'குறைவு' : isHi ? 'निम्न' : isEs ? 'Bajo' : 'Poor'
    : isModerate
    ? isTa ? 'நடுத்தரம்' : isHi ? 'मध्यम' : isEs ? 'Moderado' : 'Moderate'
    : isTa ? 'மிகச்சிறந்தது' : isHi ? 'उत्कृष्ट' : isEs ? 'Excelente' : 'Excellent';
  const upperModalCardLabel = (cardLabel || '').toUpperCase();
  const isDidYouKnowCard =
    upperModalCardLabel.includes('DID YOU KNOW') ||
    upperModalCardLabel.includes('SABÍAS QUE') ||
    upperModalCardLabel.includes('SABIAS QUE') ||
    (cardLabel || '').includes('क्या आप जानते हैं') ||
    (cardLabel || '').includes('உங்களுக்குத் தெரியுமா');
  const isTipCard =
    upperModalCardLabel.includes('TIP') ||
    upperModalCardLabel.includes('CONSEJO') ||
    (cardLabel || '').includes('सुझाव') ||
    (cardLabel || '').includes('குறிப்பு');
  const shortDescription = getShortDescription(description, isDidYouKnowCard || isTipCard ? 310 : 210);
  const resolvedDownloadLabel =
    downloadLabel ||
    (isTa
      ? isDidYouKnowCard
        ? 'தகவல் அட்டையைப் பதிவிறக்கவும்'
        : isTipCard
        ? 'ஆரோக்கிய குறிப்பு அட்டை'
        : 'உணவு அட்டை'
      : isHi
      ? isDidYouKnowCard
        ? 'तथ्य स्टेटस कार्ड डाउनलोड करें'
        : isTipCard
        ? 'स्वास्थ्य सुझाव कार्ड'
        : 'खाद्य स्टेटस कार्ड'
      : isEs
      ? isDidYouKnowCard
        ? 'Descargar Ficha'
        : isTipCard
        ? 'Tarjeta de Consejo'
        : 'Tarjeta Nutricional'
      : isDidYouKnowCard
      ? 'Fact Status Card'
      : isTipCard
      ? 'Tip Status Card'
      : 'Food Status Card');
  const displayTags = tags.filter(Boolean).slice(0, 4);
  const tagsKey = displayTags.join('|');

  const shareTextSummary = hasHealthRating
    ? `${title} — ${isTa ? 'ஆரோக்கிய மதிப்பீடு' : isHi ? 'स्वास्थ्य स्कोर' : isEs ? 'Puntuación de Salud' : 'Health Rating'}: ${numericScore.toFixed(1)}/10 (${tierLabel})\n\n${shortDescription}`
    : `${title}\n\n${shortDescription}`;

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

    let cancelled = false;
    const origin = window.location.origin;
    setTemplateImgSrc(resolveAbsoluteAssetUrl(imageSrc, origin));
    resolveTemplateImageSrc(imageSrc, origin).then((resolved) => {
      if (!cancelled) setTemplateImgSrc(resolved);
    });

    return () => {
      cancelled = true;
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose, sharePath, imageSrc]);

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
      score: hasHealthRating ? numericScore : undefined,
      category,
      tags: displayTags,
      siteUrlLabel,
      cardLabel,
      footerPrefix,
      footerSubtext,
      isEs,
      isHi,
      isTa,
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
  }, [isOpen, useStatusCard, title, shortDescription, imageSrc, numericScore, hasHealthRating, cardLabel, category, tagsKey, siteUrlLabel, footerPrefix, footerSubtext]);

  if (!isOpen) return null;

  const tagsLine = displayTags.length > 0 ? `\n${isTa ? 'முக்கிய அம்சங்கள்' : isHi ? 'मुख्य बिंदु' : isEs ? 'Puntos clave' : 'Highlights'}: ${displayTags.join(' • ')}` : '';
  const readMorePrefix = hasHealthRating ? '' : (isTa ? 'மேலும் படிக்க... ' : isHi ? 'आगे पढ़ें... ' : isEs ? 'Leer más... ' : 'Read more... ');
  const fullShareText = `${shareTextSummary}${tagsLine}\n\n${readMorePrefix}${shareUrl}`;
  const fullEmailBody = hasHealthRating
    ? `${title} — ${isTa ? 'ஆரோக்கிய மதிப்பீடு' : isHi ? 'स्वास्थ्य स्कोर' : isEs ? 'Puntuación de Salud' : 'Health Rating'}: ${numericScore.toFixed(1)}/10 (${tierLabel})\r\n\r\n${shortDescription}${displayTags.length > 0 ? `\r\n${isTa ? 'முக்கிய அம்சங்கள்' : isHi ? 'मुख्य बिंदु' : isEs ? 'Puntos clave' : 'Highlights'}: ${displayTags.join(' • ')}` : ''}\r\n\r\n${shareUrl}`
    : `${title}\r\n\r\n${shortDescription}${displayTags.length > 0 ? `\r\n${isTa ? 'முக்கிய அம்சங்கள்' : isHi ? 'मुख्य बिंदु' : isEs ? 'Puntos clave' : 'Highlights'}: ${displayTags.join(' • ')}` : ''}\r\n\r\n${isTa ? 'மேலும் படிக்க... ' : isHi ? 'आगे पढ़ें... ' : isEs ? 'Leer más... ' : 'Read more... '}${shareUrl}`;

  const absoluteImageUrl = templateImgSrc || resolveAbsoluteAssetUrl(imageSrc, siteOrigin);

  const getStatusCardBlob = () => {
    if (statusBlobRef.current) {
      return Promise.resolve(statusBlobRef.current);
    }
    return buildStatusCardBlob({
      title,
      shortDesc: shortDescription,
      imageSrc,
      score: hasHealthRating ? numericScore : undefined,
      category,
      tags: displayTags,
      siteUrlLabel,
      cardLabel,
      footerPrefix,
      footerSubtext,
      isEs,
      isHi,
      isTa,
    });
  };

  const handleCopyTemplate = async () => {
    const htmlTemplate = buildShareTemplateHtml({
      title,
      shortDesc: shortDescription,
      imageUrl: absoluteImageUrl,
      score: hasHealthRating ? numericScore : undefined,
      category,
      tags: displayTags,
      shareUrl,
      siteUrlLabel,
      cardLabel,
      isEs,
      isHi,
      isTa,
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

    const shareTitle = hasHealthRating
      ? `${title} (${numericScore.toFixed(1)}/10 ${isTa ? 'ஆரோக்கிய மதிப்பீடு' : isHi ? 'स्वास्थ्य स्कोर' : isEs ? 'Puntuación de Salud' : 'Health Rating'})`
      : title;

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
      const safeSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      downloadBlobFile(blob, `${safeSlug || 'food'}-status-card.png`);
      trackAnalyticsEvent('status_card_download', {
        item_name: title,
        category: category || 'general',
        card_type: cardLabel || 'status_card',
        share_path: sharePath || '',
      });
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

  const emailSubject = hasHealthRating
    ? `${title} (${numericScore.toFixed(1)}/10 ${isTa ? 'ஆரோக்கிய மதிப்பீடு' : isHi ? 'स्वास्थ्य स्कोर' : isEs ? 'Puntuación' : 'Health Rating'}) — Healthy Awareness`
    : `${title} — Healthy Awareness`;
  const whatsappHref = hasHealthRating
    ? `https://wa.me/?text=${encodeURIComponent(`*${title}* (${isTa ? 'ஆரோக்கிய மதிப்பீடு' : isHi ? 'स्वास्थ्य स्कोर' : isEs ? 'Puntuación' : 'Health Rating'}: ${numericScore.toFixed(1)}/10)\n${shortDescription}\n${shareUrl}`)}`
    : `https://wa.me/?text=${encodeURIComponent(`*${title}*\n${shortDescription}\n${shareUrl}`)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(fullEmailBody)}`;
  const xHref = hasHealthRating
    ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title} — ${isTa ? 'ஆரோக்கிய மதிப்பீடு' : isHi ? 'स्वास्थ्य स्कोर' : isEs ? 'Puntuación' : 'Health Rating'}: ${numericScore.toFixed(1)}/10\n${shortDescription}`)}&url=${encodeURIComponent(shareUrl)}`
    : `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title}\n${shortDescription}`)}&url=${encodeURIComponent(shareUrl)}`;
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
              {useStatusCard
                ? modalTitle ||
                  (isTa
                    ? isDidYouKnowCard
                      ? 'WhatsApp / Instagram / Facebook தகவல் அட்டை'
                      : 'WhatsApp / Instagram / Facebook உணவு அட்டை'
                    : isHi
                    ? isDidYouKnowCard
                      ? 'WhatsApp / Instagram / Facebook तथ्य स्टेटस कार्ड'
                      : 'WhatsApp / Instagram / Facebook खाद्य स्टेटस कार्ड'
                    : isEs
                    ? isDidYouKnowCard
                      ? 'Tarjeta de Dato para WhatsApp / Instagram / Facebook'
                      : 'Tarjeta para WhatsApp / Instagram / Facebook'
                    : isDidYouKnowCard
                    ? 'WhatsApp / Instagram / Facebook Fact Status Card'
                    : 'WhatsApp / Instagram / Facebook Food Status Card')
                : modalTitle ||
                  (isTa
                    ? hasHealthRating
                      ? 'உணவு விவரங்களைப் பகிர்'
                      : 'வழிகாட்டியைப் பகிர்'
                    : isHi
                    ? hasHealthRating
                      ? 'आहार विवरण साझा करें'
                      : 'मार्गदर्शिका साझा करें'
                    : isEs
                    ? hasHealthRating
                      ? 'Compartir Detalles del Alimento'
                      : 'Compartir Guía'
                    : hasHealthRating
                    ? 'Share Food Details'
                    : 'Share Guide')}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isTa ? 'பகிர்வு சாளரத்தை மூடு' : isHi ? 'साझा संवाद बंद करें' : isEs ? 'Cerrar diálogo de compartir' : 'Close share dialog'}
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
                    alt={isTa ? `${title} 9:16 நிலை அட்டை முன்னோட்டம்` : isHi ? `${title} 9:16 स्टेटस कार्ड पूर्वावलोकन` : isEs ? `Vista previa de tarjeta 9:16 de ${title}` : `${title} 9:16 Status Card preview`}
                    className="h-auto max-h-[60vh] w-auto max-w-full aspect-[9/16] rounded-xl shadow-md border border-slate-200/80 dark:border-slate-700/80 object-contain"
                  />
                ) : (
                  <div className="w-full max-w-[260px] aspect-[9/16] rounded-xl bg-emerald-50/70 dark:bg-slate-800 animate-pulse flex items-center justify-center text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    {isRenderingPreview
                      ? isTa ? 'முன்னோட்டம் உருவாகிறது...' : isHi ? 'पूर्वावलोकन बन रहा है...' : isEs ? 'Generando vista previa...' : 'Generating preview...'
                      : isTa ? 'நிலை அட்டை தயாராகிறது...' : isHi ? 'स्टेटस कार्ड तैयार हो रहा है...' : isEs ? 'Preparando tarjeta...' : 'Preparing Status Card...'}
                  </div>
                )}
              </div>

              <div className={`grid gap-2.5 ${supportsFileShare ? 'grid-cols-2' : 'grid-cols-1'}`}>
                <button
                  type="button"
                  onClick={handleDownloadCard}
                  disabled={isDownloading || isRenderingPreview}
                  aria-label={isTa ? `${resolvedDownloadLabel} பதிவிறக்கு` : isHi ? `${resolvedDownloadLabel} डाउनलोड करें` : isEs ? `Descargar ${resolvedDownloadLabel}` : `Download ${resolvedDownloadLabel}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{isDownloading ? (isTa ? 'சேமிக்கப்படுகிறது...' : isHi ? 'सहेजा जा रहा है...' : isEs ? 'Guardando...' : 'Saving...') : resolvedDownloadLabel}</span>
                </button>

                {supportsFileShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    disabled={isRenderingPreview}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>{isTa ? 'பகிர்' : isHi ? 'साझा करें' : isEs ? 'Compartir' : 'Share'}</span>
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
                    {cardLabel ||
                      (hasHealthRating
                        ? isTa ? 'ஊட்டச்சத்து தகவல் அட்டை' : isHi ? 'पोषण तथ्य कार्ड' : isEs ? 'FICHA NUTRICIONAL' : 'FOOD FACT CARD'
                        : isTa ? 'ஆரோக்கிய வழிகாட்டி' : isHi ? 'स्वास्थ्य मार्गदर्शिका' : isEs ? 'GUÍA DE SALUD' : 'HEALTH GUIDE')}
                  </span>
                </div>

                <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 p-3 text-center space-y-2 shadow-2xs">
                  <div
                    className={`mx-auto rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 overflow-hidden flex items-center justify-center ${
                      hasHealthRating ? 'w-20 h-20 p-1.5' : 'w-44 h-28'
                    }`}
                  >
                    <img
                      src={withBasePath(imageSrc)}
                      alt={title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = withBasePath('/fruits/images/apple.webp');
                      }}
                      className={
                        hasHealthRating
                          ? 'w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal'
                          : 'w-full h-full object-cover'
                      }
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {category && (
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        {category}
                      </span>
                    )}
                    {hasHealthRating && (
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold text-slate-700 dark:text-slate-200 ${ratingPillTintClass}`}>
                        <span>{isTa ? 'ஆரோக்கிய மதிப்பீடு' : isHi ? 'स्वास्थ्य स्कोर' : isEs ? 'Puntuación' : 'Health Rating'}</span>
                        <Star className="w-2.5 h-2.5 text-yellow-500 fill-yellow-500" aria-hidden="true" />
                        <strong className="text-slate-900 dark:text-white">{numericScore.toFixed(1)}/10</strong>
                        <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold leading-none ${tierBadgeClass}`}>
                          {tierLabel}
                        </span>
                      </span>
                    )}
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
                    {hasHealthRating
                      ? isTa
                        ? `${title} மற்றும் 1,000+ ஊட்டச்சத்து வழிகாட்டிகளைக் காண்க →`
                        : isHi
                        ? `${title} और 1,000+ पोषण मार्गदर्शिकाएँ देखें →`
                        : isEs
                        ? `Descubre ${title} y más de 1,000 guías nutricionales →`
                        : `Discover ${title} & 1,000+ whole food nutrition guides →`
                      : isTa
                      ? `Healthy Awareness தளத்தில் ${title} மேலும் படிக்க... →`
                      : isHi
                      ? `Healthy Awareness पर ${title} आगे पढ़ें... →`
                      : isEs
                      ? `Leer más... ${title} en Healthy Awareness →`
                      : `Read more... ${title} on Healthy Awareness →`}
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
                        <span>{isTa ? 'அட்டை நகலெடுக்கப்பட்டது!' : isHi ? 'कार्ड कॉपी हुआ!' : isEs ? '¡Plantilla copiada!' : 'Template Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isTa ? 'அட்டை மாதிரியை நகலெடு' : isHi ? 'कार्ड टेम्पलेट कॉपी करें' : isEs ? 'Copiar tarjeta' : 'Copy Card Template'}</span>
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
                        <span>{isTa ? 'இணைப்பு நகலெடுக்கப்பட்டது!' : isHi ? 'लिंक कॉपी हुआ!' : isEs ? '¡Enlace copiado!' : 'Link Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <LinkIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isTa ? 'இணைப்பை நகலெடு' : isHi ? 'लिंक कॉपी करें' : isEs ? 'Copiar enlace' : 'Copy Link'}</span>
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
                      <span>{isTa ? 'பகிர்' : isHi ? 'साझा करें' : isEs ? 'Compartir' : 'Share'}</span>
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
                  {isTa ? (
                    <>
                      படம் மற்றும் இணைப்புடன் கூடிய முழு அட்டைக்கு Gmail அல்லது மின்னஞ்சலில் நகலெடுத்த மாதிரியை ஒட்டவும் (<kbd className="font-bold">Ctrl+V</kbd>).
                    </>
                  ) : isHi ? (
                    <>
                      इमेज और लिंक वाले पूर्ण कार्ड के लिए Gmail या ईमेल में कॉपी किए गए टेम्पलेट को पेस्ट (<kbd className="font-bold">Ctrl+V</kbd>) करें।
                    </>
                  ) : isEs ? (
                    <>
                      Pega (<kbd className="font-bold">Ctrl+V</kbd>) la plantilla copiada en Gmail o tu correo para incluir la tarjeta completa con imagen y enlace.
                    </>
                  ) : (
                    <>
                      Paste (<kbd className="font-bold">Ctrl+V</kbd>) the copied template in Gmail or Email for the full card with thumbnail &amp; link.
                    </>
                  )}
                </p>
              </div>

              {/* Direct Social Share */}
              <div className="space-y-2 pt-0.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {isTa ? 'நேரடியாகப் பகிர' : isHi ? 'सीधे साझा करें' : isEs ? 'Compartir directamente en' : 'Share Directly To'}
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
