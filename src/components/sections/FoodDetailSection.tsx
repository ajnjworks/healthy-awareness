'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { FoodSidebarNav } from './FoodSidebarNav';
import { FoodHeaderCard } from './FoodHeaderCard';
import { HealthBenefitsGrid } from './HealthBenefitsGrid';
import { NutritionDashboard } from './NutritionDashboard';
import { BestTimeSection } from './BestTimeSection';
import { HealthScoreCard } from './HealthScoreCard';
import { FoodComparisonCard } from './FoodComparisonCard';
import { RecipeSuggestionsSection } from './RecipeSuggestionsSection';
import { QuickFactsBanner } from './QuickFactsBanner';
import { getShowcaseFood, getCategoryMeta } from '../../utils/dynamicHomeData';
import { getCachedLocaleSpotlight, loadLocaleSpotlight } from '../../utils/localeSpotlightLoader';
import { localizePath, type SupportedLocale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';
import type { FoodItem } from '../../types/food';

interface FoodDetailSectionProps {
  foodId?: string | null;
  initialFoodData?: FoodItem;
  onSelectFood: (foodId: string) => void;
  hideActions?: boolean;
  locale?: SupportedLocale;
}

export const FoodDetailSection: React.FC<FoodDetailSectionProps> = ({
  foodId,
  initialFoodData,
  onSelectFood,
  hideActions = true,
  locale = 'en',
}) => {
  const dict = getDictionary(locale);
  const [activeSection, setActiveSection] = useState('overview');
  const [spotlightVersion, setSpotlightVersion] = useState(() =>
    locale === 'en' || Boolean(getCachedLocaleSpotlight(locale)) ? 1 : 0
  );

  useEffect(() => {
    if (locale === 'en' || getCachedLocaleSpotlight(locale)) {
      setSpotlightVersion((v) => (v === 0 ? 1 : v));
      return;
    }
    let cancelled = false;
    loadLocaleSpotlight(locale).then(() => {
      if (!cancelled) setSpotlightVersion((v) => v + 1);
    });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  // Dynamically resolve showcase food record based on foodId and locale
  const foodData = useMemo(() => {
    if (!foodId) return null;
    if (
      locale !== 'en' &&
      !getCachedLocaleSpotlight(locale) &&
      initialFoodData &&
      initialFoodData.id === foodId
    ) {
      return initialFoodData;
    }
    return getShowcaseFood(foodId, locale);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [foodId, locale, spotlightVersion, initialFoodData]);

  if (!foodData) {
    return (
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="h-16 rounded-2xl shimmer-box border border-slate-200/80 dark:border-slate-800" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-3 hidden lg:block h-80 rounded-3xl shimmer-box border border-slate-200/80 dark:border-slate-800" />
            <div className="lg:col-span-9 space-y-6">
              <div className="h-80 rounded-3xl shimmer-box border border-slate-200/80 dark:border-slate-800" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="h-36 rounded-3xl shimmer-box" />
                <div className="h-36 rounded-3xl shimmer-box" />
                <div className="h-36 rounded-3xl shimmer-box" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const categoryMeta = getCategoryMeta(foodData.category);
  const categoryNames =
    locale !== 'en' && 'categoryNames' in dict
      ? (dict as { categoryNames: Record<string, string> }).categoryNames
      : undefined;
  const localizedCategoryName = categoryNames?.[categoryMeta.slug] ?? categoryMeta.name;
  const spotlightCopy =
    locale !== 'en' && 'spotlight' in dict
      ? (dict as { spotlight: { badge: string; viewAllPrefix: string; itemsLabel: string } }).spotlight
      : { badge: 'Featured Spotlight Food', viewAllPrefix: 'View all', itemsLabel: 'items' };

  const handleSectionClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Spotlight Category Navigation Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-emerald-50/80 via-white to-slate-50 dark:from-slate-900/90 dark:via-slate-900 dark:to-slate-800/80 border border-emerald-100/80 dark:border-slate-800 shadow-2xs mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-600/10 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <Sparkles className="w-4 h-4 fill-emerald-500" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {spotlightCopy.badge}
              </span>
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                {foodData.name} <span className="font-medium text-slate-500 dark:text-slate-400">• {localizedCategoryName}</span>
              </p>
            </div>
          </div>
          <Link
            href={localizePath(`/healthy-foods/${categoryMeta.slug}`, locale)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500 transition-colors shadow-2xs group"
          >
            <span>
              {spotlightCopy.viewAllPrefix} {localizedCategoryName} ({categoryMeta.count} {spotlightCopy.itemsLabel})
            </span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Sticky Sidebar Navigation */}
          <div className="lg:col-span-3 hidden lg:block">
            <FoodSidebarNav
              activeSection={activeSection}
              onSectionClick={handleSectionClick}
              locale={locale}
            />
          </div>

          {/* Right Main Content (9 cols) */}
          <div className="lg:col-span-9 space-y-8">
            {/* Header & Overview */}
            <div id="overview" className="scroll-mt-24">
              <FoodHeaderCard food={foodData} hideActions={hideActions} locale={locale} />
            </div>

            {/* Health Benefits Grid */}
            <div id="benefits" className="scroll-mt-24">
              <HealthBenefitsGrid benefits={foodData.benefits} />
            </div>
          </div>
        </div>

        {/* Full Width 12-Column Sections */}
        <div className="space-y-8 mt-8">
          {/* Nutrition (50%), Best Time (25%) & Health Score (25%) 12-Col Row */}
          <div id="nutrition" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-6 flex">
              <NutritionDashboard
                nutritionRings={foodData.nutritionRings}
                quickNutrients={foodData.quickNutrients}
                foodName={foodData.name}
                category={foodData.category}
                servingSize={foodData.type}
                calories={foodData.calories}
                locale={locale}
              />
            </div>
            <div className="lg:col-span-3 flex">
              <BestTimeSection bestTime={foodData.bestTime} locale={locale} />
            </div>
            <div className="lg:col-span-3 flex">
              <HealthScoreCard score={foodData.healthScore} locale={locale} />
            </div>
          </div>

          {/* Compare Foods (50%) & Delicious Recipes (50%) Dual Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6">
              <FoodComparisonCard
                target={foodData.comparison.target}
                competitor={foodData.comparison.competitor}
                locale={locale}
              />
            </div>
            <div className="lg:col-span-6 flex">
              <RecipeSuggestionsSection
                foodName={foodData.name}
                recipes={foodData.recipes}
                locale={locale}
              />
            </div>
          </div>

          {/* Category Discovery CTA Card */}
          <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-800 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                {locale === 'es'
                  ? 'Explora Más Alimentos Naturales'
                  : locale === 'hi'
                  ? 'अधिक प्राकृतिक आहार जानें'
                  : locale === 'ta'
                  ? 'மேலும் இயற்கை உணவுகளை அறியுங்கள்'
                  : 'Explore More Whole Foods'}
              </span>
              <h4 className="text-lg sm:text-xl font-extrabold tracking-tight">
                {locale === 'es'
                  ? `¿Buscas más opciones en ${localizedCategoryName}?`
                  : locale === 'hi'
                  ? `${localizedCategoryName} में और विकल्प खोज रहे हैं?`
                  : locale === 'ta'
                  ? `${localizedCategoryName} பிரிவில் மேலும் பல உணவுகளைத் தேடுகிறீர்களா?`
                  : `Looking for more in ${categoryMeta.name}?`}
              </h4>
              <p className="text-xs sm:text-sm text-emerald-100 max-w-xl">
                {locale === 'es'
                  ? `Explora nuestro directorio completo de ${categoryMeta.count} opciones de ${localizedCategoryName.toLowerCase()} con datos nutricionales, puntuaciones de salud y recomendaciones prácticas.`
                  : locale === 'hi'
                  ? `पोषण तथ्यों, स्वास्थ्य स्कोर और व्यावहारिक सुझावों के साथ ${localizedCategoryName} के ${categoryMeta.count} खाद्य पदार्थों की पूरी निर्देशिका देखें।`
                  : locale === 'ta'
                  ? `${localizedCategoryName} பிரிவில் உள்ள ${categoryMeta.count} உணவுகளின் ஊட்டச்சத்து தகவல்கள், ஆரோக்கிய மதிப்பெண் மற்றும் பயனுள்ள வழிகாட்டுதல்களைக் காண்க.`
                  : `Explore our complete directory of ${categoryMeta.count} verified ${categoryMeta.name.toLowerCase()} with research-backed nutrition facts, health scores, and dietary recommendations.`}
              </p>
            </div>
            <Link
              href={localizePath(`/healthy-foods/${categoryMeta.slug}`, locale)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-emerald-800 font-bold text-xs sm:text-sm hover:bg-emerald-50 transition-colors shadow-sm shrink-0"
            >
              <span>
                {locale === 'es'
                  ? `Ver todos en ${localizedCategoryName}`
                  : locale === 'hi'
                  ? `${localizedCategoryName} के सभी विकल्प देखें`
                  : locale === 'ta'
                  ? `அனைத்து ${localizedCategoryName} காண்க`
                  : `Browse all ${categoryMeta.name}`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Quick Facts Banner */}
          <QuickFactsBanner locale={locale} />
        </div>
      </div>
    </section>
  );
};
