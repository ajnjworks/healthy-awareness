'use client';

import React, { useState } from 'react';
import { Download, Share2, ZoomIn } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { StarRating } from '../ui/StarRating';
import { FoodItem } from '../../types/food';
import { ImageLightboxModal } from '../modals/ImageLightboxModal';
import { ShareFoodModal } from '../modals/ShareFoodModal';
import { withBasePath } from '../../utils/shareUtils';
import type { SupportedLocale } from '../../i18n/config';

interface FoodHeaderCardProps {
  food: FoodItem;
  hideActions?: boolean;
  locale?: SupportedLocale;
}

export const FoodHeaderCard: React.FC<FoodHeaderCardProps> = ({
  food,
  hideActions = false,
  locale = 'en',
}) => {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const [shareModalMode, setShareModalMode] = useState<'share' | 'status' | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const botanical = (food as any).botanicalName;
  const subtitle = botanical
    ? `${botanical} • ${food.type || food.category}`
    : `${food.type || food.category || 'Nutrient-rich whole food'}`;

  const rawScore = Number((food as any).healthScore?.overall ?? (food as any).score ?? food.rating ?? 8.5);
  const numericScore = rawScore > 10 ? rawScore / 10 : rawScore;
  const isDanger = numericScore < 6;
  const isModerate = numericScore >= 6 && numericScore < 8;

  return (
    <div className="space-y-6">
      {/* Main Header Content: Image + Details */}
      <div
        className={`grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-7 border shadow-sm w-full max-w-full overflow-visible ${
          isDanger
            ? 'border-rose-300 dark:border-rose-800/80'
            : 'border-slate-200/90 dark:border-slate-800'
        }`}
      >
        {/* Left Food Image Container - Clickable with Subtle Enlarge Image Pill */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setIsLightboxOpen(true)}
          onKeyDown={(e) => {
            if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              setIsLightboxOpen(true);
            }
          }}
          className="md:col-span-5 relative aspect-square w-full max-w-full rounded-2xl overflow-hidden border border-slate-200/70 dark:border-slate-800 shadow-xs bg-slate-100/70 dark:bg-slate-800/60 p-4 sm:p-6 flex items-center justify-center group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-emerald-500"
          aria-label={`Enlarge ${food.name} image`}
        >
          <img
            src={withBasePath(food.image)}
            alt={food.name}
            onError={(e) => {
              (e.target as HTMLImageElement).src = withBasePath('/fruits/images/apple.webp');
            }}
            className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-102 transition-transform duration-300"
          />

          {/* Floating Zoom Button on Image */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsLightboxOpen(true);
            }}
            className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/85 dark:bg-slate-900/85 hover:bg-white dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200/80 dark:border-slate-700/80 shadow-md backdrop-blur-xs transition-all hover:scale-105 cursor-pointer flex items-center justify-center group/zoom"
            title="Zoom image"
            aria-label="Zoom image"
          >
            <ZoomIn className="w-4 h-4 transition-transform group-hover/zoom:scale-110" />
          </button>
        </div>

        {/* Right Info */}
        <div className="md:col-span-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight min-w-0">
              {food.name}
            </h1>

            {!hideActions && (
              <div className="flex flex-wrap items-center sm:justify-end gap-2 shrink-0 sm:mt-1">
                <div className="relative group/status">
                  <button
                    type="button"
                    onClick={() => setShareModalMode('status')}
                    className="status-card-glow inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-emerald-400/80 dark:border-emerald-500/80 bg-emerald-50 dark:bg-emerald-950/80 text-xs font-extrabold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/70 transition-all cursor-pointer"
                    aria-label={`Download WhatsApp, Instagram & Facebook Food Status Card for ${food.name}`}
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isEs ? 'Tarjeta de Alimento' : isHi ? 'फ़ूड स्टेटस कार्ड' : isTa ? 'உணவு நிலை அட்டை' : 'Food Status Card'}
                    </span>
                  </button>

                  <div
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-0 sm:left-1/2 sm:-translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold whitespace-nowrap shadow-lg border border-slate-700/70 opacity-0 translate-y-1 group-hover/status:opacity-100 group-hover/status:translate-y-0 group-focus-within/status:opacity-100 group-focus-within/status:translate-y-0 transition-all duration-150 z-30"
                  >
                    {isEs
                      ? 'Tarjeta de Alimento para WhatsApp / Instagram / Facebook'
                      : isHi
                      ? 'WhatsApp / Instagram / Facebook फ़ूड स्टेटस कार्ड'
                      : isTa
                      ? 'WhatsApp / Instagram / Facebook உணவு நிலை அட்டை'
                      : 'WhatsApp / Instagram / Facebook Food Status Card'}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShareModalMode('share')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300 dark:hover:border-emerald-800 transition-colors cursor-pointer shadow-2xs"
                  title={isEs ? `Compartir ${food.name}` : isHi ? `${food.name} साझा करें` : isTa ? `${food.name} பகிர்க` : `Share ${food.name}`}
                  aria-label={isEs ? `Compartir ${food.name}` : isHi ? `${food.name} साझा करें` : isTa ? `${food.name} பகிர்க` : `Share ${food.name}`}
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEs ? 'Compartir' : isHi ? 'साझा करें' : isTa ? 'பகிர்க' : 'Share'}</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Badge variant={isDanger ? 'danger' : isModerate ? 'warning' : 'superfood'} size="md">
              {food.badge}
            </Badge>
            <StarRating
              rating={numericScore}
              score={numericScore}
              showNumeric
              locale={locale}
            />
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            {food.description}
          </p>

          {/* Quick Metadata Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-700/60 space-y-0.5 min-w-0">
              <span className="block text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {isEs ? 'Tipo' : isHi ? 'प्रकार' : isTa ? 'வகை' : 'Type'}
              </span>
              <p className="text-sm font-bold text-slate-900 dark:text-white break-words">{food.type}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-700/60 space-y-0.5 min-w-0">
              <span className="block text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {isEs ? 'Origen' : isHi ? 'मूल स्रोत' : isTa ? 'பிறப்பிடம்' : 'Origin'}
              </span>
              <p className="text-sm font-bold text-slate-900 dark:text-white break-words">{food.origin}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-700/60 space-y-0.5 min-w-0">
              <span className="block text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {isEs ? 'Calorías' : isHi ? 'कैलोरी' : isTa ? 'கலோரிகள்' : 'Calories'}
              </span>
              <p className="text-sm font-bold text-slate-900 dark:text-white break-words">{food.calories}</p>
            </div>
            <div
              className={`p-3 rounded-2xl border space-y-0.5 min-w-0 ${
                isDanger
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/70'
                  : 'bg-slate-50 dark:bg-slate-800/60 border-slate-100 dark:border-slate-700/60'
              }`}
            >
              <span
                className={`block text-[11px] font-semibold uppercase tracking-wider ${
                  isDanger ? 'text-rose-600 dark:text-rose-400' : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {isDanger
                  ? isEs
                    ? 'Precaución'
                    : isHi
                    ? 'सावधानी नोट'
                    : isTa
                    ? 'கவனக்குறிப்பு'
                    : 'Awareness Note'
                  : isEs
                  ? 'Ideal Para'
                  : isHi
                  ? 'किसके लिए उत्तम'
                  : isTa
                  ? 'எதற்கு சிறந்தது'
                  : 'Best For'}
              </span>
              <p className={`text-sm font-bold break-words ${isDanger ? 'text-rose-900 dark:text-rose-200' : 'text-slate-900 dark:text-white'}`}>
                {food.bestFor}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Size Image Popup Lightbox */}
      <ImageLightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        imageSrc={food.image}
        imageAlt={food.name}
        title={food.name}
        subtitle={subtitle}
        badge={food.badge}
      />

      {/* Rich Food Share & Status Card Modal */}
      <ShareFoodModal
        isOpen={shareModalMode !== null}
        onClose={() => setShareModalMode(null)}
        title={food.name}
        description={food.description}
        imageSrc={food.image}
        healthRating={numericScore}
        category={food.category || food.type}
        useStatusCard={shareModalMode === 'status'}
        tags={[
          food.badge,
          ...(((food as any).quickNutrients || [])
            .filter((n: { label?: string; value?: string }) =>
              n?.label && n?.value && !['fat', 'sugars'].includes(n.label.toLowerCase())
            )
            .slice(0, 3)
            .map((n: { label: string; value: string }) =>
              n.label.toLowerCase() === 'calories' ? n.value : `${n.label}: ${n.value}`
            )),
        ].filter(Boolean).slice(0, 4)}
      />
    </div>
  );
};
