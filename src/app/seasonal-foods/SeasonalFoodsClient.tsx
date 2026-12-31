'use client';

import { useTheme } from '@/utils/useTheme';
import { SHOW_NEWSLETTER } from '@/utils/featureFlags';
import { buildAbsoluteSiteUrl } from '@/utils/seoBase';
import { localizePath, type SupportedLocale } from '@/i18n/config';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import { getFoodUrl } from '../../utils/foodUrl';
import {
  Sun,
  CloudRain,
  Snowflake,
  Sprout,
  ShieldCheck,
  ShoppingBag,
  Globe,
  ChevronRight,
  CheckCircle2,
  Leaf,
  BarChart3,
  Store,
  HeartPulse,
  Lightbulb,
  Mail,
  ArrowRight,
} from 'lucide-react';

import enSeasonalRaw from '../../data/seasonalData.json';

export type SeasonalDataset = typeof enSeasonalRaw;

interface SeasonalFoodsClientProps {
  seasonalRaw?: SeasonalDataset;
  locale?: SupportedLocale;
}

export default function SeasonalFoodsClient({
  seasonalRaw = enSeasonalRaw,
  locale = 'en',
}: SeasonalFoodsClientProps) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Seasonal Foods');
  const [activeTab, setActiveTab] = useState('summer');
  const [showAllSeasonFoods, setShowAllSeasonFoods] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const INITIAL_SEASON_FOODS = 8;

  const selectSeason = (seasonId: string) => {
    setActiveTab(seasonId);
    setShowAllSeasonFoods(false);
  };

  const homePath = localizePath('/', locale);
  const foodsPath = localizePath('/healthy-foods', locale);
  const seasonalPath = localizePath('/seasonal-foods', locale);

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      router.push(homePath);
    } else if (navItem === 'Foods') {
      router.push(foodsPath);
    } else if (navItem === 'Seasonal Foods') {
      router.push(seasonalPath);
    } else {
      router.push(homePath);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  const activeSeason = seasonalRaw.seasons.find((s) => s.id === activeTab) || seasonalRaw.seasons[0];
  const activeSeasonIndex = seasonalRaw.seasons.findIndex((s) => s.id === activeSeason.id);
  const nextSeason =
    seasonalRaw.seasons[(activeSeasonIndex + 1) % seasonalRaw.seasons.length] || seasonalRaw.seasons[0];
  const hasMoreSeasonFoods = activeSeason.foods.length > INITIAL_SEASON_FOODS;
  const displayedSeasonFoods = showAllSeasonFoods
    ? activeSeason.foods
    : activeSeason.foods.slice(0, INITIAL_SEASON_FOODS);

  const handleExploreNextSeason = () => {
    selectSeason(nextSeason.id);
    if (typeof document !== 'undefined') {
      document.getElementById('season-tabs-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getSeasonIcon = (iconName: string, className = 'w-4 h-4') => {
    switch (iconName) {
      case 'Sun': return <Sun className={className} />;
      case 'CloudRain': return <CloudRain className={className} />;
      case 'Snowflake': return <Snowflake className={className} />;
      default: return <Sun className={className} />;
    }
  };

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sprout': return <Sprout className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Globe': return <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      default: return <Sprout className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  const getWhyIcon = (iconName: string) => {
    switch (iconName) {
      case 'Leaf': return <Leaf className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Store': return <Store className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      default: return <Leaf className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: isTa
              ? 'பருவகால உணவு வழிகாட்டி'
              : isHi
              ? 'मौसमी खाद्य गाइड'
              : isEs
                ? 'Guía de Alimentos de Temporada'
                : 'Seasonal Foods Guide',
            description: seasonalRaw.hero.description,
            url: buildAbsoluteSiteUrl(seasonalPath),
          }),
        }}
      />

      {/* Top Navbar */}
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={handleNavClick}
        locale={locale}
      />

      {/* Main Container */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full min-w-0 overflow-hidden">
        {/* Breadcrumb */}
        <Breadcrumb
          homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}
          homeHref={homePath}
          items={[{ label: seasonalRaw.hero.title }]}
        />

        {/* 1. HERO HEADER SECTION */}
        <HeroBanner
          title={seasonalRaw.hero.title}
          subtitle={
            <div className="space-y-1">
              <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200">
                {seasonalRaw.hero.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed max-w-xl">
                {seasonalRaw.hero.description}
              </p>
            </div>
          }
          extraContent={
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-2">
              {seasonalRaw.hero.badges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex flex-col items-start p-3 rounded-2xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-1.5 min-w-0"
                >
                  <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 shrink-0">
                    {getBadgeIcon(badge.icon)}
                  </div>
                  <div className="min-w-0 w-full">
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug break-words">
                      {badge.label}
                    </h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-tight break-words">
                      {badge.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          }
          heroImage="/images/banners/seasonal-foods.webp"
          heroAlt={
            isTa
              ? 'பருவகாலப் பழங்கள் மற்றும் காய்கறிகளின் கூடை'
              : isHi
              ? 'मौसमी फलों और सब्ज़ियों की टोकरी'
              : isEs
                ? 'Canasta de frutas y verduras de temporada'
                : 'Seasonal Basket'
          }
        />

        {/* 2. SEASON TABS BAR */}
        <div id="season-tabs-bar" className="scroll-mt-24 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm grid grid-cols-3 gap-2">
          {seasonalRaw.seasons.map((season) => {
            const isSelected = activeTab === season.id;
            return (
              <button
                key={season.id}
                onClick={() => selectSeason(season.id)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-4 rounded-xl text-[11px] sm:text-sm font-extrabold transition-all cursor-pointer min-w-0 text-center ${
                  isSelected
                    ? 'bg-emerald-50 text-emerald-700 border-2 border-emerald-500 dark:bg-emerald-950/80 dark:text-emerald-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                {getSeasonIcon(season.icon, `w-4 h-4 shrink-0 ${isSelected ? 'text-amber-500 fill-amber-500' : 'text-slate-400'}`)}
                <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-1 text-center min-w-0 w-full sm:w-auto">
                  <span className="leading-tight break-words">{season.name}</span>
                  <span className="text-[9.5px] sm:text-xs font-normal opacity-80 leading-tight break-words">({season.months})</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 3. MAIN CONTENT GRID WITH RIGHT SIDEBAR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Area */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  {getSeasonIcon(activeSeason.icon, 'w-5 h-5 text-amber-500 fill-amber-500')}
                  <span>{activeSeason.title}</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {activeSeason.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
                {displayedSeasonFoods.map((food) => (
                  <div
                    key={food.id}
                    role="link"
                    tabIndex={0}
                    aria-label={
                      isTa
                        ? `${food.name} ஊட்டச்சத்து விவரங்களைக் காண்க`
                        : isHi
                        ? `${food.name} का पोषण विवरण देखें`
                        : isEs
                          ? `Ver detalles nutricionales de ${food.name}`
                          : `View nutrition details for ${food.name}`
                    }
                    onClick={() => router.push(localizePath(getFoodUrl(food.id), locale))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        router.push(localizePath(getFoodUrl(food.id), locale));
                      }
                    }}
                    className="group bg-white dark:bg-slate-900 rounded-3xl p-3.5 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <div className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-800 shrink-0">
                      <img
                        src={food.image}
                        alt={food.name}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/categories/fruits.webp';
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="space-y-1 flex-1 flex flex-col justify-start">
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {food.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed line-clamp-3">
                        {food.subtitle}
                      </p>
                    </div>

                    <div className="pt-1">
                      <span className="inline-block px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold border border-emerald-100 dark:border-emerald-900/60">
                        {food.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {(hasMoreSeasonFoods || showAllSeasonFoods) && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={
                      showAllSeasonFoods
                        ? handleExploreNextSeason
                        : () => setShowAllSeasonFoods(true)
                    }
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full border border-emerald-500 text-emerald-700 dark:text-emerald-400 text-xs font-bold hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition-colors shadow-xs cursor-pointer"
                  >
                    <span>
                      {showAllSeasonFoods
                        ? isTa
                          ? `${nextSeason.name} உணவுகளை ஆராய்க`
                          : isHi
                          ? `${nextSeason.name} के खाद्य पदार्थ देखें`
                          : isEs
                            ? `Explorar Alimentos de ${nextSeason.name}`
                            : `Explore ${nextSeason.name} Foods`
                        : isTa
                          ? `${activeSeason.name} — அனைத்து ${activeSeason.foods.length} உணவுகளையும் காண்க`
                          : isHi
                          ? `${activeSeason.name} के सभी ${activeSeason.foods.length} खाद्य पदार्थ देखें`
                          : isEs
                            ? `Ver Todos los Alimentos de ${activeSeason.name} (${activeSeason.foods.length})`
                            : `View All ${activeSeason.name} Foods (${activeSeason.foods.length})`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Why Eat Seasonal? Section */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-6">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {isTa
                  ? 'பருவகால உணவுகளை ஏன் சாப்பிட வேண்டும்?'
                  : isHi
                  ? 'मौसमी खाद्य पदार्थ क्यों खाएँ?'
                  : isEs
                    ? '¿Por Qué Comer Alimentos de Temporada?'
                    : 'Why Eat Seasonal?'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {seasonalRaw.whyEatSeasonal.map((item) => (
                  <div key={item.id} className="space-y-2">
                    <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 inline-block">
                      {getWhyIcon(item.icon)}
                    </div>
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-emerald-50/70 dark:bg-emerald-950/40 rounded-2xl p-4 sm:p-5 border border-emerald-100 dark:border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 shrink-0 mt-0.5">
                    <Lightbulb className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                      {isTa ? 'குறிப்பு' : isHi ? 'सुझाव' : isEs ? 'Consejo' : 'Tip'}
                    </h4>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed max-w-lg">
                      {isTa
                        ? 'அதிகபட்ச ஆரோக்கிய நன்மைகளுக்கு உங்கள் அன்றாட உணவில் பல்வேறு பருவகாலப் பழங்கள், காய்கறிகள், முழு தானியங்கள் மற்றும் மூலிகைகளைச் சேர்த்துக்கொள்ளுங்கள்.'
                        : isHi
                        ? 'अधिकतम स्वास्थ्य लाभ के लिए अपने दैनिक आहार में विविध मौसमी फल, सब्ज़ियाँ, साबुत अनाज और जड़ी-बूटियाँ शामिल करें।'
                        : isEs
                          ? 'Incluye una variedad de frutas, verduras, cereales integrales y hierbas de temporada cada día para aprovechar al máximo sus nutrientes.'
                          : 'Try to include a variety of seasonal fruits, vegetables, whole grains and herbs in your daily diet for maximum health benefits.'}
                    </p>
                  </div>
                </div>

                <img
                  src="/images/tips/tip-2-rainbow-plants.webp"
                  alt={isTa ? 'புதிய பருவகால சாலட்' : isHi ? 'ताज़ा मौसमी सलाद' : isEs ? 'Ensalada fresca de temporada' : 'Seasonal Salad'}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0"
                />
              </div>
            </div>
          </div>

          {/* Right Sidebar Column */}
          <div className="lg:col-span-4 space-y-6">
            {/* Card 1: Seasonal Calendar */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <div className="space-y-0.5">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {isTa ? 'பருவகால நாட்காட்டி' : isHi ? 'मौसमी कैलेंडर' : isEs ? 'Calendario Estacional' : 'Seasonal Calendar'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {isTa
                    ? 'ஒவ்வொரு பருவத்திலும் எந்த உணவுகள் புதிதாகக் கிடைக்கின்றன என்பதைத் தெரிந்துகொள்ளுங்கள்.'
                    : isHi
                    ? 'जानें कि हर मौसम में कौन-से खाद्य पदार्थ सबसे ताज़ा रहते हैं।'
                    : isEs
                      ? 'Descubre qué alimentos destacan en cada estación.'
                      : "Know what's in season all year round."}
                </p>
              </div>

              <div className="space-y-2">
                {seasonalRaw.seasons.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => selectSeason(s.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      activeTab === s.id
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 font-bold'
                        : 'bg-slate-50/60 dark:bg-slate-800/60 border-slate-100 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-white dark:bg-slate-800 shadow-xs">
                        {getSeasonIcon(s.icon, 'w-4 h-4 text-amber-500')}
                      </div>
                      <div>
                        <div className="text-xs font-bold">
                          {s.name} <span className="text-[10px] font-normal text-slate-500">({s.months})</span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{s.tagline}</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                ))}
              </div>

              <div className="pt-1 text-center">
                <button
                  onClick={() => selectSeason('summer')}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isTa ? 'முழு நாட்காட்டியைக் காண்க' : isHi ? 'पूरा कैलेंडर देखें' : isEs ? 'Ver Calendario Completo' : 'View Full Calendar'}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Card 2: Top Benefits */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {isTa ? 'முக்கிய நன்மைகள்' : isHi ? 'प्रमुख लाभ' : isEs ? 'Principales Beneficios' : 'Top Benefits'}
                </h3>
              </div>

              <ul className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                {seasonalRaw.topBenefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3: Popular Seasonal Foods */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'பிரபலமான பருவகால உணவுகள்' : isHi ? 'लोकप्रिय मौसमी आहार' : isEs ? 'Populares de Temporada' : 'Popular Seasonal Foods'}
              </h3>

              <div className="space-y-3">
                {seasonalRaw.popularFoods.map((pop, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={pop.image}
                        alt={pop.name}
                        className="w-10 h-10 rounded-xl object-cover"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">{pop.name}</h4>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{pop.season}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-1 text-center">
                <button
                  onClick={() => router.push(foodsPath)}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isTa ? 'அனைத்து உணவுகளையும் காண்க' : isHi ? 'सभी खाद्य पदार्थ देखें' : isEs ? 'Explorar Todos los Alimentos' : 'View All Foods'}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Card 4: Stay Updated */}
            {SHOW_NEWSLETTER && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600">
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                  {isTa ? 'புதுப்பிப்புகளைப் பெறுங்கள்!' : isHi ? 'ताज़ा जानकारी पाएँ!' : isEs ? '¡Mantente al Día!' : 'Stay Updated!'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {isTa
                  ? 'பருவகால உணவு குறிப்புகள், சமையல் குறிப்புகள் மற்றும் ஆரோக்கிய கட்டுரைகளை நேரடியாக உங்கள் மின்னஞ்சலில் பெறுங்கள்.'
                  : isHi
                  ? 'मौसमी आहार सुझाव, रेसिपी और स्वास्थ्य लेख सीधे अपने इनबॉक्स में पाएँ।'
                  : isEs
                    ? 'Recibe guías estacionales, recetas y consejos prácticos de nutrición.'
                    : 'Get seasonal food tips, recipes and health articles straight to your inbox.'}
              </p>

              {subscribed ? (
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 text-xs font-bold text-center">
                  {isTa ? 'சந்தா சேர்ந்தமைக்கு நன்றி!' : isHi ? 'सदस्यता लेने के लिए धन्यवाद!' : isEs ? '¡Gracias por suscribirte!' : 'Thank you for subscribing!'}
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <input
                    type="email"
                    aria-label={isTa ? 'புதுப்பிப்புகளுக்கான மின்னஞ்சல் முகவரி' : isHi ? 'अपडेट के लिए ईमेल पता' : isEs ? 'Correo electrónico' : 'Email address for updates'}
                    placeholder={isTa ? 'உங்கள் மின்னஞ்சலை உள்ளிடவும்' : isHi ? 'अपना ईमेल दर्ज करें' : isEs ? 'Ingresa tu correo' : 'Enter your email'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                  >
                    {isTa ? 'இப்போதே சந்தா சேருங்கள்' : isHi ? 'अभी सदस्यता लें' : isEs ? 'Suscribirse' : 'Subscribe Now'}
                  </button>
                </form>
              )}
              <p className="text-[11px] text-slate-400 text-center font-medium">
                {isTa ? 'ஸ்பேம் இல்லை. எப்போது வேண்டுமானாலும் நிறுத்தலாம்.' : isHi ? 'कोई स्पैम नहीं। कभी भी सदस्यता समाप्त करें।' : isEs ? 'Sin spam. Cancela cuando quieras.' : 'No spam. Unsubscribe anytime.'}
              </p>
            </div>
            )}
          </div>
        </div>

        {/* 4. BOTTOM BANNER */}
        <div className="relative rounded-3xl bg-gradient-to-r from-emerald-50 to-green-100 dark:from-emerald-950/60 dark:to-green-950/40 p-6 sm:p-8 border border-emerald-100 dark:border-emerald-900/60 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h3 className="text-lg sm:text-xl font-extrabold text-emerald-950 dark:text-emerald-200">
              {isTa
                ? 'பருவகால உணவை உண்ணுங்கள். இயற்கையோடு நலமாக வாழுங்கள்.'
                : isHi
                ? 'मौसमी खाएँ, प्राकृतिक खाएँ, बेहतर जिएँ।'
                : isEs
                  ? 'Come de Temporada. Come Natural. Vive Mejor.'
                  : 'Eat Seasonal. Eat Natural. Live Better.'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
              {isTa
                ? 'பருவகால உணவுகளைத் தேர்ந்தெடுத்து உங்கள் ஆரோக்கியத்திற்கும் நமது பூமிக்கும் உகந்த எளிய மாற்றத்தைத் தொடங்குங்கள்.'
                : isHi
                ? 'मौसमी आहार चुनें और अपने बेहतर स्वास्थ्य व धरती की सेहत की ओर एक आसान कदम बढ़ाएँ।'
                : isEs
                  ? 'Elegir alimentos de estación es un paso sencillo hacia una vida más sana y sostenible.'
                  : 'Choose seasonal foods and take a step towards a healthier you and a healthier planet.'}
            </p>
          </div>

          <img
            src="/images/tips/tip-8-vitamin-c-fruits.webp"
            alt={isTa ? 'புதிய பருவகாலப் பழங்கள் மற்றும் காய்கறிகள்' : isHi ? 'ताज़े मौसमी फल और सब्ज़ियाँ' : isEs ? 'Frutas y pimientos frescos de temporada' : 'Fresh Peppers & Produce'}
            className="w-48 h-28 object-cover rounded-2xl shrink-0"
          />
        </div>
      </main>

      {/* Footer */}
      <Footer locale={locale} />
    </div>
  );
}
