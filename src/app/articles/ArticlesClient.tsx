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
import { ContributionBar } from '../../components/common/ContributionBar';
import { SortDropdown, SortOption } from '../../components/ui/SortDropdown';
import {
  Clock,
  Calendar,
  Shield,
  Activity,
  Scale,
  Heart,
  Droplet,
  ShieldCheck,
  Sparkles,
  Leaf,
  Mail,
  ArrowRight,
  CheckCircle2,
  Smile,
  FileCheck,
} from 'lucide-react';

import enArticlesRaw from '../../data/articlesData.json';
import { withBasePath } from '../../utils/shareUtils';

export interface ArticlesDataset {
  articleCategories: Array<{
    id: string;
    name: string;
    count: number;
    icon?: string;
  }>;
  articleList: Array<{
    id: string;
    slug: string;
    featured: boolean;
    category: string;
    categorySlug: string;
    categoryColor: string;
    title: string;
    description: string;
    readTime: string;
    date: string;
    image: string;
  }>;
  popularSidebar: Array<{
    number: number;
    id: string;
    title: string;
    readTime: string;
    image: string;
  }>;
}

interface ArticlesClientProps {
  articlesRaw?: ArticlesDataset;
  locale?: SupportedLocale;
}

export default function ArticlesClient({
  articlesRaw = enArticlesRaw,
  locale = 'en',
}: ArticlesClientProps) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Articles');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const homePath = localizePath('/', locale);
  const articlesPath = localizePath('/articles', locale);
  const foodsPath = localizePath('/healthy-foods', locale);
  const seasonalPath = localizePath('/seasonal-foods', locale);

  const ARTICLE_SORT_OPTIONS: SortOption[] = isTa
    ? [
        { value: 'newest', label: 'புதியவை முதலில்' },
        { value: 'popular', label: 'மிகவும் பிரபலமானவை' },
        { value: 'oldest', label: 'பழையவை முதலில்' },
      ]
    : isHi
    ? [
        { value: 'newest', label: 'नवीनतम पहले' },
        { value: 'popular', label: 'सर्वाधिक लोकप्रिय' },
        { value: 'oldest', label: 'सबसे पुराने पहले' },
      ]
    : isEs
      ? [
          { value: 'newest', label: 'Más Recientes' },
          { value: 'popular', label: 'Más Populares' },
          { value: 'oldest', label: 'Más Antiguos' },
        ]
      : [
          { value: 'newest', label: 'Newest First' },
          { value: 'popular', label: 'Most Popular' },
          { value: 'oldest', label: 'Oldest First' },
        ];

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      router.push(homePath);
    } else if (navItem === 'Foods') {
      router.push(foodsPath);
    } else if (navItem === 'Articles') {
      router.push(articlesPath);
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

  const getCategoryIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Shield': return <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'Activity': return <Activity className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
      case 'Scale': return <Scale className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'Heart': return <Heart className="w-4 h-4 text-rose-600 dark:text-rose-400" />;
      case 'Droplet': return <Droplet className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      case 'Leaf': return <Leaf className="w-4 h-4 text-green-600 dark:text-green-400" />;
      default: return <Shield className="w-4 h-4 text-emerald-600" />;
    }
  };

  const filteredArticles = articlesRaw.articleList.filter((art) => {
    if (selectedCategory === 'all') return true;
    return art.categorySlug === selectedCategory;
  });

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
              ? 'ஆரோக்கியம் & ஊட்டச்சத்துக் கட்டுரைகள்'
              : isHi
              ? 'स्वास्थ्य एवं पोषण लेख'
              : isEs
                ? 'Artículos de Salud y Nutrición'
                : 'Health Articles',
            description: isTa
              ? 'சிறந்த உணவுத் தேர்வுகளுக்கும் ஆரோக்கிய வாழ்க்கை முறைக்கும் உதவும் அறிவியல் ஆதார வழிகாட்டிகள்.'
              : isHi
              ? 'बेहतर भोजन और स्वस्थ जीवनशैली अपनाने के लिए शोध-समर्थित मार्गदर्शिकाएँ।'
              : isEs
                ? 'Guías respaldadas por ciencia para ayudarte a elegir mejores alimentos y hábitos diarios.'
                : 'Expert-backed articles to help you make better food and lifestyle choices.',
            url: buildAbsoluteSiteUrl(articlesPath),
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
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full min-w-0 overflow-x-clip">
        {/* Breadcrumb */}
        <Breadcrumb
          homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}
          homeHref={homePath}
          items={[{ label: isTa ? 'ஆரோக்கியக் கட்டுரைகள்' : isHi ? 'स्वास्थ्य लेख' : isEs ? 'Artículos de Salud' : 'Health Articles' }]}
        />

        {/* 1. HERO HEADER SECTION */}
        <HeroBanner
          title={isTa ? 'ஆரோக்கியக் கட்டுரைகள்' : isHi ? 'स्वास्थ्य लेख' : isEs ? 'Artículos de Salud' : 'Health Articles'}
          subtitle={
            isTa
              ? 'தினமும் சிறந்த உணவுகளையும் ஆரோக்கிய பழக்கங்களையும் தேர்ந்தெடுக்க உதவும் தெளிவான அறிவியல் ஆதாரக் கட்டுரைகள்.'
              : isHi
              ? 'प्रतिदिन बेहतर आहार और स्वस्थ जीवनशैली चुनने में मदद करने वाले स्पष्ट और तथ्य-आधारित लेख।'
              : isEs
                ? 'Guías claras y respaldadas por evidencia científica para elegir mejores alimentos cada día.'
                : 'Expert-backed articles to help you make better food and lifestyle choices.'
          }
          extraContent={<div className="w-12 h-1 bg-emerald-600 rounded-full mt-1" />}
          heroImage="/images/banners/articles.webp"
          heroAlt={isTa ? 'ஆரோக்கியம் & ஊட்டச்சத்துக் கட்டுரைகள் பதாகை' : isHi ? 'स्वास्थ्य एवं पोषण लेख बैनर' : isEs ? 'Banner de Artículos de Salud y Nutrición' : 'Health Articles Banner'}
        />

        <ContributionBar type="article" locale={locale} />

        {/* 2. CATEGORY FILTERS & SORT CONTROLS BAR */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar max-w-full">
            {articlesRaw.articleCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${isSelected
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-end shrink-0">
            <SortDropdown
              value={sortBy}
              onChange={setSortBy}
              options={ARTICLE_SORT_OPTIONS}
              label={isTa ? 'வரிசைப்படுத்து:' : isHi ? 'क्रमबद्ध करें:' : isEs ? 'Ordenar por:' : 'Sort by:'}
              ariaLabel={isTa ? 'கட்டுரைகளை வரிசைப்படுத்து' : isHi ? 'लेख क्रमबद्ध करें' : isEs ? 'Ordenar artículos' : 'Sort articles'}
            />
          </div>
        </div>

        {/* 3. MAIN CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Articles Grid Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
              {filteredArticles.map((art) => (
                <div
                  key={art.id}
                  role="link"
                  tabIndex={0}
                  aria-label={isTa ? `கட்டுரையைப் படிக்க: ${art.title}` : isHi ? `लेख पढ़ें: ${art.title}` : isEs ? `Leer artículo: ${art.title}` : `Read article: ${art.title}`}
                  onClick={() => router.push(localizePath(`/articles/${art.id}`, locale))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      router.push(localizePath(`/articles/${art.id}`, locale));
                    }
                  }}
                  className="group bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-3 cursor-pointer w-full max-w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <div className="relative aspect-16/10 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                    {art.featured && (
                      <span className="absolute top-2 left-2 z-10 px-2.5 py-1 rounded-full bg-emerald-800 text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                        {isTa ? 'சிறப்பு' : isHi ? 'प्रमुख' : isEs ? 'DESTACADO' : 'FEATURED'}
                      </span>
                    )}
                    <img
                      src={withBasePath(art.image)}
                      alt={art.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = withBasePath('/images/articles/eat-fruits.webp');
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 rounded-2xl"
                    />
                  </div>

                  <div className="space-y-1.5 flex-1 flex flex-col justify-start">
                    <span className={`text-[11px] font-extrabold uppercase tracking-wider ${art.categoryColor}`}>
                      {art.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed line-clamp-2">
                      {art.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-semibold text-slate-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{art.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>{art.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar Column */}
          <div className="lg:col-span-4 space-y-6">
            {/* Card 1: Browse by Category */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'வகை வாரியாகப் பார்க்க' : isHi ? 'श्रेणी के अनुसार देखें' : isEs ? 'Explorar por Categoría' : 'Browse by Category'}
              </h3>

              <div className="space-y-1">
                {articlesRaw.articleCategories.slice(1).map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-2xl text-xs font-bold transition-all text-left cursor-pointer ${selectedCategory === cat.id
                        ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {getCategoryIcon(cat.icon)}
                      <span>{cat.name}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>

              <div className="pt-1 text-center border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isTa ? 'அனைத்து வகைகளையும் காண்க' : isHi ? 'सभी श्रेणियाँ देखें' : isEs ? 'Ver Todas las Categorías' : 'View All Categories'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 2: Popular Articles */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'பிரபலமான கட்டுரைகள்' : isHi ? 'लोकप्रिय लेख' : isEs ? 'Artículos Populares' : 'Popular Articles'}
              </h3>

              <div className="space-y-3">
                {articlesRaw.popularSidebar.map((pop) => (
                  <div
                    key={pop.number}
                    role="link"
                    tabIndex={0}
                    aria-label={isTa ? `பிரபல கட்டுரையைப் படிக்க: ${pop.title}` : isHi ? `लोकप्रिय लेख पढ़ें: ${pop.title}` : isEs ? `Leer artículo popular: ${pop.title}` : `Read popular article: ${pop.title}`}
                    onClick={() => router.push(localizePath(`/articles/${pop.id}`, locale))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        router.push(localizePath(`/articles/${pop.id}`, locale));
                      }
                    }}
                    className="flex items-center gap-3 group cursor-pointer rounded-xl p-1 -m-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-700 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                      {pop.number}
                    </div>
                    <img
                      src={withBasePath(pop.image)}
                      alt={pop.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = withBasePath('/images/articles/eat-fruits.webp');
                      }}
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors line-clamp-2 leading-snug">
                        {pop.title}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-semibold">{pop.readTime}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-1 text-center border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isTa ? 'அனைத்துக் கட்டுரைகளையும் காண்க' : isHi ? 'सभी लेख देखें' : isEs ? 'Ver Todos los Artículos' : 'View All Popular Articles'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 3: Newsletter */}
            {SHOW_NEWSLETTER && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600">
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                  {isTa ? 'நலமுடன் இருங்கள், விழிப்புணர்வுடன் வாழுங்கள்!' : isHi ? 'स्वस्थ रहें, जागरूक रहें!' : isEs ? '¡Mantente Sano e Informado!' : 'Stay Healthy, Stay Informed!'}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {isTa
                  ? 'புதிய ஆரோக்கியக் கட்டுரைகள், குறிப்புகள் மற்றும் சத்தான சமையல் முறைகளை நேரடியாக உங்கள் மின்னஞ்சலில் பெறுங்கள்.'
                  : isHi
                  ? 'ताज़ा स्वास्थ्य लेख, सुझाव और पौष्टिक व्यंजन सीधे अपने इनबॉक्स में पाएँ।'
                  : isEs
                    ? 'Recibe los últimos artículos, consejos y recetas saludables en tu correo.'
                    : 'Get the latest health articles, tips and recipes straight to your inbox.'}
              </p>

              {subscribed ? (
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 text-xs font-bold text-center">
                  {isTa ? 'சந்தா சேர்ந்ததற்கு நன்றி!' : isHi ? 'सदस्यता लेने के लिए धन्यवाद!' : isEs ? '¡Gracias por suscribirte!' : 'Thank you for subscribing!'}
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

        {/* 4. BOTTOM FEATURE HIGHLIGHTS RIBBON */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'நிபுணர் சரிபார்ப்பு' : isHi ? 'विशेषज्ञ समर्थित' : isEs ? 'Respaldo Profesional' : 'Expert Backed'}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isTa
                  ? 'ஊட்டச்சத்து கண்ணோட்டத்துடன் சரிபார்க்கப்பட்டுத் துல்லியமாகத் தொகுக்கப்பட்ட ஆரோக்கிய வழிகாட்டிகள்.'
                  : isHi
                  ? 'पोषण दृष्टिकोण से जाँची और सटीक रूप से संकलित स्वास्थ्य मार्गदर्शिकाएँ।'
                  : isEs
                    ? 'Guías revisadas con rigor y enfoque nutricional claro.'
                    : 'All articles are written and reviewed by health experts.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 shrink-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'ஆராய்ச்சி அடிப்படையிலானது' : isHi ? 'शोध-आधारित' : isEs ? 'Basado en Evidencia' : 'Research Based'}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isTa
                  ? 'எங்கள் கட்டுரைகள் சமீபத்திய அறிவியல் மற்றும் ஊட்டச்சத்து ஆய்வுகளின் அடிப்படையில் உருவாக்கப்பட்டவை.'
                  : isHi
                  ? 'हमारी सामग्री नवीनतम वैज्ञानिक और पोषण अध्ययनों पर आधारित है।'
                  : isEs
                    ? 'Contenido fundamentado en literatura científica actual.'
                    : 'Our content is based on the latest scientific research.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 shrink-0">
              <Leaf className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'எளிதில் புரிந்துகொள்ளலாம்' : isHi ? 'समझने में सरल' : isEs ? 'Fácil de Aplicar' : 'Easy to Understand'}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isTa
                  ? 'சிக்கலான ஊட்டச்சத்துத் தகவல்களை எளிய அன்றாட நடைமுறைப் பழக்கங்களாக வழங்குகிறோம்.'
                  : isHi
                  ? 'हम जटिल पोषण जानकारी को सरल और व्यावहारिक आदतों में बदलते हैं।'
                  : isEs
                    ? 'Convertimos datos nutricionales complejos en consejos prácticos.'
                    : 'We make health information simple and practical.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 shrink-0">
              <Smile className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'உங்கள் நலமே முதன்மை' : isHi ? 'आपका स्वास्थ्य सर्वोपरि' : isEs ? 'Tu Salud Importa' : 'Your Health Matters'}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isTa
                  ? 'நீண்ட, ஆரோக்கியமான மற்றும் சுறுசுறுப்பான வாழ்க்கையை நோக்கிய உங்கள் நம்பகமான வழிகாட்டி.'
                  : isHi
                  ? 'दीर्घायु, स्वस्थ और ऊर्जावान जीवन की ओर आपका विश्वसनीय साथी।'
                  : isEs
                    ? 'Te acompañamos hacia una vida más larga, sana y activa.'
                    : 'Helping you live a longer, healthier and happier life.'}
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer locale={locale} />
    </div>
  );
}
