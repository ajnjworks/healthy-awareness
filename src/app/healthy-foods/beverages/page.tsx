'use client';

import { useTheme } from '@/utils/useTheme';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { Breadcrumb } from '../../../components/common/Breadcrumb';
import { FoodListingBanner } from '../../../components/foods/FoodListingBanner';
import { FoodSubCategoryBar } from '../../../components/foods/FoodSubCategoryBar';
import { FoodCard } from '../../../components/foods/FoodCard';
import { FoodFilterSidebar, SeasonalPickItem } from '../../../components/foods/FoodFilterSidebar';
import { FoodListingControls, matchesFoodSearch } from '../../../components/foods/FoodListingControls';
import { FoodEmptyState } from '../../../components/foods/FoodEmptyState';
import { InfiniteScrollSentinel } from '../../../components/foods/InfiniteScrollSentinel';
import { useInfiniteScroll } from '../../../utils/useInfiniteScroll';
import { BEVERAGES_LIST, BEVERAGES_SUB_CATEGORIES } from '../../../data/beveragesData';
import { ChevronDown, Sparkles } from 'lucide-react';

const BEVERAGES_SEASONAL_PICKS: SeasonalPickItem[] = [
  {
    id: 'mosambi-juice',
    name: 'Fresh Mosambi Juice (Sweet Lime)',
    tag: 'Gentle Alkaline Citrus',
    description: 'Iconic street-side sweet lime press; low-acid, vitamin C-rich hydration that is exceptionally gentle on the stomach',
    image: '/beverages/images/mosambi-juice.webp',
    tagBg: 'bg-lime-200/60 text-lime-800 dark:bg-lime-900/80 dark:text-lime-300',
  },
  {
    id: 'watermelon-juice',
    name: 'Pure Fresh Watermelon Juice',
    tag: '92% Structured Hydration',
    description: '100% pure cold-pressed ruby melon nectar packed with natural L-citrulline and bioavailable lycopene for athletic recovery',
    image: '/beverages/images/watermelon-juice.webp',
    tagBg: 'bg-rose-200/60 text-rose-800 dark:bg-rose-900/80 dark:text-rose-300',
  },
  {
    id: 'abc-juice',
    name: 'ABC Miracle Juice',
    tag: 'Miracle Detox Drink',
    description: 'Fresh apple, beetroot, and carrot press delivering betalains, beta-carotene, and natural iron for radiant skin and cellular vitality',
    image: '/beverages/images/abc-juice.webp',
    tagBg: 'bg-red-200/60 text-red-800 dark:bg-red-900/80 dark:text-red-300',
  },
  {
    id: 'sugarcane-juice',
    name: 'Raw Sugarcane Juice (Ganna)',
    tag: 'Natural Electrolyte Energy',
    description: 'Freshly crushed raw cane with ginger and lemon; packed with magnesium, calcium, and iron for rapid liver and stamina replenishment',
    image: '/beverages/images/sugarcane-juice.webp',
    tagBg: 'bg-amber-200/60 text-amber-800 dark:bg-amber-900/80 dark:text-amber-300',
  },
];

export default function BeveragesListingPage() {
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Foods');
  const [selectedSubCat, setSelectedSubCat] = useState('all');
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      router.push('/');
    } else if (navItem === 'Foods') {
      router.push('/healthy-foods');
    } else {
      router.push('/');
    }
  };

  const handleToggleBenefit = (benefitId: string) => {
    setSelectedBenefits((prev) =>
      prev.includes(benefitId)
        ? prev.filter((id) => id !== benefitId)
        : [...prev, benefitId]
    );
  };

  const handleClearAll = () => {
    setSelectedBenefits([]);
    setSelectedSubCat('all');
    setSearchQuery('');
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const filteredItems = BEVERAGES_LIST.filter((item: any) => {
    if (selectedSubCat !== 'all' && item.category !== selectedSubCat) {
      return false;
    }

    if (selectedBenefits.length > 0) {
      const hasBenefit = selectedBenefits.some((bId) => {
        if (Array.isArray(item.benefits)) {
          if (
            item.benefits.some((b: any) => {
              const val = typeof b === 'string' ? b : b?.id || b?.name || '';
              return val.toLowerCase().includes(bId.toLowerCase());
            })
          ) {
            return true;
          }
        }
        const lowerSub = (item.subtitle || '').toLowerCase();
        const nutrientLabels = (item.nutrients || []).map((n: any) => (n.label || '').toLowerCase()).join(' ');
        if (bId === 'heart' && (lowerSub.includes('heart') || nutrientLabels.includes('heart'))) return true;
        if (bId === 'immunity' && (lowerSub.includes('immun') || lowerSub.includes('vit c') || nutrientLabels.includes('vit c'))) return true;
        if (bId === 'digestion' && (lowerSub.includes('digest') || lowerSub.includes('fiber') || nutrientLabels.includes('digest'))) return true;
        if (bId === 'skin' && (lowerSub.includes('skin') || lowerSub.includes('antioxidant'))) return true;
        if (bId === 'brain' && (lowerSub.includes('brain') || nutrientLabels.includes('brain'))) return true;
        if (bId === 'weight' && (lowerSub.includes('weight') || lowerSub.includes('fiber'))) return true;
        return false;
      });
      if (!hasBenefit) return false;
    }

    if (!matchesFoodSearch(item, searchQuery)) {
      return false;
    }
    return true;
  });

  const sortedAndFilteredItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'rating') {
      return b.score - a.score;
    }
    if (sortBy === 'rating-asc') {
      return a.score - b.score;
    }
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'name-desc') {
      return b.name.localeCompare(a.name);
    }
    return 0;
  });

  // Infinite Scroll / Lazy Load on Scroll
  const {
    visibleCount,
    resetCount,
    sentinelRef,
    isLoadingMore,
    hasMore,
  } = useInfiniteScroll(sortedAndFilteredItems.length, {
    initialCount: 24,
    batchSize: 12,
    rootMargin: '300px',
  });

  useEffect(() => {
    resetCount();
  }, [selectedSubCat, selectedBenefits, searchQuery, sortBy, resetCount]);

  return (
    <div className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={handleNavClick}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full min-w-0 overflow-x-clip">
        <Breadcrumb items={[{ label: 'Healthy Foods', path: '/healthy-foods' }, { label: 'Beverages' }]} />

        <FoodListingBanner
          categoryTitle="Beverages & Hydration"
          categoryDescription={`Verified calorie data, active bioactives, cold-pressed extraction benefits, and electrolyte hydration facts for ${BEVERAGES_LIST.length} fresh fruit juices, exotic wellness nectars, green cleansers, and herbal teas.`}
          itemCountText={`${BEVERAGES_LIST.length} Beverages Available`}
        />

        <FoodSubCategoryBar
          selectedSubCat={selectedSubCat}
          onSelectSubCat={setSelectedSubCat}
          guideTitle="Mindful Hydration Guide"
          subCategories={BEVERAGES_SUB_CATEGORIES}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2 w-full min-w-0">
          <div className="lg:col-span-9 space-y-6 w-full min-w-0">
            {/* Grid Controls Header with Live Search */}
            <FoodListingControls
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              placeholder="Search in beverages..."
              totalItems={sortedAndFilteredItems.length}
              visibleCount={visibleCount}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />

            {/* Product Display Container or Empty State */}
            {sortedAndFilteredItems.length === 0 ? (
              <FoodEmptyState
                searchQuery={searchQuery}
                onReset={handleClearAll}
              />
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5'
                    : 'flex flex-col gap-3.5'
                }
              >
                {sortedAndFilteredItems.slice(0, visibleCount).map((food: any) => (
                  <FoodCard
                    key={food.id}
                    item={food}
                    viewMode={viewMode}
                    onSelectItem={(id) => {
                      router.push(`/healthy-foods/beverages/${id}`);
                    }}
                  />
                ))}
              </div>
            )}

            {/* Infinite Scroll / Lazy Load on Scroll Sentinel */}
            <InfiniteScrollSentinel
              sentinelRef={sentinelRef}
              hasMore={hasMore}
              isLoadingMore={isLoadingMore}
              totalItems={sortedAndFilteredItems.length}
              viewMode={viewMode}
              itemTypeLabel="healthy beverages"
            />
          </div>

          <div className="lg:col-span-3 space-y-6">
            <FoodFilterSidebar
              filterTitle="Filter Beverages"
              selectedBenefits={selectedBenefits}
              onToggleBenefit={handleToggleBenefit}
              onClearAll={handleClearAll}
              seasonalPicks={BEVERAGES_SEASONAL_PICKS}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
