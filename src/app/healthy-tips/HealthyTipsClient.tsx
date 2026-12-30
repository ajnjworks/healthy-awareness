'use client';

import { useTheme } from '@/utils/useTheme';
import { SHOW_NEWSLETTER } from '@/utils/featureFlags';
import type { SupportedLocale } from '@/i18n/config';

import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import { InfiniteScrollSentinel } from '../../components/foods/InfiniteScrollSentinel';
import { useInfiniteScroll } from '../../utils/useInfiniteScroll';
import {
  Leaf,
  Activity,
  Droplets,
  Moon,
  Apple,
  Dumbbell,
  Brain,
  Scale,
  Shield,
  Utensils,
  Sun,
  Share2,
  Download,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Mail,
  ClipboardList,
  Heart,
  Users,
  CheckCircle2,
  Clock,
  LayoutGrid,
  List as ListIcon,
  Sparkles,
  X,
} from 'lucide-react';

import enHealthyTipsData from '../../data/healthyTipsData.json';
import { withBasePath } from '../../utils/shareUtils';
import { ShareFoodModal } from '../../components/modals/ShareFoodModal';

export type HealthyTipsDataset = typeof enHealthyTipsData;

interface StatusTipTarget {
  title: string;
  description: string;
  imageSrc: string;
  category: string;
  tags: string[];
  cardLabel: string;
  modalTitle: string;
  sharePath: string;
}

interface TipItem {
  id: string;
  title: string;
  description: string;
  category: string;
  benefitTag?: string;
  keyAction?: string;
  steps?: string[];
  image: string;
  readTime: string;
}

const CATEGORY_BADGE_STYLE: Record<string, string> = {
  Nutrition: 'bg-emerald-600 text-white',
  Immunity: 'bg-rose-600 text-white',
  'Weight Management': 'bg-teal-600 text-white',
  Fitness: 'bg-amber-600 text-white',
  'Mind & Body': 'bg-purple-600 text-white',
  Lifestyle: 'bg-sky-600 text-white',
};

const CATEGORY_PILL_SOFT: Record<string, string> = {
  Nutrition: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/70',
  Immunity: 'bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/70',
  'Weight Management': 'bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800/70',
  Fitness: 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/70',
  'Mind & Body': 'bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/70',
  Lifestyle: 'bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800/70',
};

interface HealthyTipsClientProps {
  tipsData?: HealthyTipsDataset;
  locale?: SupportedLocale;
}

export default function HealthyTipsClient({
  tipsData = enHealthyTipsData,
  locale = 'en',
}: HealthyTipsClientProps) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const baseTipsPath = isTa ? '/ta/healthy-tips/' : isHi ? '/hi/healthy-tips/' : isEs ? '/es/healthy-tips/' : '/healthy-tips/';

  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Healthy Tips');
  const [activeCategory, setActiveCategory] = useState('All Tips');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedTip, setSelectedTip] = useState<TipItem | null>(null);
  const [statusTipTarget, setStatusTipTarget] = useState<StatusTipTarget | null>(null);
  const [tipOfDayIndex, setTipOfDayIndex] = useState(0);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [copiedShareId, setCopiedShareId] = useState<string | null>(null);

  const dailyTips = tipsData.dailyTips as TipItem[];

  const categoryLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const cat of tipsData.categories) {
      map[cat.id] = cat.label;
    }
    return map;
  }, [tipsData.categories]);

  const getLocalizedCategoryLabel = (catId: string) =>
    categoryLabelMap[catId] || catId;

  useEffect(() => {
    if (!selectedTip) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !statusTipTarget) {
        setSelectedTip(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedTip, statusTipTarget]);

  const handleShareTip = (tip: TipItem) => {
    if (typeof window !== 'undefined') {
      const shareUrl = `${window.location.origin}${baseTipsPath}#tip-${tip.id}`;
      navigator.clipboard.writeText(shareUrl);
      setCopiedShareId(tip.id);
      setTimeout(() => setCopiedShareId(null), 2500);
    }
  };

  const openTipStatusCard = (tip: TipItem) => {
    const catLabel = getLocalizedCategoryLabel(tip.category);
    setStatusTipTarget({
      title: tip.title,
      description: tip.keyAction
        ? `${tip.description} ${isTa ? 'முக்கியப் பழக்கம்:' : isHi ? 'मुख्य आदत:' : isEs ? 'Hábito clave:' : 'Key habit:'} ${tip.keyAction}`
        : tip.description,
      imageSrc: tip.image,
      category: catLabel,
      tags: [catLabel, tip.benefitTag, tip.readTime].filter(Boolean) as string[],
      cardLabel: isTa ? 'ஆரோக்கிய குறிப்பு' : isHi ? 'स्वास्थ्य सुझाव' : isEs ? 'CONSEJO SALUDABLE' : 'HEALTHY TIP',
      modalTitle: isTa
        ? 'WhatsApp / Instagram / Facebook-க்கான ஆரோக்கிய குறிப்பு அட்டை'
        : isHi
        ? 'WhatsApp / Instagram / Facebook के लिए स्वास्थ्य सुझाव कार्ड'
        : isEs
          ? 'Tarjeta de Consejo para WhatsApp / Instagram / Facebook'
          : 'WhatsApp / Instagram / Facebook Tip Status Card',
      sharePath: `${baseTipsPath}#tip-${tip.id}`,
    });
  };

  const openTipOfDayStatusCard = () => {
    const quote = tipsData.tipsOfDay[tipOfDayIndex]?.quote || '';
    const visualTip = dailyTips[tipOfDayIndex % dailyTips.length];
    const visualCat = visualTip?.category
      ? getLocalizedCategoryLabel(visualTip.category)
      : isTa
        ? 'தினசரி பழக்கம்'
        : isHi
        ? 'दैनिक आदत'
        : isEs
          ? 'Hábito Diario'
          : 'Daily Habit';
    setStatusTipTarget({
      title: isTa ? 'இன்றைய ஆரோக்கிய குறிப்பு' : isHi ? 'आज का स्वास्थ्य सुझाव' : isEs ? 'Consejo del Día' : 'Tip of the Day',
      description: quote,
      imageSrc: visualTip?.image || '/images/tips/tip-10-post-meal-walk.webp',
      category: visualCat,
      tags: [
        isTa ? 'இன்றைய ஆரோக்கிய குறிப்பு' : isHi ? 'आज का स्वास्थ्य सुझाव' : isEs ? 'Consejo del Día' : 'Tip of the Day',
        visualCat,
        isTa ? 'ஆரோக்கிய வாழ்வு' : isHi ? 'स्वस्थ जीवन' : isEs ? 'Vida Saludable' : 'Healthy Living',
      ],
      cardLabel: isTa ? 'இன்றைய குறிப்பு' : isHi ? 'आज का सुझाव' : isEs ? 'CONSEJO DEL DÍA' : 'TIP OF THE DAY',
      modalTitle: isTa
        ? 'WhatsApp / Instagram / Facebook-க்கான இன்றைய குறிப்பு அட்டை'
        : isHi
        ? 'WhatsApp / Instagram / Facebook के लिए आज का सुझाव कार्ड'
        : isEs
          ? 'Tarjeta del Consejo del Día para WhatsApp / Instagram / Facebook'
          : 'WhatsApp / Instagram / Facebook Tip Status Card',
      sharePath: baseTipsPath,
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setNewsletterEmail('');
    }
  };

  const handleSelectPopularTip = (tipId?: string) => {
    if (!tipId) return;
    const found = dailyTips.find((t) => t.id === tipId);
    if (found) {
      setSelectedTip(found);
    }
  };

  const getHeroBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity':
        return <Activity className="w-4 h-4" />;
      case 'Droplets':
        return <Droplets className="w-4 h-4" />;
      case 'Moon':
        return <Moon className="w-4 h-4" />;
      default:
        return <Leaf className="w-4 h-4" />;
    }
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Apple':
        return <Apple className="w-4 h-4 text-emerald-500" />;
      case 'Dumbbell':
        return <Dumbbell className="w-4 h-4 text-amber-500" />;
      case 'Brain':
        return <Brain className="w-4 h-4 text-purple-500" />;
      case 'Leaf':
        return <Leaf className="w-4 h-4 text-emerald-600" />;
      case 'Scale':
        return <Scale className="w-4 h-4 text-sky-500" />;
      case 'Shield':
        return <Shield className="w-4 h-4 text-rose-500" />;
      default:
        return <Utensils className="w-4 h-4" />;
    }
  };

  const getMoreWayIcon = (iconName: string) => {
    switch (iconName) {
      case 'Moon':
        return <Moon className="w-4 h-4" />;
      case 'ClipboardList':
        return <ClipboardList className="w-4 h-4" />;
      case 'Heart':
        return <Heart className="w-4 h-4 text-rose-500" />;
      case 'Users':
        return <Users className="w-4 h-4" />;
      default:
        return <Leaf className="w-4 h-4" />;
    }
  };

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { 'All Tips': dailyTips.length };
    for (const tip of dailyTips) {
      map[tip.category] = (map[tip.category] || 0) + 1;
    }
    return map;
  }, [dailyTips]);

  const filteredTips = useMemo(() => {
    return dailyTips.filter((tip) => {
      if (activeCategory === 'All Tips') return true;
      return tip.category.toLowerCase() === activeCategory.toLowerCase();
    });
  }, [dailyTips, activeCategory]);

  const {
    visibleCount,
    resetCount,
    sentinelRef,
    isLoadingMore,
    hasMore,
  } = useInfiniteScroll(filteredTips.length, {
    initialCount: 9,
    batchSize: 9,
    rootMargin: '300px',
  });

  useEffect(() => {
    resetCount();
  }, [activeCategory, resetCount]);

  useEffect(() => {
    const quotes = tipsData.tipsOfDay;
    if (!quotes || quotes.length === 0) return;
    const now = new Date();
    const localDayNumber = Math.floor(
      Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
    );
    setTipOfDayIndex(localDayNumber % quotes.length);
  }, [tipsData.tipsOfDay]);

  const selectedIndex = selectedTip
    ? filteredTips.findIndex((t) => t.id === selectedTip.id)
    : -1;

  const statusCardBtnLabel = isTa ? 'குறிப்பு அட்டை' : isHi ? 'सुझाव स्टेटस कार्ड' : isEs ? 'Tarjeta de Consejo' : 'Tip Status Card';
  const statusCardTooltip = isTa
    ? 'WhatsApp / Instagram / Facebook-க்கான ஆரோக்கிய குறிப்பு அட்டை'
    : isHi
    ? 'WhatsApp / Instagram / Facebook के लिए स्वास्थ्य सुझाव कार्ड'
    : isEs
      ? 'Tarjeta de Consejo para WhatsApp / Instagram / Facebook'
      : 'WhatsApp / Instagram / Facebook Tip Status Card';

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={(item) => setActiveNav(item)}
        locale={locale}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full min-w-0 overflow-hidden">
        {/* 1. TOP BREADCRUMB */}
        <Breadcrumb
          homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}
          homeHref={isTa ? '/ta' : isHi ? '/hi' : isEs ? '/es' : '/'}
          items={[{ label: isTa ? 'ஆரோக்கிய குறிப்புகள்' : isHi ? 'स्वास्थ्य सुझाव' : isEs ? 'Consejos Saludables' : 'Healthy Tips' }]}
        />

        {/* 2. HERO HEADER BANNER */}
        <HeroBanner
          title={tipsData.hero.title}
          subtitle={tipsData.hero.subtitle}
          extraContent={
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {tipsData.hero.badges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex items-center gap-2.5 p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40"
                >
                  <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/80 text-emerald-600 shrink-0">
                    {getHeroBadgeIcon(badge.icon)}
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-black text-slate-900 dark:text-white">{badge.title}</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          }
          heroImage="/images/banners/healthy-tips.webp"
          heroAlt={
            isTa
              ? 'காலை நீரேற்றம் மற்றும் ஆரோக்கிய வாழ்க்கைக்கான இயற்கை உணவுகள்'
              : isHi
              ? 'सुबह का जलपान और स्वस्थ जीवन के लिए प्राकृतिक आहार'
              : isEs
                ? 'Hidratación matinal y alimentos naturales para una vida saludable'
                : 'Healthy tips morning hydration and whole food arrangement'
          }
        />

        {/* 3. BROWSE TIPS BY CATEGORY */}
        <div className="space-y-3">
          <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isTa ? 'வகை வாரியாகக் குறிப்புகளைப் பார்க்க' : isHi ? 'श्रेणी के अनुसार सुझाव देखें' : isEs ? 'Explorar Consejos por Categoría' : 'Browse Tips by Category'}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {tipsData.categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${isActive
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                    }`}
                >
                  {getCategoryIcon(cat.icon)}
                  <span>{cat.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. MAIN DUAL-COLUMN LAYOUT (Left 8 Cols Small Tip Cards vs Right 4 Cols Sidebars) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 8 COLS: Compact Healthy Tip Cards */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {activeCategory === 'All Tips'
                    ? isTa
                      ? 'தினசரி ஆரோக்கிய குறிப்புகள்'
                      : isHi
                      ? 'दैनिक स्वास्थ्य सुझाव'
                      : isEs
                        ? 'Consejos Saludables Diarios'
                        : 'Daily Healthy Tips'
                    : isTa
                      ? `${getLocalizedCategoryLabel(activeCategory)} குறிப்புகள்`
                      : isHi
                      ? `${getLocalizedCategoryLabel(activeCategory)} सुझाव`
                      : isEs
                        ? `Consejos de ${getLocalizedCategoryLabel(activeCategory)}`
                        : `${activeCategory} Tips`}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-extrabold text-slate-600 dark:text-slate-300">
                  {filteredTips.length}{' '}
                  {filteredTips.length === 1
                    ? isTa
                      ? 'குறிப்பு'
                      : isHi
                      ? 'सुझाव'
                      : isEs
                        ? 'consejo'
                        : 'tip'
                    : isTa
                      ? 'குறிப்புகள்'
                      : isHi
                      ? 'सुझाव'
                      : isEs
                        ? 'consejos'
                        : 'tips'}
                </span>
              </div>

              {/* Cards / List View Toggle */}
              <div className="inline-flex items-center p-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label={isTa ? 'அட்டைக் காட்சி' : isHi ? 'कार्ड ग्रिड दृश्य' : isEs ? 'Vista en tarjetas' : 'Card grid view'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${viewMode === 'grid'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>{isTa ? 'அட்டைகள்' : isHi ? 'कार्ड' : isEs ? 'Tarjetas' : 'Cards'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label={isTa ? 'பட்டியல் காட்சி' : isHi ? 'सूची दृश्य' : isEs ? 'Vista en lista' : 'List view'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${viewMode === 'list'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  <ListIcon className="w-3.5 h-3.5" />
                  <span>{isTa ? 'பட்டியல்' : isHi ? 'सूची' : isEs ? 'Lista' : 'List'}</span>
                </button>
              </div>
            </div>

            {filteredTips.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 border border-slate-200/90 dark:border-slate-800 text-center space-y-3">
                <Sparkles className="w-9 h-9 text-slate-300 dark:text-slate-600 mx-auto" />
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {isTa ? 'இந்த வகையில் குறிப்புகள் இல்லை' : isHi ? 'इस श्रेणी में कोई सुझाव नहीं है' : isEs ? 'No hay consejos en esta categoría' : 'No tips in this category'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {isTa
                    ? 'அனைத்து நலவாழ்வு வழிகாட்டிகளையும் பார்க்க "அனைத்து குறிப்புகளும்" என்பதைத் தேர்ந்தெடுக்கவும்.'
                    : isHi
                    ? 'सभी स्वास्थ्य मार्गदर्शिकाएँ देखने के लिए "सभी सुझाव" चुनें।'
                    : isEs
                      ? 'Prueba seleccionar Todos para explorar todas las guías.'
                      : 'Try selecting All Tips to explore all wellness guides.'}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCategory('All Tips')}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors cursor-pointer"
                >
                  {isTa ? `அனைத்து ${dailyTips.length} குறிப்புகளையும் காண்க` : isHi ? `सभी ${dailyTips.length} सुझाव देखें` : isEs ? `Ver los ${dailyTips.length} Consejos` : `Show All ${dailyTips.length} Tips`}
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'
                    : 'space-y-3'
                }
              >
                {filteredTips.slice(0, visibleCount).map((tip) => {
                  const badgeStyle = CATEGORY_BADGE_STYLE[tip.category] || 'bg-emerald-600 text-white';

                  return (
                    <article
                      id={`tip-${tip.id}`}
                      key={tip.id}
                      role="button"
                      tabIndex={0}
                      aria-label={
                        isTa
                          ? `${tip.title} முழு விவரங்களைப் படிக்க`
                          : isHi
                          ? `${tip.title} का पूरा विवरण पढ़ें`
                          : isEs
                            ? `Leer detalles de ${tip.title}`
                            : `Read full details for ${tip.title}`
                      }
                      onClick={() => setSelectedTip(tip)}
                      onKeyDown={(e) => {
                        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          setSelectedTip(tip);
                        }
                      }}
                      className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-lg hover:-translate-y-0.5 hover:border-emerald-300/80 dark:hover:border-emerald-700/70 transition-all duration-200 overflow-hidden cursor-pointer flex group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${viewMode === 'grid'
                          ? 'flex-col h-full'
                          : 'flex-row items-center p-3 gap-3.5'
                        }`}
                    >
                      {/* Compact Thumbnail */}
                      <div
                        className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 ${viewMode === 'grid'
                            ? 'h-32 w-full'
                            : 'w-20 h-20 sm:w-24 sm:h-24 rounded-xl'
                          }`}
                      >
                        <img
                          src={withBasePath(tip.image)}
                          alt={tip.title}
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = withBasePath('/images/categories/fruits.webp');
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />

                        {/* Top-left Category */}
                        <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-extrabold shadow-xs ${badgeStyle}`}>
                          {getLocalizedCategoryLabel(tip.category)}
                        </span>
                      </div>

                      {/* Compact Body */}
                      <div
                        className={`flex-1 flex flex-col justify-between min-w-0 ${viewMode === 'grid' ? 'p-3.5 space-y-2.5' : 'space-y-1.5'
                          }`}
                      >
                        <div className="space-y-1">
                          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug line-clamp-2">
                            {tip.title}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed line-clamp-2">
                            {tip.description}
                          </p>
                        </div>

                        {/* Compact Footer */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-400">
                            <Clock className="w-3 h-3" />
                            <span>{tip.readTime}</span>
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openTipStatusCard(tip);
                              }}
                              title={statusCardTooltip}
                              aria-label={
                                isTa
                                  ? `${tip.title}-க்கான குறிப்பு அட்டையைப் பதிவிறக்கவும்`
                                  : isHi
                                  ? `${tip.title} के लिए सुझाव स्टेटस कार्ड डाउनलोड करें`
                                  : isEs
                                    ? `Descargar Tarjeta de Consejo para ${tip.title}`
                                    : `Download Tip Status Card for ${tip.title}`
                              }
                              className="status-card-glow inline-flex items-center gap-1 px-2.5 py-1 rounded-full border-2 border-emerald-400/80 dark:border-emerald-500/80 bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-200 font-extrabold hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all cursor-pointer"
                            >
                              <Download className="w-3 h-3" aria-hidden="true" />
                              <span>{statusCardBtnLabel}</span>
                            </button>

                            <span className="inline-flex items-center gap-1 font-extrabold text-emerald-600 dark:text-emerald-400 group-hover:underline">
                              <span>{isTa ? 'குறிப்பைக் காண்க' : isHi ? 'सुझाव पढ़ें' : isEs ? 'Ver Consejo' : 'View Tip'}</span>
                              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Infinite Scroll / Lazy Load Sentinel */}
            <InfiniteScrollSentinel
              sentinelRef={sentinelRef}
              hasMore={hasMore}
              isLoadingMore={isLoadingMore}
              totalItems={filteredTips.length}
              variant="tip"
              itemTypeLabel={isTa ? 'குறிப்புகள்' : isHi ? 'सुझाव' : isEs ? 'consejos' : 'tips'}
            />
          </div>

          {/* RIGHT 4 COLS: Sidebars */}
          <div className="lg:col-span-4 space-y-6">
            {/* Sidebar 1: Popular Tips Top 5 */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'பிரபலமான குறிப்புகள்' : isHi ? 'लोकप्रिय स्वास्थ्य सुझाव' : isEs ? 'Consejos Populares' : 'Popular Tips'}
              </h3>

              <div className="space-y-3">
                {tipsData.popularTips.map((pop, idx: number) => (
                  <button
                    type="button"
                    key={pop.id}
                    onClick={() => handleSelectPopularTip(pop.tipId)}
                    className="w-full text-left flex items-center gap-3 p-1.5 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer group"
                  >
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>

                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                      <img
                        src={withBasePath(pop.image)}
                        alt={pop.title}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = withBasePath('/images/categories/fruits.webp');
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>

                    <div className="space-y-0.5 min-w-0">
                      <h4 className="text-xs font-extrabold text-slate-900 dark:text-white truncate group-hover:text-emerald-600 transition-colors">
                        {pop.title}
                      </h4>
                      <span className="text-[11px] font-semibold text-slate-400 block">
                        {pop.readTime}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-2 text-center border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setActiveCategory('All Tips')}
                  className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>
                    {isTa
                      ? `அனைத்து ${dailyTips.length} குறிப்புகளையும் காண்க`
                      : isHi
                      ? `सभी ${dailyTips.length} सुझाव देखें`
                      : isEs
                        ? `Ver los ${dailyTips.length} Consejos`
                        : `View All ${dailyTips.length} Tips`}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Sidebar 2: Tip of the Day */}
            <div className="bg-[#f7f9f2] dark:bg-slate-900 rounded-3xl p-5 border border-emerald-100/60 dark:border-slate-800 shadow-xs space-y-4 relative">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                  <Sun className="w-4 h-4" />
                  <h3 className="text-xs font-extrabold uppercase tracking-wider">
                    {isTa ? 'இன்றைய ஆரோக்கிய குறிப்பு' : isHi ? 'आज का स्वास्थ्य सुझाव' : isEs ? 'Consejo del Día' : 'Tip of the Day'}
                  </h3>
                </div>

                <div className="relative group/totdstatus shrink-0">
                  <button
                    type="button"
                    onClick={openTipOfDayStatusCard}
                    aria-label={
                      isTa
                        ? 'WhatsApp, Instagram மற்றும் Facebook-க்கான இன்றைய குறிப்பு அட்டையைப் பதிவிறக்கவும்'
                        : isHi
                        ? 'WhatsApp, Instagram और Facebook के लिए आज का सुझाव कार्ड डाउनलोड करें'
                        : isEs
                          ? 'Descargar Tarjeta del Consejo del Día para WhatsApp, Instagram y Facebook'
                          : 'Download WhatsApp, Instagram & Facebook Tip of the Day Status Card'
                    }
                    className="status-card-glow-amber inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-amber-400/85 dark:border-amber-500/80 bg-white dark:bg-slate-800 text-[11px] font-extrabold text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/70 transition-all cursor-pointer"
                  >
                    <Download className="w-3 h-3" aria-hidden="true" />
                    <span>{statusCardBtnLabel}</span>
                  </button>

                  <div
                    role="tooltip"
                    className="pointer-events-none absolute top-full right-0 mt-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold whitespace-nowrap shadow-lg border border-slate-700/70 opacity-0 -translate-y-1 group-hover/totdstatus:opacity-100 group-hover/totdstatus:translate-y-0 group-focus-within/totdstatus:opacity-100 group-focus-within/totdstatus:translate-y-0 transition-all duration-150 z-30"
                  >
                    {statusCardTooltip}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-8 space-y-1">
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-bold leading-relaxed">
                    {tipsData.tipsOfDay[tipOfDayIndex].quote}
                  </p>
                </div>
                <div className="col-span-4 flex justify-end">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border border-emerald-100 dark:border-slate-800">
                    <img
                      src={withBasePath(dailyTips[tipOfDayIndex % dailyTips.length]?.image || '/images/tips/tip-10-post-meal-walk.webp')}
                      alt={
                        dailyTips[tipOfDayIndex % dailyTips.length]?.title ||
                        (isTa ? 'தினசரி ஆரோக்கியப் பழக்கம்' : isHi ? 'दैनिक स्वस्थ आदत' : isEs ? 'Hábito diario saludable' : 'Daily wellness habit')
                      }
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = withBasePath('/images/categories/fruits.webp');
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar 3: Newsletter Box */}
            {SHOW_NEWSLETTER && (
            <div className="bg-emerald-50/50 dark:bg-emerald-950/30 rounded-3xl p-5 border border-emerald-100 dark:border-emerald-900/60 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-300">
                <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900/80 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold leading-snug">
                  {isTa ? 'நலமாக வாழுங்கள், விழிப்புடன் இருங்கள்!' : isHi ? 'स्वस्थ रहें, जागरूक रहें!' : isEs ? '¡Mantente Sano e Informado!' : 'Stay Healthy, Stay Informed!'}
                </h3>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {isTa
                  ? 'சிறந்த ஆரோக்கிய குறிப்புகள், கட்டுரைகள் மற்றும் சமையல் குறிப்புகளை நேரடியாக உங்கள் மின்னஞ்சலில் பெறுங்கள்.'
                  : isHi
                  ? 'सर्वोत्तम स्वास्थ्य सुझाव, लेख और पौष्टिक व्यंजन सीधे अपने ईमेल में पाएँ।'
                  : isEs
                    ? 'Recibe los mejores consejos, artículos y recetas saludables directo en tu correo.'
                    : 'Get the best health tips, articles and recipes straight to your inbox.'}
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <input
                  type="email"
                  aria-label={isTa ? 'புதுப்பிப்புகளுக்கான மின்னஞ்சல் முகவரி' : isHi ? 'अपडेट के लिए ईमेल पता' : isEs ? 'Correo electrónico para novedades' : 'Email address for updates'}
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={isTa ? 'உங்கள் மின்னஞ்சலை உள்ளிடவும்' : isHi ? 'अपना ईमेल दर्ज करें' : isEs ? 'Ingresa tu correo' : 'Enter your email'}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors shadow-xs cursor-pointer"
                >
                  {subscribed
                    ? isTa
                      ? 'சந்தா சேரப்பட்டது!'
                      : isHi
                      ? 'सदस्यता सक्रिय!'
                      : isEs
                        ? '¡Suscrito!'
                        : 'Subscribed!'
                    : isTa
                      ? 'இப்போதே சந்தா சேருங்கள்'
                      : isHi
                      ? 'अभी सदस्यता लें'
                      : isEs
                        ? 'Suscribirse Ahora'
                        : 'Subscribe Now'}
                </button>
              </form>

              <span className="text-[11px] font-semibold text-slate-400 block text-center">
                {isTa ? 'ஸ்பேம் இல்லை. எப்போது வேண்டுமானாலும் நிறுத்தலாம்.' : isHi ? 'कोई स्पैम नहीं। कभी भी सदस्यता समाप्त करें।' : isEs ? 'Sin spam. Cancela cuando quieras.' : 'No spam. Unsubscribe anytime.'}
              </span>
            </div>
            )}
          </div>
        </div>

        {/* 5. BOTTOM FEATURE GRID: More Ways to Live Healthy */}
        <div className="space-y-4 pt-6 border-t border-slate-200/60 dark:border-slate-800/80">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isTa ? 'ஆரோக்கியமாக வாழ மேலும் வழிகள்' : isHi ? 'स्वस्थ जीवन जीने के और तरीके' : isEs ? 'Más Formas de Vivir Saludable' : 'More Ways to Live Healthy'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {tipsData.moreWays.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-2 hover:shadow-md transition-shadow"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                  {getMoreWayIcon(item.icon)}
                </div>
                <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* FULL TIP DETAILS POPUP MODAL */}
      {selectedTip && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tip-modal-title"
          onClick={() => setSelectedTip(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            {/* Modal Image Banner */}
            <div className="relative h-56 sm:h-64 w-full bg-slate-100 dark:bg-slate-800">
              <img
                src={withBasePath(selectedTip.image)}
                alt={selectedTip.title}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = withBasePath('/images/categories/fruits.webp');
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

              <button
                type="button"
                aria-label={isTa ? 'குறிப்பு விவரங்களை மூடு' : isHi ? 'सुझाव विवरण बंद करें' : isEs ? 'Cerrar detalle del consejo' : 'Close tip details'}
                onClick={() => setSelectedTip(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-800 dark:text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-extrabold ${CATEGORY_BADGE_STYLE[selectedTip.category] || 'bg-emerald-600 text-white'
                      }`}
                  >
                    {getLocalizedCategoryLabel(selectedTip.category)}
                  </span>
                  {selectedTip.benefitTag && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-extrabold">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{selectedTip.benefitTag}</span>
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-xs font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{selectedTip.readTime}</span>
                </span>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-7 space-y-5">
              <div className="space-y-2.5">
                <h2
                  id="tip-modal-title"
                  className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug"
                >
                  {selectedTip.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {selectedTip.description}
                </p>
              </div>

              {selectedTip.keyAction && (
                <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      {isTa ? 'தினசரி முக்கியப் பழக்கம்' : isHi ? 'दैनिक प्रमुख आदत' : isEs ? 'Hábito Diario Clave' : 'Daily Action Habit'}
                    </span>
                    <p className="text-sm font-bold text-emerald-950 dark:text-emerald-100 leading-relaxed">
                      {selectedTip.keyAction}
                    </p>
                  </div>
                </div>
              )}

              {selectedTip.steps && selectedTip.steps.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {isTa ? 'எவ்வாறு பின்பற்றுவது' : isHi ? 'अभ्यास कैसे करें' : isEs ? 'Cómo Ponerlo en Práctica' : 'How to Practice It'}
                  </h3>
                  <ul className="space-y-2.5">
                    {selectedTip.steps.map((step, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed"
                      >
                        <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Modal Actions & Prev/Next Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openTipStatusCard(selectedTip)}
                    aria-label={
                      isTa
                        ? `${selectedTip.title}-க்கான குறிப்பு அட்டையைப் பதிவிறக்கவும்`
                        : isHi
                        ? `${selectedTip.title} के लिए सुझाव स्टेटस कार्ड डाउनलोड करें`
                        : isEs
                          ? `Descargar Tarjeta de Consejo para ${selectedTip.title}`
                          : `Download Tip Status Card for ${selectedTip.title}`
                    }
                    className="status-card-glow inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-emerald-400/80 dark:border-emerald-500/80 bg-emerald-50 dark:bg-emerald-950/80 text-xs font-extrabold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{statusCardBtnLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShareTip(selectedTip)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:border-emerald-400 transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>
                      {copiedShareId === selectedTip.id
                        ? isTa
                          ? 'இணைப்பு நகலெடுக்கப்பட்டது!'
                          : isHi
                          ? 'लिंक कॉपी हो गया!'
                          : isEs
                            ? '¡Enlace Copiado!'
                            : 'Link Copied!'
                        : isTa
                          ? 'பகிர்'
                          : isHi
                          ? 'साझा करें'
                          : isEs
                            ? 'Compartir'
                            : 'Share'}
                    </span>
                  </button>
                </div>

                {selectedIndex >= 0 && filteredTips.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const prevIdx = (selectedIndex - 1 + filteredTips.length) % filteredTips.length;
                        setSelectedTip(filteredTips[prevIdx]);
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl border text-xs font-extrabold cursor-pointer ${CATEGORY_PILL_SOFT[selectedTip.category] || CATEGORY_PILL_SOFT.Nutrition
                        }`}
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>{isTa ? 'முந்தையது' : isHi ? 'पिछला' : isEs ? 'Anterior' : 'Prev'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx = (selectedIndex + 1) % filteredTips.length;
                        setSelectedTip(filteredTips[nextIdx]);
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl border text-xs font-extrabold cursor-pointer ${CATEGORY_PILL_SOFT[selectedTip.category] || CATEGORY_PILL_SOFT.Nutrition
                        }`}
                    >
                      <span>{isTa ? 'அடுத்தது' : isHi ? 'अगला' : isEs ? 'Siguiente' : 'Next'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <ShareFoodModal
        isOpen={statusTipTarget !== null}
        onClose={() => setStatusTipTarget(null)}
        title={statusTipTarget?.title || (isTa ? 'ஆரோக்கிய குறிப்பு' : isHi ? 'स्वास्थ्य सुझाव' : isEs ? 'Consejo Saludable' : 'Healthy Tip')}
        description={statusTipTarget?.description || ''}
        imageSrc={statusTipTarget?.imageSrc || '/images/tips/tip-10-post-meal-walk.webp'}
        category={statusTipTarget?.category || (isTa ? 'ஆரோக்கிய குறிப்புகள்' : isHi ? 'स्वास्थ्य सुझाव' : isEs ? 'Consejos Saludables' : 'Healthy Tips')}
        tags={statusTipTarget?.tags || [isTa ? 'ஆரோக்கிய குறிப்புகள்' : isHi ? 'स्वास्थ्य सुझाव' : isEs ? 'Consejos Saludables' : 'Healthy Tips']}
        sharePath={statusTipTarget?.sharePath || baseTipsPath}
        useStatusCard
        modalTitle={statusTipTarget?.modalTitle || statusCardTooltip}
        cardLabel={statusTipTarget?.cardLabel || (isTa ? 'ஆரோக்கிய குறிப்பு' : isHi ? 'स्वास्थ्य सुझाव' : isEs ? 'CONSEJO SALUDABLE' : 'HEALTHY TIP')}
        footerPrefix={isTa ? 'மேலும் குறிப்புகளுக்கு - ' : isHi ? 'अधिक सुझावों के लिए देखें - ' : isEs ? 'Más consejos en - ' : 'For full tips visit - '}
        footerSubtext={
          isTa
            ? 'Healthy Awareness • தினசரி ஆரோக்கியப் பழக்கங்கள் மற்றும் ஊட்டச்சத்து வழிகாட்டுதல்'
            : isHi
            ? 'Healthy Awareness • दैनिक स्वस्थ आदतें और पोषण मार्गदर्शन'
            : isEs
              ? 'Healthy Awareness • Hábitos diarios de bienestar y nutrición'
              : 'Healthy Awareness • Daily wellness habits, steps & nutrition tips'
        }
        downloadLabel={statusCardBtnLabel}
      />

      <Footer locale={locale} />
    </div>
  );
}
