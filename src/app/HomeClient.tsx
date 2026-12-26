'use client';

import { buildAbsoluteSiteUrl } from '@/utils/seoBase';
import { useTheme } from '@/utils/useTheme';
import { localizePath, type SupportedLocale } from '@/i18n/config';

import React, { useState } from 'react';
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
  getRandomDailyPick,
  getRandomTrendingFoods,
  DailyPickItem,
  DynamicTrendingItem,
} from '../utils/dynamicHomeData';

interface HomeClientProps {
  initialDailyPick: DailyPickItem;
  initialTrendingFoods: DynamicTrendingItem[];
  locale?: SupportedLocale;
}

export default function HomeClient({
  initialDailyPick,
  initialTrendingFoods,
  locale = 'en',
}: HomeClientProps) {
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('nuts-seeds');
  const [dailyPick, setDailyPick] = useState<DailyPickItem>(initialDailyPick);
  const [trendingFoods, setTrendingFoods] = useState<DynamicTrendingItem[]>(initialTrendingFoods);
  const [selectedFoodId, setSelectedFoodId] = useState<string>(initialDailyPick.id);

  const handleRefreshPick = () => {
    const newPick = getRandomDailyPick(dailyPick?.id);
    setDailyPick(newPick);
    setSelectedFoodId(newPick.id);
  };

  const handleRefreshTrending = () => {
    setTrendingFoods(getRandomTrendingFoods(dailyPick?.id));
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      router.push(`${localizePath('/search', locale)}?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'fruits') {
      router.push('/healthy-foods/fruits');
    } else if (categoryId === 'vegetables') {
      router.push('/healthy-foods/vegetables');
    } else if (categoryId === 'greens' || categoryId === 'spinach' || categoryId === 'keeraigal') {
      router.push('/healthy-foods/greens');
    } else if (categoryId === 'grains-cereals' || categoryId === 'grains') {
      router.push('/healthy-foods/grains-cereals');
    } else if (categoryId === 'groceries') {
      router.push('/healthy-foods/groceries');
    } else if (categoryId === 'nuts-seeds') {
      router.push('/healthy-foods/nuts-seeds');
    } else if (categoryId === 'fishes' || categoryId === 'fish-seafood' || categoryId === 'meat-seafood') {
      router.push('/healthy-foods/fishes');
    } else if (categoryId === 'meats' || categoryId === 'meat-poultry') {
      router.push('/healthy-foods/meats');
    } else if (categoryId === 'eggs') {
      router.push('/healthy-foods/eggs');
    } else if (categoryId === 'cooking-oils' || categoryId === 'oils') {
      router.push('/healthy-foods/cooking-oils');
    } else if (categoryId === 'beverages' || categoryId === 'drinks') {
      router.push('/healthy-foods/beverages');
    } else if (categoryId === 'sweeteners' || categoryId === 'sugars') {
      router.push('/healthy-foods/sweeteners');
    } else if (categoryId === 'millets') {
      router.push('/healthy-foods/millets');
    } else if (categoryId === 'pulses' || categoryId === 'dals' || categoryId === 'legumes') {
      router.push('/healthy-foods/pulses');
    } else if (categoryId === 'dairy' || categoryId === 'milk') {
      router.push('/healthy-foods/dairy');
    } else if (categoryId === 'seeds') {
      router.push('/healthy-foods/seeds');
    } else if (categoryId === 'spices' || categoryId === 'herbs' || categoryId === 'herbs-spices') {
      router.push('/healthy-foods/spices');
    } else if (categoryId === 'sprouts' || categoryId === 'microgreens') {
      router.push('/healthy-foods/sprouts');
    } else {
      router.push(`/healthy-foods/${categoryId}`);
    }
  };

  const handleSelectFood = (foodId: string) => {
    setSelectedFoodId(foodId);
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
          onRefreshPick={handleRefreshPick}
          onRefreshTrending={handleRefreshTrending}
          locale={locale}
        />

        {/* Detailed Food Exploration Module */}
        <div id="food-details-section" className="scroll-mt-24">
          <FoodDetailSection
            foodId={selectedFoodId}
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
