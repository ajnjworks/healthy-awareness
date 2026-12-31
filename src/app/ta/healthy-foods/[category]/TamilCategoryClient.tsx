'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Flame,
  Search,
  Sparkles,
  Star,
  X,
  ArrowLeftRight,
  ChefHat,
  Clock,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { HeroBanner } from '@/components/common/HeroBanner';
import { SortDropdown, type SortOption } from '@/components/ui/SortDropdown';
import { useTheme } from '@/utils/useTheme';
import { scoreSmartMatch } from '@/utils/smartSearchMatcher';
import { isNonVegCategorySlug, useVegMode } from '@/utils/vegMode';
import { compareAbcBeveragePriority } from '@/utils/beveragesPriority';
import type {
  TamilCategoryFoodCard,
  TamilCategoryMeta,
} from '@/utils/tamilCategoryHelper';

interface TamilCategoryClientProps {
  meta: TamilCategoryMeta;
  foods: TamilCategoryFoodCard[];
  allCategories: Array<{ slug: string; name: string; count: number }>;
}

const SORT_OPTIONS: SortOption[] = [
  { value: 'score', label: 'உயர் ஆரோக்கிய மதிப்பீடு' },
  { value: 'name', label: 'பெயர்: அ முதல் ஔ' },
  { value: 'name-desc', label: 'பெயர்: எதிர் வரிசை' },
];

export default function TamilCategoryClient({
  meta,
  foods,
  allCategories,
}: TamilCategoryClientProps) {
  const { darkMode, toggleDarkMode } = useTheme();
  const [vegOnly] = useVegMode();
  const [activeNav, setActiveNav] = useState('Foods');
  const isBeverages = meta.slug === 'beverages';
  const sortOptions: SortOption[] = isBeverages
    ? [{ value: 'featured', label: 'சிறப்புத் தேர்வு (ABC)' }, ...SORT_OPTIONS]
    : SORT_OPTIONS;
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState(isBeverages ? 'featured' : 'score');

  const filteredFoods = useMemo(() => {
    const q = searchQuery.trim();
    const list = q
      ? foods.filter(
          (f) =>
            scoreSmartMatch(q, {
              name: f.name,
              secondary: [f.enName || '', f.id.replace(/-/g, ' '), f.type, f.badge],
              body: [f.bestFor, f.enBestFor || '', f.description],
            }).score > 0
        )
      : foods;

    return [...list].sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name, 'ta');
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name, 'ta');
      if (sortBy === 'featured' && isBeverages) {
        const abcCmp = compareAbcBeveragePriority(a.id, b.id);
        if (abcCmp !== 0) return abcCmp;
      }
      return b.score - a.score || a.name.localeCompare(b.name, 'ta');
    });
  }, [foods, searchQuery, sortBy, isBeverages]);

  const visibleCategories = vegOnly
    ? allCategories.filter((c) => !isNonVegCategorySlug(c.slug))
    : allCategories;
  const publishedCategories = visibleCategories.filter((c) => c.count > 0);

  return (
    <div lang="ta" className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors flex flex-col">
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        activeNav={activeNav}
        onNavClick={setActiveNav}
        locale="ta"
      />

      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full min-w-0">
        <Breadcrumb
          homeLabel="முகப்பு"
          homeHref="/ta/"
          items={[
            { label: 'ஆரோக்கிய உணவுகள்', path: '/ta/healthy-foods/' },
            { label: meta.name },
          ]}
        />

        <HeroBanner
          title={meta.name}
          subtitle={meta.description}
          heroImage={meta.bannerImage}
          heroAlt={`${meta.name} — ஊட்டச்சத்து வழிகாட்டி`}
          extraContent={
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {foods.length > 0
                    ? `${foods.length} தமிழ் உணவு வழிகாட்டிகள்`
                    : 'தமிழில் விரிவாக்கம் தொடர்கிறது'}
                </span>
              </span>
              <Link
                href="/ta/"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-emerald-400 transition-colors"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-emerald-600" />
                <span>தமிழ் முகப்பு</span>
              </Link>
            </div>
          }
        />

        {foods.length > 0 ? (
          <>
            {/* Search & Sort Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm">
              <div className="relative w-full sm:flex-1 sm:max-w-md">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="text"
                  aria-label={`${meta.name} பிரிவுக்குள் தேடுங்கள்`}
                  placeholder={`${meta.name} பிரிவில் தேடுங்கள் (எ.கா. நன்மைகள், வைட்டமின், நார்ச்சத்து)...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-600 text-xs sm:text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/25 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="தேடலை அழி"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-500 hover:text-slate-700 dark:text-slate-400 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {filteredFoods.length} உணவுகள்
                </span>
                <SortDropdown
                  value={sortBy}
                  onChange={setSortBy}
                  options={sortOptions}
                  label="வரிசைப்படுத்து:"
                  ariaLabel={`${meta.name} வரிசைப்படுத்து`}
                />
              </div>
            </div>

            {filteredFoods.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/90 dark:border-slate-800 shadow-sm text-center space-y-3">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {meta.name} பிரிவில் &ldquo;{searchQuery}&rdquo; என்பதற்குப் பொருந்தும் உணவுகள் எதுவும் இல்லை.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
                >
                  அனைத்தையும் காட்டு ({foods.length})
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredFoods.map((item) => (
                  <Link
                    key={item.id}
                    href={`/ta/healthy-foods/${item.categorySlug}/${item.id}/`}
                    className="group bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-3">
                      <div className="relative aspect-square w-full bg-white dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-center p-4 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/80 border border-amber-200/80 dark:border-amber-800 text-[11px] font-black text-amber-800 dark:text-amber-300">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                          <span>{item.score.toFixed(1)}</span>
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider uppercase bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800">
                          {item.badge}
                        </span>
                        <h2 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                          {item.name}
                        </h2>
                        <p className="text-xs text-slate-600 dark:text-slate-300 font-medium line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold">
                      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <Flame className="w-3.5 h-3.5 text-amber-500" />
                        <span>{item.calories}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-extrabold">
                        <span>விவரம் காண்க</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 max-w-xl mx-auto">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {meta.name} தமிழ் வழிகாட்டிகள் — விரைவில் வருகின்றன
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {meta.name} பிரிவில் உள்ள ஒவ்வொரு உணவின் ஊட்டச்சத்து விவரங்களையும் தூய தமிழில் தயாரித்து வருகிறோம். அதுவரை கீழே உள்ள வெளியிடப்பட்ட பிரிவுகளைப் பார்க்கலாம்.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {publishedCategories.slice(0, 8).map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/ta/healthy-foods/${cat.slug}/`}
                  className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200/80 dark:border-emerald-800 text-xs font-extrabold text-emerald-800 dark:text-emerald-300 transition-colors"
                >
                  {cat.name} ({cat.count})
                </Link>
              ))}
              <Link
                href="/ta/healthy-tips/"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <ChefHat className="w-3.5 h-3.5 text-emerald-600" />
                <span>ஆரோக்கிய குறிப்புகள்</span>
              </Link>
            </div>
          </div>
        )}

        {/* Explore All Tamil Categories Bar */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              அனைத்துத் தமிழ் உணவுப் பிரிவுகளையும் காண்க
            </h2>
            <Link
              href="/ta/healthy-foods/"
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              அனைத்தும் ({visibleCategories.length})
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {visibleCategories.map((cat) => {
              const isCurrent = cat.slug === meta.slug;
              return (
                <Link
                  key={cat.slug}
                  href={`/ta/healthy-foods/${cat.slug}/`}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                    isCurrent
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                  }`}
                >
                  {cat.name}
                  {cat.count > 0 ? ` (${cat.count})` : ''}
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <Footer locale="ta" />
    </div>
  );
}
