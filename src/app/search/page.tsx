'use client';

import { useTheme } from '@/utils/useTheme';
import { buildAbsoluteSiteUrl } from '@/utils/seoBase';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import { DidYouKnowCard } from '../../components/foods/DidYouKnowCard';
import { getFoodUrl, getCategorySlug } from '../../utils/foodUrl';
import { SortDropdown, SortOption } from '../../components/ui/SortDropdown';
import { HealthRatingBadge } from '../../components/ui/StarRating';

const SEARCH_SORT_OPTIONS: SortOption[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'score', label: 'Health Rating: High to Low' },
  { value: 'score-asc', label: 'Health Rating: Low to High' },
  { value: 'name', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
];
import {
  Search,
  X,
  LayoutGrid,
  List as ListIcon,
  Filter,
  Heart,
  Brain,
  ShieldCheck,
  Flame,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Users,
  Lightbulb,
  AlertTriangle,
} from 'lucide-react';

import searchData from '../../data/searchResultsData.json';
import { SearchAutocomplete } from '../../components/search/SearchAutocomplete';

const ITEMS_PER_PAGE = 12;

const CATEGORY_META: Record<string, { heroImg: string; fact: string; factImg: string }> = {
  fruits: {
    heroImg: '/images/categories/fruits.webp',
    fact: 'Eating fresh whole fruits daily supplies vital antioxidants like Vitamin C, flavonoids, and dietary fiber that naturally strengthen your immune system and protect against cellular oxidation.',
    factImg: '/images/categories/fruits.webp'
  },
  vegetables: {
    heroImg: '/images/categories/vegetables.webp',
    fact: 'Cruciferous vegetables and dark leafy greens contain glucosinolates and folate, powerful natural compounds that support cellular regeneration and liver detoxification.',
    factImg: '/images/categories/vegetables.webp'
  },
  groceries: {
    heroImg: '/images/categories/groceries.webp',
    fact: 'Whole pantry staples such as unpolished grains and cold-pressed oils preserve essential micronutrients, healthy lipids, and minerals lost during heavy industrial refining.',
    factImg: '/images/categories/groceries.webp'
  },
  'nuts-seeds': {
    heroImg: '/images/categories/nuts-seeds.webp',
    fact: 'Almonds and nutrient-dense seeds provide alpha-tocopherol (natural Vitamin E), magnesium, and plant sterols that actively protect cardiovascular cell membranes.',
    factImg: '/images/categories/nuts-seeds.webp'
  },
  fishes: {
    heroImg: '/images/categories/fishes.webp',
    fact: 'Cold-water seafood is the premier dietary source of EPA and DHA long-chain omega-3 fatty acids, proven to enhance cognitive clarity and lower triglycerides.',
    factImg: '/images/categories/fishes.webp'
  },
  meats: {
    heroImg: '/images/categories/meats.webp',
    fact: 'Lean poultry and grass-fed meats supply bioavailable heme iron, zinc, and complete protein complexes needed for tissue repair and sustained athletic stamina.',
    factImg: '/images/categories/meats.webp'
  },
  dairy: {
    heroImg: '/images/categories/dairy.webp',
    fact: 'Fermented dairy products such as curd and kefir supply active probiotics and bioavailable calcium that nourish your gut microbiome and bone density.',
    factImg: '/images/categories/dairy.webp'
  },
  millets: {
    heroImg: '/images/categories/millets.webp',
    fact: 'Ancient millets are rich in slow-release complex carbohydrates and resistant starches that prevent blood sugar spikes and sustain balanced daily energy.',
    factImg: '/images/categories/millets.webp'
  },
  spices: {
    heroImg: '/images/categories/spices.webp',
    fact: 'Culinary spices like turmeric, ginger, and cinnamon carry potent polyphenols with natural anti-inflammatory and cellular longevity benefits.',
    factImg: '/images/categories/spices.webp'
  }
};

function SearchResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Foods');
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([]);
  const [selectedFoodTypes, setSelectedFoodTypes] = useState<string[]>([]);
  const [selectedDietTypes, setSelectedDietTypes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestedFoodName, setRequestedFoodName] = useState('');
  const [requestSuccess, setRequestSuccess] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filterSectionsOpen, setFilterSectionsOpen] = useState({
    categories: true,
    benefits: false,
    foodTypes: false,
    dietTypes: false,
  });

  const toggleFilterSection = (section: keyof typeof filterSectionsOpen) => {
    setFilterSectionsOpen((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    selectedBenefits.length +
    selectedFoodTypes.length +
    selectedDietTypes.length;

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) {
      setQuery(qParam);
    }
  }, [searchParams]);

  // Reset pagination when search query or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [query, selectedCategory, selectedBenefits, selectedFoodTypes, selectedDietTypes, sortBy]);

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

  const handleClearQuery = () => {
    setQuery('');
    router.push('/search');
  };

  const toggleBenefitFilter = (id: string) => {
    setSelectedBenefits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleFoodTypeFilter = (id: string) => {
    setSelectedFoodTypes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleDietTypeFilter = (id: string) => {
    setSelectedDietTypes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleClearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedBenefits([]);
    setSelectedFoodTypes([]);
    setSelectedDietTypes([]);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSuccess(true);
    setTimeout(() => {
      setRequestSuccess(false);
      setShowRequestModal(false);
      setRequestedFoodName('');
    }, 3000);
  };

  // 1. Items matching search query with robust plural/singular & multi-field match
  const queryMatchedResults = useMemo(() => {
    const rawQ = query.trim().toLowerCase();
    if (!rawQ) return searchData.results;

    const singular = rawQ.endsWith('ies')
      ? rawQ.slice(0, -3) + 'y'
      : rawQ.endsWith('es')
      ? rawQ.slice(0, -2)
      : rawQ.endsWith('s')
      ? rawQ.slice(0, -1)
      : rawQ;

    const plural = rawQ.endsWith('y')
      ? rawQ.slice(0, -1) + 'ies'
      : rawQ.endsWith('s')
      ? rawQ
      : rawQ + 's';

    return searchData.results.filter((item) => {
      const name = item.name.toLowerCase();
      const sub = item.subtitle.toLowerCase();
      const cat = item.category.toLowerCase();
      const catId = item.categoryId.toLowerCase();
      const bot = (item.botanicalName || '').toLowerCase();
      const nut = (item.nutrients || []).join(' ').toLowerCase();

      return (
        name.includes(rawQ) ||
        sub.includes(rawQ) ||
        cat.includes(rawQ) ||
        catId === rawQ ||
        catId.includes(rawQ) ||
        catId === singular ||
        catId === plural ||
        name.includes(singular) ||
        name.includes(plural) ||
        bot.includes(rawQ) ||
        nut.includes(rawQ)
      );
    });
  }, [query]);

  // 1.5. Distinct food items matching search query (deduplicated by food id for 'All Categories' view)
  const uniqueQueryMatchedResults = useMemo(() => {
    const seen = new Map<string, (typeof searchData.results)[0]>();
    for (const item of queryMatchedResults) {
      const existing = seen.get(item.id);
      if (!existing) {
        seen.set(item.id, item);
      } else {
        // Priority: specialized category over generic groceries, or higher score
        const isExistingGroceries = existing.categoryId === 'groceries';
        const isItemGroceries = item.categoryId === 'groceries';
        if (isExistingGroceries && !isItemGroceries) {
          seen.set(item.id, item);
        } else if (item.score > existing.score && (!isItemGroceries || isExistingGroceries)) {
          seen.set(item.id, item);
        }
      }
    }
    return Array.from(seen.values());
  }, [queryMatchedResults]);

  // 2. Dynamic Filter Counts based on current queryMatchedResults
  const dynamicCategories = useMemo(() => {
    return searchData.categories.map((cat) => {
      const count =
        cat.id === 'all'
          ? uniqueQueryMatchedResults.length
          : queryMatchedResults.filter((i) => i.categoryId === cat.id).length;
      return { ...cat, count };
    });
  }, [queryMatchedResults, uniqueQueryMatchedResults]);

  const dynamicBenefits = useMemo(() => {
    const source = selectedCategory === 'all'
      ? uniqueQueryMatchedResults
      : queryMatchedResults.filter((i) => i.categoryId === selectedCategory);

    return searchData.benefits.map((b) => {
      const count = source.filter((i) => i.benefits.includes(b.id)).length;
      return { ...b, count };
    });
  }, [selectedCategory, uniqueQueryMatchedResults, queryMatchedResults]);

  const dynamicFoodTypes = useMemo(() => {
    const source = selectedCategory === 'all'
      ? uniqueQueryMatchedResults
      : queryMatchedResults.filter((i) => i.categoryId === selectedCategory);

    return searchData.foodTypes.map((ft) => {
      const count = source.filter((i) => i.foodType === ft.id).length;
      return { ...ft, count };
    });
  }, [selectedCategory, uniqueQueryMatchedResults, queryMatchedResults]);

  const dynamicDietTypes = useMemo(() => {
    const source = selectedCategory === 'all'
      ? uniqueQueryMatchedResults
      : queryMatchedResults.filter((i) => i.categoryId === selectedCategory);

    return searchData.dietTypes.map((dt) => {
      const count = source.filter((i) => i.dietTypes.includes(dt.id)).length;
      return { ...dt, count };
    });
  }, [selectedCategory, uniqueQueryMatchedResults, queryMatchedResults]);

  // 3. Final Filtered Results (Applying Sidebar Category & Checkboxes)
  const filteredResults = useMemo(() => {
    const baseList =
      selectedCategory === 'all'
        ? uniqueQueryMatchedResults
        : queryMatchedResults.filter((i) => i.categoryId === selectedCategory);

    const list = baseList.filter((item) => {
      const matchesBenefit =
        selectedBenefits.length === 0 ||
        selectedBenefits.some((b) => item.benefits.includes(b));

      const matchesFoodType =
        selectedFoodTypes.length === 0 || selectedFoodTypes.includes(item.foodType);

      const matchesDietType =
        selectedDietTypes.length === 0 ||
        selectedDietTypes.some((d) => item.dietTypes.includes(d));

      return matchesBenefit && matchesFoodType && matchesDietType;
    });

    if (sortBy === 'score') {
      list.sort((a, b) => b.score - a.score);
    } else if (sortBy === 'score-asc') {
      list.sort((a, b) => a.score - b.score);
    } else if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name));
    }

    return list;
  }, [
    queryMatchedResults,
    uniqueQueryMatchedResults,
    selectedCategory,
    selectedBenefits,
    selectedFoodTypes,
    selectedDietTypes,
    sortBy,
  ]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredResults.length / ITEMS_PER_PAGE));
  const paginatedResults = filteredResults.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Dynamic Hero Image & Trivia based on query/active category
  const activeCategoryKey = selectedCategory !== 'all' ? selectedCategory : (
    ['fruits', 'vegetables', 'groceries', 'nuts-seeds', 'fishes', 'meats', 'dairy', 'millets', 'spices'].find(
      (c) => query.toLowerCase().includes(c) || query.toLowerCase().includes(c.slice(0, -1))
    ) || (filteredResults[0]?.categoryId || 'fruits')
  );

  const firstResult = filteredResults[0];
  const firstResultBannerSlug = firstResult?.categoryId
    ? getCategorySlug(firstResult.categoryId)
    : firstResult?.category
    ? getCategorySlug(firstResult.category)
    : '';
  const searchHeroImage =
    filteredResults.length > 0 && firstResultBannerSlug
      ? `/images/banners/${firstResultBannerSlug}.webp`
      : '/images/banners/search.webp';

  const heroGraphic =
    CATEGORY_META[activeCategoryKey]?.heroImg ||
    filteredResults[0]?.image ||
    '/fruits/images/apple.webp';

  return (
    <div className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* Schema.org JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SearchResultsPage',
            name: `Search Results for "${query}" - Healthy Awareness`,
            url: buildAbsoluteSiteUrl(`/search/?q=${encodeURIComponent(query)}`),
          }),
        }}
      />

      {/* Sticky Header Navigation */}
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={handleNavClick}
      />

      {/* Main Content Layout Container */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full min-w-0 overflow-x-clip">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Search Results' }]} />

        {/* 1. HERO HEADER BANNER */}
        <HeroBanner
          title="Search Results"
          subtitle={
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
              {query ? (
                <>
                  Showing results for{' '}
                  <strong className="text-emerald-700 dark:text-emerald-400 font-extrabold">
                    "{query}"
                  </strong>
                </>
              ) : (
                'Explore all 495 nutrient-rich foods across 19 categories'
              )}
            </p>
          }
          extraContent={
            <SearchAutocomplete
              value={query}
              onChange={setQuery}
              onSubmitQuery={(q) => router.push(`/search?q=${encodeURIComponent(q)}`)}
              onClear={handleClearQuery}
              placeholder="Search fruits, vegetables, groceries, meats, etc..."
              ariaLabel="Search fruits, vegetables, groceries, meats, and more"
              inputWrapperClassName="pt-2 max-w-xl w-full"
              formClassName="flex items-center gap-2.5 bg-white dark:bg-slate-800 p-2 pl-4 rounded-2xl border-2 border-emerald-600/70 dark:border-emerald-500/70 shadow-xs"
              iconClassName="w-5 h-5 text-slate-400 shrink-0"
              inputClassName="w-full bg-transparent text-xs sm:text-sm text-slate-900 dark:text-white font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-md placeholder-slate-400"
              showClearButton={true}
              submitButtonClassName="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shrink-0 cursor-pointer"
              submitIconClassName="w-4 h-4"
              submitAriaLabel="Submit food search"
              dropdownAlign="full"
            />
          }
          heroImage={searchHeroImage}
          imageFit={filteredResults.length > 0 ? 'cover' : 'contain'}
          heroAlt={
            filteredResults.length > 0 && firstResult?.category
              ? `${firstResult.category} banner`
              : query
              ? `Search results for ${query}`
              : 'Healthy food assortment'
          }
        />

        {/* 2. RESULTS HEADER BAR (Found Count | Sort By | View Toggle) */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/70 dark:border-slate-800 shadow-2xs">
          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
            Found <span className="text-emerald-700 dark:text-emerald-400 font-extrabold">{filteredResults.length}</span> results {query ? `for "${query}"` : 'in catalog'}
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Sort Dropdown */}
            <SortDropdown
              value={sortBy}
              onChange={setSortBy}
              options={SEARCH_SORT_OPTIONS}
              label="Sort by:"
              ariaLabel="Sort search results"
            />

            {/* View Mode Toggle Buttons */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#1c6628] text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
                aria-label="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#1c6628] text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
                aria-label="List View"
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 3. THREE COLUMN MAIN CONTENT CONTAINER */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: FILTER RESULTS SIDEBAR (3 cols, compact accordion on mobile) */}
          <aside className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl lg:rounded-[28px] p-4 sm:p-5 border border-slate-200/70 dark:border-slate-800 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                aria-controls="search-filter-body"
                className="flex-1 flex items-center justify-between gap-2 text-left cursor-pointer lg:pointer-events-none py-0.5"
              >
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <h2 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                    Filter Results
                  </h2>
                  {activeFilterCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                      {activeFilterCount}
                    </span>
                  )}
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 text-slate-500 transition-transform duration-300 lg:hidden ${
                    mobileFiltersOpen ? 'rotate-180 text-emerald-600' : ''
                  }`}
                />
              </button>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllFilters}
                  className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer shrink-0 pl-2"
                >
                  Clear All
                </button>
              )}
            </div>

            <div
              id="search-filter-body"
              className={`${mobileFiltersOpen ? 'block mt-4 pt-4 border-t border-slate-100 dark:border-slate-800' : 'hidden'} lg:block lg:mt-4 lg:pt-4 lg:border-t lg:border-slate-100 lg:dark:border-slate-800 space-y-4`}
            >
              {/* Categories Accordion */}
              <div>
                <button
                  type="button"
                  aria-expanded={filterSectionsOpen.categories}
                  onClick={() => toggleFilterSection('categories')}
                  className="w-full flex items-center justify-between py-1 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <span>Categories</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                      filterSectionsOpen.categories ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>
                <div className={`accordion-collapse ${filterSectionsOpen.categories ? 'expanded' : ''}`}>
                  <div>
                    <div className="mt-2 space-y-1 text-xs font-semibold max-h-60 overflow-y-auto pr-1">
                      {dynamicCategories.map((cat) => (
                        <button
                          key={cat.id}
                          disabled={cat.count === 0 && cat.id !== 'all'}
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`w-full flex items-center justify-between p-2 rounded-xl transition-colors cursor-pointer text-left ${
                            selectedCategory === cat.id
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-extrabold'
                              : cat.count === 0
                              ? 'text-slate-400 dark:text-slate-600 opacity-50 cursor-not-allowed'
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="truncate pr-1">{cat.label}</span>
                          <span className="text-[10px] text-slate-400 font-bold shrink-0">{cat.count}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Health Benefit Accordion */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  aria-expanded={filterSectionsOpen.benefits}
                  onClick={() => toggleFilterSection('benefits')}
                  className="w-full flex items-center justify-between py-1 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Health Benefit</span>
                    {selectedBenefits.length > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                        {selectedBenefits.length}
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                      filterSectionsOpen.benefits ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>
                <div className={`accordion-collapse ${filterSectionsOpen.benefits ? 'expanded' : ''}`}>
                  <div>
                    <div className="mt-2.5 space-y-2 text-xs font-medium">
                      {dynamicBenefits.map((b) => (
                        <label
                          key={b.id}
                          className={`flex items-center justify-between cursor-pointer text-slate-700 dark:text-slate-300 ${
                            b.count === 0 ? 'opacity-40 cursor-not-allowed' : ''
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              disabled={b.count === 0}
                              checked={selectedBenefits.includes(b.id)}
                              onChange={() => toggleBenefitFilter(b.id)}
                              className="w-3.5 h-3.5 accent-emerald-600 rounded cursor-pointer disabled:cursor-not-allowed"
                            />
                            <span>{b.label}</span>
                          </div>
                          <span className="text-[10px] text-slate-400">{b.count}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Food Type Accordion */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  aria-expanded={filterSectionsOpen.foodTypes}
                  onClick={() => toggleFilterSection('foodTypes')}
                  className="w-full flex items-center justify-between py-1 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Food Type</span>
                    {selectedFoodTypes.length > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                        {selectedFoodTypes.length}
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                      filterSectionsOpen.foodTypes ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>
                <div className={`accordion-collapse ${filterSectionsOpen.foodTypes ? 'expanded' : ''}`}>
                  <div>
                    <div className="mt-2.5 space-y-2 text-xs font-medium">
                      {dynamicFoodTypes.map((ft) => (
                        <label
                          key={ft.id}
                          className={`flex items-center justify-between cursor-pointer text-slate-700 dark:text-slate-300 ${
                            ft.count === 0 ? 'opacity-40 cursor-not-allowed' : ''
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              disabled={ft.count === 0}
                              checked={selectedFoodTypes.includes(ft.id)}
                              onChange={() => toggleFoodTypeFilter(ft.id)}
                              className="w-3.5 h-3.5 accent-emerald-600 rounded cursor-pointer disabled:cursor-not-allowed"
                            />
                            <span>{ft.label}</span>
                          </div>
                          <span className="text-[10px] text-slate-400">{ft.count}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Diet Type Accordion */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  aria-expanded={filterSectionsOpen.dietTypes}
                  onClick={() => toggleFilterSection('dietTypes')}
                  className="w-full flex items-center justify-between py-1 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Diet Type</span>
                    {selectedDietTypes.length > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                        {selectedDietTypes.length}
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                      filterSectionsOpen.dietTypes ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>
                <div className={`accordion-collapse ${filterSectionsOpen.dietTypes ? 'expanded' : ''}`}>
                  <div>
                    <div className="mt-2.5 space-y-2 text-xs font-medium">
                      {dynamicDietTypes.map((dt) => (
                        <label
                          key={dt.id}
                          className={`flex items-center justify-between cursor-pointer text-slate-700 dark:text-slate-300 ${
                            dt.count === 0 ? 'opacity-40 cursor-not-allowed' : ''
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              disabled={dt.count === 0}
                              checked={selectedDietTypes.includes(dt.id)}
                              onChange={() => toggleDietTypeFilter(dt.id)}
                              className="w-3.5 h-3.5 accent-emerald-600 rounded cursor-pointer disabled:cursor-not-allowed"
                            />
                            <span>{dt.label}</span>
                          </div>
                          <span className="text-[10px] text-slate-400">{dt.count}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Request a Food Card */}
              <div className="bg-[#f0f3eb] dark:bg-slate-800 p-4 rounded-2xl border border-emerald-100 dark:border-slate-700 space-y-2 text-center">
                <h4 className="text-xs font-black text-slate-900 dark:text-white">
                  Can't find what you're looking for?
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  Let us know and we'll add it!
                </p>
                <button
                  onClick={() => setShowRequestModal(true)}
                  className="w-full py-2 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-2xs transition-colors cursor-pointer"
                >
                  Request a Food
                </button>
              </div>
            </div>
          </aside>

          {/* MIDDLE COLUMN: RESULTS CARDS (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            {filteredResults.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-[28px] p-8 border border-slate-200/70 dark:border-slate-800 text-center space-y-3">
                <Search className="w-10 h-10 text-slate-400 mx-auto" />
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  No food results found
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  We couldn't find any foods matching your current search or filter criteria.
                </p>
                <button
                  onClick={handleClearAllFilters}
                  className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold hover:bg-emerald-200 transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'
                    : 'space-y-4'
                }
              >
                {paginatedResults.map((item) => {
                  const numScore = Number(item.score) || 8.5;
                  const isDanger = numScore < 6;
                  const isModerate = numScore >= 6 && numScore < 8;
                  const targetUrl = getFoodUrl(item.id, item.category);
                  const handleNavigate = () => router.push(targetUrl);
                  return (
                  <div
                    key={`${item.categoryId}-${item.id}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`View nutrition details for ${item.name}`}
                    onClick={handleNavigate}
                    onKeyDown={(e) => {
                      if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        handleNavigate();
                      }
                    }}
                    className={`group relative bg-white dark:bg-slate-900 rounded-3xl p-3.5 border shadow-2xs hover:shadow-lg hover:-translate-y-0.5 hover:z-30 focus-within:z-30 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      isDanger
                        ? 'border-rose-300 dark:border-rose-800/80 hover:border-rose-400 dark:hover:border-rose-700'
                        : 'border-slate-200/80 dark:border-slate-800 hover:border-emerald-300/80 dark:hover:border-emerald-700/70'
                    } ${
                      viewMode === 'list'
                        ? 'flex flex-col sm:flex-row sm:items-center justify-between gap-4'
                        : 'flex flex-col justify-between'
                    } w-full max-w-full`}
                  >
                    <div className={`space-y-3 w-full ${viewMode === 'list' ? 'flex flex-col sm:flex-row sm:items-center gap-4 space-y-0 flex-1' : ''}`}>
                      {/* Image Box with Score Badge */}
                      <div className={`relative ${viewMode === 'list' ? 'w-full sm:w-36 aspect-square shrink-0' : 'aspect-square w-full'} rounded-2xl bg-slate-50 dark:bg-slate-800 p-2.5 flex items-center justify-center`}>
                        <div className="w-full h-full rounded-xl overflow-hidden flex items-center justify-center">
                          <img
                            src={item.image}
                            alt={item.name}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
                            }}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        {/* Score Badge with Hover Legend */}
                        <HealthRatingBadge
                          score={numScore}
                          tooltipAlign="right"
                          wrapperClassName="absolute top-2.5 right-2.5 z-30"
                          pillClassName={`px-2 py-0.5 rounded-lg text-white text-[11px] font-black ${
                            isDanger
                              ? 'bg-rose-600'
                              : isModerate
                              ? 'bg-amber-600'
                              : 'bg-emerald-700'
                          }`}
                        />

                        {/* Category Badge */}
                        <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 text-[9px] font-black uppercase tracking-wider">
                          {item.category}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-1 flex-1 min-w-0">
                        <h3 className="text-sm font-black text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors tracking-tight line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium line-clamp-2">
                          {item.subtitle}
                        </p>

                        {/* Benefit Icons Bar or Health Risk Warning */}
                        {isDanger ? (
                          <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-rose-700 dark:text-rose-400 pt-1">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            <span>Health Risks — Limit / Avoid</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 pt-1">
                            <Heart className="w-3.5 h-3.5" />
                            <Brain className="w-3.5 h-3.5" />
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <Users className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className={`${viewMode === 'list' ? 'sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0 sm:mt-0' : 'pt-3 border-t mt-3'} border-slate-100 dark:border-slate-800 shrink-0`}>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNavigate();
                        }}
                        className={`text-[11px] font-extrabold group-hover:underline hover:underline flex items-center gap-1 cursor-pointer ${
                          isDanger
                            ? 'text-rose-700 dark:text-rose-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        <span>{isDanger ? 'View Risks' : item.actionText}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  );
                })}
              </div>
            )}

            {/* Dynamic Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 pt-4">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
                  .map((p, idx, arr) => {
                    const prev = arr[idx - 1];
                    const hasGap = prev && p - prev > 1;
                    return (
                      <React.Fragment key={p}>
                        {hasGap && <span className="text-slate-400 text-xs px-1">...</span>}
                        <button
                          onClick={() => setCurrentPage(p)}
                          className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold cursor-pointer transition-colors ${
                            currentPage === p
                              ? 'bg-[#1c6628] text-white shadow-xs'
                              : 'bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                          }`}
                        >
                          {p}
                        </button>
                      </React.Fragment>
                    );
                  })}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Next Page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: WIDGETS SIDEBAR (3 cols) */}
          <aside className="lg:col-span-3 space-y-6">
            {/* Widget 1: Did You Know? */}
            <DidYouKnowCard category={activeCategoryKey} />

            {/* Widget 2: Popular Searches */}
            <div className="bg-white dark:bg-slate-900 rounded-[28px] p-5 border border-slate-200/70 dark:border-slate-800 shadow-2xs space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                  Popular Searches
                </h3>
              </div>

              <ul className="space-y-2 text-xs font-semibold">
                {searchData.popularSearches.map((ps, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => {
                        setQuery(ps);
                        router.push(`/search?q=${encodeURIComponent(ps)}`);
                      }}
                      className="text-left text-slate-700 dark:text-slate-300 hover:text-emerald-700 transition-colors flex items-center gap-2 cursor-pointer w-full"
                    >
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{ps}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Widget 3: Related Foods */}
            <div className="bg-white dark:bg-slate-900 rounded-[28px] p-5 border border-slate-200/70 dark:border-slate-800 shadow-2xs space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                Related Foods
              </h3>

              <div className="space-y-2.5">
                {searchData.relatedFoods.map((rf) => (
                  <button
                    key={`${rf.category || 'rel'}-${rf.id}`}
                    onClick={() => router.push(getFoodUrl(rf.id, rf.category))}
                    className="w-full flex items-center justify-between p-2 rounded-2xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={rf.image}
                        alt={rf.name}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
                        }}
                        className="w-9 h-9 rounded-xl object-cover shrink-0"
                      />
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {rf.name}
                      </span>
                    </div>

                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-black">
                      {rf.score}
                    </span>
                  </button>
                ))}
              </div>

              <div className="pt-1 text-center">
                <button
                  onClick={() => router.push('/healthy-foods')}
                  className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>View all categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Widget 4: Eat Healthy, Live Healthy! */}
            <div className="bg-[#f0f3eb] dark:bg-slate-900 rounded-[28px] p-5 border border-emerald-100/80 dark:border-slate-800 shadow-2xs space-y-3">
              <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <Heart className="w-4 h-4 fill-emerald-600 text-emerald-600" />
                <h3 className="text-xs font-black tracking-tight text-slate-900 dark:text-white">
                  Eat Healthy, Live Healthy!
                </h3>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                Explore more healthy foods and tips for a better life.
              </p>

              <button
                onClick={() => router.push('/healthy-foods')}
                className="w-full py-2.5 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-2xs transition-colors cursor-pointer"
              >
                Explore Now
              </button>
            </div>
          </aside>
        </section>

        {/* REQUEST A FOOD MODAL */}
        {showRequestModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-[28px] max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Request a Food Item
                </h3>
                <button
                  onClick={() => setShowRequestModal(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {requestSuccess ? (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <h4 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                    Food Request Submitted!
                  </h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                    Thank you! Our nutritionists will review and add this food item soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRequestSubmit} className="space-y-4">
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                    Can't find a food item in our directory? Tell us the name and we'll add its nutrition profile!
                  </p>

                  <input
                    type="text"
                    required
                    aria-label="Missing food name"
                    placeholder="Enter food name (e.g. Dragonfruit, Chia Pudding)"
                    value={requestedFoodName}
                    onChange={(e) => setRequestedFoodName(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowRequestModal(false)}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-2xs cursor-pointer"
                    >
                      Submit Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function SearchResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#eef2f6] flex items-center justify-center">Loading Search Results...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}
