'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Share2,
  Copy,
  Check,
  Link as LinkIcon,
  Star,
  ExternalLink,
} from 'lucide-react';
import type { ComparedFoodData } from '../../utils/foodComparisonHelper';
import {
  getSiteOriginLabel,
  withBasePath,
  escapeHtml,
  getRatingTierInfo,
  copyHtmlTemplateAndText,
  resolveAbsoluteAssetUrl,
} from '../../utils/shareUtils';

interface ShareComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  foodA: ComparedFoodData;
  foodB: ComparedFoodData;
  summaryText: string;
}

function buildComparisonTemplateHtml(opts: {
  foodA: ComparedFoodData;
  foodB: ComparedFoodData;
  imgA: string;
  imgB: string;
  summaryText: string;
  shareUrl: string;
  siteUrlLabel: string;
}): string {
  const renderFoodCell = (food: ComparedFoodData, imgUrl: string) => {
    const tier = getRatingTierInfo(food.score);
    return `<td style="width:46%;vertical-align:top;padding:12px;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;text-align:center;">
      <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(food.name)}" width="84" height="84" style="display:block;margin:0 auto 8px;width:84px;height:84px;object-fit:contain;border-radius:12px;background-color:#ffffff;border:1px solid #e2e8f0;padding:4px;" />
      <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#059669;letter-spacing:0.5px;">${escapeHtml(food.category)}</div>
      <div style="font-size:15px;font-weight:900;color:#0f172a;margin:2px 0 6px;">${escapeHtml(food.name)}</div>
      <div style="display:inline-block;padding:3px 8px;border-radius:999px;background-color:${tier.pillBgHex};border:1px solid ${tier.pillBorderHex};font-size:10px;font-weight:700;color:#334155;">
        Health Rating <span style="color:#eab308;">&#9733;</span> <strong style="color:#0f172a;">${food.score.toFixed(1)}</strong>
        <span style="display:inline-block;padding:1px 6px;border-radius:999px;background-color:${tier.tierBgHex};color:#ffffff;font-size:9px;font-weight:800;margin-left:3px;">${tier.label}</span>
      </div>
      <div style="margin-top:8px;font-size:11px;color:#475569;line-height:1.5;">
        ${escapeHtml(food.metrics.calories.formatted)} &bull; Protein: ${escapeHtml(food.metrics.protein.formatted)}<br/>
        Fiber: ${escapeHtml(food.metrics.fiber.formatted)}
      </div>
    </td>`;
  };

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
            <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#ffffff;border:1px solid #a7f3d0;color:#047857;font-size:10px;font-weight:800;letter-spacing:0.6px;">FOOD COMPARISON</span>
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
            <div style="color:#a7f3d0;font-size:11px;font-weight:600;margin-top:2px;">Compare ${escapeHtml(opts.foodA.name)} vs ${escapeHtml(opts.foodB.name)} nutrition facts &rarr;</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`;
}

export const ShareComparisonModal: React.FC<ShareComparisonModalProps> = ({
  isOpen,
  onClose,
  foodA,
  foodB,
  summaryText,
}) => {
  const [copiedMode, setCopiedMode] = useState<'template' | 'link' | null>(null);
  const [supportsMobileShare, setSupportsMobileShare] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [siteOrigin, setSiteOrigin] = useState('');
  const [siteUrlLabel, setSiteUrlLabel] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setShareUrl(window.location.href);
    setSiteOrigin(window.location.origin);
    setSiteUrlLabel(getSiteOriginLabel());

    const hasShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
    const isTouchDevice =
      ('ontouchstart' in window || navigator.maxTouchPoints > 0) && window.innerWidth < 1024;
    setSupportsMobileShare(hasShare && isTouchDevice);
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

  const shortSummary =
    summaryText.length > 165 ? `${summaryText.slice(0, 165).replace(/\s+\S*$/, '')}...` : summaryText;
  const tierA = getRatingTierInfo(foodA.score);
  const tierB = getRatingTierInfo(foodB.score);

  const plainComparisonText = [
    `${foodA.name} vs ${foodB.name} — Healthy Awareness Comparison`,
    `• ${foodA.name}: Health Rating ${foodA.score.toFixed(1)}/10 (${tierA.label}) | ${foodA.metrics.calories.formatted} | Protein ${foodA.metrics.protein.formatted} | Fiber ${foodA.metrics.fiber.formatted}`,
    `• ${foodB.name}: Health Rating ${foodB.score.toFixed(1)}/10 (${tierB.label}) | ${foodB.metrics.calories.formatted} | Protein ${foodB.metrics.protein.formatted} | Fiber ${foodB.metrics.fiber.formatted}`,
    shortSummary,
    shareUrl,
  ].join('\n\n');

  const emailSubject = `${foodA.name} vs ${foodB.name} (${foodA.score.toFixed(1)} vs ${foodB.score.toFixed(1)} Health Rating) — Healthy Awareness`;
  const emailBody = plainComparisonText.replace(/\n\n/g, '\r\n\r\n');

  const handleCopyTemplate = async () => {
    const html = buildComparisonTemplateHtml({
      foodA,
      foodB,
      imgA: resolveAbsoluteAssetUrl(foodA.image, siteOrigin),
      imgB: resolveAbsoluteAssetUrl(foodB.image, siteOrigin),
      summaryText: shortSummary,
      shareUrl,
      siteUrlLabel,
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
    try {
      await navigator.share({
        title: `${foodA.name} vs ${foodB.name} — Nutrition Comparison`,
        text: plainComparisonText,
        url: shareUrl,
      });
    } catch {
      // User cancelled share sheet
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `*${foodA.name} vs ${foodB.name}*\n• ${foodA.name}: ${foodA.score.toFixed(1)}/10 (${foodA.metrics.calories.formatted}, Protein ${foodA.metrics.protein.formatted})\n• ${foodB.name}: ${foodB.score.toFixed(1)}/10 (${foodB.metrics.calories.formatted}, Protein ${foodB.metrics.protein.formatted})\n${shareUrl}`
  )}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${foodA.name} (${foodA.score.toFixed(1)}/10) vs ${foodB.name} (${foodB.score.toFixed(1)}/10) nutrition comparison:`)}&url=${encodeURIComponent(shareUrl)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;

  const comparedItems = [
    { food: foodA, tier: tierA },
    { food: foodB, tier: tierB },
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
        className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden focus:outline-hidden my-auto"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Share2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <h2 id="share-comparison-modal-title" className="text-base font-extrabold text-slate-900 dark:text-white">
              Share Food Comparison
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison share dialog"
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Rich Side-by-Side Comparison Card Template Preview */}
          <div className="rounded-2xl bg-gradient-to-b from-emerald-50 via-slate-50 to-emerald-100/70 dark:from-slate-800 dark:via-slate-900 dark:to-emerald-950/40 border border-emerald-200/80 dark:border-slate-700 p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">Healthy</span>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">Awareness</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 text-[9px] font-extrabold tracking-wider text-emerald-700 dark:text-emerald-300">
                FOOD COMPARISON
              </span>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 p-3 space-y-2.5">
              <div className="grid grid-cols-11 gap-2 items-stretch">
                {comparedItems.map(({ food, tier }, idx) => (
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
                          {tier.label}
                        </span>
                      </span>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-tight">
                        {food.metrics.calories.formatted} • {food.metrics.protein.formatted} protein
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
                Compare {foodA.name} vs {foodB.name} nutrition facts &rarr;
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
              Paste (<kbd className="font-bold">Ctrl+V</kbd>) the copied template in Gmail for both food cards, metrics &amp; link.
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
        </div>
      </div>
    </div>
  );
};
