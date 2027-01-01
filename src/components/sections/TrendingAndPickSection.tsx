'use client';

import React from 'react';
import Link from 'next/link';
import { Award, Flame, Star, CheckCircle2, ArrowRight, ChevronRight } from 'lucide-react';
import { TrendingCard } from './TrendingCard';
import { DailyPickItem, DynamicTrendingItem } from '../../utils/dynamicHomeData';
import { getFoodUrl } from '../../utils/foodUrl';
import type { SupportedLocale } from '@/i18n/config';
import { localizePath } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';

interface TrendingAndPickSectionProps {
  onSelectFood: (foodId: string) => void;
  dailyPick?: DailyPickItem | null;
  trendingFoods?: DynamicTrendingItem[] | null;
  locale?: SupportedLocale;
}

export const TrendingAndPickSection: React.FC<TrendingAndPickSectionProps> = ({
  onSelectFood,
  dailyPick,
  trendingFoods,
  locale = 'en',
}) => {
  const dict = getDictionary(locale);
  const pick = dailyPick;
  const trendingList = trendingFoods;
  const catNames =
    locale !== 'en' && 'categoryNames' in dict
      ? (dict as { categoryNames: Record<string, string> }).categoryNames
      : undefined;
  const localizedPickCategory =
    (pick && catNames?.[pick.categorySlug]) || pick?.categoryDisplayName;
  const pickHref = pick
    ? localizePath(getFoodUrl(pick.slug || pick.id, pick.routeCategorySlug || pick.categorySlug), locale)
    : localizePath('/healthy-foods', locale);

  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Container: Trending Today */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800/80 shadow-sm flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {dict.trending.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={localizePath('/healthy-foods', locale)}
                  className="text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-0.5 cursor-pointer"
                >
                  {dict.trending.viewAll} <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* 5 Columns Grid for Trending Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
              {trendingList ? (
                trendingList.map((item: any) => (
                  <TrendingCard
                    key={item.id}
                    id={item.id}
                    href={localizePath(
                      getFoodUrl(item.slug || item.id, item.routeCategorySlug || item.categorySlug),
                      locale
                    )}
                    name={item.name}
                    badge={item.badge}
                    badgeType={item.badgeType}
                    views={item.views}
                    image={item.image}
                    category={item.category}
                    categorySlug={item.categorySlug}
                    onClick={onSelectFood}
                  />
                ))
              ) : (
                Array.from({ length: 5 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl shimmer-box border border-slate-200/80 dark:border-slate-800 h-48 sm:h-52"
                  />
                ))
              )}
            </div>
          </div>

          {/* Right Container: Daily Healthy Pick */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800/80 shadow-sm flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" aria-hidden="true" />
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {dict.trending.dailyPick}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {pick && (
                  <Link
                    href={pickHref}
                    className="px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-800/70 text-[10px] font-extrabold text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60 transition-colors cursor-pointer"
                    title={
                      locale === 'ta'
                        ? 'இந்த உணவின் முழு விவரங்களைப் பார்க்க'
                        : locale === 'hi'
                        ? 'इस आहार का पूरा विवरण देखें'
                        : locale === 'es'
                        ? 'Ir al perfil completo'
                        : 'Open food nutrition page'
                    }
                  >
                    {locale === 'ta'
                      ? 'சிறப்புத் தேர்வு'
                      : locale === 'hi'
                      ? 'आज की पसंद'
                      : locale === 'es'
                      ? 'Selección'
                      : 'Spotlight'}
                  </Link>
                )}
                {pick && (
                  <Link
                    href={localizePath(`/healthy-foods/${pick.categorySlug}`, locale)}
                    className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-0.5 cursor-pointer"
                  >
                    {locale === 'ta'
                      ? `அனைத்து ${localizedPickCategory}`
                      : locale === 'hi'
                      ? `सभी ${localizedPickCategory}`
                      : locale === 'es'
                      ? `Ver ${localizedPickCategory}`
                      : `All ${pick.categoryDisplayName}`}{' '}
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>

            {/* Featured Daily Pick Card Layout */}
            {pick ? (
            <div className="grid grid-cols-12 gap-4 items-center flex-1">
              {/* Daily Pick Image Showcase */}
              <Link
                href={pickHref}
                className="col-span-5 relative aspect-square rounded-2xl overflow-hidden shadow-xs border border-slate-200/70 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-800/60 p-2 flex items-center justify-center cursor-pointer group"
                title={
                  locale === 'ta'
                    ? `${pick.name} விவரங்களைக் காண சொடுக்கவும்`
                    : locale === 'hi'
                    ? `${pick.name} का विवरण देखने के लिए क्लिक करें`
                    : locale === 'es'
                    ? `Haz clic para ver detalles de ${pick.name}`
                    : `Click to view ${pick.name} details`
                }
              >
                <img
                  src={pick.image}
                  alt={pick.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
                  }}
                  className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal transform group-hover:scale-105 transition-transform duration-500"
                />
              </Link>

              {/* Details & Bullet Points */}
              <div className="col-span-7 space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 px-2 py-0.5 rounded-md border border-emerald-200/50 dark:border-emerald-800/50">
                      {localizedPickCategory}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {pick.badge}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight line-clamp-1">
                    {pick.name}
                  </h3>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400 ml-1">
                      {pick.rating || 5.0}
                    </span>
                  </div>
                </div>

                <ul className="space-y-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {pick.bullets.slice(0, 4).map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1 flex flex-wrap items-center gap-2">
                  <Link
                    href={pickHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 shadow-xs transition-colors"
                  >
                    <span>{dict.trending.learnMore}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={localizePath(`/healthy-foods/${pick.categorySlug}`, locale)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-colors bg-white dark:bg-slate-800/80 shadow-2xs"
                  >
                    <span>
                      {locale === 'ta'
                        ? `அனைத்து ${localizedPickCategory} காண்க`
                        : locale === 'hi'
                        ? `सभी ${localizedPickCategory} देखें`
                        : locale === 'es'
                        ? `Ver todos (${localizedPickCategory})`
                        : `View all ${pick.categoryDisplayName}`}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
            ) : (
              <div className="grid grid-cols-12 gap-4 items-center flex-1">
                <div className="col-span-5 aspect-square rounded-2xl shimmer-box" />
                <div className="col-span-7 space-y-3">
                  <div className="h-4 w-24 rounded shimmer-box" />
                  <div className="h-7 w-40 rounded-md shimmer-box" />
                  <div className="space-y-2 pt-1">
                    <div className="h-3 w-full rounded shimmer-box" />
                    <div className="h-3 w-5/6 rounded shimmer-box" />
                    <div className="h-3 w-4/5 rounded shimmer-box" />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <div className="h-8 w-24 rounded-xl shimmer-box" />
                    <div className="h-8 w-28 rounded-xl shimmer-box" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
