'use client';

import { buildAbsoluteSiteUrl } from '@/utils/seoBase';
import { useTheme } from '@/utils/useTheme';
import { localizePath, type SupportedLocale } from '@/i18n/config';

import React, { useEffect, useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { HeroSection } from '../components/sections/HeroSection';
import { CategoryGrid } from '../components/sections/CategoryGrid';
import { TrendingAndPickSection } from '../components/sections/TrendingAndPickSection';
import { FoodDetailSection } from '../components/sections/FoodDetailSection';
import { AboutUsSection } from '../components/sections/AboutUsSection';
import { StatusCardsShowcaseSection } from '../components/sections/StatusCardsShowcaseSection';
import { HomeRecipesSection } from '../components/sections/HomeRecipesSection';
import { Footer } from '../components/layout/Footer';

import { useRouter } from 'next/navigation';
import {
  formatFoodForDailyPick,
  getRandomDailyPick,
  getRandomTrendingFoods,
  getTrendingFoodsByIds,
  DailyPickItem,
  DynamicTrendingItem,
} from '../utils/dynamicHomeData';
import { getCachedLocaleSpotlight, loadLocaleSpotlight } from '../utils/localeSpotlightLoader';
import type { FoodItem } from '../types/food';
import {
  getPreservedHomeSelection,
  isPreservingHomeOnLocaleSwitch,
  updatePreservedHomeSelection,
} from '../utils/localeScrollPreserver';
import { useVegMode } from '../utils/vegMode';
import { trackAnalyticsEvent } from '../utils/analytics';

interface HomeClientProps {
  initialDailyPick: DailyPickItem;
  initialTrendingFoods: DynamicTrendingItem[];
  initialSpotlightFood?: FoodItem;
  locale?: SupportedLocale;
}

export default function HomeClient({
  initialDailyPick,
  initialTrendingFoods,
  initialSpotlightFood,
  locale = 'en',
}: HomeClientProps) {
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [vegOnly] = useVegMode();
  const [activeNav, setActiveNav] = useState('Home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('nuts-seeds');
  const [dailyPick, setDailyPick] = useState<DailyPickItem>(initialDailyPick);
  const [trendingFoods, setTrendingFoods] = useState<DynamicTrendingItem[]>(initialTrendingFoods);
  const [selectedFoodId, setSelectedFoodId] = useState<string>(() =>
    initialDailyPick.id === 'almonds' ? 'avocado' : 'almonds'
  );

  useEffect(() => {
    let cancelled = false;
    const applySelections = () => {
      if (cancelled) return;
      const preserved = getPreservedHomeSelection();
      if (
        isPreservingHomeOnLocaleSwitch() &&
        preserved.vegOnly === vegOnly &&
        preserved.dailyPickId &&
        preserved.selectedFoodId &&
        Array.isArray(preserved.trendingIds) &&
        preserved.trendingIds.length > 0
      ) {
        setDailyPick(formatFoodForDailyPick(preserved.dailyPickId, locale));
        setSelectedFoodId(preserved.selectedFoodId);
        setTrendingFoods(getTrendingFoodsByIds(preserved.trendingIds, locale));
        return;
      }

      const freshPick = getRandomDailyPick(undefined, vegOnly, locale);
      const freshSpotlight = getRandomDailyPick(freshPick.id, vegOnly, locale);
      const freshTrending = getRandomTrendingFoods(freshPick.id, vegOnly, locale);
      setDailyPick(freshPick);
      setSelectedFoodId(freshSpotlight.id);
      setTrendingFoods(freshTrending);
      updatePreservedHomeSelection({
        vegOnly,
        dailyPickId: freshPick.slug || freshPick.id,
        selectedFoodId: freshSpotlight.id,
        trendingIds: freshTrending.map((t) => t.slug || t.id),
      });
    };

    if (locale === 'en' || getCachedLocaleSpotlight(locale)) {
      applySelections();
    } else {
      loadLocaleSpotlight(locale)
        .then(applySelections)
        .catch(applySelections);
    }

    return () => {
      cancelled = true;
    };
  }, [vegOnly, locale]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      router.push(`${localizePath('/search', locale)}?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'fruits') {
      router.push(localizePath('/healthy-foods/fruits', locale));
    } else if (categoryId === 'vegetables') {
      router.push(localizePath('/healthy-foods/vegetables', locale));
    } else if (categoryId === 'greens' || categoryId === 'spinach' || categoryId === 'keeraigal') {
      router.push(localizePath('/healthy-foods/greens', locale));
    } else if (categoryId === 'grains-cereals' || categoryId === 'grains') {
      router.push(localizePath('/healthy-foods/grains-cereals', locale));
    } else if (categoryId === 'groceries') {
      router.push(localizePath('/healthy-foods/groceries', locale));
    } else if (categoryId === 'nuts-seeds') {
      router.push(localizePath('/healthy-foods/nuts-seeds', locale));
    } else if (categoryId === 'fishes' || categoryId === 'fish-seafood' || categoryId === 'meat-seafood') {
      router.push(localizePath('/healthy-foods/fishes', locale));
    } else if (categoryId === 'meats' || categoryId === 'meat-poultry') {
      router.push(localizePath('/healthy-foods/meats', locale));
    } else if (categoryId === 'eggs') {
      router.push(localizePath('/healthy-foods/eggs', locale));
    } else if (categoryId === 'cooking-oils' || categoryId === 'oils') {
      router.push(localizePath('/healthy-foods/cooking-oils', locale));
    } else if (categoryId === 'beverages' || categoryId === 'drinks') {
      router.push(localizePath('/healthy-foods/beverages', locale));
    } else if (categoryId === 'sweeteners' || categoryId === 'sugars') {
      router.push(localizePath('/healthy-foods/sweeteners', locale));
    } else if (categoryId === 'millets') {
      router.push(localizePath('/healthy-foods/millets', locale));
    } else if (categoryId === 'pulses' || categoryId === 'dals' || categoryId === 'legumes') {
      router.push(localizePath('/healthy-foods/pulses', locale));
    } else if (categoryId === 'dairy' || categoryId === 'milk') {
      router.push(localizePath('/healthy-foods/dairy', locale));
    } else if (categoryId === 'seeds') {
      router.push(localizePath('/healthy-foods/seeds', locale));
    } else if (categoryId === 'spices' || categoryId === 'herbs' || categoryId === 'herbs-spices') {
      router.push(localizePath('/healthy-foods/spices', locale));
    } else if (categoryId === 'sprouts' || categoryId === 'microgreens') {
      router.push(localizePath('/healthy-foods/sprouts', locale));
    } else {
      router.push(localizePath(`/healthy-foods/${categoryId}`, locale));
    }
  };

  const handleSelectFood = (foodId: string) => {
    setSelectedFoodId(foodId);
    updatePreservedHomeSelection({ selectedFoodId: foodId });
    trackAnalyticsEvent('home_spotlight_select', {
      food_id: foodId,
      locale,
    });
    const foodDetailEl = document.getElementById('food-details-section');
    if (foodDetailEl) {
      foodDetailEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (navItem === 'Compare') {
      const compareEl = document.getElementById('compare');
      if (compareEl) compareEl.scrollIntoView({ behavior: 'smooth' });
    } else if (navItem === 'Foods') {
      router.push(localizePath('/healthy-foods', locale));
    } else if (navItem === 'AboutUs' || navItem === 'About Us') {
      router.push(localizePath('/about-us', locale));
    }
  };

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* SEO WebSite Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Healthy Awareness',
            url: buildAbsoluteSiteUrl('/'),
            description: 'Discover research-backed nutritional facts, health scores, and dietary benefits of foods.',
            potentialAction: {
              '@type': 'SearchAction',
              target: buildAbsoluteSiteUrl('/search/?q={search_term_string}'),
              'query-input': 'required name=search_term_string',
            },
          }),
        }}
      />

      {/* Top Sticky Navigation */}
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={handleNavClick}
        locale={locale}
      />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="flex-1 pt-4 pb-8 sm:pt-5 sm:pb-10 space-y-6 w-full min-w-0 max-w-full overflow-hidden">
        {/* Hero Section with Search & Banner */}
        <HeroSection onSearch={handleSearch} activeQuery={searchQuery} locale={locale} />

        {/* Horizontal Category Cards */}
        <CategoryGrid
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          locale={locale}
        />

        {/* About Us Overview Section */}
        <AboutUsSection locale={locale} />

        {/* Shareable WhatsApp & Instagram Status Cards Feature Spotlight */}
        <StatusCardsShowcaseSection locale={locale} />

        {/* Featured Healthy Recipes Section */}
        <HomeRecipesSection locale={locale} />

        {/* Trending Today & Daily Pick Spotlight */}
        <TrendingAndPickSection
          onSelectFood={handleSelectFood}
          dailyPick={dailyPick}
          trendingFoods={trendingFoods}
          locale={locale}
        />

        {/* Detailed Food Exploration Module */}
        <div id="food-details-section" className="scroll-mt-24">
          <FoodDetailSection
            foodId={selectedFoodId}
            initialFoodData={initialSpotlightFood}
            onSelectFood={handleSelectFood}
            locale={locale}
          />
        </div>
      </main>

      {/* Footer */}
      <Footer locale={locale} />
    </div>
  );
}
