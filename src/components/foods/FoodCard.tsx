'use client';

import React from 'react';
import { Droplets, Sun, Sparkles, Leaf, Zap, Milk, Wheat, HeartPulse } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { getLocaleFromPathname, localizePath, type SupportedLocale } from '@/i18n/config';
import { FruitProduct } from '../../data/fruitsData';
import { getFoodUrl } from '../../utils/foodUrl';
import { saveScrollPositionForPath } from '../../utils/useInfiniteScroll';
import { HealthRatingBadge } from '../ui/StarRating';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const withBasePath = (src: string) =>
  BASE_PATH && src && src.startsWith('/') && !src.startsWith(`${BASE_PATH}/`)
    ? `${BASE_PATH}${src}`
    : src;

interface FoodCardProps {
  item: FruitProduct;
  onSelectItem?: (itemId: string) => void;
  viewMode?: 'grid' | 'list';
  categoryContext?: string;
  locale?: SupportedLocale;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  item,
  onSelectItem,
  viewMode = 'grid',
  categoryContext,
  locale: propLocale,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const activeLocale = propLocale ?? getLocaleFromPathname(pathname || '/');
  const isEs = activeLocale === 'es';
  const isHi = activeLocale === 'hi';
  const isTa = activeLocale === 'ta';

  // If user is on a category page e.g. /healthy-foods/groceries or /es/healthy-foods/groceries,
  // preserve that category in the detail page URL!
  const rawParts = pathname ? pathname.split('/').filter(Boolean) : [];
  const pathParts = rawParts[0] === 'es' || rawParts[0] === 'hi' || rawParts[0] === 'ta' ? rawParts.slice(1) : rawParts;
  const detectedCategory =
    pathParts[0] === 'healthy-foods' && pathParts[1] && pathParts[1] !== item.id
      ? pathParts[1]
      : undefined;

  const currentCategory = categoryContext || detectedCategory || item.category;

  const handleCardClick = () => {
    saveScrollPositionForPath(pathname);
    if (onSelectItem) {
      onSelectItem(item.id);
    } else {
      router.push(localizePath(getFoodUrl(item.id, currentCategory), activeLocale));
    }
  };

  const getNutrientIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplets':
      case 'Water':
        return <Droplets className="w-3.5 h-3.5 text-sky-500 fill-sky-400" />;
      case 'Sun':
      case 'Lemon':
        return <Sun className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />;
      case 'Sparkles':
        return <Sparkles className="w-3.5 h-3.5 text-purple-500 fill-purple-400" />;
      case 'Leaf':
        return <Leaf className="w-3.5 h-3.5 text-emerald-500 fill-emerald-400" />;
      case 'Zap':
        return <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />;
      case 'Milk':
        return <Milk className="w-3.5 h-3.5 text-indigo-500" />;
      case 'Wheat':
        return <Wheat className="w-3.5 h-3.5 text-amber-600" />;
      case 'HeartPulse':
      case 'Heart':
        return <HeartPulse className="w-3.5 h-3.5 text-rose-500" />;
      default:
        return <Droplets className="w-3.5 h-3.5 text-emerald-500" />;
    }
  };

  const numericScore = Number(item.score) || 8.5;
  const isDangerScore = numericScore < 6;
  const isModerateScore = numericScore >= 6 && numericScore < 8;

  if (viewMode === 'list') {
    return (
      <div
        role="button"
        tabIndex={0}
        aria-label={
          isTa
            ? `${item.name} ஊட்டச்சத்து விவரங்களைக் காண்க`
            : isHi
            ? `${item.name} के पोषण विवरण देखें`
            : isEs
              ? `Ver detalles nutricionales de ${item.name}`
              : `View nutrition details for ${item.name}`
        }
        onClick={handleCardClick}
        onKeyDown={(e) => {
          if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            handleCardClick();
          }
        }}
        className={`group relative bg-white dark:bg-slate-900 rounded-3xl p-3 sm:p-4 border shadow-sm hover:shadow-xl hover:-translate-y-0.5 hover:z-30 focus-within:z-30 transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 cursor-pointer w-full max-w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${isDangerScore
            ? 'border-rose-300/90 dark:border-rose-800/80 hover:border-rose-400 dark:hover:border-rose-700'
            : 'border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
          }`}
      >
        {/* Left Thumbnail & Info */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1 w-full">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 p-1.5 shrink-0 flex items-center justify-center">
            <img
              src={withBasePath(item.image)}
              alt={item.name}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                (e.target as HTMLImageElement).src = withBasePath('/fruits/images/apple.webp');
              }}
              className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500 relative z-10"
            />
          </div>

          <div className="space-y-1 sm:space-y-1.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug">
                {item.name}
              </h3>
              <HealthRatingBadge
                score={numericScore}
                tooltipAlign="left"
                locale={activeLocale}
                wrapperClassName="shrink-0"
                pillClassName={`px-2 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-extrabold ${isDangerScore
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300'
                    : isModerateScore
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                      : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                  }`}
              >
                {numericScore.toFixed(1)}{' '}
                {isDangerScore
                  ? isTa ? 'குறைக்க / தவிர்க்க' : isHi ? 'सीमित / बचें' : isEs ? 'Moderar / Evitar' : 'Limit / Avoid'
                  : isTa ? 'மதிப்பீடு' : isHi ? 'रेटिंग' : isEs ? 'Puntuación' : 'Rating'}
              </HealthRatingBadge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed line-clamp-1 sm:line-clamp-2">
              {item.subtitle}
            </p>
            {/* Nutrient Badges */}
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {(item.nutrients || []).map((nut, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-[10px] sm:text-[11px] font-bold text-slate-700 dark:text-slate-300 shrink-0"
                >
                  {getNutrientIcon(nut.icon || '')}
                  <span>
                    {nut.value
                      ? (nut.label?.toLowerCase() === 'calories' ? nut.value : `${nut.label}: ${nut.value}`)
                      : nut.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={
        isTa
          ? `${item.name} ஊட்டச்சத்து விவரங்களைக் காண்க`
          : isHi
          ? `${item.name} के पोषण विवरण देखें`
          : isEs
            ? `Ver detalles nutricionales de ${item.name}`
            : `View nutrition details for ${item.name}`
      }
      onClick={handleCardClick}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleCardClick();
        }
      }}
      className={`group relative bg-white dark:bg-slate-900 rounded-3xl p-3 sm:p-3.5 border shadow-sm hover:shadow-xl hover:-translate-y-1 hover:z-30 focus-within:z-30 transition-all duration-300 flex flex-col justify-between h-full space-y-3 cursor-pointer w-full max-w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${isDangerScore
          ? 'border-rose-300/90 dark:border-rose-800/80 hover:border-rose-400 dark:hover:border-rose-700'
          : 'border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
        }`}
    >
      {/* Top Image Container - Responsive Aspect Ratio */}
      <div className="relative aspect-square w-full rounded-2xl bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 p-2.5 sm:p-3 shrink-0 flex items-center justify-center">
        <div className="w-full h-full rounded-xl overflow-hidden flex items-center justify-center">
          <img
            src={withBasePath(item.image)}
            alt={item.name}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              (e.target as HTMLImageElement).src = withBasePath('/fruits/images/apple.webp');
            }}
            className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500 relative z-10"
          />
        </div>

        {/* Rating Score Badge with Hover Legend */}
        <HealthRatingBadge
          score={numericScore}
          tooltipAlign="right"
          locale={activeLocale}
          wrapperClassName="absolute top-2.5 right-2.5 z-30"
          pillClassName={`px-2.5 py-1 rounded-xl text-white font-extrabold text-xs ${isDangerScore
              ? 'bg-rose-600'
              : isModerateScore
                ? 'bg-amber-600'
                : 'bg-emerald-600'
            }`}
        />
      </div>

      {/* Content Details - Fixed Text Height for Horizontal Title Alignment */}
      <div className="flex-1 flex flex-col justify-start space-y-1 px-1 min-w-0">
        <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 min-h-[2.5rem] sm:min-h-[2.75rem] leading-snug">
          {item.name}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium line-clamp-2 leading-relaxed h-9">
          {item.subtitle}
        </p>
      </div>

      {/* Nutrient Tag Chips - Fixed Bottom Baseline */}
      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80 px-1 shrink-0 overflow-hidden">
        {(item.nutrients || []).map((nut, idx) => (
          <div
            key={idx}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-[10px] sm:text-[11px] font-bold text-slate-700 dark:text-slate-300 shrink-0"
          >
            {getNutrientIcon(nut.icon || '')}
            <span>
              {nut.value
                ? (nut.label?.toLowerCase() === 'calories' ? nut.value : `${nut.label}: ${nut.value}`)
                : nut.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
