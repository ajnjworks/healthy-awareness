'use client';

import React, { useState } from 'react';
import { useTheme } from '@/utils/useTheme';
import { useParams, useRouter, usePathname } from 'next/navigation';
import { AlertTriangle, ShieldAlert } from 'lucide-react';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { Breadcrumb } from '../../../components/common/Breadcrumb';
import { FoodSidebarNav } from '../../../components/sections/FoodSidebarNav';
import { FoodHeaderCard } from '../../../components/sections/FoodHeaderCard';
import { HealthBenefitsGrid } from '../../../components/sections/HealthBenefitsGrid';
import { NutritionDashboard } from '../../../components/sections/NutritionDashboard';
import { BestTimeSection } from '../../../components/sections/BestTimeSection';
import { HealthScoreCard } from '../../../components/sections/HealthScoreCard';
import { TopHealthBenefitsRibbon } from '../../../components/sections/TopHealthBenefitsRibbon';
import { HowToEatSection } from '../../../components/sections/HowToEatSection';
import { FoodComparisonCard } from '../../../components/sections/FoodComparisonCard';
import { RecipeSuggestionsSection } from '../../../components/sections/RecipeSuggestionsSection';
import { SimilarFoodsCarousel } from '../../../components/sections/SimilarFoodsCarousel';
import { FaqAccordionSection } from '../../../components/sections/FaqAccordionSection';

import { ALMONDS_DATA } from '../../../data/foodsData';
import { FoodItem } from '../../../types/food';
import { buildAbsoluteSiteUrl, buildBreadcrumbJsonLd } from '@/utils/seoBase';
import type { ComparedFoodData } from '@/utils/comparisonVerdict';
import type { SimilarFoodSummary } from '@/utils/foodDetailResolver';
import { localizePath, type SupportedLocale } from '@/i18n/config';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

const normalizeLocalImagePaths = (value: unknown): unknown => {
  if (!BASE_PATH) return value;
  if (Array.isArray(value)) {
    return value.map(normalizeLocalImagePaths);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, nestedValue]) => {
        if (
          key === 'image' &&
          typeof nestedValue === 'string' &&
          nestedValue.startsWith('/') &&
          !nestedValue.startsWith(`${BASE_PATH}/`)
        ) {
          return [key, `${BASE_PATH}${nestedValue}`];
        }
        return [key, normalizeLocalImagePaths(nestedValue)];
      })
    );
  }
  return value;
};

interface ProductDetailClientProps {
  foodKeyProp?: string;
  initialDetailRecord?: Record<string, any>;
  initialSimilarFoods?: SimilarFoodSummary[];
  initialComparedTarget?: ComparedFoodData;
  initialComparedCompetitor?: ComparedFoodData;
  locale?: SupportedLocale;
}

export default function ProductDetailClient({
  foodKeyProp,
  initialDetailRecord,
  initialSimilarFoods,
  initialComparedTarget,
  initialComparedCompetitor,
  locale = 'en',
}: ProductDetailClientProps) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const params = useParams();
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Foods');
  const [activeSidebarSection, setActiveSidebarSection] = useState('overview');

  const rawId = foodKeyProp || (params?.id as string) || 'apple';
  const foodKey = decodeURIComponent(rawId).toLowerCase().trim();

  // Single food record resolved on the server (avoids bundling 11.5 MB productDetailsData into client JS)
  const currentDetailRecord = initialDetailRecord || (ALMONDS_DATA as Record<string, any>);

  const normalizedDetailRecord = normalizeLocalImagePaths(currentDetailRecord) as Record<string, any>;

  const foodData: FoodItem = {
    ...ALMONDS_DATA,
    ...normalizedDetailRecord,
  };

  // Defensive guards: data entries vary in completeness. Ensure every prop that a child
  // component calls .map() or accesses a nested property on is a valid value.
  const safeBenefits = Array.isArray(foodData.benefits) ? foodData.benefits : (Array.isArray(ALMONDS_DATA.benefits) ? ALMONDS_DATA.benefits : []);
  const safeNutritionRings = Array.isArray(foodData.nutritionRings) ? foodData.nutritionRings : (Array.isArray(ALMONDS_DATA.nutritionRings) ? ALMONDS_DATA.nutritionRings : []);
  const safeQuickNutrients = Array.isArray(foodData.quickNutrients) ? foodData.quickNutrients : (Array.isArray(ALMONDS_DATA.quickNutrients) ? ALMONDS_DATA.quickNutrients : []);
  const safeFaqs = Array.isArray(normalizedDetailRecord?.faqs) ? normalizedDetailRecord.faqs : [];
  const safeRecipes = Array.isArray(normalizedDetailRecord?.recipes) ? normalizedDetailRecord.recipes : [];
  const safeSimilarFoods: SimilarFoodSummary[] = Array.isArray(initialSimilarFoods)
    ? initialSimilarFoods.map((item) => ({
        ...item,
        image: (normalizeLocalImagePaths(item.image) as string) || '/fruits/images/apple.webp',
      }))
    : [];

  // Normalize howToEat from data (which may have .bullets, .tips, or be a string)
  const rawHowToEat = currentDetailRecord?.howToEat;
  let normalizedBullets: string[] = [];
  let normalizedDose: string | undefined = undefined;

  if (rawHowToEat) {
    if (typeof rawHowToEat === 'object') {
      if (Array.isArray(rawHowToEat.bullets) && rawHowToEat.bullets.length > 0) {
        normalizedBullets = rawHowToEat.bullets;
      } else if (Array.isArray(rawHowToEat.tips) && rawHowToEat.tips.length > 0) {
        normalizedBullets = rawHowToEat.tips;
      }
      normalizedDose = rawHowToEat.title || rawHowToEat.recommendedDose;
    } else if (typeof rawHowToEat === 'string' && rawHowToEat.trim().length > 0) {
      normalizedBullets = [
        rawHowToEat.trim(),
        'Incorporate into balanced meals alongside whole fresh foods.',
        'Store in a cool, dry place to maintain maximum freshness.',
      ];
      normalizedDose = `Best culinary practices for ${foodData.name}.`;
    }
  }

  const safeHowToEat = {
    bullets: normalizedBullets,
    recommendedDose: normalizedDose,
    image: (typeof rawHowToEat === 'object' && rawHowToEat?.image) ? rawHowToEat.image : foodData.image,
  };

  const rawDidYouKnow = currentDetailRecord?.didYouKnow;
  const botanicalName = (foodData as any).botanicalName || (currentDetailRecord as any)?.botanicalName;
  const bestFor = (foodData as any).bestFor || (currentDetailRecord as any)?.bestFor;
  const isCoconut = foodData.id?.includes('coconut') || foodData.name?.toLowerCase().includes('coconut');
  const coconutBanner = '/fruits/images/coconut.webp';

  const safeDidYouKnow = {
    fact:
      rawDidYouKnow?.fact ||
      (botanicalName
        ? `${foodData.name} (${botanicalName}) is prized in healthy dietary traditions for its ${bestFor ? String(bestFor).toLowerCase() : 'nourishing profile'}, providing bioavailable nutrients and vitality.`
        : `${foodData.name} is a wholesome staple in the ${foodData.category || 'healthy foods'} category, rich in essential nutrients that naturally support daily energy, digestive balance, and metabolic health.`),
    image: rawDidYouKnow?.image || (isCoconut ? coconutBanner : foodData.image),
  };

  // BestTimeSection supports morning, afternoon, evening, night, and avoid guidance
  const rawBestTime = (normalizedDetailRecord as any).bestTime;
  const safeBestTime =
    rawBestTime && typeof rawBestTime === 'object'
      ? rawBestTime
      : typeof rawBestTime === 'string' && rawBestTime.trim().length > 0
        ? { afternoon: rawBestTime.trim() }
        : {
          morning: 'Best consumed in the morning for optimal nutrition absorption.',
          afternoon: 'Enjoy as part of a balanced midday lunch.',
        };

  // HealthScoreCard accesses score.breakdown
  const rawHealthScore = (normalizedDetailRecord as any).healthScore;
  const recordFallbackRaw = (normalizedDetailRecord as any).score ?? (normalizedDetailRecord as any).rating;
  const normalizedFallbackScore =
    typeof recordFallbackRaw === 'number'
      ? recordFallbackRaw > 10
        ? recordFallbackRaw / 10
        : recordFallbackRaw
      : 8.5;
  const formatRatingText = (val: number) =>
    val >= 9 ? 'Exceptional' : val >= 8 ? 'Excellent' : val >= 6 ? 'Moderate / Use Sparingly' : 'Limit / Avoid';
  const safeHealthScore = (() => {
    if (typeof rawHealthScore === 'number') {
      const overall = rawHealthScore > 10 ? rawHealthScore / 10 : rawHealthScore;
      return {
        overall,
        ratingText: formatRatingText(overall),
        breakdown: { heart: overall, brain: overall, energy: overall, immunity: overall, skin: overall },
      };
    }
    if (rawHealthScore && typeof rawHealthScore === 'object') {
      const overall =
        typeof rawHealthScore.overall === 'number'
          ? rawHealthScore.overall > 10
            ? rawHealthScore.overall / 10
            : rawHealthScore.overall
          : normalizedFallbackScore;
      const breakdown =
        rawHealthScore.breakdown && typeof rawHealthScore.breakdown === 'object'
          ? rawHealthScore.breakdown
          : { heart: overall, brain: overall, energy: overall, immunity: overall, skin: overall };
      return {
        overall,
        ratingText: rawHealthScore.ratingText || formatRatingText(overall),
        breakdown,
      };
    }
    return {
      overall: normalizedFallbackScore,
      ratingText: formatRatingText(normalizedFallbackScore),
      breakdown: {
        heart: normalizedFallbackScore,
        brain: normalizedFallbackScore,
        energy: normalizedFallbackScore,
        immunity: normalizedFallbackScore,
        skin: normalizedFallbackScore,
      },
    };
  })();

  const isLowScoreWarning = safeHealthScore.overall < 7.5;
  const isDangerItem = safeHealthScore.overall < 6;
  const hasRealHealthRisk = Boolean((normalizedDetailRecord as any)?.hasHealthRisk);
  const rawCautions = (normalizedDetailRecord as any)?.cautions;
  const safeCautions: string[] = Array.isArray(rawCautions)
    ? rawCautions.filter((c: unknown) => typeof c === 'string' && c.trim().length > 0)
    : typeof rawCautions === 'string' && rawCautions.trim().length > 0
      ? [rawCautions.trim()]
      : [];

  const safeComparison = (foodData as any).comparison ?? {
    target: { name: '', nutrients: [] },
    competitor: { name: '', nutrients: [] },
  };


  const homePath = localizePath('/', locale);
  const foodsPath = localizePath('/healthy-foods', locale);

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      router.push(homePath);
    } else if (navItem === 'Foods') {
      router.push(foodsPath);
    } else {
      router.push(homePath);
    }
  };

  const handleSectionScroll = (sectionId: string) => {
    setActiveSidebarSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getCategoryInfo = (cat: string) => {
    const c = (cat || '').toLowerCase();
    if (c.includes('spice') || c.includes('herb')) return { label: isTa ? 'மசாலா & மூலிகைகள்' : isHi ? 'मसाले और जड़ी-बूटियाँ' : isEs ? 'Especias y Hierbas' : 'Spices & Herbs', path: '/healthy-foods/spices' };
    if (c.includes('dairy') || c.includes('milk') || c.includes('lácteo')) return { label: isTa ? 'பால் & பால் பொருட்கள்' : isHi ? 'दूध और डेयरी' : isEs ? 'Leche y Lácteos' : 'Milk & Dairy', path: '/healthy-foods/dairy' };
    if (c.includes('millet') || c.includes('mijo')) return { label: isTa ? 'சிறுதானியங்கள்' : isHi ? 'मोटे अनाज (मिलेट्स)' : isEs ? 'Mijos' : 'Millets', path: '/healthy-foods/millets' };
    if (c.includes('pulse') || c.includes('dal') || c.includes('legume') || c.includes('legumbre')) return { label: isTa ? 'பருப்பு வகைகள்' : isHi ? 'दालें और फलियां' : isEs ? 'Legumbres y Lentejas' : 'Pulses, Dals & Legumes', path: '/healthy-foods/pulses' };
    if (c === 'seeds' || c.includes('seed') || c.includes('semilla')) return { label: isTa ? 'சத்து விதைகள்' : isHi ? 'बीज' : isEs ? 'Semillas' : 'Seeds', path: '/healthy-foods/seeds' };
    if (c.includes('sweetener') || c.includes('sugar') || c.includes('endulzante')) return { label: isTa ? 'இயற்கை இனிப்புகள்' : isHi ? 'मीठे विकल्प' : isEs ? 'Endulzantes' : 'Sweeteners & Sugars', path: '/healthy-foods/sweeteners' };
    if (c.includes('beverage') || c.includes('drink') || c.includes('bebida')) return { label: isTa ? 'ஆரோக்கிய பானங்கள்' : isHi ? 'स्वास्थ्यवर्धक पेय' : isEs ? 'Bebidas' : 'Beverages', path: '/healthy-foods/beverages' };
    if (c.includes('oil') || c.includes('fat') || c.includes('aceite')) return { label: isTa ? 'சமையல் எண்ணெய்கள்' : isHi ? 'खाद्य तेल' : isEs ? 'Aceites y Grasas' : 'Cooking Oils & Fats', path: '/healthy-foods/cooking-oils' };
    if (c.includes('grain') || c.includes('cereal') || c.includes('flour') || c.includes('rice')) return { label: isTa ? 'தானியங்கள்' : isHi ? 'अनाज और धान्य' : isEs ? 'Cereales y Granos' : 'Grains & Cereals', path: '/healthy-foods/grains-cereals' };
    if (c.includes('fish') || c.includes('seafood') || c.includes('pescado')) return { label: isTa ? 'மீன் & கடல் உணவுகள்' : isHi ? 'मछली और समुद्री भोजन' : isEs ? 'Pescados y Mariscos' : 'Fish & Seafood', path: '/healthy-foods/fishes' };
    if (c.includes('meat') || c.includes('poultry') || c.includes('carne')) return { label: isTa ? 'இறைச்சி & கோழி' : isHi ? 'मांस और पोल्ट्री' : isEs ? 'Carnes y Aves' : 'Meat & Poultry', path: '/healthy-foods/meats' };
    if (c.includes('egg') || c.includes('huevo')) return { label: isTa ? 'முட்டை' : isHi ? 'अंडे' : isEs ? 'Huevos' : 'Eggs', path: '/healthy-foods/eggs' };
    if (c.includes('green') || c.includes('spinach') || c.includes('keerai') || c.includes('leaf') || c.includes('hoja')) return { label: isTa ? 'கீரைகள் & பச்சை இலைகள்' : isHi ? 'हरी पत्तेदार सब्ज़ियाँ' : isEs ? 'Hojas Verdes' : 'Spinach & Greens', path: '/healthy-foods/greens' };
    if (c.includes('veg') || c.includes('verdura')) return { label: isTa ? 'காய்கறிகள்' : isHi ? 'सब्ज़ियाँ' : isEs ? 'Verduras' : 'Vegetables', path: '/healthy-foods/vegetables' };
    if (c.includes('groc') || c.includes('despensa')) return { label: isTa ? 'மளிகைப் பொருட்கள்' : isHi ? 'रसोई सामग्री' : isEs ? 'Despensa' : 'Groceries', path: '/healthy-foods/groceries' };
    if (c.includes('nut') || c.includes('fruto seco')) return { label: isTa ? 'உலர் பழங்கள் & கொட்டைகள்' : isHi ? 'सूखे मेवे' : isEs ? 'Frutos Secos' : 'Nuts & Seeds', path: '/healthy-foods/nuts-seeds' };
    return { label: isTa ? 'பழங்கள்' : isHi ? 'फल' : isEs ? 'Frutas' : 'Fruits', path: '/healthy-foods/fruits' };
  };

  const pathname = usePathname() || '';
  const pathParts = pathname.split('/').filter(Boolean);
  const urlCategorySlug =
    (pathParts[0] === 'es' || pathParts[0] === 'hi' || pathParts[0] === 'ta') && pathParts[1] === 'healthy-foods' && pathParts.length >= 4
      ? pathParts[2]
      : pathParts[0] === 'healthy-foods' && pathParts.length >= 3
      ? pathParts[1]
      : undefined;

  const categoryInfo = getCategoryInfo(urlCategorySlug || foodData.category);

  // If the user arrived via a specific category page (e.g. groceries), update category display label
  if (urlCategorySlug) {
    foodData.category = categoryInfo.label;
  }

  const findQuickNutrientValue = (patterns: string[]): string | undefined => {
    for (const item of safeQuickNutrients) {
      const lbl = String((item as any)?.label || '').toLowerCase();
      if (patterns.some((p) => lbl.includes(p)) && (item as any)?.value) {
        return String((item as any).value);
      }
    }
    for (const ring of safeNutritionRings) {
      const lbl = String((ring as any)?.label || '').toLowerCase();
      if (patterns.some((p) => lbl.includes(p)) && (ring as any)?.amount) {
        return String((ring as any).amount);
      }
    }
    return undefined;
  };

  const foodCanonicalPath = `${isTa ? '/ta' : isHi ? '/hi' : isEs ? '/es' : ''}${categoryInfo.path}/${foodData.id || foodKey}`;
  const nutritionLd: Record<string, unknown> = {
    '@type': 'NutritionInformation',
    servingSize: foodData.type || 'Per 100g',
    ...(foodData.calories ? { calories: foodData.calories } : {}),
    ...(findQuickNutrientValue(['protein']) ? { proteinContent: findQuickNutrientValue(['protein']) } : {}),
    ...(findQuickNutrientValue(['fiber', 'fibre']) ? { fiberContent: findQuickNutrientValue(['fiber', 'fibre']) } : {}),
    ...(findQuickNutrientValue(['carb']) ? { carbohydrateContent: findQuickNutrientValue(['carb']) } : {}),
    ...(findQuickNutrientValue(['fat']) ? { fatContent: findQuickNutrientValue(['fat']) } : {}),
    ...(findQuickNutrientValue(['sugar']) ? { sugarContent: findQuickNutrientValue(['sugar']) } : {}),
  };

  return (
    <div className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* SEO JSON-LD Structured Data for Product Detail Page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                url: buildAbsoluteSiteUrl(foodCanonicalPath),
                name: `${foodData.name} Nutrition Facts & Health Benefits`,
                image: buildAbsoluteSiteUrl(foodData.image),
                description: foodData.description,
                mainEntity: nutritionLd,
              },
              buildBreadcrumbJsonLd([
                { name: 'Home', path: '/' },
                { name: 'Healthy Foods', path: '/healthy-foods' },
                { name: categoryInfo.label, path: categoryInfo.path },
                { name: foodData.name, path: foodCanonicalPath },
              ]),
            ],
          }),
        }}
      />

      {/* Sticky Header Navbar */}
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={handleNavClick}
        locale={locale}
      />

      {/* Main Content Layout Container */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb
          homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}
          homeHref={homePath}
          items={[
            { label: isTa ? 'ஆரோக்கிய உணவுகள்' : isHi ? 'पौष्टिक आहार' : isEs ? 'Alimentos Saludables' : 'Healthy Foods', path: foodsPath },
            { label: categoryInfo.label, path: localizePath(categoryInfo.path, locale) },
            { label: foodData.name },
          ]}
        />

        {/* Top Section: 3-Column Sidebar + 9-Column Header & Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Index Menu Sidebar (3 columns on desktop) */}
          <div className="hidden lg:block lg:col-span-3">
            <FoodSidebarNav
              activeSection={activeSidebarSection}
              onSectionClick={handleSectionScroll}
              locale={locale}
            />
          </div>

          {/* Right Top Content Area (9 columns on desktop) */}
          <div className="lg:col-span-9 space-y-6">
            {/* 1. Header Overview Card */}
            <div id="overview" className="scroll-mt-24">
              <FoodHeaderCard
                food={{
                  ...foodData,
                  rating: safeHealthScore.overall,
                  healthScore: safeHealthScore,
                }}
                locale={locale}
              />
            </div>

            {/* 2. Health Risks & Precautions (Shown only for <7.5 items or items with real medical/toxic risks) */}
            {(isLowScoreWarning || hasRealHealthRisk) && safeCautions.length > 0 && (
              <section
                id="cautions"
                aria-label="Health risks and precautions"
                className={`rounded-3xl p-5 sm:p-6 border shadow-sm space-y-4 ${isDangerItem
                    ? 'bg-rose-50/90 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800/80'
                    : isLowScoreWarning
                      ? 'bg-amber-50/85 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800/70'
                      : 'bg-amber-50/40 dark:bg-slate-900/90 border-amber-200/70 dark:border-slate-700/80'
                  }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`p-2 rounded-xl text-white shrink-0 ${isDangerItem
                        ? 'bg-rose-600'
                        : isLowScoreWarning
                          ? 'bg-amber-600'
                          : 'bg-amber-500'
                      }`}
                  >
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <h2
                      className={`text-base sm:text-lg font-extrabold tracking-tight ${isDangerItem
                          ? 'text-rose-900 dark:text-rose-200'
                          : isLowScoreWarning
                            ? 'text-amber-900 dark:text-amber-200'
                            : 'text-slate-900 dark:text-white'
                        }`}
                    >
                      {isDangerItem
                        ? isTa
                          ? 'உடல்நலப் பிரச்சினைகள் & அபாயங்கள் (குறைக்கவும் / தவிர்க்கவும்)'
                          : isHi
                            ? 'स्वास्थ्य समस्याएँ और जोखिम (सीमित करें / बचें)'
                            : isEs
                              ? 'Problemas de Salud y Riesgos (Limitar / Evitar)'
                              : 'Health Problems & Risks (Limit / Avoid)'
                        : isLowScoreWarning
                          ? isTa
                            ? 'கவனத்தில் கொள்ள வேண்டியவை (அளவோடு பயன்படுத்தவும்)'
                            : isHi
                              ? 'ध्यान रखने योग्य बातें (सीमित मात्रा में लें)'
                              : isEs
                                ? 'Aspectos a Vigilar (Consumir con Moderación)'
                                : 'Things to Watch Out For (Use Sparingly)'
                          : isTa
                            ? 'உடல்நலக் குறிப்புகள் & சிறிய முன்னெச்சரிக்கைகள்'
                            : isHi
                              ? 'स्वास्थ्य नोट्स और सामान्य सावधानियाँ'
                              : isEs
                                ? 'Notas de Salud y Precauciones Menores'
                                : 'Health Notes & Minor Precautions'}
                    </h2>
                    <p
                      className={`text-xs font-semibold ${isDangerItem
                          ? 'text-rose-700 dark:text-rose-300'
                          : isLowScoreWarning
                            ? 'text-amber-700 dark:text-amber-300'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                    >
                      {isDangerItem
                        ? isTa
                          ? 'இதை உட்கொள்ளும் முன் நீங்கள் அறிந்திருக்க வேண்டிய முக்கிய எதிர்மறை விளைவுகள் மற்றும் வளர்சிதை மாற்றக் கவலைகள்:'
                          : isHi
                            ? 'सेवन से पहले जानने योग्य प्रमुख नुकसान और मेटाबॉलिक चिंताएँ:'
                            : isEs
                              ? 'Desventajas clave y riesgos metabólicos que conviene conocer antes de consumirlo:'
                              : 'Key downsides and metabolic concerns you should know before consuming:'
                        : isLowScoreWarning
                          ? isTa
                            ? 'அளவான பயன்பாட்டுக் குறிப்புகள் மற்றும் ஊட்டச்சத்து சமநிலைக் கருத்துகள்:'
                            : isHi
                              ? 'संतुलित सेवन नोट्स और पोषण संबंधी सावधानियाँ:'
                              : isEs
                                ? 'Notas de moderación y compensaciones nutricionales:'
                                : 'Moderation notes and nutritional trade-offs:'
                          : isTa
                            ? 'கவனத்தில் கொள்ள வேண்டிய சாத்தியமான ஒவ்வாமைகள், எதிர்வினைகள் அல்லது தயாரிப்பு முன்னெச்சரிக்கைகள்:'
                            : isHi
                              ? 'ध्यान रखने योग्य संभावित संवेदनशीलता, परस्पर क्रिया या तैयारी संबंधी सावधानियाँ:'
                              : isEs
                                ? 'Posibles sensibilidades, interacciones o precauciones de preparación a considerar:'
                                : 'Potential sensitivities, interactions, or preparation precautions to keep in mind:'}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {safeCautions.map((problem, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-2.5 p-3 rounded-2xl border text-xs sm:text-sm font-semibold ${isDangerItem
                          ? 'bg-white/90 dark:bg-slate-900/80 border-rose-200/90 dark:border-rose-900/70 text-rose-950 dark:text-rose-100'
                          : isLowScoreWarning
                            ? 'bg-white/90 dark:bg-slate-900/80 border-amber-200/90 dark:border-amber-900/60 text-amber-950 dark:text-amber-100'
                            : 'bg-white/95 dark:bg-slate-800/70 border-amber-200/60 dark:border-slate-700/70 text-slate-800 dark:text-slate-200'
                        }`}
                    >
                      <AlertTriangle
                        className={`w-4 h-4 shrink-0 mt-0.5 ${isDangerItem
                            ? 'text-rose-600 dark:text-rose-400'
                            : isLowScoreWarning
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-amber-500 dark:text-amber-400'
                          }`}
                      />
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 3. Health Benefits Grid (Hidden automatically when food has no benefits) */}
            <div id="benefits" className="scroll-mt-24">
              <HealthBenefitsGrid benefits={safeBenefits} />
            </div>
          </div>
        </div>

        {/* Full 12-Column Width Sections starting from Nutrition Dashboard */}
        <div className="space-y-6 pt-2">
          {/* 3. 50% / 25% / 25% Nutrition, Best Time & Health Score Row (12 Columns) */}
          <div id="nutrition" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-6 flex">
              <NutritionDashboard
                nutritionRings={safeNutritionRings}
                quickNutrients={safeQuickNutrients}
                foodName={foodData.name}
                category={foodData.category}
                servingSize={foodData.type}
                calories={foodData.calories}
                locale={locale}
                isWarning={
                  isDangerItem ||
                  isLowScoreWarning ||
                  ['danger', 'warning'].includes(
                    String((normalizedDetailRecord as any)?.badgeType || foodData.badgeType || '').toLowerCase()
                  )
                }
              />
            </div>
            <div className="lg:col-span-3 flex">
              <BestTimeSection bestTime={safeBestTime} locale={locale} />
            </div>
            <div className="lg:col-span-3 flex">
              <HealthScoreCard score={safeHealthScore} locale={locale} />
            </div>
          </div>

          {/* 4. Top Health Benefits Ribbon (12 Columns) */}
          <TopHealthBenefitsRibbon locale={locale} />

          {/* 5. How to Eat & Did You Know Section (12 Columns) */}
          <HowToEatSection
            howToEat={safeHowToEat}
            didYouKnow={safeDidYouKnow}
            category={foodData.category}
            foodName={foodData.name}
            foodImage={foodData.image}
            isWarning={isDangerItem}
            locale={locale}
          />

          {/* 6. Compare With & Popular Recipes Dual Grid (12 Columns: 50% / 50%) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <FoodComparisonCard
              target={safeComparison.target}
              competitor={safeComparison.competitor}
              comparedTarget={initialComparedTarget}
              comparedCompetitor={initialComparedCompetitor}
              locale={locale}
            />
            <RecipeSuggestionsSection
              foodName={foodData.name}
              recipes={safeRecipes}
              locale={locale}
              isWarning={
                isDangerItem ||
                isLowScoreWarning ||
                ['danger', 'warning'].includes(
                  String((normalizedDetailRecord as any)?.badgeType || foodData.badgeType || '').toLowerCase()
                )
              }
            />
          </div>

          {/* 7. Similar Foods You May Like Carousel (12 Columns) */}
          <SimilarFoodsCarousel similarFoods={safeSimilarFoods} locale={locale} />

          {/* 8. Frequently Asked Questions Accordions (12 Columns) */}
          <FaqAccordionSection faqs={safeFaqs} locale={locale} />
        </div>
      </main>

      {/* Footer */}
      <Footer locale={locale} />
    </div>
  );
}
