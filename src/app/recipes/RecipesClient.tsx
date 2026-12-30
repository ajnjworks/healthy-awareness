'use client';

import { useTheme } from '@/utils/useTheme';
import { SHOW_NEWSLETTER } from '@/utils/featureFlags';
import { localizePath, type SupportedLocale } from '@/i18n/config';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import { ContributionBar } from '../../components/common/ContributionBar';
import { SortDropdown, SortOption } from '../../components/ui/SortDropdown';
import {
  Search,
  Clock,
  Heart,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Shield,
  Sparkles,
  Users,
  Sun,
  Salad,
  Moon,
  Cookie,
  Coffee,
  Cake,
  SlidersHorizontal,
  RotateCcw,
  Mail,
  CheckCircle2,
  Utensils,
  BarChart3,
} from 'lucide-react';

import enAllRecipesRaw from '../../data/allRecipesIndex.json';
import { scoreSmartMatch } from '@/utils/smartSearchMatcher';
import { useVegMode } from '@/utils/vegMode';

const RECIPES_PER_PAGE = 12;

export interface RecipeItem {
  id: string;
  title: string;
  category: string;
  subCategory?: string;
  prepTime: string;
  prepMinutes?: number;
  calories?: string;
  difficulty?: string;
  tag: string;
  description: string;
  image: string;
  badgeColor: string;
  foodId?: string;
  foodName?: string;
  dietTags?: string[];
  goalTags?: string[];
  score?: number;
  featured?: boolean;
  hasCustomImage?: boolean;
}

interface RecipesClientProps {
  recipesRaw?: RecipeItem[];
  locale?: SupportedLocale;
}

export default function RecipesClient({
  recipesRaw = enAllRecipesRaw as RecipeItem[],
  locale = 'en',
}: RecipesClientProps) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [vegOnly] = useVegMode();
  const [activeNav, setActiveNav] = useState('Healthy Recipes');
  const [activeCategory, setActiveCategory] = useState('All Recipes');
  const [sortOrder, setSortOrder] = useState('Newest First');
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Sidebar Filters & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMeal, setFilterMeal] = useState('All');
  const [filterDiet, setFilterDiet] = useState('All');
  const [filterTime, setFilterTime] = useState('All');
  const [filterGoal, setFilterGoal] = useState('All');
  const [filterIngredient, setFilterIngredient] = useState('All');

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const homePath = localizePath('/', locale);

  const RECIPE_SORT_OPTIONS: SortOption[] = isTa
    ? [
        { value: 'Newest First', label: 'புதியவை முதலில்' },
        { value: 'Fastest Prep', label: 'விரைவான தயாரிப்பு' },
        { value: 'Popular', label: 'மிகவும் பிரபலமானவை' },
      ]
    : isHi
    ? [
        { value: 'Newest First', label: 'नवीनतम पहले' },
        { value: 'Fastest Prep', label: 'सबसे तेज़ तैयारी' },
        { value: 'Popular', label: 'सर्वाधिक लोकप्रिय' },
      ]
    : isEs
      ? [
          { value: 'Newest First', label: 'Más Recientes' },
          { value: 'Fastest Prep', label: 'Preparación Rápida' },
          { value: 'Popular', label: 'Más Populares' },
        ]
      : [
          { value: 'Newest First', label: 'Newest First' },
          { value: 'Fastest Prep', label: 'Fastest Prep' },
          { value: 'Popular', label: 'Most Popular' },
        ];

  const categoryLabelsEs: Record<string, string> = {
    Breakfast: 'Desayuno',
    Lunch: 'Almuerzo',
    Dinner: 'Cena',
    Snacks: 'Meriendas',
    Drinks: 'Bebidas',
    Desserts: 'Postres',
  };

  const categoryLabelsHi: Record<string, string> = {
    Breakfast: 'नाश्ता',
    Lunch: 'दोपहर का भोजन',
    Dinner: 'रात्रि भोजन',
    Snacks: 'हल्का-फुल्का नाश्ता',
    Drinks: 'स्वास्थ्य पेय',
    Desserts: 'मिठाइयाँ',
  };

  const categoryLabelsTa: Record<string, string> = {
    Breakfast: 'காலை உணவு',
    Lunch: 'மதிய உணவு',
    Dinner: 'இரவு உணவு',
    Snacks: 'சிற்றுண்டிகள்',
    Drinks: 'ஆரோக்கிய பானங்கள்',
    Desserts: 'இனிப்புகள்',
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilterMeal('All');
    setFilterDiet('All');
    setFilterTime('All');
    setFilterGoal('All');
    setFilterIngredient('All');
    setActiveCategory('All Recipes');
    setSortOrder('Newest First');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    activeCategory !== 'All Recipes' ||
    filterMeal !== 'All' ||
    filterDiet !== 'All' ||
    filterTime !== 'All' ||
    filterGoal !== 'All' ||
    filterIngredient !== 'All' ||
    searchQuery.trim().length > 0;

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSuccess(true);
      setTimeout(() => setNewsletterSuccess(false), 4000);
      setNewsletterEmail('');
    }
  };

  const categories = [
    { id: 'All Recipes', label: isTa ? 'அனைத்து சமையல்' : isHi ? 'सभी व्यंजन' : isEs ? 'Todas' : 'All Recipes', icon: <Utensils className="w-4 h-4" /> },
    { id: 'Breakfast', label: isTa ? 'காலை உணவு' : isHi ? 'नाश्ता' : isEs ? 'Desayuno' : 'Breakfast', icon: <Sun className="w-4 h-4 text-amber-500" /> },
    { id: 'Lunch', label: isTa ? 'மதிய உணவு' : isHi ? 'दोपहर का भोजन' : isEs ? 'Almuerzo' : 'Lunch', icon: <Salad className="w-4 h-4 text-emerald-500" /> },
    { id: 'Dinner', label: isTa ? 'இரவு உணவு' : isHi ? 'रात्रि भोजन' : isEs ? 'Cena' : 'Dinner', icon: <Moon className="w-4 h-4 text-purple-500" /> },
    { id: 'Snacks', label: isTa ? 'சிற்றுண்டிகள்' : isHi ? 'हल्का-फुल्का' : isEs ? 'Meriendas' : 'Snacks', icon: <Cookie className="w-4 h-4 text-amber-600" /> },
    { id: 'Drinks', label: isTa ? 'ஆரோக்கிய பானங்கள்' : isHi ? 'स्वास्थ्य पेय' : isEs ? 'Bebidas' : 'Drinks', icon: <Coffee className="w-4 h-4 text-sky-500" /> },
    { id: 'Desserts', label: isTa ? 'இனிப்புகள்' : isHi ? 'मिठाइयाँ' : isEs ? 'Postres' : 'Desserts', icon: <Cake className="w-4 h-4 text-pink-500" /> },
  ];

  // Filter & sort all recipes
  const qLower = searchQuery.trim().toLowerCase();
  const filteredRecipes = recipesRaw
    .filter((recipe) => {
      if (vegOnly && !(recipe.dietTags || []).includes('Vegetarian')) {
        return false;
      }
      if (activeCategory !== 'All Recipes' && recipe.category !== activeCategory) {
        return false;
      }
      if (filterMeal !== 'All' && recipe.category.toLowerCase() !== filterMeal.toLowerCase()) {
        return false;
      }
      if (filterDiet !== 'All') {
        const diets = recipe.dietTags || [];
        if (!diets.includes(filterDiet)) return false;
      }
      if (filterTime !== 'All') {
        const maxMins = parseInt(filterTime, 10);
        const mins = recipe.prepMinutes ?? 15;
        if (!Number.isNaN(maxMins) && mins > maxMins) return false;
      }
      if (filterGoal !== 'All') {
        const goals = recipe.goalTags || [];
        if (!goals.includes(filterGoal)) return false;
      }
      if (filterIngredient !== 'All') {
        const ing = filterIngredient.toLowerCase();
        const hay = `${recipe.title} ${recipe.foodName || ''} ${recipe.description} ${recipe.id}`.toLowerCase();
        if (!hay.includes(ing)) return false;
      }
      if (qLower) {
        const match = scoreSmartMatch(qLower, {
          name: recipe.title,
          secondary: [
            recipe.foodName || '',
            recipe.id.replace(/-/g, ' '),
            recipe.category,
            recipe.subCategory || '',
            recipe.tag,
          ],
          body: [recipe.description],
        });
        if (match.score <= 0) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortOrder === 'Fastest Prep') {
        return (a.prepMinutes ?? 15) - (b.prepMinutes ?? 15);
      }
      if (sortOrder === 'Popular') {
        const diff = (b.score ?? 9.0) - (a.score ?? 9.0);
        if (Math.abs(diff) > 0.01) return diff;
      }
      if (Boolean(a.featured) !== Boolean(b.featured)) {
        return a.featured ? -1 : 1;
      }
      return 0;
    });

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / RECIPES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * RECIPES_PER_PAGE;
  const paginatedRecipes = filteredRecipes.slice(startIdx, startIdx + RECIPES_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, filterMeal, filterDiet, filterTime, filterGoal, filterIngredient, searchQuery, sortOrder]);

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setCurrentPage(clamped);
    if (typeof document !== 'undefined') {
      document.getElementById('recipes-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getPageNumbers = (): (number | 'ellipsis')[] => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | 'ellipsis')[] = [1];
    if (safePage > 3) pages.push('ellipsis');
    const rangeStart = Math.max(2, safePage - 1);
    const rangeEnd = Math.min(totalPages - 1, safePage + 1);
    for (let i = rangeStart; i <= rangeEnd; i++) pages.push(i);
    if (safePage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);
    return pages;
  };

  const popularTop5 = (
    vegOnly
      ? recipesRaw.filter((recipe) => (recipe.dietTags || []).includes('Vegetarian'))
      : recipesRaw
  ).slice(0, 5);

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={(item) => setActiveNav(item)}
        locale={locale}
      />

      <main id="main-content" tabIndex={-1} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full min-w-0 overflow-x-clip">
        {/* Breadcrumb */}
        <Breadcrumb
          homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}
          homeHref={homePath}
          items={[{ label: isTa ? 'சத்தான சமையல் குறிப்புகள்' : isHi ? 'स्वास्थ्यवर्धक व्यंजन' : isEs ? 'Recetas Saludables' : 'Healthy Recipes' }]}
        />

        {/* 1. HERO BANNER HEADER */}
        <HeroBanner
          title={isTa ? 'சத்தான சமையல் குறிப்புகள்' : isHi ? 'स्वास्थ्यवर्धक व्यंजन' : isEs ? 'Recetas Saludables' : 'Healthy Recipes'}
          subtitle={
            isTa
              ? 'உங்களுக்கும் உங்கள் குடும்பத்தினரின் நலத்திற்கும் ஏற்ற சுவையான, சமச்சீரான மற்றும் எளிதில் சமைக்கக்கூடிய ஆரோக்கிய உணவுகள்.'
              : isHi
              ? 'आपके और आपके परिवार के बेहतर स्वास्थ्य के लिए स्वादिष्ट, संतुलित और आसानी से बनने वाले व्यंजन।'
              : isEs
                ? 'Recetas deliciosas, equilibradas y fáciles de preparar para disfrutar en familia.'
                : 'Delicious, easy-to-make and healthy recipes for a better you and your family.'
          }
          extraContent={
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-900/60 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/80 text-emerald-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block font-black">{isTa ? 'ஊட்டச்சத்து நிறைந்தவை' : isHi ? 'पोषक तत्वों से भरपूर' : isEs ? 'Nutritivas' : 'Nutritious'}</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">
                    {isTa ? 'சமச்சீரான & இயற்கையானவை' : isHi ? 'संतुलित और प्राकृतिक' : isEs ? 'Equilibradas y reales' : 'Balanced & wholesome'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-900/60 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/80 text-emerald-600 flex items-center justify-center shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block font-black">{isTa ? 'சமைக்க எளிதானவை' : isHi ? 'बनाने में आसान' : isEs ? 'Fáciles de Hacer' : 'Easy to Make'}</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">
                    {isTa ? 'எளிய அன்றாடப் பொருட்கள்' : isHi ? 'सरल रोज़मर्रा सामग्री' : isEs ? 'Ingredientes simples' : 'Simple ingredients'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-900/60 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/80 text-emerald-600 flex items-center justify-center shrink-0">
                  <Users className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block font-black">{isTa ? 'குடும்பத்திற்கானவை' : isHi ? 'पूरे परिवार के लिए' : isEs ? 'Para Toda Familia' : 'Family Friendly'}</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">
                    {isTa ? 'அனைவரும் விரும்புவது' : isHi ? 'सभी को पसंद आने वाले' : isEs ? 'Opciones para todos' : 'Loved by everyone'}
                  </span>
                </div>
              </div>
            </div>
          }
          heroImage="/images/banners/recipes.webp"
          heroAlt={isTa ? 'புதிய சாலட் கிண்ணம் மற்றும் சத்தான சமையல்' : isHi ? 'ताज़ा सलाद कटोरा और पौष्टिक व्यंजन' : isEs ? 'Bol de ensalada fresca y receta saludable' : 'Healthy Recipe Salad Bowl'}
        />

        <ContributionBar type="recipe" locale={locale} />

        {/* 2. CATEGORY FILTER CHIPS & SORT BAR */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="shrink-0">
            <SortDropdown
              value={sortOrder}
              onChange={setSortOrder}
              options={RECIPE_SORT_OPTIONS}
              label={isTa ? 'வரிசைப்படுத்து:' : isHi ? 'क्रमबद्ध करें:' : isEs ? 'Ordenar por:' : 'Sort by:'}
              ariaLabel={isTa ? 'சமையல்களை வரிசைப்படுத்து' : isHi ? 'व्यंजन क्रमबद्ध करें' : isEs ? 'Ordenar recetas' : 'Sort recipes'}
            />
          </div>
        </div>

        {/* 3. MAIN DUAL-COLUMN GRID */}
        <div id="recipes-grid" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 8 COLS: Paginated Recipes Grid */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {activeCategory === 'All Recipes'
                    ? isTa
                      ? 'அனைத்து ஆரோக்கிய சமையல் குறிப்புகள்'
                      : isHi
                        ? 'सभी स्वास्थ्यवर्धक व्यंजन'
                        : isEs
                          ? 'Todas las Recetas Saludables'
                          : 'All Healthy Recipes'
                    : isTa
                      ? `${categoryLabelsTa[activeCategory] || activeCategory} சமையல் குறிப்புகள்`
                      : isHi
                        ? `${categoryLabelsHi[activeCategory] || activeCategory} के व्यंजन`
                        : isEs
                          ? `Recetas de ${categoryLabelsEs[activeCategory] || activeCategory}`
                          : `${activeCategory} Recipes`}
                  <span className="ml-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    ({filteredRecipes.length})
                  </span>
                </h2>
                {filteredRecipes.length > 0 && (
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                    {isTa
                      ? `${filteredRecipes.length} குறிப்புகளில் ${startIdx + 1}–${Math.min(startIdx + RECIPES_PER_PAGE, filteredRecipes.length)} காண்பிக்கப்படுகின்றன`
                      : isHi
                        ? `${filteredRecipes.length} में से ${startIdx + 1}–${Math.min(startIdx + RECIPES_PER_PAGE, filteredRecipes.length)} व्यंजन दिखाए जा रहे हैं`
                        : isEs
                          ? `Mostrando ${startIdx + 1}–${Math.min(startIdx + RECIPES_PER_PAGE, filteredRecipes.length)} de ${filteredRecipes.length} recetas`
                          : `Showing ${startIdx + 1}–${Math.min(startIdx + RECIPES_PER_PAGE, filteredRecipes.length)} of ${filteredRecipes.length} recipes`}
                  </p>
                )}
              </div>
              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isTa ? 'வடிகட்டிகளை மீட்டமை' : isHi ? 'फ़िल्टर रीसेट करें' : isEs ? 'Restablecer Filtros' : 'Reset Filters'}</span>
                </button>
              )}
            </div>

            {filteredRecipes.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 text-center border border-slate-200/90 dark:border-slate-800 space-y-3">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  {isTa
                    ? 'தற்போதைய தேடல் அல்லது வடிகட்டித் தேர்வுகளுக்குப் பொருந்தும் சமையல் குறிப்புகள் எதுவும் இல்லை.'
                    : isHi
                    ? 'आपकी वर्तमान खोज या फ़िल्टर से कोई व्यंजन मेल नहीं खाया।'
                    : isEs
                      ? 'No hay recetas que coincidan con tu búsqueda o filtros actuales.'
                      : 'No recipes matched your current search or filter selection.'}
                </p>
                <button
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>
                    {isTa
                      ? `வடிகட்டிகளை மீட்டமைத்து அனைத்து ${recipesRaw.length} குறிப்புகளையும் காண்க`
                      : isHi
                      ? `फ़िल्टर रीसेट कर सभी ${recipesRaw.length} व्यंजन देखें`
                      : isEs
                        ? `Restablecer y Mostrar Todas (${recipesRaw.length})`
                        : `Reset Filters & Show All ${recipesRaw.length} Recipes`}
                  </span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {paginatedRecipes.map((recipe) => {
                  const isFav = favorites.includes(recipe.id);
                  const isPlaceholder = recipe.image === '/recipes/images/healthy-recipes-placeholder.webp';
                  const isScenePhoto =
                    (recipe.image.startsWith('/recipes/images/') || recipe.image.startsWith('/images/')) &&
                    !isPlaceholder;
                  const displayCat = isTa
                    ? categoryLabelsTa[recipe.category] || recipe.category
                    : isHi
                      ? categoryLabelsHi[recipe.category] || recipe.category
                      : isEs
                        ? categoryLabelsEs[recipe.category] || recipe.category
                        : recipe.category;
                  const recipeHref = localizePath(`/recipes/${recipe.id}`, locale);

                  return (
                    <div
                      key={recipe.id}
                      className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className={`relative h-44 w-full overflow-hidden ${isScenePhoto ? 'bg-slate-100 dark:bg-slate-800' : 'bg-white'}`}>
                          <Link href={recipeHref} className="block w-full h-full">
                            <img
                              src={recipe.image}
                              alt={recipe.title}
                              loading="lazy"
                              className={`w-full h-full ${isScenePhoto ? 'object-cover' : 'object-contain p-2'} group-hover:scale-105 transition-transform duration-500`}
                            />
                          </Link>

                          <button
                            onClick={(e) => toggleFavorite(recipe.id, e)}
                            aria-label={isTa ? 'சமையல் குறிப்பைச் சேமி' : isHi ? 'व्यंजन सहेजें' : isEs ? 'Guardar receta' : 'Save Recipe'}
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-center text-slate-400 hover:text-red-500 shadow-sm transition-colors cursor-pointer"
                          >
                            <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                          </button>
                        </div>

                        <div className="p-4 pt-1 space-y-2">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider uppercase border ${recipe.badgeColor}`}>
                            {displayCat}
                          </span>

                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                            <Link href={recipeHref} className="hover:underline">
                              {recipe.title}
                            </Link>
                          </h3>

                          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium line-clamp-2 leading-relaxed">
                            {recipe.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{recipe.prepTime}</span>
                        </span>

                        <span className="flex items-center gap-1.5">
                          <BarChart3 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>{recipe.tag}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination Bar */}
            {filteredRecipes.length > RECIPES_PER_PAGE && (
              <nav aria-label={isTa ? 'சமையல் குறிப்புகள் பக்க எண்' : isHi ? 'व्यंजन पृष्ठ संख्या' : isEs ? 'Paginación de recetas' : 'Recipes pagination'} className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {isTa ? `பக்கம் ${safePage} / ${totalPages}` : isHi ? `पृष्ठ ${safePage} / ${totalPages}` : isEs ? `Página ${safePage} de ${totalPages}` : `Page ${safePage} of ${totalPages}`}
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => handlePageChange(safePage - 1)}
                    disabled={safePage === 1}
                    aria-label={isTa ? 'முந்தைய பக்கம்' : isHi ? 'पिछला पृष्ठ' : isEs ? 'Página anterior' : 'Previous page'}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{isTa ? 'முந்தைய' : isHi ? 'पिछला' : isEs ? 'Ant.' : 'Prev'}</span>
                  </button>

                  {getPageNumbers().map((item, idx) =>
                    item === 'ellipsis' ? (
                      <span key={`e-${idx}`} className="px-2 text-xs font-bold text-slate-400">
                        …
                      </span>
                    ) : (
                      <button
                        key={item}
                        onClick={() => handlePageChange(item)}
                        aria-current={item === safePage ? 'page' : undefined}
                        className={`min-w-9 h-9 px-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                          item === safePage
                            ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {item}
                      </button>
                    )
                  )}

                  <button
                    onClick={() => handlePageChange(safePage + 1)}
                    disabled={safePage === totalPages}
                    aria-label={isTa ? 'அடுத்த பக்கம்' : isHi ? 'अगला पृष्ठ' : isEs ? 'Página siguiente' : 'Next page'}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    <span className="hidden sm:inline">{isTa ? 'அடுத்த' : isHi ? 'अगला' : isEs ? 'Sig.' : 'Next'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </nav>
            )}
          </div>

          {/* RIGHT 4 COLS: Sidebars */}
          <div className="lg:col-span-4 space-y-6">
            {/* Sidebar 1: Find Recipes */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                <span>{isTa ? 'சமையல் குறிப்புகளை வடிகட்டுக' : isHi ? 'व्यंजन फ़िल्टर करें' : isEs ? 'Filtrar Recetas' : 'Find Recipes'}</span>
              </h3>

              <div className="space-y-3">
                {/* Search Input */}
                <div className="space-y-1">
                  <label htmlFor="recipe-search-input" className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                    {isTa ? 'சமையல் குறிப்பு தேடுக' : isHi ? 'व्यंजन खोजें' : isEs ? 'Buscar Receta' : 'Search Keyword'}
                  </label>
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="recipe-search-input"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={isTa ? 'எ.கா. ஆப்பிள், ஓட்ஸ், ஸ்மூத்தி...' : isHi ? 'जैसे सेब, ओट्स, स्मूदी...' : isEs ? 'ej. manzana, avena, batido...' : 'e.g. apple, oats, smoothie...'}
                      className="w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 py-2.5 pl-9 pr-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                    />
                  </div>
                </div>

                {/* Meal Type */}
                <div className="space-y-1">
                  <label htmlFor="recipe-meal-type" className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                    {isTa ? 'உணவு வேளை' : isHi ? 'भोजन का प्रकार' : isEs ? 'Tipo de Comida' : 'Meal Type'}
                  </label>
                  <div className="relative">
                    <select
                      id="recipe-meal-type"
                      aria-label={isTa ? 'உணவு வேளை அடிப்படையில் வடிகட்டு' : isHi ? 'भोजन के प्रकार से फ़िल्टर करें' : isEs ? 'Filtrar por tipo de comida' : 'Filter by meal type'}
                      value={filterMeal}
                      onChange={(e) => setFilterMeal(e.target.value)}
                      className="w-full appearance-none bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-slate-200 py-2.5 pl-3 pr-8 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
                    >
                      <option value="All">{isTa ? 'அனைத்து உணவு வேளைகள்' : isHi ? 'सभी प्रकार के भोजन' : isEs ? 'Todas las Comidas' : 'All Meal Types'}</option>
                      <option value="Breakfast">{isTa ? 'காலை உணவு' : isHi ? 'नाश्ता' : isEs ? 'Desayuno' : 'Breakfast'}</option>
                      <option value="Lunch">{isTa ? 'மதிய உணவு' : isHi ? 'दोपहर का भोजन' : isEs ? 'Almuerzo' : 'Lunch'}</option>
                      <option value="Dinner">{isTa ? 'இரவு உணவு' : isHi ? 'रात्रि भोजन' : isEs ? 'Cena' : 'Dinner'}</option>
                      <option value="Snacks">{isTa ? 'சிற்றுண்டிகள்' : isHi ? 'हल्का-फुल्का' : isEs ? 'Meriendas' : 'Snacks'}</option>
                      <option value="Drinks">{isTa ? 'பானங்கள்' : isHi ? 'पेय पदार्थ' : isEs ? 'Bebidas' : 'Drinks'}</option>
                      <option value="Desserts">{isTa ? 'இனிப்புகள்' : isHi ? 'मिठाइयाँ' : isEs ? 'Postres' : 'Desserts'}</option>
                    </select>
                    <ChevronDown aria-hidden="true" className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Diet Preference */}
                <div className="space-y-1">
                  <label htmlFor="recipe-diet-pref" className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                    {isTa ? 'உணவு முறை விருப்பம்' : isHi ? 'आहार प्राथमिकता' : isEs ? 'Preferencia Alimentaria' : 'Diet Preference'}
                  </label>
                  <div className="relative">
                    <select
                      id="recipe-diet-pref"
                      aria-label={isTa ? 'உணவு முறையால் வடிகட்டு' : isHi ? 'आहार के अनुसार फ़िल्टर करें' : isEs ? 'Filtrar por dieta' : 'Filter by diet preference'}
                      value={filterDiet}
                      onChange={(e) => setFilterDiet(e.target.value)}
                      className="w-full appearance-none bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-slate-200 py-2.5 pl-3 pr-8 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
                    >
                      <option value="All">{isTa ? 'அனைத்து உணவு முறைகள்' : isHi ? 'सभी आहार' : isEs ? 'Todas las Dietas' : 'All Diets'}</option>
                      <option value="Vegetarian">{isTa ? 'சைவம்' : isHi ? 'शाकाहारी' : isEs ? 'Vegetariana' : 'Vegetarian'}</option>
                      <option value="Vegan">{isTa ? 'முழுத் தாவர உணவு (வீகன்)' : isHi ? 'पूर्ण शाकाहारी (वीगन)' : isEs ? 'Vegana' : 'Vegan'}</option>
                      <option value="High-Protein">{isTa ? 'அதிக புரதம்' : isHi ? 'उच्च प्रोटीन' : isEs ? 'Alta en Proteína' : 'High-Protein'}</option>
                      <option value="Low-Carb">{isTa ? 'குறைந்த மாவுச்சத்து' : isHi ? 'कम कार्बोहाइड्रेट' : isEs ? 'Baja en Carbohidratos' : 'Low-Carb'}</option>
                    </select>
                    <ChevronDown aria-hidden="true" className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Cooking Time */}
                <div className="space-y-1">
                  <label htmlFor="recipe-cook-time" className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                    {isTa ? 'தயாரிப்பு நேரம்' : isHi ? 'तैयारी का समय' : isEs ? 'Tiempo de Preparación' : 'Cooking Time'}
                  </label>
                  <div className="relative">
                    <select
                      id="recipe-cook-time"
                      aria-label={isTa ? 'தயாரிப்பு நேரத்தால் வடிகட்டு' : isHi ? 'समय के अनुसार फ़िल्टर करें' : isEs ? 'Filtrar por tiempo' : 'Filter by cooking time'}
                      value={filterTime}
                      onChange={(e) => setFilterTime(e.target.value)}
                      className="w-full appearance-none bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-slate-200 py-2.5 pl-3 pr-8 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
                    >
                      <option value="All">{isTa ? 'எந்த நேரமும்' : isHi ? 'कोई भी अवधि' : isEs ? 'Cualquier Duración' : 'Any Cooking Time'}</option>
                      <option value="15">{isTa ? '15 நிமிடத்திற்குள்' : isHi ? '15 मिनट से कम' : isEs ? 'Menos de 15 min' : 'Under 15 Mins'}</option>
                      <option value="30">{isTa ? '30 நிமிடத்திற்குள்' : isHi ? '30 मिनट से कम' : isEs ? 'Menos de 30 min' : 'Under 30 Mins'}</option>
                      <option value="45">{isTa ? '45 நிமிடத்திற்குள்' : isHi ? '45 मिनट से कम' : isEs ? 'Menos de 45 min' : 'Under 45 Mins'}</option>
                    </select>
                    <ChevronDown aria-hidden="true" className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Health Goal */}
                <div className="space-y-1">
                  <label htmlFor="recipe-health-goal" className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                    {isTa ? 'ஆரோக்கிய இலக்கு' : isHi ? 'स्वास्थ्य लक्ष्य' : isEs ? 'Objetivo de Bienestar' : 'Health Goal'}
                  </label>
                  <div className="relative">
                    <select
                      id="recipe-health-goal"
                      aria-label={isTa ? 'ஆரோக்கிய இலக்கால் வடிகட்டு' : isHi ? 'स्वास्थ्य लक्ष्य से फ़िल्टर करें' : isEs ? 'Filtrar por objetivo' : 'Filter by health goal'}
                      value={filterGoal}
                      onChange={(e) => setFilterGoal(e.target.value)}
                      className="w-full appearance-none bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-slate-200 py-2.5 pl-3 pr-8 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
                    >
                      <option value="All">{isTa ? 'அனைத்து ஆரோக்கிய இலக்குகள்' : isHi ? 'सभी स्वास्थ्य लक्ष्य' : isEs ? 'Todos los Objetivos' : 'All Health Goals'}</option>
                      <option value="Weight Loss">{isTa ? 'எடை கட்டுப்பாடு' : isHi ? 'वज़न प्रबंधन' : isEs ? 'Control de Peso' : 'Weight Loss'}</option>
                      <option value="Muscle Gain">{isTa ? 'தசை வளர்ச்சி' : isHi ? 'मांसपेशी निर्माण' : isEs ? 'Masa Muscular' : 'Muscle Gain'}</option>
                      <option value="Energy Boost">{isTa ? 'அதிக ஆற்றல்' : isHi ? 'अधिक ऊर्जा' : isEs ? 'Más Energía' : 'Energy Boost'}</option>
                    </select>
                    <ChevronDown aria-hidden="true" className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Ingredients */}
                <div className="space-y-1">
                  <label htmlFor="recipe-ingredients" className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                    {isTa ? 'முக்கியப் பொருட்கள்' : isHi ? 'मुख्य सामग्री' : isEs ? 'Ingredientes' : 'Ingredients'}
                  </label>
                  <div className="relative">
                    <select
                      id="recipe-ingredients"
                      aria-label={isTa ? 'பொருட்களின் அடிப்படையில் வடிகட்டு' : isHi ? 'सामग्री से फ़िल्टर करें' : isEs ? 'Filtrar por ingredientes' : 'Filter by ingredients'}
                      value={filterIngredient}
                      onChange={(e) => setFilterIngredient(e.target.value)}
                      className="w-full appearance-none bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-slate-200 py-2.5 pl-3 pr-8 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
                    >
                      <option value="All">{isTa ? 'அனைத்துப் பொருட்களும்' : isHi ? 'सभी सामग्री' : isEs ? 'Todos los Ingredientes' : 'All Ingredients'}</option>
                      <option value="Apple">{isTa ? 'ஆப்பிள்' : isHi ? 'सेब' : isEs ? 'Manzana' : 'Apple'}</option>
                      <option value="Banana">{isTa ? 'வாழைப்பழம்' : isHi ? 'केला' : isEs ? 'Plátano' : 'Banana'}</option>
                      <option value="Mango">{isTa ? 'மாம்பழம்' : isHi ? 'आम' : 'Mango'}</option>
                      <option value="Quinoa">{isTa ? 'கினோவா' : isHi ? 'क्विनोआ' : 'Quinoa'}</option>
                      <option value="Oats">{isTa ? 'ஓட்ஸ்' : isHi ? 'ओट्स' : isEs ? 'Avena' : 'Oats'}</option>
                      <option value="Spinach">{isTa ? 'பசலைக்கீரை' : isHi ? 'पालक' : isEs ? 'Espinaca' : 'Spinach'}</option>
                      <option value="Paneer">{isTa ? 'பன்னீர்' : isHi ? 'पनीर' : isEs ? 'Queso Fresco / Paneer' : 'Paneer'}</option>
                      <option value="Chickpeas">{isTa ? 'கொண்டைக்கடலை' : isHi ? 'चना' : isEs ? 'Garbanzos' : 'Chickpeas'}</option>
                      <option value="Salmon">{isTa ? 'சால்மன் மீன்' : isHi ? 'सैल्मन मछली' : isEs ? 'Salmón' : 'Salmon'}</option>
                      <option value="Almonds">{isTa ? 'பாதாம்' : isHi ? 'बादाम' : isEs ? 'Almendras' : 'Almonds'}</option>
                      <option value="Egg">{isTa ? 'முட்டை' : isHi ? 'अंडा' : isEs ? 'Huevo' : 'Egg'}</option>
                      <option value="Chia">{isTa ? 'சியா விதை' : isHi ? 'चिया बीज' : isEs ? 'Chía' : 'Chia'}</option>
                      <option value="Turmeric">{isTa ? 'மஞ்சள்' : isHi ? 'हल्दी' : isEs ? 'Cúrcuma' : 'Turmeric'}</option>
                      <option value="Ginger">{isTa ? 'இஞ்சி' : isHi ? 'अदरक' : isEs ? 'Jengibre' : 'Ginger'}</option>
                      <option value="Lemon">{isTa ? 'எலுமிச்சை' : isHi ? 'नींबू' : isEs ? 'Limón' : 'Lemon'}</option>
                      <option value="Agar-Agar">{isTa ? 'கடற்பாசி (அகர்-அகர்)' : isHi ? 'अगर-अगर (समुद्री घास)' : isEs ? 'Agar-Agar' : 'Agar-Agar'}</option>
                      <option value="Brinjal">{isTa ? 'கத்திரிக்காய்' : isHi ? 'बैंगन' : isEs ? 'Berenjena' : 'Brinjal'}</option>
                      <option value="Corn">{isTa ? 'மக்காச்சோளம்' : isHi ? 'मक्का' : isEs ? 'Maíz' : 'Corn'}</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {}}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>{isTa ? 'சமையல் குறிப்புகளைத் தேடு' : isHi ? 'व्यंजन खोजें' : isEs ? 'Buscar Recetas' : 'Search Recipes'}</span>
                </button>
                <button
                  onClick={handleResetFilters}
                  className="w-full py-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isTa ? 'வடிகட்டிகளை மீட்டமை' : isHi ? 'फ़िल्टर रीसेट करें' : isEs ? 'Restablecer Filtros' : 'Reset Filters'}</span>
                </button>
              </div>
            </div>

            {/* Sidebar 2: Popular Recipes Top 5 List */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'மிகவும் பிரபலமான சமையல் குறிப்புகள்' : isHi ? 'सर्वाधिक लोकप्रिय व्यंजन' : isEs ? 'Recetas Más Populares' : 'Popular Recipes'}
              </h3>

              <div className="space-y-3">
                {popularTop5.map((item, idx) => (
                  <Link
                    key={item.id}
                    href={localizePath(`/recipes/${item.id}`, locale)}
                    className="flex items-center gap-3 p-1 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer group"
                  >
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>

                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-white dark:bg-slate-800 shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>

                    <div className="space-y-0.5 min-w-0">
                      <h4 className="text-xs font-extrabold text-slate-900 dark:text-white truncate group-hover:text-emerald-600 transition-colors">
                        {item.title}
                      </h4>
                      <span className="text-[11px] font-semibold text-slate-400 block">
                        {item.prepTime}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="pt-2 text-center border-t border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-slate-400">
                {isTa
                  ? `மேலே உள்ள அனைத்து ${recipesRaw.length} சத்தான சமையல் குறிப்புகளையும் காண்க`
                  : isHi
                  ? `ऊपर सभी ${recipesRaw.length} पौष्टिक व्यंजन देखें`
                  : isEs
                    ? `Explora ${recipesRaw.length} recetas saludables`
                    : `Explore all ${recipesRaw.length} healthy recipes above`}
              </div>
            </div>

            {/* Sidebar 3: Newsletter */}
            {SHOW_NEWSLETTER && (
              <div className="bg-emerald-50/50 dark:bg-emerald-950/30 rounded-3xl p-5 border border-emerald-100 dark:border-emerald-900/60 shadow-xs space-y-4">
                <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-300">
                  <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900/80 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-extrabold leading-snug">
                    {isTa ? 'சத்தான சமையல் குறிப்புகளை நேரடியாக மின்னஞ்சலில் பெறுங்கள்!' : isHi ? 'सीधे इनबॉक्स में पाएँ पौष्टिक व्यंजन!' : isEs ? '¡Recetas Saludables en tu Correo!' : 'Get Healthy Recipes in Your Inbox!'}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {isTa
                    ? 'புதிய ஆரோக்கிய சமையல் குறிப்புகள், வழிகாட்டுதல்கள் மற்றும் செய்திகளைப் பெறச் சந்தா சேருங்கள்.'
                    : isHi
                    ? 'नए स्वास्थ्यवर्धक व्यंजन, सुझाव और अपडेट पाने के लिए सदस्यता लें।'
                    : isEs
                      ? 'Suscríbete para recibir nuevas recetas nutritivas, consejos y guías.'
                      : 'Subscribe to get the latest healthy recipes, tips and updates.'}
                </p>

                <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                  <input
                    type="email"
                    aria-label={isTa ? 'புதுப்பிப்புகளுக்கான மின்னஞ்சல் முகவரி' : isHi ? 'अपडेट के लिए ईमेल पता' : isEs ? 'Correo electrónico' : 'Email address for updates'}
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={isTa ? 'உங்கள் மின்னஞ்சலை உள்ளிடவும்' : isHi ? 'अपना ईमेल दर्ज करें' : isEs ? 'Ingresa tu correo' : 'Enter your email'}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    {newsletterSuccess ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isTa ? 'சந்தா இணைக்கப்பட்டது!' : isHi ? 'सदस्यता सक्रिय!' : isEs ? '¡Suscrito!' : 'Subscribed!'}</span>
                      </>
                    ) : (
                      <span>{isTa ? 'இப்போதே சந்தா சேருங்கள்' : isHi ? 'अभी सदस्यता लें' : isEs ? 'Suscribirse' : 'Subscribe Now'}</span>
                    )}
                  </button>
                </form>

                <span className="text-[11px] font-semibold text-slate-400 block text-center">
                  {isTa ? 'ஸ்பேம் இல்லை. எப்போது வேண்டுமானாலும் நிறுத்தலாம்.' : isHi ? 'कोई स्पैम नहीं। कभी भी सदस्यता समाप्त करें।' : isEs ? 'Sin spam. Cancela cuando quieras.' : 'No spam. Unsubscribe anytime.'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 4. BOTTOM FEATURE RIBBON */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/80">
          <div className="flex items-start gap-3 p-2">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0 border border-emerald-100 dark:border-emerald-900/60">
              <Shield className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'சத்தான & சமச்சீரான' : isHi ? 'पौष्टिक और संतुलित' : isEs ? 'Nutritivas y Equilibradas' : 'Nutritious & Balanced'}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isTa
                  ? 'தினசரி ஆற்றலுக்கும் சமச்சீர் ஊட்டச்சத்துக்கும் இயற்கைப் பொருட்களால் வடிவமைக்கப்பட்டது.'
                  : isHi
                  ? 'दैनिक ऊर्जा और संतुलित पोषण के लिए प्राकृतिक सामग्री से तैयार।'
                  : isEs
                    ? 'Pensadas con ingredientes reales para aportar energía estable.'
                    : 'Our recipes are designed by nutrition experts for your well-being.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-2">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0 border border-emerald-100 dark:border-emerald-900/60">
              <Clock className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'விரைவான & எளிய முறை' : isHi ? 'झटपट और आसान' : isEs ? 'Rápidas y Sencillas' : 'Quick & Easy'}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isTa
                  ? 'பரபரப்பான அன்றாட வாழ்விற்குக் குறைந்த பொருட்களும் எளிய செய்முறை படிகளும்.'
                  : isHi
                  ? 'व्यस्त दिनचर्या के लिए कम सामग्री और सरल तैयारी के चरण।'
                  : isEs
                    ? 'Pocos pasos e ingredientes cotidianos para el ritmo diario.'
                    : 'Simple ingredients and quick steps for busy lifestyles.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-2">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0 border border-emerald-100 dark:border-emerald-900/60">
              <Heart className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'ஆரோக்கிய வாழ்க்கை' : isHi ? 'स्वस्थ जीवनशैली' : isEs ? 'Bienestar Diario' : 'Healthy Living'}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isTa
                  ? 'தினமும் சத்தான உணவை உண்டு நலமுடனும் நீண்ட ஆயுளுடனும் வாழுங்கள்.'
                  : isHi
                  ? 'प्रतिदिन पौष्टिक खाएँ, बेहतर महसूस करें और स्वस्थ जीवन जिएँ।'
                  : isEs
                    ? 'Comer mejor cada día transforma cómo te sientes.'
                    : 'Eat healthy, feel better and live a longer life.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-2">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0 border border-emerald-100 dark:border-emerald-900/60">
              <Users className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'குடும்பம் முழுவதற்கும்' : isHi ? 'पूरे परिवार के लिए' : isEs ? 'Para Toda la Familia' : 'Family Friendly'}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isTa
                  ? 'வீட்டில் உள்ள அனைவரும் விரும்பிச் சுவைக்கும் ஆரோக்கியமான உணவுகள்.'
                  : isHi
                  ? 'स्वादिष्ट और स्वास्थ्यवर्धक व्यंजन जो घर में सभी को पसंद आएँ।'
                  : isEs
                    ? 'Platos sabrosos ideales para compartir en casa.'
                    : 'Delicious recipes that your family will love.'}
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
