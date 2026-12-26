'use client';

import { useTheme } from '@/utils/useTheme';
import { buildAbsoluteSiteUrl } from '@/utils/seoBase';
import { localizePath, type SupportedLocale } from '@/i18n/config';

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
  AlertTriangle,
} from 'lucide-react';

import searchData from '../../data/searchResultsData.json';
import foodGuidesEsRaw from '../../data/locales/es/foodGuidesEs.json';
import { SearchAutocomplete } from '../../components/search/SearchAutocomplete';

const ITEMS_PER_PAGE = 12;

const ES_FOOD_GUIDES = foodGuidesEsRaw as Record<
  string,
  { categorySlug: string; name: string; bestFor: string; type: string }
>;

const ES_CATEGORY_LABELS: Record<string, string> = {
  all: 'Todas las Categorías',
  fruits: 'Frutas',
  vegetables: 'Verduras',
  greens: 'Espinacas y Hojas Verdes',
  groceries: 'Despensa y Abarrotes',
  'nuts-seeds': 'Frutos Secos y Semillas',
  fishes: 'Pescados y Mariscos',
  meats: 'Carnes y Aves',
  eggs: 'Huevos',
  sweeteners: 'Endulzantes Naturales',
  beverages: 'Bebidas Saludables',
  'cooking-oils': 'Aceites de Cocina',
  'grains-cereals': 'Granos y Cereales',
  dairy: 'Leche y Lácteos',
  seeds: 'Semillas Nutritivas',
  pulses: 'Legumbres y Lentejas',
  millets: 'Mijos Ancestrales',
  spices: 'Especias y Hierbas',
  sprouts: 'Germinados y Brotes',
};

const ES_BENEFIT_LABELS: Record<string, string> = {
  heart: 'Salud Cardiovascular',
  immunity: 'Refuerzo Inmunitario',
  digestion: 'Salud Digestiva',
  energy: 'Energía Sostenida',
  weight: 'Control de Peso',
  brain: 'Salud Cerebral',
  skin: 'Piel Radiante',
  muscle: 'Soporte Muscular',
  bone: 'Huesos y Articulaciones',
};

const ES_FOOD_TYPE_LABELS: Record<string, string> = {
  fresh: 'Fresco',
  raw: 'Crudo / Natural',
  organic: 'Orgánico / Integral',
  processed: 'Despensa / Envasado',
};

const ES_DIET_TYPE_LABELS: Record<string, string> = {
  veg: 'Vegetariano',
  vegan: 'Vegano',
  gf: 'Sin Gluten',
};

const ES_POPULAR_SEARCHES = ['Frutas', 'Verduras', 'Almendras', 'Espinaca', 'Salmón', 'Avena'];

const CATEGORY_META: Record<string, { heroImg: string; fact: string; factImg: string }> = {
  fruits: {
    heroImg: '/images/categories/fruits.webp',
    fact: 'Eating fresh whole fruits daily supplies vital antioxidants like Vitamin C, flavonoids, and dietary fiber that naturally strengthen your immune system and protect against cellular oxidation.',
    factImg: '/images/categories/fruits.webp',
  },
  vegetables: {
    heroImg: '/images/categories/vegetables.webp',
    fact: 'Cruciferous vegetables and dark leafy greens contain glucosinolates and folate, powerful natural compounds that support cellular regeneration and liver detoxification.',
    factImg: '/images/categories/vegetables.webp',
  },
  groceries: {
    heroImg: '/images/categories/groceries.webp',
    fact: 'Whole pantry staples such as unpolished grains and cold-pressed oils preserve essential micronutrients, healthy lipids, and minerals lost during heavy industrial refining.',
    factImg: '/images/categories/groceries.webp',
  },
  'nuts-seeds': {
    heroImg: '/images/categories/nuts-seeds.webp',
    fact: 'Almonds and nutrient-dense seeds provide alpha-tocopherol (natural Vitamin E), magnesium, and plant sterols that actively protect cardiovascular cell membranes.',
    factImg: '/images/categories/nuts-seeds.webp',
  },
  fishes: {
    heroImg: '/images/categories/fishes.webp',
    fact: 'Cold-water seafood is the premier dietary source of EPA and DHA long-chain omega-3 fatty acids, proven to enhance cognitive clarity and lower triglycerides.',
    factImg: '/images/categories/fishes.webp',
  },
  meats: {
    heroImg: '/images/categories/meats.webp',
    fact: 'Lean poultry and grass-fed meats supply bioavailable heme iron, zinc, and complete protein complexes needed for tissue repair and sustained athletic stamina.',
    factImg: '/images/categories/meats.webp',
  },
  dairy: {
    heroImg: '/images/categories/dairy.webp',
    fact: 'Fermented dairy products such as curd and kefir supply active probiotics and bioavailable calcium that nourish your gut microbiome and bone density.',
    factImg: '/images/categories/dairy.webp',
  },
  millets: {
    heroImg: '/images/categories/millets.webp',
    fact: 'Ancient millets are rich in slow-release complex carbohydrates and resistant starches that prevent blood sugar spikes and sustain balanced daily energy.',
    factImg: '/images/categories/millets.webp',
  },
  spices: {
    heroImg: '/images/categories/spices.webp',
    fact: 'Culinary spices like turmeric, ginger, and cinnamon carry potent polyphenols with natural anti-inflammatory and cellular longevity benefits.',
    factImg: '/images/categories/spices.webp',
  },
};

function SearchResultsContent({ locale = 'en' }: { locale?: SupportedLocale }) {
  const isEs = locale === 'es';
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

  const SEARCH_SORT_OPTIONS: SortOption[] = isEs
    ? [
        { value: 'relevance', label: 'Relevancia' },
        { value: 'score', label: 'Puntuación: Mayor a Menor' },
        { value: 'score-asc', label: 'Puntuación: Menor a Mayor' },
        { value: 'name', label: 'Nombre: A a Z' },
        { value: 'name-desc', label: 'Nombre: Z a A' },
      ]
    : [
        { value: 'relevance', label: 'Relevance' },
        { value: 'score', label: 'Health Rating: High to Low' },
        { value: 'score-asc', label: 'Health Rating: Low to High' },
        { value: 'name', label: 'Name: A to Z' },
        { value: 'name-desc', label: 'Name: Z to A' },
      ];

  const localizedResults = useMemo(() => {
    if (!isEs) {
      return searchData.results.map((item) => ({ ...item, enName: item.name }));
    }
    return searchData.results.map((item) => {
      const guide = ES_FOOD_GUIDES[item.id];
      const catLabel = ES_CATEGORY_LABELS[item.categoryId] || guide?.type || item.category;
      return {
        ...item,
        enName: item.name,
        name: guide?.name || item.name,
        subtitle: guide?.bestFor || item.subtitle,
        category: catLabel.toUpperCase(),
        actionText: 'Ver Detalles',
      };
    });
  }, [isEs]);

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

  useEffect(() => {
    setCurrentPage(1);
  }, [query, selectedCategory, selectedBenefits, selectedFoodTypes, selectedDietTypes, sortBy]);

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Foods') {
      router.push(localizePath('/healthy-foods', locale));
    } else {
      router.push(locale === 'en' ? '/' : `/${locale}`);
    }
  };

  const searchBasePath = localizePath('/search', locale);

  const handleClearQuery = () => {
    setQuery('');
    router.push(searchBasePath);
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

  const queryMatchedResults = useMemo(() => {
    const rawQ = query.trim().toLowerCase();
    if (!rawQ) return localizedResults;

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

    return localizedResults.filter((item) => {
      const name = item.name.toLowerCase();
      const enName = (item.enName || '').toLowerCase();
      const sub = item.subtitle.toLowerCase();
      const cat = item.category.toLowerCase();
      const catId = item.categoryId.toLowerCase();
      const bot = (item.botanicalName || '').toLowerCase();
      const nut = (item.nutrients || []).join(' ').toLowerCase();

      return (
        name.includes(rawQ) ||
        enName.includes(rawQ) ||
        sub.includes(rawQ) ||
        cat.includes(rawQ) ||
        catId === rawQ ||
        catId.includes(rawQ) ||
        catId === singular ||
        catId === plural ||
        name.includes(singular) ||
        name.includes(plural) ||
        enName.includes(singular) ||
        bot.includes(rawQ) ||
        nut.includes(rawQ)
      );
    });
  }, [query, localizedResults]);

  const uniqueQueryMatchedResults = useMemo(() => {
    const seen = new Map<string, (typeof localizedResults)[0]>();
    for (const item of queryMatchedResults) {
      const existing = seen.get(item.id);
      if (!existing) {
        seen.set(item.id, item);
      } else {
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

  const dynamicCategories = useMemo(() => {
    return searchData.categories.map((cat) => {
      const count =
        cat.id === 'all'
          ? uniqueQueryMatchedResults.length
          : queryMatchedResults.filter((i) => i.categoryId === cat.id).length;
      return {
        ...cat,
        label: isEs ? ES_CATEGORY_LABELS[cat.id] || cat.label : cat.label,
        count,
      };
    });
  }, [queryMatchedResults, uniqueQueryMatchedResults, isEs]);

  const dynamicBenefits = useMemo(() => {
    const source =
      selectedCategory === 'all'
        ? uniqueQueryMatchedResults
        : queryMatchedResults.filter((i) => i.categoryId === selectedCategory);

    return searchData.benefits.map((b) => ({
      ...b,
      label: isEs ? ES_BENEFIT_LABELS[b.id] || b.label : b.label,
      count: source.filter((i) => i.benefits.includes(b.id)).length,
    }));
  }, [selectedCategory, uniqueQueryMatchedResults, queryMatchedResults, isEs]);

  const dynamicFoodTypes = useMemo(() => {
    const source =
      selectedCategory === 'all'
        ? uniqueQueryMatchedResults
        : queryMatchedResults.filter((i) => i.categoryId === selectedCategory);

    return searchData.foodTypes.map((ft) => ({
      ...ft,
      label: isEs ? ES_FOOD_TYPE_LABELS[ft.id] || ft.label : ft.label,
      count: source.filter((i) => i.foodType === ft.id).length,
    }));
  }, [selectedCategory, uniqueQueryMatchedResults, queryMatchedResults, isEs]);

  const dynamicDietTypes = useMemo(() => {
    const source =
      selectedCategory === 'all'
        ? uniqueQueryMatchedResults
        : queryMatchedResults.filter((i) => i.categoryId === selectedCategory);

    return searchData.dietTypes.map((dt) => ({
      ...dt,
      label: isEs ? ES_DIET_TYPE_LABELS[dt.id] || dt.label : dt.label,
      count: source.filter((i) => i.dietTypes.includes(dt.id)).length,
    }));
  }, [selectedCategory, uniqueQueryMatchedResults, queryMatchedResults, isEs]);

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
      list.sort((a, b) => a.name.localeCompare(b.name, locale));
    } else if (sortBy === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name, locale));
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
    locale,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredResults.length / ITEMS_PER_PAGE));
  const paginatedResults = filteredResults.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const activeCategoryKey =
    selectedCategory !== 'all'
      ? selectedCategory
      : ['fruits', 'vegetables', 'groceries', 'nuts-seeds', 'fishes', 'meats', 'dairy', 'millets', 'spices'].find(
          (c) => query.toLowerCase().includes(c) || query.toLowerCase().includes(c.slice(0, -1))
        ) ||
        filteredResults[0]?.categoryId ||
        'fruits';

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

  const popularList = isEs ? ES_POPULAR_SEARCHES : searchData.popularSearches;

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SearchResultsPage',
            name: isEs
              ? `Resultados de Búsqueda para "${query}" - Healthy Awareness`
              : `Search Results for "${query}" - Healthy Awareness`,
            url: buildAbsoluteSiteUrl(`${searchBasePath}/?q=${encodeURIComponent(query)}`),
          }),
        }}
      />

      <Navbar
        locale={locale}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={handleNavClick}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full min-w-0 overflow-x-clip">
        <Breadcrumb
          homeLabel={isEs ? 'Inicio' : 'Home'}
          homeHref={locale === 'en' ? '/' : `/${locale}/`}
          items={[{ label: isEs ? 'Resultados de Búsqueda' : 'Search Results' }]}
        />

        <HeroBanner
          title={isEs ? 'Resultados de Búsqueda' : 'Search Results'}
          subtitle={
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
              {query ? (
                <>
                  {isEs ? 'Mostrando resultados para ' : 'Showing results for '}
                  <strong className="text-emerald-700 dark:text-emerald-400 font-extrabold">
                    &ldquo;{query}&rdquo;
                  </strong>
                </>
              ) : isEs ? (
                'Explora todo el catálogo nutricional por alimento, categoría o beneficio'
              ) : (
                'Explore all nutrient-rich foods across every category'
              )}
            </p>
          }
          extraContent={
            <SearchAutocomplete
              value={query}
              onChange={setQuery}
              onSubmitQuery={(q) => router.push(`${searchBasePath}?q=${encodeURIComponent(q)}`)}
              onClear={handleClearQuery}
              placeholder={
                isEs
                  ? 'Buscar frutas, verduras, abarrotes, carnes, etc...'
                  : 'Search fruits, vegetables, groceries, meats, etc...'
              }
              ariaLabel={
                isEs
                  ? 'Buscar frutas, verduras, abarrotes y más'
                  : 'Search fruits, vegetables, groceries, meats, and more'
              }
              inputWrapperClassName="pt-2 max-w-xl w-full"
              formClassName="flex items-center gap-2.5 bg-white dark:bg-slate-800 p-2 pl-4 rounded-2xl border-2 border-emerald-600/70 dark:border-emerald-500/70 shadow-xs"
              iconClassName="w-5 h-5 text-slate-400 shrink-0"
              inputClassName="w-full bg-transparent text-xs sm:text-sm text-slate-900 dark:text-white font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-md placeholder-slate-400"
              showClearButton={true}
              submitButtonClassName="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shrink-0 cursor-pointer"
              submitIconClassName="w-4 h-4"
              submitAriaLabel={isEs ? 'Buscar alimento' : 'Submit food search'}
              dropdownAlign="full"
            />
          }
          heroImage={searchHeroImage}
          imageFit={filteredResults.length > 0 ? 'cover' : 'contain'}
          heroAlt={
            filteredResults.length > 0 && firstResult?.category
              ? `${firstResult.category}`
              : query
                ? `${isEs ? 'Resultados para' : 'Search results for'} ${query}`
                : isEs
                  ? 'Selección de alimentos saludables'
                  : 'Healthy food assortment'
          }
        />

        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/70 dark:border-slate-800 shadow-2xs">
          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
            {isEs ? 'Se encontraron ' : 'Found '}
            <span className="text-emerald-700 dark:text-emerald-400 font-extrabold">{filteredResults.length}</span>{' '}
            {isEs
              ? query
                ? `resultados para "${query}"`
                : 'resultados en el catálogo'
              : `results ${query ? `for "${query}"` : 'in catalog'}`}
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <SortDropdown
              value={sortBy}
              onChange={setSortBy}
              options={SEARCH_SORT_OPTIONS}
              label={isEs ? 'Ordenar por:' : 'Sort by:'}
              ariaLabel={isEs ? 'Ordenar resultados' : 'Sort search results'}
            />

            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#1c6628] text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
                aria-label={isEs ? 'Vista en Cuadrícula' : 'Grid View'}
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
                aria-label={isEs ? 'Vista en Lista' : 'List View'}
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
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
                    {isEs ? 'Filtrar Resultados' : 'Filter Results'}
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
                  {isEs ? 'Limpiar' : 'Clear All'}
                </button>
              )}
            </div>

            <div
              id="search-filter-body"
              className={`${mobileFiltersOpen ? 'block mt-4 pt-4 border-t border-slate-100 dark:border-slate-800' : 'hidden'} lg:block lg:mt-4 lg:pt-4 lg:border-t lg:border-slate-100 lg:dark:border-slate-800 space-y-4`}
            >
              <div>
                <button
                  type="button"
                  aria-expanded={filterSectionsOpen.categories}
                  onClick={() => toggleFilterSection('categories')}
                  className="w-full flex items-center justify-between py-1 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <span>{isEs ? 'Categorías' : 'Categories'}</span>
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

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  aria-expanded={filterSectionsOpen.benefits}
                  onClick={() => toggleFilterSection('benefits')}
                  className="w-full flex items-center justify-between py-1 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{isEs ? 'Beneficio para la Salud' : 'Health Benefit'}</span>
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

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  aria-expanded={filterSectionsOpen.foodTypes}
                  onClick={() => toggleFilterSection('foodTypes')}
                  className="w-full flex items-center justify-between py-1 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{isEs ? 'Tipo de Alimento' : 'Food Type'}</span>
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

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  aria-expanded={filterSectionsOpen.dietTypes}
                  onClick={() => toggleFilterSection('dietTypes')}
                  className="w-full flex items-center justify-between py-1 text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{isEs ? 'Tipo de Dieta' : 'Diet Type'}</span>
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

              <div className="bg-[#f0f3eb] dark:bg-slate-800 p-4 rounded-2xl border border-emerald-100 dark:border-slate-700 space-y-2 text-center">
                <h4 className="text-xs font-black text-slate-900 dark:text-white">
                  {isEs ? '¿No encuentras lo que buscas?' : "Can't find what you're looking for?"}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  {isEs ? '¡Cuéntanos y lo agregaremos!' : "Let us know and we'll add it!"}
                </p>
                <button
                  onClick={() => setShowRequestModal(true)}
                  className="w-full py-2 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-2xs transition-colors cursor-pointer"
                >
                  {isEs ? 'Solicitar Alimento' : 'Request a Food'}
                </button>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-6 space-y-6">
            {filteredResults.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-[28px] p-8 border border-slate-200/70 dark:border-slate-800 text-center space-y-3">
                <Search className="w-10 h-10 text-slate-400 mx-auto" />
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {isEs ? 'No se encontraron alimentos' : 'No food results found'}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {isEs
                    ? 'No encontramos alimentos que coincidan con tu búsqueda o filtros actuales.'
                    : "We couldn't find any foods matching your current search or filter criteria."}
                </p>
                <button
                  onClick={handleClearAllFilters}
                  className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold hover:bg-emerald-200 transition-colors cursor-pointer"
                >
                  {isEs ? 'Limpiar Todos los Filtros' : 'Clear All Filters'}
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
                  const targetUrl = localizePath(getFoodUrl(item.id, item.categoryId || item.category), locale);
                  const handleNavigate = () => router.push(targetUrl);
                  return (
                    <div
                      key={`${item.categoryId}-${item.id}`}
                      role="button"
                      tabIndex={0}
                      aria-label={isEs ? `Ver detalles nutricionales de ${item.name}` : `View nutrition details for ${item.name}`}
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

                          <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 text-[9px] font-black uppercase tracking-wider">
                            {item.category}
                          </div>
                        </div>

                        <div className="space-y-1 flex-1 min-w-0">
                          <h3 className="text-sm font-black text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors tracking-tight line-clamp-1">
                            {item.name}
                          </h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium line-clamp-2">
                            {item.subtitle}
                          </p>

                          {isDanger ? (
                            <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-rose-700 dark:text-rose-400 pt-1">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                              <span>{isEs ? 'Riesgo de Salud — Moderar / Evitar' : 'Health Risks — Limit / Avoid'}</span>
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
                          <span>{isDanger ? (isEs ? 'Ver Riesgos' : 'View Risks') : item.actionText}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 pt-4">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label={isEs ? 'Página anterior' : 'Previous Page'}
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
                  aria-label={isEs ? 'Página siguiente' : 'Next Page'}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <aside className="lg:col-span-3 space-y-6">
            <DidYouKnowCard category={activeCategoryKey} />

            <div className="bg-white dark:bg-slate-900 rounded-[28px] p-5 border border-slate-200/70 dark:border-slate-800 shadow-2xs space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                  {isEs ? 'Búsquedas Populares' : 'Popular Searches'}
                </h3>
              </div>

              <ul className="space-y-2 text-xs font-semibold">
                {popularList.map((ps, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => {
                        setQuery(ps);
                        router.push(`${searchBasePath}?q=${encodeURIComponent(ps)}`);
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

            <div className="bg-white dark:bg-slate-900 rounded-[28px] p-5 border border-slate-200/70 dark:border-slate-800 shadow-2xs space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                {isEs ? 'Alimentos Destacados' : 'Related Foods'}
              </h3>

              <div className="space-y-2.5">
                {searchData.relatedFoods.map((rf) => {
                  const rfName = isEs ? ES_FOOD_GUIDES[rf.id]?.name || rf.name : rf.name;
                  return (
                    <button
                      key={`${rf.category || 'rel'}-${rf.id}`}
                      onClick={() => router.push(localizePath(getFoodUrl(rf.id, rf.category), locale))}
                      className="w-full flex items-center justify-between p-2 rounded-2xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={rf.image}
                          alt={rfName}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
                          }}
                          className="w-9 h-9 rounded-xl object-cover shrink-0"
                        />
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                          {rfName}
                        </span>
                      </div>

                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-black">
                        {rf.score}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-1 text-center">
                <button
                  onClick={() => router.push(localizePath('/healthy-foods', locale))}
                  className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isEs ? 'Ver todas las categorías' : 'View all categories'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-[#f0f3eb] dark:bg-slate-900 rounded-[28px] p-5 border border-emerald-100/80 dark:border-slate-800 shadow-2xs space-y-3">
              <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <Heart className="w-4 h-4 fill-emerald-600 text-emerald-600" />
                <h3 className="text-xs font-black tracking-tight text-slate-900 dark:text-white">
                  {isEs ? '¡Come Sano, Vive Mejor!' : 'Eat Healthy, Live Healthy!'}
                </h3>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                {isEs
                  ? 'Explora más alimentos naturales y consejos diarios para tu bienestar.'
                  : 'Explore more healthy foods and tips for a better life.'}
              </p>

              <button
                onClick={() => router.push(localizePath('/healthy-foods', locale))}
                className="w-full py-2.5 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-2xs transition-colors cursor-pointer"
              >
                {isEs ? 'Explorar Ahora' : 'Explore Now'}
              </button>
            </div>
          </aside>
        </section>

        {showRequestModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-[28px] max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {isEs ? 'Solicitar un Alimento' : 'Request a Food Item'}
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
                    {isEs ? '¡Solicitud Enviada!' : 'Food Request Submitted!'}
                  </h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                    {isEs
                      ? '¡Gracias! Nuestro equipo editorial lo revisará pronto.'
                      : 'Thank you! Our nutritionists will review and add this food item soon.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRequestSubmit} className="space-y-4">
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                    {isEs
                      ? '¿No encuentras algún alimento? Dinos su nombre para incluir su perfil nutricional.'
                      : "Can't find a food item in our directory? Tell us the name and we'll add its nutrition profile!"}
                  </p>

                  <input
                    type="text"
                    required
                    aria-label={isEs ? 'Nombre del alimento' : 'Missing food name'}
                    placeholder={isEs ? 'Ingresa el nombre (ej. Pitahaya, Chía)' : 'Enter food name (e.g. Dragonfruit, Chia Pudding)'}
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
                      {isEs ? 'Cancelar' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-2xs cursor-pointer"
                    >
                      {isEs ? 'Enviar Solicitud' : 'Submit Request'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer locale={locale} />
    </div>
  );
}

export default function SearchClient({ locale = 'en' }: { locale?: SupportedLocale }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#eef2f6] flex items-center justify-center">
          {locale === 'es' ? 'Cargando resultados...' : 'Loading Search Results...'}
        </div>
      }
    >
      <SearchResultsContent locale={locale} />
    </Suspense>
  );
}
