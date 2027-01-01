'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/utils/useTheme';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { ContributionBar } from '@/components/common/ContributionBar';
import { ShareFoodModal } from '@/components/modals/ShareFoodModal';
import type { EnrichedRecipe } from '@/utils/recipeHelper';
import { localizePath, type SupportedLocale } from '@/i18n/config';
import { buildAbsoluteSiteUrl, buildBreadcrumbJsonLd, SITE_NAME } from '@/utils/seoBase';
import {
  Clock,
  Flame,
  Users,
  ChefHat,
  Share2,
  Check,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Utensils,
  Sparkles,
  Lightbulb,
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  Mail,
  Copy,
} from 'lucide-react';

export default function RecipeDetailClient({
  initialRecipe = null,
  locale = 'en',
}: {
  initialRecipe?: EnrichedRecipe | null;
  locale?: SupportedLocale;
}) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const router = useRouter();
  const { darkMode, toggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Healthy Recipes');

  const recipe = initialRecipe;

  // Interactive Checklist states
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleStep = (idx: number) => {
    setCompletedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (!recipe) {
    return (
      <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
        <Navbar
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          activeNav={activeNav}
          locale={locale}
          onNavClick={(item) => {
            setActiveNav(item);
            if (item === 'Home') router.push(localizePath('/', locale));
            else if (item === 'Healthy Foods') router.push(localizePath('/healthy-foods', locale));
            else if (item === 'Healthy Recipes') router.push(localizePath('/recipes', locale));
          }}
        />
        <main id="main-content" tabIndex={-1} className="flex-1 max-w-4xl mx-auto px-4 py-16 text-center space-y-6 flex flex-col items-center justify-center">
          <div className="p-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600">
            <Utensils className="w-10 h-10" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {isTa ? 'சமையல் குறிப்பு கிடைக்கவில்லை' : isHi ? 'व्यंजन नहीं मिला' : isEs ? 'Receta No Encontrada' : 'Recipe Not Found'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            {isTa
              ? 'நீங்கள் தேடும் சமையல் குறிப்பை எங்களால் கண்டறிய முடியவில்லை. அது மாற்றப்பட்டிருக்கலாம் அல்லது புதுப்பிக்கப்பட்டிருக்கலாம்.'
              : isHi
              ? 'आप जो व्यंजन खोज रहे हैं वह हमें नहीं मिला। संभवतः इसे हटाया या अपडेट किया गया है।'
              : isEs
              ? 'No encontramos la receta que buscas. Es posible que se haya movido o actualizado.'
              : "We couldn't find the recipe you're looking for. It may have been relocated or updated."}
          </p>
          <Link
            href={localizePath('/recipes', locale)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-sm shadow-md hover:bg-emerald-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {isTa ? 'அனைத்து சமையல்களையும் காண்க' : isHi ? 'सभी व्यंजन देखें' : isEs ? 'Ver Todas las Recetas' : 'Browse All Recipes'}
          </Link>
        </main>
        <Footer locale={locale} />
      </div>
    );
  }

  const recipesIndexPath = localizePath('/recipes', locale);
  const homePath = localizePath('/', locale);
  const breadcrumbItems = [
    { label: isTa ? 'சத்தான சமையல்' : isHi ? 'पौष्टिक व्यंजन' : isEs ? 'Recetas Saludables' : 'Healthy Recipes', path: recipesIndexPath },
    { label: recipe.title },
  ];

  const recipePath = isTa
    ? `/ta/recipes/${recipe.id}`
    : isHi
      ? `/hi/recipes/${recipe.id}`
      : isEs
        ? `/es/recipes/${recipe.id}`
        : `/recipes/${recipe.id}`;

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* Schema.org Recipe + Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Recipe',
                name: recipe.title,
                description: recipe.description,
                image: buildAbsoluteSiteUrl(recipe.image),
                recipeCategory: recipe.category,
                recipeYield: recipe.servings,
                url: buildAbsoluteSiteUrl(recipePath),
                author: {
                  '@type': 'Organization',
                  name: SITE_NAME,
                },
                recipeIngredient: recipe.ingredients,
                recipeInstructions: recipe.instructions.map((step) => ({
                  '@type': 'HowToStep',
                  position: step.stepNumber,
                  name: step.title,
                  text: step.instruction,
                })),
                nutrition: {
                  '@type': 'NutritionInformation',
                  calories: recipe.calories,
                },
              },
              buildBreadcrumbJsonLd([
                { name: isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home', path: homePath },
                { name: isTa ? 'ஆரோக்கிய சமையல் குறிப்புகள்' : isHi ? 'पौष्टिक व्यंजन' : isEs ? 'Recetas Saludables' : 'Healthy Recipes', path: recipesIndexPath },
                { name: recipe.title, path: recipePath },
              ]),
            ],
          }),
        }}
      />

      {/* Sticky Header Navbar */}
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        activeNav={activeNav}
        locale={locale}
        onNavClick={(item) => {
          setActiveNav(item);
          if (item === 'Home') router.push(homePath);
          else if (item === 'Healthy Foods') router.push(localizePath('/healthy-foods', locale));
          else if (item === 'Healthy Recipes') router.push(recipesIndexPath);
        }}
      />

      {/* Main Container */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={breadcrumbItems} homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'} homeHref={homePath} />

        {/* Hero Section */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Recipe Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className={`relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden shadow-md ${recipe.image === '/recipes/images/healthy-recipes-placeholder.webp' || recipe.image.startsWith('/beverages/images/') ? 'bg-white' : 'bg-white dark:bg-slate-900'}`}>
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/recipes/images/healthy-recipes-placeholder.webp';
                  }}
                  className={`w-full h-full ${
                    recipe.image === '/recipes/images/healthy-recipes-placeholder.webp' ||
                    recipe.image.startsWith('/beverages/images/') ||
                    recipe.image.startsWith('/groceries/images/')
                      ? 'object-contain p-3'
                      : 'object-cover'
                  }`}
                />
                <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold shadow-sm border ${recipe.badgeColor}`}>
                  {recipe.category}
                </span>
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-xl text-xs font-extrabold bg-slate-900/85 text-white backdrop-blur-xs flex items-center gap-1">
                  <ChefHat className="w-3.5 h-3.5 text-emerald-400" />
                  {recipe.difficulty}
                </span>
              </div>
            </div>

            {/* Right: Recipe Title, Description, Stats & Actions */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold border border-emerald-200 dark:border-emerald-800">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                  {recipe.tag}
                </span>

                {/* Share Actions */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
                      const waText = `*${recipe.title}* (${recipe.prepTime} • ${recipe.calories})\n${recipe.description}\n${currentUrl}`;
                      window.open(
                        `https://wa.me/?text=${encodeURIComponent(waText)}`,
                        '_blank',
                        'noopener,noreferrer'
                      );
                    }}
                    aria-label="Share on WhatsApp"
                    title="Share on WhatsApp"
                    className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
                      window.open(
                        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
                        '_blank',
                        'noopener,noreferrer'
                      );
                    }}
                    aria-label="Share on Facebook"
                    title="Share on Facebook"
                    className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-sky-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M13.5 9H16l-.5 3h-2v9h-3v-9H9V9h1.5V7.5C10.5 5.6 11.7 4 14.2 4H16v3h-1.5c-.7 0-1 .4-1 1V9z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
                      const subject = `${recipe.title} — ${SITE_NAME}`;
                      const body = `${recipe.title} (${recipe.prepTime} • ${recipe.calories})\r\n\r\n${recipe.description}\r\n\r\n${currentUrl}`;
                      window.open(
                        `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
                        '_blank',
                        'noopener,noreferrer'
                      );
                    }}
                    aria-label="Share via Gmail"
                    title="Share via Gmail"
                    className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Copy Recipe Link"
                    title="Copy recipe link"
                    className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsShareModalOpen(true)}
                    className="status-card-glow px-3.5 py-2 rounded-xl border-2 border-emerald-400/80 dark:border-emerald-500/80 bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-extrabold"
                    title="Share recipe card & status card"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{isTa ? 'கார்டைப் பகிர்க' : isHi ? 'कार्ड साझा करें' : isEs ? 'Compartir Tarjeta' : 'Share Card'}</span>
                  </button>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {recipe.title}
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {recipe.description}
              </p>

              {/* Quick Meta Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/60 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isTa ? 'தயாரிப்பு நேரம்' : isHi ? 'तैयारी समय' : isEs ? 'Preparación' : 'Prep Time'}</span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">{recipe.prepTime}</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/60 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isTa ? 'சமையல் நேரம்' : isHi ? 'पकाने का समय' : isEs ? 'Cocción' : 'Cook Time'}</span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">{recipe.cookTime}</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/60 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isTa ? 'பரிமாறல்கள்' : isHi ? 'सर्विंग' : isEs ? 'Porciones' : 'Servings'}</span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">{recipe.servings}</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/60 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isTa ? 'கலோரி' : isHi ? 'कैलोरी' : isEs ? 'Calorías' : 'Calories'}</span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">{recipe.calories}</span>
                  </div>
                </div>
              </div>

              {/* Featuring Food Card Banner with Direct Food Link */}
              {recipe.foodName && recipe.foodUrl && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {recipe.foodImage && (
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-white dark:bg-slate-800 p-0.5 border border-emerald-200 dark:border-emerald-800 shrink-0">
                        <img
                          src={recipe.foodImage}
                          alt={recipe.foodName}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                        {isTa ? 'முக்கிய இயற்கைப் பொருள்' : isHi ? 'प्रमुख प्राकृतिक सामग्री' : isEs ? 'Ingrediente Natural Destacado' : 'Featuring Wholesome Food'}
                      </span>
                      <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white break-words">
                        {recipe.foodName}
                      </h4>
                    </div>
                  </div>
                  <Link
                    href={recipe.foodUrl}
                    className="self-start sm:self-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-xs transition-colors shrink-0 whitespace-nowrap"
                  >
                    <span>{isTa ? 'ஊட்டச்சத்து காண்க' : isHi ? 'पोषण देखें' : isEs ? 'Ver Nutrición' : 'View Nutrition'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content Columns: Ingredients + Instructions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (5 cols): Ingredients & Nutrition Highlights */}
          <div className="lg:col-span-5 space-y-6">
            {/* Ingredients Checklist Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 shrink-0">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {isTa ? 'தேவையான பொருட்கள்' : isHi ? 'सामग्री' : isEs ? 'Ingredientes' : 'Ingredients'}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {isTa ? 'தயாரிக்கும்போது ஒவ்வொரு பொருளையும் டிக் செய்யவும்' : isHi ? 'तैयारी करते समय प्रत्येक सामग्री पर टिक लगाएँ' : isEs ? 'Marca cada ingrediente mientras preparas' : 'Check items as you prep'}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0 whitespace-nowrap">
                  {recipe.servings}
                </span>
              </div>

              {/* Interactive Ingredients List */}
              <ul className="space-y-2.5 pt-1">
                {recipe.ingredients.map((item, idx) => {
                  const isChecked = !!checkedIngredients[idx];
                  return (
                    <li
                      key={idx}
                      role="checkbox"
                      aria-checked={isChecked}
                      tabIndex={0}
                      onClick={() => toggleIngredient(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleIngredient(idx);
                        }
                      }}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                        isChecked
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300'
                          : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-100 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isChecked
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <span className={`text-xs font-semibold leading-relaxed ${isChecked ? 'line-through opacity-75' : ''}`}>
                        {item}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Nutrition Highlights Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {isTa ? 'மதிப்பீட்டு ஊட்டச்சத்து' : isHi ? 'अनुमानित पोषण' : isEs ? 'Nutrición Estimada' : 'Estimated Nutrition'}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {isTa ? 'ஒரு பரிமாறலுக்கான விவரம்' : isHi ? 'प्रति सर्विंग विवरण' : isEs ? 'Desglose por porción' : 'Per serving breakdown'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                {recipe.nutritionHighlights.map((n, i) => (
                  <div
                    key={i}
                    className={`p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/80 ${n.color}`}
                  >
                    <span className="block text-[11px] font-bold opacity-80 uppercase tracking-wider">
                      {n.label}
                    </span>
                    <span className="text-base sm:text-lg font-black tracking-tight">
                      {n.value} <span className="text-xs font-semibold">{n.unit}</span>
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic">
                {isTa
                  ? '*ஊட்டச்சத்து மதிப்புகள் நிலையான சமையல் பரிமாறல்களின் அடிப்படையில் கணக்கிடப்பட்டவை; பயன்படுத்தும் பொருட்களின் தரத்திற்கேற்ப சிறிது மாறுபடலாம்.'
                  : isHi
                  ? '*पोषण मान मानक पाक मात्रा के आधार पर अनुमानित हैं और सामग्री के स्रोत के अनुसार थोड़ा भिन्न हो सकते हैं।'
                  : isEs
                  ? '*Los valores nutricionales se calculan según porciones culinarias estándar y pueden variar ligeramente según los ingredientes utilizados.'
                  : '*Nutritional values are calculated based on wholesome standard culinary portions and may vary depending on exact ingredient sourcing.'}
              </p>
            </div>
          </div>

          {/* Right Column (7 cols): Cooking Method & Pro Tips */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step-by-Step Instructions */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                    <ChefHat className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                      {isTa ? 'படிப்படியான செய்முறை' : isHi ? 'बनाने की विधि (चरणबद्ध)' : isEs ? 'Instrucciones Paso a Paso' : 'Step-by-Step Instructions'}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {isTa ? 'சத்தான சுவையான உணவு தயாரிக்க ஒவ்வொரு படியையும் பின்பற்றவும்' : isHi ? 'स्वास्थ्यवर्धक और स्वादिष्ट व्यंजन के लिए प्रत्येक चरण का पालन करें' : isEs ? 'Sigue cada paso para una preparación saludable perfecta' : 'Follow along for the perfect healthy preparation'}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                  {Object.values(completedSteps).filter(Boolean).length} {isTa ? '/' : isHi ? '/' : isEs ? 'de' : 'of'} {recipe.instructions.length} {isTa ? 'முடிந்தது' : isHi ? 'पूर्ण' : isEs ? 'listos' : 'done'}
                </span>
              </div>

              <div className="space-y-4 pt-1">
                {recipe.instructions.map((step, idx) => {
                  const isDone = !!completedSteps[idx];
                  return (
                    <div
                      key={idx}
                      role="checkbox"
                      aria-checked={isDone}
                      tabIndex={0}
                      onClick={() => toggleStep(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleStep(idx);
                        }
                      }}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                        isDone
                          ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/80'
                          : 'bg-slate-50/60 dark:bg-slate-800/30 border-slate-100 dark:border-slate-700/60 hover:border-emerald-200'
                      }`}
                    >
                      {/* Step Number Badge */}
                      <div
                        className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center shrink-0 transition-colors ${
                          isDone
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                        }`}
                      >
                        {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : step.stepNumber}
                      </div>

                      {/* Step Content */}
                      <div className="space-y-1 flex-1">
                        <h4 className={`text-sm font-extrabold text-slate-900 dark:text-white ${isDone ? 'line-through opacity-75' : ''}`}>
                          {step.title}
                        </h4>
                        <p className={`text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed ${isDone ? 'line-through opacity-65' : ''}`}>
                          {step.instruction}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chef's Pro Tips */}
            <div className="bg-amber-50/70 dark:bg-amber-950/30 rounded-3xl p-6 border border-amber-200/80 dark:border-amber-900/50 shadow-xs space-y-3.5">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300">
                  <Lightbulb className="w-5 h-5 fill-amber-400" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {isTa ? 'சமையல் நிபுணரின் ஊட்டச்சத்து & சமையல் குறிப்புகள்' : isHi ? 'शेफ़ के पोषण और पाक सुझाव' : isEs ? 'Consejos Culinarios y Nutricionales del Chef' : "Chef's Nutrition & Culinary Tips"}
                </h3>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                {recipe.chefTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation CTA Bar */}
            <div className="p-5 rounded-3xl bg-slate-100/80 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={recipesIndexPath}
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{isTa ? 'மேலும் சத்தான சமையல்களைக் காண்க' : isHi ? 'अन्य पौष्टिक व्यंजन देखें' : isEs ? 'Explorar Más Recetas Saludables' : 'Explore More Healthy Recipes'}</span>
              </Link>

              {recipe.foodUrl && (
                <Link
                  href={recipe.foodUrl}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-xs transition-colors"
                >
                  <span>{isTa ? `${recipe.foodName} முழு வழிகாட்டியைக் காண்க` : isHi ? `${recipe.foodName} की पूरी मार्गदर्शिका देखें` : isEs ? `Ver Guía de ${recipe.foodName}` : `Learn More About ${recipe.foodName}`}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>

        <ContributionBar type="recipe" locale={locale} />
      </main>

      {/* Footer */}
      <Footer locale={locale} />

      <ShareFoodModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title={recipe.title}
        description={recipe.description}
        imageSrc={recipe.image}
        category={recipe.category}
        tags={[recipe.prepTime, recipe.calories, recipe.difficulty, recipe.servings].filter(Boolean)}
        sharePath={recipePath}
        useStatusCard={true}
        modalTitle={isTa ? 'சமையல் குறிப்பைப் பகிர்க' : isHi ? 'व्यंजन साझा करें' : isEs ? 'Compartir Receta' : 'Share Recipe'}
        cardLabel={isTa ? 'சத்தான சமையல்' : isHi ? 'पौष्टिक व्यंजन' : isEs ? 'RECETA SALUDABLE' : 'HEALTHY RECIPE'}
        downloadLabel={
          isTa
            ? 'சமையல் ஸ்டேட்டஸ் கார்டைப் பதிவிறக்குக (WhatsApp, Instagram, Facebook)'
            : isHi
            ? 'रेसिपी स्टेटस कार्ड डाउनलोड करें (WhatsApp, Instagram, Facebook)'
            : isEs
            ? 'Descargar Tarjeta de Estado (WhatsApp, Instagram, Facebook)'
            : 'Download Recipe Status Card (WhatsApp, Instagram, Facebook)'
        }
      />
    </div>
  );
}
