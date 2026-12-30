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
import type { ComparedFoodData } from '../../utils/foodComparisonHelper';
import {
  getSiteOriginLabel,
  withBasePath,
  escapeHtml,
  getRatingTierInfo,
  copyHtmlTemplateAndText,
  resolveAbsoluteAssetUrl,
  resolveTemplateImageSrc,
  wrapCanvasText,
  loadCanvasImage,
  drawCanvasStar,
  downloadBlobFile,
} from '../../utils/shareUtils';
import { trackAnalyticsEvent } from '../../utils/analytics';

interface ShareComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  foodA: ComparedFoodData;
  foodB: ComparedFoodData;
  summaryText: string;
  sharePath?: string;
  useStatusCard?: boolean;
  locale?: SupportedLocale;
}

function getLocalizedTierLabel(label: string, isEs?: boolean, isHi?: boolean, isTa?: boolean): string {
  if (isTa) {
    if (label === 'Excellent') return 'சிறப்பு';
    if (label === 'Moderate') return 'நடுத்தரம்';
    return 'குறைவு';
  }
  if (isHi) {
    if (label === 'Excellent') return 'उत्कृष्ट';
    if (label === 'Moderate') return 'मध्यम';
    return 'निम्न';
  }
  if (!isEs) return label;
  if (label === 'Excellent') return 'Excelente';
  if (label === 'Moderate') return 'Moderado';
  return 'Bajo';
}

function buildComparisonTemplateHtml(opts: {
  foodA: ComparedFoodData;
  foodB: ComparedFoodData;
  imgA: string;
  imgB: string;
  summaryText: string;
  shareUrl: string;
  siteUrlLabel: string;
  isEs?: boolean;
  isHi?: boolean;
  isTa?: boolean;
}): string {
  const renderFoodCell = (food: ComparedFoodData, imgUrl: string) => {
    const tier = getRatingTierInfo(food.score);
    const tierText = getLocalizedTierLabel(tier.label, opts.isEs, opts.isHi, opts.isTa);
    return `<td style="width:46%;vertical-align:top;padding:12px;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;text-align:center;">
      <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(food.name)}" width="84" height="84" style="display:block;margin:0 auto 8px;width:84px;height:84px;object-fit:contain;border-radius:12px;background-color:#ffffff;border:1px solid #e2e8f0;padding:4px;" />
      <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#059669;letter-spacing:0.5px;">${escapeHtml(food.category)}</div>
      <div style="font-size:15px;font-weight:900;color:#0f172a;margin:2px 0 6px;">${escapeHtml(food.name)}</div>
      <div style="display:inline-block;padding:3px 8px;border-radius:999px;background-color:${tier.pillBgHex};border:1px solid ${tier.pillBorderHex};font-size:10px;font-weight:700;color:#334155;">
        ${opts.isTa ? 'மதிப்பெண்' : opts.isHi ? 'स्कोर' : opts.isEs ? 'Puntuación' : 'Health Rating'} <span style="color:#eab308;">&#9733;</span> <strong style="color:#0f172a;">${food.score.toFixed(1)}</strong>
        <span style="display:inline-block;padding:1px 6px;border-radius:999px;background-color:${tier.tierBgHex};color:#ffffff;font-size:9px;font-weight:800;margin-left:3px;">${tierText}</span>
      </div>
      <div style="margin-top:8px;font-size:11px;color:#475569;line-height:1.5;">
        ${escapeHtml(food.metrics.calories.formatted)} &bull; ${opts.isTa ? 'புரதம்' : opts.isHi ? 'प्रोटीन' : opts.isEs ? 'Proteína' : 'Protein'}: ${escapeHtml(food.metrics.protein.formatted)}<br/>
        ${opts.isTa ? 'நார்ச்சத்து' : opts.isHi ? 'फाइबर' : opts.isEs ? 'Fibra' : 'Fiber'}: ${escapeHtml(food.metrics.fiber.formatted)}
      </div>
    </td>`;
  };

  const badgeTitle = opts.isTa ? 'உணவு ஒப்பீடு' : opts.isHi ? 'आहार तुलना' : opts.isEs ? 'COMPARATIVA DE ALIMENTOS' : 'FOOD COMPARISON';
  const compareFooterText = opts.isTa
    ? `${escapeHtml(opts.foodA.name)} மற்றும் ${escapeHtml(opts.foodB.name)} ஊட்டச்சத்து விவரங்களை ஒப்பிடுக &rarr;`
    : opts.isHi
    ? `${escapeHtml(opts.foodA.name)} बनाम ${escapeHtml(opts.foodB.name)} के पोषण तथ्यों की तुलना करें &rarr;`
    : opts.isEs
    ? `Compara la nutrición de ${escapeHtml(opts.foodA.name)} vs ${escapeHtml(opts.foodB.name)} &rarr;`
    : `Compare ${escapeHtml(opts.foodA.name)} vs ${escapeHtml(opts.foodB.name)} nutrition facts &rarr;`;

  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:460px;border-collapse:separate;background-color:#ecfdf5;border:1px solid #a7f3d0;border-radius:20px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
  <tr>
    <td style="padding:16px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-bottom:12px;">
        <tr>
          <td style="text-align:left;vertical-align:middle;">
            <span style="font-size:15px;font-weight:800;color:#0f172a;">Healthy</span>
            <span style="font-size:13px;font-weight:700;color:#059669;margin-left:4px;">Awareness</span>
          </td>
          <td style="text-align:right;vertical-align:middle;">
            <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#ffffff;border:1px solid #a7f3d0;color:#047857;font-size:10px;font-weight:800;letter-spacing:0.6px;">${badgeTitle}</span>
          </td>
        </tr>
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:16px;">
        <tr>
          <td style="padding:14px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:separate;border-spacing:6px 0;">
              <tr>
                ${renderFoodCell(opts.foodA, opts.imgA)}
                <td style="width:8%;text-align:center;vertical-align:middle;font-size:11px;font-weight:900;color:#047857;">VS</td>
                ${renderFoodCell(opts.foodB, opts.imgB)}
              </tr>
            </table>
            <p style="margin:12px 6px 0;font-size:12px;line-height:1.5;color:#475569;text-align:center;">${escapeHtml(opts.summaryText)}</p>
          </td>
        </tr>
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-top:12px;background-color:#065f46;border-radius:14px;">
        <tr>
          <td style="padding:12px 16px;text-align:center;">
            <a href="${escapeHtml(opts.shareUrl)}" style="color:#ffffff;text-decoration:none;font-size:14px;font-weight:800;display:block;">${escapeHtml(opts.siteUrlLabel)}</a>
            <div style="color:#a7f3d0;font-size:11px;font-weight:600;margin-top:2px;">${compareFooterText}</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
}

export async function buildComparisonStatusCardBlob(opts: {
  foodA: ComparedFoodData;
  foodB: ComparedFoodData;
  summaryText: string;
  siteUrlLabel: string;
  isEs?: boolean;
  isHi?: boolean;
  isTa?: boolean;
}): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;

  const { foodA, foodB, summaryText, siteUrlLabel, isEs, isHi, isTa } = opts;
  const cleanSiteName = (siteUrlLabel || '').replace(/^https?:\/\//i, '').trim() || 'Healthy Awareness';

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

  // Subtle decorative botanical corner accents
  ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
  ctx.beginPath();
  ctx.arc(980, 150, 250, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(90, 1740, 270, 0, Math.PI * 2);
  ctx.fill();

  // Top Header: Brand Logo + Name
  const headerY = 82;
  try {
    const logoImg = await loadCanvasImage('/images/logo-icon.svg');
    ctx.drawImage(logoImg, 72, headerY, 100, 100);
  } catch {
    // Skip if SVG fails to load
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#0f172a';
  ctx.font = '800 42px system-ui, -apple-system, sans-serif';
  ctx.fillText('Healthy', 192, headerY + 48);
  ctx.fillStyle = '#059669';
  ctx.font = '700 28px system-ui, -apple-system, sans-serif';
  ctx.fillText('Awareness', 192, headerY + 86);

  // Top-right badge pill
  const topPill = isTa ? 'ஊட்டச்சத்து ஒப்பீடு' : isHi ? 'पोषण तुलना' : isEs ? 'COMPARATIVA NUTRICIONAL' : 'FOOD COMPARISON';
  ctx.font = 'bold 23px system-ui, -apple-system, sans-serif';
  const topPillW = ctx.measureText(topPill).width + 44;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(1080 - 72 - topPillW, headerY + 23, topPillW, 52, 26);
  ctx.fill();
  ctx.strokeStyle = '#a7f3d0';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#047857';
  ctx.textAlign = 'center';
  ctx.fillText(topPill, 1080 - 72 - topPillW / 2, headerY + 57);

  // Main White Showcase Card
  const cardX = 64;
  const cardY = 224;
  const cardW = 952;
  const cardH = 1438;

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.08)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 48);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 48);
  ctx.stroke();

  // Dual Food VS Cards Row
  const [imgA, imgB] = await Promise.all([
    loadCanvasImage(foodA.image || '/fruits/images/apple.webp').catch(() => null),
    loadCanvasImage(foodB.image || '/fruits/images/apple.webp').catch(() => null),
  ]);

  const drawFoodCard = (
    food: ComparedFoodData,
    img: HTMLImageElement | null,
    boxX: number,
    accentHex: string
  ) => {
    const boxY = 262;
    const boxW = 412;
    const boxH = 504;
    const cx = boxX + boxW / 2;

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 34);
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Image Container
    const imgSize = 200;
    const imgX = cx - imgSize / 2;
    const imgY = boxY + 26;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(imgX, imgY, imgSize, imgSize, 28);
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (img) {
      const scale = Math.min((imgSize - 32) / img.width, (imgSize - 32) / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, imgX + (imgSize - dw) / 2, imgY + (imgSize - dh) / 2, dw, dh);
    }

    // Category label
    ctx.textAlign = 'center';
    ctx.fillStyle = accentHex;
    ctx.font = '800 19px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      (food.category || (isTa ? 'இயற்கை முழு உணவு' : isHi ? 'प्राकृतिक आहार' : isEs ? 'ALIMENTO INTEGRAL' : 'WHOLE FOOD')).toUpperCase(),
      cx,
      imgY + imgSize + 36,
      boxW - 36
    );

    // Food Name (up to 2 lines)
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 34px system-ui, -apple-system, sans-serif';
    wrapCanvasText(ctx, food.name, cx, imgY + imgSize + 82, boxW - 36, 40, 2, 'center');

    // Compact Health Rating Pill
    const tier = getRatingTierInfo(food.score);
    const tierLabelText = getLocalizedTierLabel(tier.label, isEs, isHi, isTa);
    const scoreStr = food.score.toFixed(1);
    const scoreFont = '800 22px system-ui, -apple-system, sans-serif';
    const tierFont = '800 18px system-ui, -apple-system, sans-serif';

    ctx.font = scoreFont;
    const scoreW = ctx.measureText(scoreStr).width;
    ctx.font = tierFont;
    const tierW = ctx.measureText(tierLabelText).width + 24;
    const starW = 22;
    const pillW = Math.min(boxW - 28, 20 + starW + 8 + scoreW + 12 + tierW + 14);
    const pillH = 50;
    const pillX = cx - pillW / 2;
    const pillY = boxY + boxH - 68;

    ctx.fillStyle = tier.pillBgHex;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2);
    ctx.fill();
    ctx.strokeStyle = tier.pillBorderHex;
    ctx.lineWidth = 2;
    ctx.stroke();

    let rx = pillX + 18;
    drawCanvasStar(ctx, rx + starW / 2, pillY + pillH / 2 - 1, 11, 5, '#eab308');
    rx += starW + 8;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#0f172a';
    ctx.font = scoreFont;
    ctx.fillText(scoreStr, rx, pillY + 33);
    rx += scoreW + 12;

    ctx.fillStyle = tier.tierBgHex;
    ctx.beginPath();
    ctx.roundRect(rx, pillY + 7, tierW, pillH - 14, (pillH - 14) / 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = tierFont;
    ctx.fillText(tierLabelText, rx + tierW / 2, pillY + 31);
  };

  drawFoodCard(foodA, imgA, 96, '#059669');
  drawFoodCard(foodB, imgB, 572, '#0284c7');

  // Center VS Badge
  ctx.save();
  ctx.fillStyle = '#059669';
  ctx.beginPath();
  ctx.arc(540, 445, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = '900 24px system-ui, -apple-system, sans-serif';
  ctx.fillText('VS', 540, 454);
  ctx.restore();

  // Basic Nutrition Comparison Section
  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748b';
  ctx.font = '800 21px system-ui, -apple-system, sans-serif';
  ctx.fillText(isTa ? 'அடிப்படை ஊட்டச்சத்து ஒப்பீடு' : isHi ? 'बुनियादी पोषण तुलना' : isEs ? 'COMPARATIVA NUTRICIONAL BÁSICA' : 'BASIC NUTRITION COMPARISON', 540, 816);

  const metricRows = [
    {
      label: isTa ? 'கலோரி' : isHi ? 'कैलोरी' : isEs ? 'Calorías' : 'Calories',
      valA: foodA.metrics.calories.formatted,
      valB: foodB.metrics.calories.formatted,
      winner:
        foodA.metrics.calories.raw < foodB.metrics.calories.raw
          ? 'A'
          : foodB.metrics.calories.raw < foodA.metrics.calories.raw
          ? 'B'
          : 'TIE',
    },
    {
      label: isTa ? 'புரதம்' : isHi ? 'प्रोटीन' : isEs ? 'Proteína' : 'Protein',
      valA: foodA.metrics.protein.formatted,
      valB: foodB.metrics.protein.formatted,
      winner:
        foodA.metrics.protein.raw > foodB.metrics.protein.raw
          ? 'A'
          : foodB.metrics.protein.raw > foodA.metrics.protein.raw
          ? 'B'
          : 'TIE',
    },
    {
      label: isTa ? 'உணவு நார்ச்சத்து' : isHi ? 'आहार फाइबर' : isEs ? 'Fibra dietética' : 'Dietary Fiber',
      valA: foodA.metrics.fiber.formatted,
      valB: foodB.metrics.fiber.formatted,
      winner:
        foodA.metrics.fiber.raw > foodB.metrics.fiber.raw
          ? 'A'
          : foodB.metrics.fiber.raw > foodA.metrics.fiber.raw
          ? 'B'
          : 'TIE',
    },
    {
      label: isTa ? 'மொத்த மாவுச்சத்து' : isHi ? 'कुल कार्ब्स' : isEs ? 'Carbohidratos' : 'Total Carbs',
      valA: foodA.metrics.carbs.formatted,
      valB: foodB.metrics.carbs.formatted,
      winner:
        foodA.metrics.carbs.raw < foodB.metrics.carbs.raw
          ? 'A'
          : foodB.metrics.carbs.raw < foodA.metrics.carbs.raw
          ? 'B'
          : 'TIE',
    },
    {
      label: isTa ? 'ஆரோக்கிய கொழுப்பு' : isHi ? 'स्वस्थ वसा' : isEs ? 'Grasas saludables' : 'Healthy Fats',
      valA: foodA.metrics.fat.formatted,
      valB: foodB.metrics.fat.formatted,
      winner: 'TIE',
    },
  ];

  metricRows.forEach((row, idx) => {
    const ry = 842 + idx * 78;
    const rh = 66;
    ctx.fillStyle = idx % 2 === 0 ? '#f8fafc' : '#ffffff';
    ctx.beginPath();
    ctx.roundRect(96, ry, 888, rh, 20);
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Left value (Food A)
    ctx.textAlign = 'left';
    ctx.fillStyle = row.winner === 'A' ? '#047857' : '#334155';
    ctx.font = row.winner === 'A' ? '800 26px system-ui, -apple-system, sans-serif' : '700 25px system-ui, -apple-system, sans-serif';
    ctx.fillText(row.winner === 'A' ? `✓ ${row.valA}` : row.valA, 130, ry + 42, 260);

    // Center Metric Name
    ctx.textAlign = 'center';
    ctx.fillStyle = '#475569';
    ctx.font = '700 23px system-ui, -apple-system, sans-serif';
    ctx.fillText(row.label, 540, ry + 41, 250);

    // Right value (Food B)
    ctx.textAlign = 'right';
    ctx.fillStyle = row.winner === 'B' ? '#0369a1' : '#334155';
    ctx.font = row.winner === 'B' ? '800 26px system-ui, -apple-system, sans-serif' : '700 25px system-ui, -apple-system, sans-serif';
    ctx.fillText(row.winner === 'B' ? `${row.valB} ✓` : row.valB, 950, ry + 42, 260);
  });

  // Top "Better For" Quick Winner Tags
  const proteinWinner = foodA.metrics.protein.raw >= foodB.metrics.protein.raw ? foodA.name : foodB.name;
  const calWinner = foodA.metrics.calories.raw <= foodB.metrics.calories.raw ? foodA.name : foodB.name;
  const fiberWinner = foodA.metrics.fiber.raw >= foodB.metrics.fiber.raw ? foodA.name : foodB.name;

  const highlightTags = isTa
    ? [
        `தசை: ${proteinWinner}`,
        `குறைந்த கலோரி: ${calWinner}`,
        `நார்ச்சத்து: ${fiberWinner}`,
      ]
    : isHi
    ? [
        `मांसपेशी: ${proteinWinner}`,
        `कम कैलोरी: ${calWinner}`,
        `फाइबर: ${fiberWinner}`,
      ]
    : isEs
    ? [
        `Músculo: ${proteinWinner}`,
        `Menos kcal: ${calWinner}`,
        `Fibra: ${fiberWinner}`,
      ]
    : [
        `Muscle: ${proteinWinner}`,
        `Lighter kcal: ${calWinner}`,
        `Gut Fiber: ${fiberWinner}`,
      ];
  const tagFont = '700 22px system-ui, -apple-system, sans-serif';
  ctx.font = tagFont;
  const tagGap = 14;
  const tagH = 52;
  const measuredTags = highlightTags.map((t) => ({
    text: t,
    w: Math.min(286, ctx.measureText(t).width + 40),
  }));
  const totalTagsW =
    measuredTags.reduce((acc, t) => acc + t.w, 0) + tagGap * (measuredTags.length - 1);
  let tx = (1080 - totalTagsW) / 2;
  const tagY = 1258;
  for (const tag of measuredTags) {
    ctx.fillStyle = '#f0fdf4';
    ctx.beginPath();
    ctx.roundRect(tx, tagY, tag.w, tagH, 26);
    ctx.fill();
    ctx.strokeStyle = '#bbf7d0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#166534';
    ctx.textAlign = 'center';
    ctx.font = tagFont;
    ctx.fillText(tag.text, tx + tag.w / 2, tagY + 33, tag.w - 22);
    tx += tag.w + tagGap;
  }

  // Quick Verdict Summary Box
  ctx.fillStyle = '#ecfdf5';
  ctx.beginPath();
  ctx.roundRect(96, 1340, 888, 286, 30);
  ctx.fill();
  ctx.strokeStyle = '#a7f3d0';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#047857';
  ctx.font = '800 21px system-ui, -apple-system, sans-serif';
  ctx.fillText(isTa ? 'விரைவுத் தீர்ப்பு' : isHi ? 'त्वरित निष्कर्ष' : isEs ? 'VEREDICTO RÁPIDO' : 'QUICK VERDICT', 540, 1388);

  ctx.fillStyle = '#1e293b';
  ctx.font = '500 28px system-ui, -apple-system, sans-serif';
  wrapCanvasText(ctx, summaryText, 540, 1438, 820, 40, 4, 'center');

  // Bottom Promotional Website Bar with Explicit Full Comparison CTA
  const footerY = 1702;
  const footerH = 148;
  ctx.fillStyle = '#065f46';
  ctx.beginPath();
  ctx.roundRect(64, footerY, 952, footerH, 36);
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 32px system-ui, -apple-system, sans-serif';
  ctx.fillText(
    isTa
      ? `முழு ஒப்பீட்டைப் பார்க்க - ${cleanSiteName}`
      : isHi
      ? `पूरी तुलना देखें - ${cleanSiteName}`
      : isEs
      ? `Comparativa completa en - ${cleanSiteName}`
      : `For full comparison visit - ${cleanSiteName}`,
    540,
    footerY + 62,
    890
  );

  ctx.fillStyle = '#a7f3d0';
  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(
    isTa
      ? `Healthy Awareness • ${foodA.name} மற்றும் ${foodB.name} முழு ஊட்டச்சத்து ஒப்பீடு`
      : isHi
      ? `Healthy Awareness • ${foodA.name} बनाम ${foodB.name} की पूर्ण पोषण तुलना`
      : isEs
      ? `Healthy Awareness • Compara nutrición y beneficios de ${foodA.name} vs ${foodB.name}`
      : `Healthy Awareness • Compare ${foodA.name} vs ${foodB.name} full nutrition & benefits`,
    540,
    footerY + 110,
    890
  );

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export const ShareComparisonModal: React.FC<ShareComparisonModalProps> = ({
  isOpen,
  onClose,
  foodA,
  foodB,
  summaryText,
  sharePath,
  useStatusCard = false,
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
  const [templateImages, setTemplateImages] = useState<{ a: string; b: string } | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [statusPreviewUrl, setStatusPreviewUrl] = useState<string | null>(null);
  const [isRenderingPreview, setIsRenderingPreview] = useState(false);
  const statusBlobRef = useRef<Blob | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const origin = window.location.origin;
    const resolvedUrl = sharePath
      ? `${origin}${withBasePath(sharePath)}`
      : window.location.href;
    setShareUrl(resolvedUrl);
    setSiteOrigin(origin);
    setSiteUrlLabel(getSiteOriginLabel());

    let cancelled = false;
    Promise.all([
      resolveTemplateImageSrc(foodA.image, origin),
      resolveTemplateImageSrc(foodB.image, origin),
    ]).then(([a, b]) => {
      if (!cancelled) setTemplateImages({ a, b });
    });

    const hasShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
    const isTouchDevice =
      ('ontouchstart' in window || navigator.maxTouchPoints > 0) && window.innerWidth < 1024;
    setSupportsMobileShare(hasShare && isTouchDevice);

    let canFiles = false;
    if (hasShare && typeof navigator.canShare === 'function') {
      try {
        canFiles = navigator.canShare({
          files: [new File([''], 'comparison-status-card.png', { type: 'image/png' })],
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
      cancelled = true;
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose, sharePath, foodA.image, foodB.image]);

  const shortSummary =
    summaryText.length > 165 ? `${summaryText.slice(0, 165).replace(/\s+\S*$/, '')}...` : summaryText;
  const tierA = getRatingTierInfo(foodA.score);
  const tierB = getRatingTierInfo(foodB.score);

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

    buildComparisonStatusCardBlob({
      foodA,
      foodB,
      summaryText: shortSummary,
      siteUrlLabel,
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
  }, [isOpen, useStatusCard, foodA, foodB, shortSummary, siteUrlLabel, isEs, isHi, isTa]);

  if (!isOpen) return null;

  const cleanSiteName = (siteUrlLabel || '').replace(/^https?:\/\//i, '').trim() || 'Healthy Awareness';
  const getStatusCardBlob = () => {
    if (statusBlobRef.current) {
      return Promise.resolve(statusBlobRef.current);
    }
    return buildComparisonStatusCardBlob({
      foodA,
      foodB,
      summaryText: shortSummary,
      siteUrlLabel,
      isEs,
      isHi,
      isTa,
    });
  };

  const tierALabel = getLocalizedTierLabel(tierA.label, isEs, isHi, isTa);
  const tierBLabel = getLocalizedTierLabel(tierB.label, isEs, isHi, isTa);

  const plainComparisonText = isTa
    ? [
        `${foodA.name} vs ${foodB.name} — Healthy Awareness ஒப்பீடு`,
        `• ${foodA.name}: ஆரோக்கிய மதிப்பெண் ${foodA.score.toFixed(1)}/10 (${tierALabel}) | ${foodA.metrics.calories.formatted} | புரதம் ${foodA.metrics.protein.formatted} | நார்ச்சத்து ${foodA.metrics.fiber.formatted}`,
        `• ${foodB.name}: ஆரோக்கிய மதிப்பெண் ${foodB.score.toFixed(1)}/10 (${tierBLabel}) | ${foodB.metrics.calories.formatted} | புரதம் ${foodB.metrics.protein.formatted} | நார்ச்சத்து ${foodB.metrics.fiber.formatted}`,
        shortSummary,
        shareUrl,
      ].join('\n\n')
    : isHi
    ? [
        `${foodA.name} बनाम ${foodB.name} — Healthy Awareness तुलना`,
        `• ${foodA.name}: स्वास्थ्य रेटिंग ${foodA.score.toFixed(1)}/10 (${tierALabel}) | ${foodA.metrics.calories.formatted} | प्रोटीन ${foodA.metrics.protein.formatted} | फाइबर ${foodA.metrics.fiber.formatted}`,
        `• ${foodB.name}: स्वास्थ्य रेटिंग ${foodB.score.toFixed(1)}/10 (${tierBLabel}) | ${foodB.metrics.calories.formatted} | प्रोटीन ${foodB.metrics.protein.formatted} | फाइबर ${foodB.metrics.fiber.formatted}`,
        shortSummary,
        shareUrl,
      ].join('\n\n')
    : isEs
    ? [
        `${foodA.name} vs ${foodB.name} — Comparativa Healthy Awareness`,
        `• ${foodA.name}: Puntuación ${foodA.score.toFixed(1)}/10 (${tierALabel}) | ${foodA.metrics.calories.formatted} | Proteína ${foodA.metrics.protein.formatted} | Fibra ${foodA.metrics.fiber.formatted}`,
        `• ${foodB.name}: Puntuación ${foodB.score.toFixed(1)}/10 (${tierBLabel}) | ${foodB.metrics.calories.formatted} | Proteína ${foodB.metrics.protein.formatted} | Fibra ${foodB.metrics.fiber.formatted}`,
        shortSummary,
        shareUrl,
      ].join('\n\n')
    : [
        `${foodA.name} vs ${foodB.name} — Healthy Awareness Comparison`,
        `• ${foodA.name}: Health Rating ${foodA.score.toFixed(1)}/10 (${tierA.label}) | ${foodA.metrics.calories.formatted} | Protein ${foodA.metrics.protein.formatted} | Fiber ${foodA.metrics.fiber.formatted}`,
        `• ${foodB.name}: Health Rating ${foodB.score.toFixed(1)}/10 (${tierB.label}) | ${foodB.metrics.calories.formatted} | Protein ${foodB.metrics.protein.formatted} | Fiber ${foodB.metrics.fiber.formatted}`,
        shortSummary,
        shareUrl,
      ].join('\n\n');

  const emailSubject = isTa
    ? `${foodA.name} vs ${foodB.name} (${foodA.score.toFixed(1)} vs ${foodB.score.toFixed(1)} ஆரோக்கிய மதிப்பெண்) — Healthy Awareness`
    : isHi
    ? `${foodA.name} बनाम ${foodB.name} (${foodA.score.toFixed(1)} vs ${foodB.score.toFixed(1)} स्वास्थ्य स्कोर) — Healthy Awareness`
    : isEs
    ? `${foodA.name} vs ${foodB.name} (${foodA.score.toFixed(1)} vs ${foodB.score.toFixed(1)} Puntuación) — Healthy Awareness`
    : `${foodA.name} vs ${foodB.name} (${foodA.score.toFixed(1)} vs ${foodB.score.toFixed(1)} Health Rating) — Healthy Awareness`;
  const emailBody = plainComparisonText.replace(/\n\n/g, '\r\n\r\n');

  const handleCopyTemplate = async () => {
    const html = buildComparisonTemplateHtml({
      foodA,
      foodB,
      imgA: templateImages?.a || resolveAbsoluteAssetUrl(foodA.image, siteOrigin),
      imgB: templateImages?.b || resolveAbsoluteAssetUrl(foodB.image, siteOrigin),
      summaryText: shortSummary,
      shareUrl,
      siteUrlLabel,
      isEs,
      isHi,
      isTa,
    });
    const ok = await copyHtmlTemplateAndText(html, plainComparisonText);
    if (ok) {
      setCopiedMode('template');
      setTimeout(() => setCopiedMode(null), 2600);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedMode('link');
      setTimeout(() => setCopiedMode(null), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') return;
    const shareTitle = isTa
      ? `${foodA.name} vs ${foodB.name} — ஊட்டச்சத்து ஒப்பீடு`
      : isHi
      ? `${foodA.name} बनाम ${foodB.name} — पोषण तुलना`
      : isEs
      ? `${foodA.name} vs ${foodB.name} — Comparativa Nutricional`
      : `${foodA.name} vs ${foodB.name} — Nutrition Comparison`;
    try {
      if (useStatusCard) {
        const blob = await getStatusCardBlob();
        if (blob && typeof navigator.canShare === 'function') {
          const slug = `${foodA.id}-vs-${foodB.id}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
          const file = new File([blob], `${slug}-status-card.png`, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: shareTitle,
              text: isTa
                ? `${foodA.name} vs ${foodB.name}\nமுழு ஒப்பீட்டைப் பார்க்க - ${cleanSiteName}\n${shareUrl}`
                : isHi
                ? `${foodA.name} बनाम ${foodB.name}\nपूरी तुलना देखें - ${cleanSiteName}\n${shareUrl}`
                : isEs
                ? `${foodA.name} vs ${foodB.name}\nComparativa completa en - ${cleanSiteName}\n${shareUrl}`
                : `${foodA.name} vs ${foodB.name}\nFor full comparison visit - ${cleanSiteName}\n${shareUrl}`,
              url: shareUrl,
              files: [file],
            });
            return;
          }
        }
      }

      await navigator.share({
        title: shareTitle,
        text: plainComparisonText,
        url: shareUrl,
      });
    } catch {
      // User cancelled share sheet
    }
  };

  const handleDownloadStatusCard = async () => {
    setIsDownloading(true);
    try {
      const blob = await getStatusCardBlob();
      if (!blob) return;
      const slug = `${foodA.id}-vs-${foodB.id}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
      downloadBlobFile(blob, `${slug}-status-card.png`);
      trackAnalyticsEvent('status_card_download', {
        item_name: `${foodA.name} vs ${foodB.name}`,
        category: 'comparison',
        card_type: 'FOOD COMPARISON',
        comparison_ids: `${foodA.id}_vs_${foodB.id}`,
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `*${foodA.name} vs ${foodB.name}*\n• ${foodA.name}: ${foodA.score.toFixed(1)}/10 (${foodA.metrics.calories.formatted}, ${isTa ? 'புரதம்' : isHi ? 'प्रोटीन' : isEs ? 'Proteína' : 'Protein'} ${foodA.metrics.protein.formatted})\n• ${foodB.name}: ${foodB.score.toFixed(1)}/10 (${foodB.metrics.calories.formatted}, ${isTa ? 'புரதம்' : isHi ? 'प्रोटीन' : isEs ? 'Proteína' : 'Protein'} ${foodB.metrics.protein.formatted})\n${shareUrl}`
  )}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    isTa
      ? `${foodA.name} (${foodA.score.toFixed(1)}/10) vs ${foodB.name} (${foodB.score.toFixed(1)}/10) ஊட்டச்சத்து ஒப்பீடு:`
      : isHi
      ? `${foodA.name} (${foodA.score.toFixed(1)}/10) बनाम ${foodB.name} (${foodB.score.toFixed(1)}/10) पोषण तुलना:`
      : isEs
      ? `Comparativa nutricional de ${foodA.name} (${foodA.score.toFixed(1)}/10) vs ${foodB.name} (${foodB.score.toFixed(1)}/10):`
      : `${foodA.name} (${foodA.score.toFixed(1)}/10) vs ${foodB.name} (${foodB.score.toFixed(1)}/10) nutrition comparison:`
  )}&url=${encodeURIComponent(shareUrl)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;

  const comparedItems = [
    { food: foodA, tier: tierA, tierLabel: tierALabel },
    { food: foodB, tier: tierB, tierLabel: tierBLabel },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-comparison-modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${useStatusCard ? 'max-w-md' : 'max-w-lg'} bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden focus:outline-hidden my-auto`}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              {useStatusCard ? (
                <Smartphone className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Share2 className="w-4 h-4" aria-hidden="true" />
              )}
            </div>
            <h2 id="share-comparison-modal-title" className="text-base font-extrabold text-slate-900 dark:text-white">
              {useStatusCard
                ? isTa
                  ? 'WhatsApp / Instagram / Facebook ஒப்பீட்டு ஸ்டேட்டஸ் கார்டு'
                  : isHi
                  ? 'WhatsApp / Instagram / Facebook तुलना स्टेटस कार्ड'
                  : isEs
                  ? 'Tarjeta Comparativa para WhatsApp / Instagram / Facebook'
                  : 'WhatsApp / Instagram / Facebook Compare Status Card'
                : isTa
                ? 'உணவு ஒப்பீட்டைப் பகிர்க'
                : isHi
                ? 'आहार तुलना साझा करें'
                : isEs
                ? 'Compartir Comparativa de Alimentos'
                : 'Share Food Comparison'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isTa ? 'ஒப்பீட்டுப் பகிர்வு சாளரத்தை மூடு' : isHi ? 'तुलना संवाद बंद करें' : isEs ? 'Cerrar diálogo de comparativa' : 'Close comparison share dialog'}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {useStatusCard ? (
            <>
              <div className="flex items-center justify-center bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-3 border border-slate-200/70 dark:border-slate-800">
                {statusPreviewUrl ? (
                  <img
                    src={statusPreviewUrl}
                    alt={
                      isTa
                        ? `${foodA.name} vs ${foodB.name} 9:16 ஸ்டேட்டஸ் கார்டு முன்னோட்டம்`
                        : isHi
                        ? `${foodA.name} बनाम ${foodB.name} 9:16 स्टेटस कार्ड पूर्वावलोकन`
                        : isEs
                        ? `Vista previa de tarjeta comparativa 9:16 ${foodA.name} vs ${foodB.name}`
                        : `${foodA.name} vs ${foodB.name} 9:16 Status Card preview`
                    }
                    className="h-auto max-h-[60vh] w-auto max-w-full aspect-[9/16] rounded-xl shadow-md border border-slate-200/80 dark:border-slate-700/80 object-contain"
                  />
                ) : (
                  <div className="w-full max-w-[260px] aspect-[9/16] rounded-xl bg-emerald-50/70 dark:bg-slate-800 animate-pulse flex items-center justify-center text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    {isRenderingPreview
                      ? isTa ? 'முன்னோட்டம் தயாராகிறது...' : isHi ? 'पूर्वावलोकन तैयार हो रहा है...' : isEs ? 'Generando vista previa...' : 'Generating preview...'
                      : isTa ? 'ஸ்டேட்டஸ் கார்டு தயாராகிறது...' : isHi ? 'स्टेटस कार्ड तैयार हो रहा है...' : isEs ? 'Preparando tarjeta...' : 'Preparing Status Card...'}
                  </div>
                )}
              </div>

              <div className={`grid gap-2.5 ${supportsFileShare ? 'grid-cols-2' : 'grid-cols-1'}`}>
                <button
                  type="button"
                  onClick={handleDownloadStatusCard}
                  disabled={isDownloading || isRenderingPreview}
                  aria-label={isTa ? 'ஒப்பீட்டு ஸ்டேட்டஸ் கார்டைப் பதிவிறக்கவும்' : isHi ? 'तुलना स्टेटस कार्ड डाउनलोड करें' : isEs ? 'Descargar Tarjeta Comparativa' : 'Download Compare Status Card'}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isDownloading
                      ? isTa ? 'சேமிக்கப்படுகிறது...' : isHi ? 'सहेजा जा रहा है...' : isEs ? 'Guardando...' : 'Saving...'
                      : isTa ? 'ஒப்பீட்டு ஸ்டேட்டஸ் கார்டு' : isHi ? 'तुलना स्टेटस कार्ड डाउनलोड' : isEs ? 'Tarjeta Comparativa' : 'Compare Status Card'}
                  </span>
                </button>

                {supportsFileShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    disabled={isRenderingPreview}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>{isTa ? 'பகிர்க' : isHi ? 'साझा करें' : isEs ? 'Compartir' : 'Share'}</span>
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Rich Side-by-Side Comparison Card Template Preview */}
          <div className="rounded-2xl bg-gradient-to-b from-emerald-50 via-slate-50 to-emerald-100/70 dark:from-slate-800 dark:via-slate-900 dark:to-emerald-950/40 border border-emerald-200/80 dark:border-slate-700 p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">Healthy</span>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">Awareness</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 text-[9px] font-extrabold tracking-wider text-emerald-700 dark:text-emerald-300">
                {isTa ? 'உணவு ஒப்பீடு' : isHi ? 'आहार तुलना' : isEs ? 'COMPARATIVA DE ALIMENTOS' : 'FOOD COMPARISON'}
              </span>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 p-3 space-y-2.5">
              <div className="grid grid-cols-11 gap-2 items-stretch">
                {comparedItems.map(({ food, tier, tierLabel }, idx) => (
                  <React.Fragment key={food.id}>
                    {idx === 1 && (
                      <div className="col-span-1 flex items-center justify-center">
                        <span className="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-[10px] font-black flex items-center justify-center">
                          VS
                        </span>
                      </div>
                    )}
                    <div className="col-span-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 p-2.5 text-center space-y-1.5 flex flex-col items-center justify-between">
                      <div className="w-14 h-14 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700 p-1 flex items-center justify-center">
                        <img
                          src={withBasePath(food.image)}
                          alt={food.name}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = withBasePath('/fruits/images/apple.webp');
                          }}
                          className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
                        />
                      </div>
                      <div className="space-y-0.5 min-w-0 w-full">
                        <div className="text-[9px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 truncate">
                          {food.category}
                        </div>
                        <div className="text-xs font-black text-slate-900 dark:text-white truncate">
                          {food.name}
                        </div>
                      </div>
                      <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full border text-[9px] font-bold text-slate-700 dark:text-slate-200 ${tier.pillTintClass}`}>
                        <Star className="w-2.5 h-2.5 text-yellow-500 fill-yellow-500" aria-hidden="true" />
                        <strong className="text-slate-900 dark:text-white">{food.score.toFixed(1)}</strong>
                        <span className={`px-1 py-0.2 rounded-full text-[8px] font-extrabold ${tier.badgeClass}`}>
                          {tierLabel}
                        </span>
                      </span>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-tight">
                        {food.metrics.calories.formatted} • {food.metrics.protein.formatted} {isTa ? 'புரதம்' : isHi ? 'प्रोटीन' : isEs ? 'proteína' : 'protein'}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>

              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed text-center line-clamp-2">
                {shortSummary}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-800 dark:bg-emerald-900 px-3 py-2 text-center">
              <div className="text-xs font-extrabold text-white">{siteUrlLabel}</div>
              <div className="text-[10px] font-medium text-emerald-200 truncate">
                {isTa
                  ? `${foodA.name} மற்றும் ${foodB.name} ஊட்டச்சத்து விவரங்களை ஒப்பிடுக →`
                  : isHi
                  ? `${foodA.name} बनाम ${foodB.name} के पोषण तथ्यों की तुलना करें →`
                  : isEs
                  ? `Compara datos nutricionales de ${foodA.name} vs ${foodB.name} →`
                  : `Compare ${foodA.name} vs ${foodB.name} nutrition facts →`}
              </div>
            </div>
          </div>

          {/* Primary Actions */}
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
                    <span>{isTa ? 'கார்டு நகலானது!' : isHi ? 'कार्ड कॉपी हुआ!' : isEs ? '¡Plantilla copiada!' : 'Template Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isTa ? 'கார்டு மாதிரியை நகலெடு' : isHi ? 'कार्ड टेम्पलेट कॉपी करें' : isEs ? 'Copiar tarjeta' : 'Copy Card Template'}</span>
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
                    <span>{isTa ? 'இணைப்பு நகலானது!' : isHi ? 'लिंक कॉपी हुआ!' : isEs ? '¡Enlace copiado!' : 'Link Copied!'}</span>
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
                  <span>{isTa ? 'பகிர்க' : isHi ? 'साझा करें' : isEs ? 'Compartir' : 'Share'}</span>
                </button>
              )}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
              {isTa ? (
                <>
                  இரு உணவுக் கார்டுகள், ஊட்டச்சத்து மற்றும் இணைப்பிற்கு Gmail-இல் நகலெடுத்த மாதிரியை ஒட்ட (<kbd className="font-bold">Ctrl+V</kbd>) அழுத்தவும்.
                </>
              ) : isHi ? (
                <>
                  दोनों खाद्य कार्ड, पोषण और लिंक के लिए Gmail में कॉपी किए गए टेम्पलेट को पेस्ट (<kbd className="font-bold">Ctrl+V</kbd>) करें।
                </>
              ) : isEs ? (
                <>
                  Pega (<kbd className="font-bold">Ctrl+V</kbd>) la plantilla copiada en Gmail para incluir ambos alimentos, nutrientes y enlace.
                </>
              ) : (
                <>
                  Paste (<kbd className="font-bold">Ctrl+V</kbd>) the copied template in Gmail for both food cards, metrics &amp; link.
                </>
              )}
            </p>
          </div>

          {/* Direct Social Share */}
          <div className="space-y-2 pt-0.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {isTa ? 'நேரடியாகப் பகிர்க' : isHi ? 'सीधे साझा करें' : isEs ? 'Compartir directamente en' : 'Share Directly To'}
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
