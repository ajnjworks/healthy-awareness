'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import { localizePath, type SupportedLocale } from '@/i18n/config';
import {
  Scale as ScaleIcon,
  Heart,
  Brain,
  Sparkles,
  Dumbbell,
  ChevronDown,
  ChevronRight,
  Download,
  Share2,
  Lightbulb,
  CheckCircle2,
  Utensils,
  ArrowLeftRight,
  Star,
  Crown,
} from 'lucide-react';

import { useTheme } from '@/utils/useTheme';
import {
  buildComparedFood,
  buildComparisonVerdict,
  getAllUniqueFoods,
  isFullComparisonCatalogLoaded,
  loadFullComparisonCatalog,
  POPULAR_COMPARISONS,
  ComparedFoodData,
} from '../../utils/foodComparisonHelper';
import { FoodSelectModal } from '../../components/modals/FoodSelectModal';
import { ShareComparisonModal } from '../../components/modals/ShareComparisonModal';
import {
  ES_CATEGORY_LABELS_BY_SLUG,
  HI_CATEGORY_LABELS_BY_SLUG,
  TA_CATEGORY_LABELS_BY_SLUG,
} from '../../utils/searchSuggestions';
import {
  getCachedLocaleFoodGuides,
  loadLocaleFoodGuides,
  type LocaleFoodGuideEntry,
} from '../../utils/localeFoodGuidesLoader';
import { isNonVegCategorySlug, useVegMode } from '../../utils/vegMode';
import { getCategorySlug } from '../../utils/foodUrl';

const PRESET_LABEL_ES: Record<string, string> = {
  'Almonds vs Walnuts': 'Almendras vs Nueces',
  'Egg vs Chicken Breast': 'Huevo vs Pechuga de Pollo',
  'Salmon vs Tuna': 'Salmón vs Atún',
  'Spinach vs Broccoli': 'Espinaca vs Brócoli',
  'Oats vs Quinoa': 'Avena vs Quinoa',
  'Banana vs Apple': 'Plátano vs Manzana',
  'Greek Yogurt vs Paneer': 'Yogur Griego vs Paneer',
  'Chia Seeds vs Flax Seeds': 'Semillas de Chía vs Linaza',
};

const PRESET_LABEL_HI: Record<string, string> = {
  'Almonds vs Walnuts': 'बादाम बनाम अखरोट',
  'Egg vs Chicken Breast': 'अंडा बनाम चिकन ब्रेस्ट',
  'Salmon vs Tuna': 'सैल्मन बनाम टूना',
  'Spinach vs Broccoli': 'पालक बनाम ब्रोकली',
  'Oats vs Quinoa': 'ओट्स बनाम क्विनोआ',
  'Banana vs Apple': 'केला बनाम सेब',
  'Greek Yogurt vs Paneer': 'ग्रीक योगर्ट बनाम पनीर',
  'Chia Seeds vs Flax Seeds': 'चिया बीज बनाम अलसी बीज',
};

const PRESET_LABEL_TA: Record<string, string> = {
  'Almonds vs Walnuts': 'பாதாம் vs அக்ரூட்',
  'Apple vs Banana': 'ஆப்பிள் vs வாழைப்பழம்',
  'Spinach vs Broccoli': 'பசலைக்கீரை vs புரோக்கோலி',
  'Salmon vs Chicken Breast': 'சால்மன் vs சிக்கன் மார்பு',
  'Pecans vs Almonds': 'பெக்கான் vs பாதாம்',
  'Oats vs Quinoa': 'ஓட்ஸ் vs கினோவா',
  'Blueberry vs Strawberry': 'புளூபெர்ரி vs ஸ்ட்ராபெர்ரி',
  'Chia Seeds vs Flax Seeds': 'சியா விதை vs ஆளி விதை',
};

interface CompareFoodsContentProps {
  locale?: SupportedLocale;
}

function CompareFoodsContent({ locale = 'en' }: CompareFoodsContentProps) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const router = useRouter();
  const searchParams = useSearchParams();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [vegOnly] = useVegMode();

  const initialFoodA = searchParams?.get('foodA') || 'almonds';
  const initialFoodB = searchParams?.get('foodB') || 'walnuts';

  const [foodAId, setFoodAId] = useState(initialFoodA);
  const [foodBId, setFoodBId] = useState(initialFoodB);

  const [portionA, setPortionA] = useState<'100g' | 'serving'>('100g');
  const [portionB, setPortionB] = useState<'100g' | 'serving'>('100g');

  const [modalTarget, setModalTarget] = useState<'A' | 'B' | null>(null);
  const [shareModalMode, setShareModalMode] = useState<'share' | 'status' | null>(null);
  const [activeNav, setActiveNav] = useState('Compare');
  const [catalogLoaded, setCatalogLoaded] = useState(() => isFullComparisonCatalogLoaded());
  const [localeGuides, setLocaleGuides] = useState<Record<string, LocaleFoodGuideEntry>>(
    () => getCachedLocaleFoodGuides(locale) || {}
  );

  useEffect(() => {
    if (catalogLoaded) return;
    let cancelled = false;
    loadFullComparisonCatalog().then(() => {
      if (!cancelled) setCatalogLoaded(isFullComparisonCatalogLoaded());
    });
    return () => {
      cancelled = true;
    };
  }, [catalogLoaded]);

  useEffect(() => {
    if (locale === 'en') {
      setLocaleGuides({});
      return;
    }
    const cached = getCachedLocaleFoodGuides(locale);
    if (cached) {
      setLocaleGuides(cached);
      return;
    }
    let cancelled = false;
    loadLocaleFoodGuides(locale).then((data) => {
      if (!cancelled) setLocaleGuides(data);
    });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const homePath = localizePath('/', locale);
  const foodsPath = localizePath('/healthy-foods', locale);
  const comparePath = localizePath('/compare-foods', locale);

  const allFoods = useMemo(() => {
    const base = getAllUniqueFoods().filter((f) =>
      vegOnly ? !isNonVegCategorySlug(getCategorySlug(f.category)) : true
    );
    if (!isEs && !isHi && !isTa) return base;
    return base
      .map((f) => {
        const g = localeGuides[f.id];
        if (!g) return f;
        const localizedCat = g.categorySlug
          ? isTa
            ? TA_CATEGORY_LABELS_BY_SLUG[g.categorySlug]
            : isHi
              ? HI_CATEGORY_LABELS_BY_SLUG[g.categorySlug]
              : ES_CATEGORY_LABELS_BY_SLUG[g.categorySlug]
          : undefined;
        return {
          ...f,
          enName: f.name,
          enCategory: f.category,
          name: g.name || f.name,
          category: localizedCat || g.type || f.category,
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name, locale));
  }, [isEs, isHi, isTa, locale, localeGuides, vegOnly, catalogLoaded]);

  useEffect(() => {
    const qA = searchParams?.get('foodA');
    const qB = searchParams?.get('foodB');
    if (qA && qA !== foodAId) setFoodAId(qA);
    if (qB && qB !== foodBId) setFoodBId(qB);
  }, [searchParams, foodAId, foodBId]);

  const updateComparison = (newA: string, newB: string) => {
    setFoodAId(newA);
    setFoodBId(newB);
    const params = new URLSearchParams();
    params.set('foodA', newA);
    params.set('foodB', newB);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `?${params.toString()}`);
    }
  };

  const localizeComparedFood = (food: ComparedFoodData): ComparedFoodData => {
    if (!isEs && !isHi && !isTa) return food;
    const g = localeGuides[food.id];
    const isNutOrSeed = g?.categorySlug === 'nuts-seeds' || g?.categorySlug === 'seeds';
    const localizedCat = g?.categorySlug
      ? isTa
        ? TA_CATEGORY_LABELS_BY_SLUG[g.categorySlug]
        : isHi
          ? HI_CATEGORY_LABELS_BY_SLUG[g.categorySlug]
          : ES_CATEGORY_LABELS_BY_SLUG[g.categorySlug]
      : undefined;
    return {
      ...food,
      name: g?.name || food.name,
      category: localizedCat || g?.type || food.category,
      description: g?.description || food.description,
      servingSizes: isTa
        ? isNutOrSeed
          ? ['30 கி (சுமார் 1 அவுன்ஸ் / ஒரு கைப்பிடி)', '100 கி (தரநிலை அளவு)']
          : ['100 கி (தரநிலை அளவு)', '1 பரிமாறல் (சாதாரண அளவு)']
        : isHi
          ? isNutOrSeed
            ? ['30 ग्राम (लगभग 1 औंस / मुट्ठी भर)', '100 ग्राम (मानक संदर्भ)']
            : ['100 ग्राम (मानक संदर्भ)', '1 सर्विंग (मानक मात्रा)']
          : isNutOrSeed
            ? ['30 g (aprox. 1 oz / puñado)', '100 g (Referencia estándar)']
            : ['100 g (Referencia estándar)', '1 porción (Porción habitual)'],
      benefits:
        Array.isArray(g?.benefits) && g.benefits.length > 0
          ? g.benefits.slice(0, 3).map((b, idx) => ({
              title:
                b.title ||
                (isTa ? 'சிறந்த ஆரோக்கியம்' : isHi ? 'संपूर्ण स्वास्थ्य' : 'Vitalidad Óptima'),
              desc:
                b.desc ||
                (isTa
                  ? 'தினசரி உடல் நலத்திற்கான உயிர்ச்சத்துகள் நிறைந்தது.'
                  : isHi
                    ? 'दैनिक स्वास्थ्य के लिए बायोएक्टिव पोषक तत्वों से भरपूर।'
                    : 'Rico en fitonutrientes bioactivos para la salud diaria.'),
              icon: food.benefits[idx]?.icon || (idx === 0 ? 'Heart' : idx === 1 ? 'Brain' : 'Sun'),
            }))
          : food.benefits,
      bestTime:
        g?.bestTime && typeof g.bestTime === 'object' && Object.keys(g.bestTime).length > 0
          ? g.bestTime
          : isTa
            ? {
                morning: 'காலை உணவு அல்லது ஸ்மூத்தியில் சேர்த்துச் சாப்பிடுவது சீரான ஆற்றலைத் தரும்.',
                afternoon: 'மதியச் சமச்சீர் உணவோடு சேர்த்துண்பது எளிய செரிமானத்திற்கு உதவும்.',
              }
            : isHi
              ? {
                  morning: 'सुबह के नाश्ते या स्मूदी में शामिल करने से दिन भर संतुलित ऊर्जा मिलती है।',
                  afternoon: 'संतुलित दोपहर के भोजन के साथ लेने पर पाचन सुगम रहता है।',
                }
              : {
                  morning: 'Consumir en desayunos o batidos matutinos para energía estable y limpia.',
                  afternoon: 'Combinar con comidas equilibradas del mediodía para una digestión ligera.',
                },
    };
  };

  const foodA: ComparedFoodData = useMemo(
    () => localizeComparedFood(buildComparedFood(foodAId, portionA)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [foodAId, portionA, isEs, isHi, isTa, localeGuides, catalogLoaded]
  );
  const foodB: ComparedFoodData = useMemo(
    () => localizeComparedFood(buildComparedFood(foodBId, portionB)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [foodBId, portionB, isEs, isHi, isTa, localeGuides, catalogLoaded]
  );

  const handleSwap = () => {
    updateComparison(foodBId, foodAId);
  };

  const handleShare = () => {
    setShareModalMode('share');
  };

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') router.push(homePath);
    else if (navItem === 'Foods') router.push(foodsPath);
    else if (navItem === 'Compare') router.push(comparePath);
    else router.push(homePath);
  };

  const comparisonMetrics = [
    {
      name: isTa ? 'கலோரி' : isHi ? 'कैलोरी' : isEs ? 'Calorías' : 'Calories',
      unit: 'kcal',
      valA: foodA.metrics.calories.formatted,
      rawA: foodA.metrics.calories.raw,
      valB: foodB.metrics.calories.formatted,
      rawB: foodB.metrics.calories.raw,
      advantage: foodA.metrics.calories.raw < foodB.metrics.calories.raw ? 'A' : 'B',
      advantageNote: isTa ? 'குறைந்த கலோரி அடர்த்தி' : isHi ? 'कम कैलोरी घनत्व' : isEs ? 'Menor Densidad Calórica' : 'Lower Calorie Density',
    },
    {
      name: isTa ? 'புரதம்' : isHi ? 'प्रोटीन' : isEs ? 'Proteína' : 'Protein',
      unit: 'g',
      valA: foodA.metrics.protein.formatted,
      rawA: foodA.metrics.protein.raw,
      valB: foodB.metrics.protein.formatted,
      rawB: foodB.metrics.protein.raw,
      advantage: foodA.metrics.protein.raw > foodB.metrics.protein.raw ? 'A' : 'B',
      advantageNote: isTa ? 'அதிக புரதம்' : isHi ? 'अधिक प्रोटीन' : isEs ? 'Mayor Proteína' : 'Higher Protein',
    },
    {
      name: isTa ? 'உணவு நார்ச்சத்து' : isHi ? 'आहार फाइबर' : isEs ? 'Fibra Dietética' : 'Dietary Fiber',
      unit: 'g',
      valA: foodA.metrics.fiber.formatted,
      rawA: foodA.metrics.fiber.raw,
      valB: foodB.metrics.fiber.formatted,
      rawB: foodB.metrics.fiber.raw,
      advantage: foodA.metrics.fiber.raw > foodB.metrics.fiber.raw ? 'A' : 'B',
      advantageNote: isTa ? 'அதிக நார்ச்சத்து' : isHi ? 'अधिक फाइबर' : isEs ? 'Mayor Fibra' : 'Higher Fiber',
    },
    {
      name: isTa ? 'மொத்த மாவுச்சத்து' : isHi ? 'कुल कार्बोहाइड्रेट' : isEs ? 'Carbohidratos Totales' : 'Total Carbohydrates',
      unit: 'g',
      valA: foodA.metrics.carbs.formatted,
      rawA: foodA.metrics.carbs.raw,
      valB: foodB.metrics.carbs.formatted,
      rawB: foodB.metrics.carbs.raw,
      advantage: foodA.metrics.carbs.raw < foodB.metrics.carbs.raw ? 'A' : 'B',
      advantageNote: isTa ? 'குறைந்த மாவுச்சத்து' : isHi ? 'कम कार्बोहाइड्रेट' : isEs ? 'Menos Carbohidratos' : 'Lower Carbs',
    },
    {
      name: isTa ? 'நிகர மாவுச்சத்து' : isHi ? 'नेट कार्ब्स' : isEs ? 'Carbohidratos Netos' : 'Net Carbs',
      unit: 'g',
      valA: foodA.metrics.netCarbs.formatted,
      rawA: foodA.metrics.netCarbs.raw,
      valB: foodB.metrics.netCarbs.formatted,
      rawB: foodB.metrics.netCarbs.raw,
      advantage: foodA.metrics.netCarbs.raw < foodB.metrics.netCarbs.raw ? 'A' : 'B',
      advantageNote: isTa ? 'குறைந்த நிகர மாவுச்சத்து' : isHi ? 'कम नेट कार्ब्स' : isEs ? 'Menos Carbos Netos' : 'Lower Net Carbs',
    },
    {
      name: isTa ? 'ஆரோக்கிய கொழுப்பு' : isHi ? 'स्वस्थ वसा' : isEs ? 'Grasas Saludables' : 'Healthy Fats',
      unit: 'g',
      valA: foodA.metrics.fat.formatted,
      rawA: foodA.metrics.fat.raw,
      valB: foodB.metrics.fat.formatted,
      rawB: foodB.metrics.fat.raw,
      advantage: foodA.metrics.fat.raw > foodB.metrics.fat.raw ? 'A' : 'B',
      advantageNote: isTa ? 'அதிக ஆரோக்கிய கொழுப்பு' : isHi ? 'अधिक स्वस्थ वसा' : isEs ? 'Más Lípidos' : 'Higher Lipids',
    },
    {
      name: isTa ? 'பொட்டாசியம்' : isHi ? 'पोटैशियम' : isEs ? 'Potasio' : 'Potassium',
      unit: 'mg',
      valA: foodA.metrics.potassium.formatted,
      rawA: foodA.metrics.potassium.raw,
      valB: foodB.metrics.potassium.formatted,
      rawB: foodB.metrics.potassium.raw,
      advantage: foodA.metrics.potassium.raw > foodB.metrics.potassium.raw ? 'A' : 'B',
      advantageNote: isTa ? 'அதிக பொட்டாசியம்' : isHi ? 'अधिक पोटैशियम' : isEs ? 'Mayor Potasio' : 'Higher Potassium',
    },
    {
      name: isTa ? 'கால்சியம்' : isHi ? 'कैल्शियम' : isEs ? 'Calcio' : 'Calcium',
      unit: 'mg',
      valA: foodA.metrics.calcium.formatted,
      rawA: foodA.metrics.calcium.raw,
      valB: foodB.metrics.calcium.formatted,
      rawB: foodB.metrics.calcium.raw,
      advantage: foodA.metrics.calcium.raw > foodB.metrics.calcium.raw ? 'A' : 'B',
      advantageNote: isTa ? 'அதிக கால்சியம்' : isHi ? 'अधिक कैल्शियम' : isEs ? 'Mayor Calcio' : 'Higher Calcium',
    },
    {
      name: isTa ? 'இரும்புச்சத்து' : isHi ? 'आयरन' : isEs ? 'Hierro' : 'Iron',
      unit: 'mg',
      valA: foodA.metrics.iron.formatted,
      rawA: foodA.metrics.iron.raw,
      valB: foodB.metrics.iron.formatted,
      rawB: foodB.metrics.iron.raw,
      advantage: foodA.metrics.iron.raw > foodB.metrics.iron.raw ? 'A' : 'B',
      advantageNote: isTa ? 'அதிக இரும்புச்சத்து' : isHi ? 'अधिक आयरन' : isEs ? 'Mayor Hierro' : 'Higher Iron',
    },
    {
      name: isTa ? 'ஆரோக்கிய மதிப்பெண்' : isHi ? 'स्वास्थ्य स्कोर' : isEs ? 'Puntuación de Salud' : 'Health Score',
      unit: '',
      valA: `${foodA.score}`,
      rawA: foodA.score,
      valB: `${foodB.score}`,
      rawB: foodB.score,
      advantage: foodA.score >= foodB.score ? 'A' : 'B',
      advantageNote: isTa ? 'உயர் மதிப்பெண்' : isHi ? 'उच्च स्कोर' : isEs ? 'Mayor Puntuación' : 'Higher Score',
    },
  ];

  const whichIsBetter = [
    {
      category: isTa ? 'தசை வளர்ச்சி (அதிக புரதம்)' : isHi ? 'मांसपेशी निर्माण (उच्च प्रोटीन)' : isEs ? 'Masa Muscular (Alta Proteína)' : 'Muscle Growth (High Protein)',
      icon: Dumbbell,
      iconColor: 'text-emerald-500',
      winner: foodA.metrics.protein.raw >= foodB.metrics.protein.raw ? foodA.name : foodB.name,
      reason: isTa
        ? `${Math.max(foodA.metrics.protein.raw, foodB.metrics.protein.raw)} கி புரதம் vs ${Math.min(foodA.metrics.protein.raw, foodB.metrics.protein.raw)} கி`
        : isHi
        ? `${Math.max(foodA.metrics.protein.raw, foodB.metrics.protein.raw)} ग्रा. प्रोटीन बनाम ${Math.min(foodA.metrics.protein.raw, foodB.metrics.protein.raw)} ग्रा.`
        : isEs
          ? `${Math.max(foodA.metrics.protein.raw, foodB.metrics.protein.raw)} g de proteína frente a ${Math.min(foodA.metrics.protein.raw, foodB.metrics.protein.raw)} g`
          : `${Math.max(foodA.metrics.protein.raw, foodB.metrics.protein.raw)}g protein vs ${Math.min(foodA.metrics.protein.raw, foodB.metrics.protein.raw)}g`,
    },
    {
      category: isTa ? 'கலோரி கட்டுப்பாடு & எடை சமநிலை' : isHi ? 'कैलोरी नियंत्रण व वज़न संतुलन' : isEs ? 'Control Calórico y Peso' : 'Calorie Control & Weight Loss',
      icon: ScaleIcon,
      iconColor: 'text-sky-500',
      winner: foodA.metrics.calories.raw <= foodB.metrics.calories.raw ? foodA.name : foodB.name,
      reason: isTa
        ? `${Math.min(foodA.metrics.calories.raw, foodB.metrics.calories.raw)} kcal vs ${Math.max(foodA.metrics.calories.raw, foodB.metrics.calories.raw)} kcal`
        : isHi
        ? `${Math.min(foodA.metrics.calories.raw, foodB.metrics.calories.raw)} kcal बनाम ${Math.max(foodA.metrics.calories.raw, foodB.metrics.calories.raw)} kcal`
        : isEs
          ? `${Math.min(foodA.metrics.calories.raw, foodB.metrics.calories.raw)} kcal frente a ${Math.max(foodA.metrics.calories.raw, foodB.metrics.calories.raw)} kcal`
          : `${Math.min(foodA.metrics.calories.raw, foodB.metrics.calories.raw)} kcal vs ${Math.max(foodA.metrics.calories.raw, foodB.metrics.calories.raw)} kcal`,
    },
    {
      category: isTa ? 'செரிமானம் & குடல் நலம் (நார்ச்சத்து)' : isHi ? 'पाचन और आंत स्वास्थ्य (फाइबर)' : isEs ? 'Salud Intestinal (Fibra)' : 'Gut Health & Digestion (Fiber)',
      icon: Sparkles,
      iconColor: 'text-amber-500',
      winner: foodA.metrics.fiber.raw >= foodB.metrics.fiber.raw ? foodA.name : foodB.name,
      reason: isTa
        ? `${Math.max(foodA.metrics.fiber.raw, foodB.metrics.fiber.raw)} கி உணவு நார்ச்சத்து`
        : isHi
        ? `${Math.max(foodA.metrics.fiber.raw, foodB.metrics.fiber.raw)} ग्रा. आहार फाइबर`
        : isEs
          ? `${Math.max(foodA.metrics.fiber.raw, foodB.metrics.fiber.raw)} g de fibra dietética`
          : `${Math.max(foodA.metrics.fiber.raw, foodB.metrics.fiber.raw)}g dietary fiber`,
    },
    {
      category: isTa ? 'எலக்ட்ரோலைட் & இரத்த அழுத்தம்' : isHi ? 'इलेक्ट्रोलाइट्स व रक्तचाप' : isEs ? 'Electrolitos y Presión' : 'Electrolytes & Blood Pressure',
      icon: Heart,
      iconColor: 'text-rose-500',
      winner: foodA.metrics.potassium.raw >= foodB.metrics.potassium.raw ? foodA.name : foodB.name,
      reason: isTa
        ? `${Math.max(foodA.metrics.potassium.raw, foodB.metrics.potassium.raw)} மி.கி பொட்டாசியம்`
        : isHi
        ? `${Math.max(foodA.metrics.potassium.raw, foodB.metrics.potassium.raw)} मिग्रा. पोटैशियम`
        : isEs
          ? `${Math.max(foodA.metrics.potassium.raw, foodB.metrics.potassium.raw)} mg de potasio`
          : `${Math.max(foodA.metrics.potassium.raw, foodB.metrics.potassium.raw)}mg potassium`,
    },
    {
      category: isTa ? 'ஒட்டுமொத்த ஊட்டச்சத்து மதிப்பீடு' : isHi ? 'समग्र पोषण रेटिंग' : isEs ? 'Calificación Nutricional Global' : 'Overall Nutritional Rating',
      icon: Star,
      iconColor: 'text-yellow-500 fill-yellow-500',
      winner: foodA.score >= foodB.score ? foodA.name : foodB.name,
      reason: isTa
        ? `மொத்த மதிப்பெண் ${Math.max(foodA.score, foodB.score)} / 10`
        : isHi
        ? `कुल स्कोर ${Math.max(foodA.score, foodB.score)} / 10`
        : isEs
          ? `Puntuación general de ${Math.max(foodA.score, foodB.score)} / 10`
          : `Grade score of ${Math.max(foodA.score, foodB.score)} / 10`,
    },
  ];

  const recommendationSynthesis = useMemo(
    () => buildComparisonVerdict(foodA, foodB, locale),
    [foodA, foodB, locale]
  );

  const relatedFoods = useMemo(() => {
    return allFoods
      .filter((f) => f.id !== foodA.id && f.id !== foodB.id)
      .slice(0, 6);
  }, [allFoods, foodA.id, foodB.id]);

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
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
          items={[{ label: isTa ? 'உணவுகளை ஒப்பிடுக' : isHi ? 'आहार तुलना' : isEs ? 'Comparar Alimentos' : 'Compare Foods' }]}
        />

        {/* 1. HERO HEADER SECTION */}
        <HeroBanner
          title={isTa ? 'உணவுகளை ஒப்பிடுக' : isHi ? 'आहार तुलना' : isEs ? 'Comparar Alimentos' : 'Compare Foods'}
          subtitle={
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-xl flex items-center gap-1.5">
              <span>
                {isTa
                  ? 'கலோரி, ஊட்டச்சத்துக்கள், ஆரோக்கிய நன்மைகள் மற்றும் மதிப்பெண்களை நேருக்கு நேர் ஒப்பிடுக'
                  : isHi
                  ? 'कैलोरी, पोषक तत्व, स्वास्थ्य लाभ और रेटिंग की सीधी तुलना'
                  : isEs
                    ? 'Comparación dinámica lado a lado de calorías, nutrientes, beneficios y puntuación de salud'
                    : 'Dynamic side-by-side comparison of nutrition, benefits, and metrics'}
              </span>
              <span className="text-emerald-600">🌿</span>
            </p>
          }
          extraContent={<div className="w-12 h-1 bg-emerald-600 rounded-full mt-1" />}
          heroImage="/images/banners/compare-foods.webp"
          heroAlt={
            isTa
              ? 'இரு இயற்கை உணவுகளின் ஊட்டச்சத்து ஒப்பீட்டைக் காட்டும் தராசு'
              : isHi
              ? 'दो प्राकृतिक खाद्य पदार्थों की पोषण तुलना दर्शाता तराजू'
              : isEs
                ? 'Balanza comparando dos alimentos naturales lado a lado'
                : 'Compare Foods Weighing Scale With Two Whole Food Bowls'
          }
        />

        {/* POPULAR COMPARISON CHIPS PRESETS */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400">
            <span>{isTa ? 'பிரபலமான ஒப்பீடுகள்:' : isHi ? 'लोकप्रिय तुलनाएँ:' : isEs ? 'Comparaciones Populares:' : 'Popular Comparisons:'}</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {POPULAR_COMPARISONS.filter(
              (preset) => !vegOnly || !/(salmon|chicken|egg|meat|fish)/i.test(`${preset.foodA} ${preset.foodB}`)
            ).map((preset) => {
              const isActive =
                (foodAId === preset.foodA && foodBId === preset.foodB) ||
                (foodAId === preset.foodB && foodBId === preset.foodA);
              const presetLabel = isTa
                ? PRESET_LABEL_TA[preset.label] || preset.label
                : isHi
                  ? PRESET_LABEL_HI[preset.label] || preset.label
                  : isEs
                    ? PRESET_LABEL_ES[preset.label] || preset.label
                    : preset.label;
              return (
                <button
                  key={preset.label}
                  onClick={() => updateComparison(preset.foodA, preset.foodB)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-600'
                  }`}
                >
                  <span>{preset.emoji}</span>
                  <span>{presetLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. HEAD-TO-HEAD FOOD COMPARISON SELECTOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Head-to-Head Cards (8 Cols) */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-3 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-sm relative">
            <div className="relative grid grid-cols-2 gap-2.5 sm:gap-6 pb-4 sm:pb-6 border-b border-slate-100 dark:border-slate-800/80">
              {/* VS Badge & Swap Button */}
              <div className="absolute left-1/2 top-12 sm:top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center gap-1 sm:gap-2 z-20">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white dark:bg-slate-800 border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 shadow-md flex items-center justify-center text-[10px] sm:text-sm font-black select-none">
                  VS
                </div>
                <button
                  onClick={handleSwap}
                  title={isTa ? 'உணவு A மற்றும் உணவு B-ஐ இடமாற்று' : isHi ? 'खाद्य A और खाद्य B की अदला-बदली करें' : isEs ? 'Intercambiar Alimento A y Alimento B' : 'Swap Food A and Food B'}
                  className="flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/95 dark:bg-slate-800/95 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 hover:text-emerald-600 text-[10px] sm:text-[11px] font-bold border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer shadow-2xs whitespace-nowrap"
                >
                  <ArrowLeftRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600 shrink-0" />
                  <span>{isTa ? 'மாற்று' : isHi ? 'बदलें' : isEs ? 'Intercambiar' : 'Swap'}</span>
                </button>
              </div>

              {/* Food A Card */}
              <div className="space-y-2.5 sm:space-y-4 flex flex-col items-center text-center p-3 sm:p-5 rounded-2xl bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 relative group min-w-0">
                <div className="w-20 h-20 sm:w-36 sm:h-36 relative flex items-center justify-center shrink-0">
                  <img
                    src={foodA.image}
                    alt={foodA.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/almonds-bowl.webp';
                    }}
                    className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300 drop-shadow-sm"
                  />
                </div>

                <div className="space-y-1 sm:space-y-1.5 w-full min-w-0 flex-1 flex flex-col items-center text-center">
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {isTa ? 'உணவு A' : isHi ? 'आहार A' : isEs ? 'Alimento A' : 'Food A'}
                  </span>
                  <h2 className="text-sm sm:text-xl font-extrabold text-slate-900 dark:text-white leading-tight break-words line-clamp-2 w-full">
                    {foodA.name}
                  </h2>
                  <div className="flex items-center justify-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-bold text-slate-600 dark:text-slate-300 max-w-full">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 inline-block shrink-0" />
                    <span className="truncate">{foodA.category}</span>
                  </div>

                  <div className="pt-0.5 sm:pt-1 flex flex-wrap items-center justify-center gap-1 sm:gap-2">
                    <div className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[11px] sm:text-xs font-black flex items-center gap-1">
                      <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-emerald-500 text-emerald-500" />
                      <span>{foodA.score}</span>
                    </div>
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-500">
                      {isTa ? 'ஆரோக்கிய மதிப்பெண்' : isHi ? 'स्वास्थ्य स्कोर' : isEs ? 'Salud' : 'Health Score'}
                    </span>
                  </div>

                  <div className="pt-2 w-full mt-auto flex justify-center">
                    <button
                      onClick={() => setModalTarget('A')}
                      className="w-full max-w-[200px] py-1.5 sm:py-2 px-2 sm:px-3 rounded-xl bg-white dark:bg-slate-800 border border-emerald-300 dark:border-emerald-700/80 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-[11px] sm:text-xs font-bold transition-all shadow-2xs flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer leading-tight"
                    >
                      <span className="truncate">{isTa ? 'உணவு A-ஐ மாற்று' : isHi ? 'आहार A बदलें' : isEs ? 'Cambiar Alimento A' : 'Change Food A'}</span>
                      <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Food B Card */}
              <div className="space-y-2.5 sm:space-y-4 flex flex-col items-center text-center p-3 sm:p-5 rounded-2xl bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 relative group min-w-0">
                <div className="w-20 h-20 sm:w-36 sm:h-36 relative flex items-center justify-center shrink-0">
                  <img
                    src={foodB.image}
                    alt={foodB.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/walnuts-bowl.webp';
                    }}
                    className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300 drop-shadow-sm"
                  />
                </div>

                <div className="space-y-1 sm:space-y-1.5 w-full min-w-0 flex-1 flex flex-col items-center text-center">
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    {isTa ? 'உணவு B' : isHi ? 'आहार B' : isEs ? 'Alimento B' : 'Food B'}
                  </span>
                  <h2 className="text-sm sm:text-xl font-extrabold text-slate-900 dark:text-white leading-tight break-words line-clamp-2 w-full">
                    {foodB.name}
                  </h2>
                  <div className="flex items-center justify-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-bold text-slate-600 dark:text-slate-300 max-w-full">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-sky-500 inline-block shrink-0" />
                    <span className="truncate">{foodB.category}</span>
                  </div>

                  <div className="pt-0.5 sm:pt-1 flex flex-wrap items-center justify-center gap-1 sm:gap-2">
                    <div className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-sky-50 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-300 text-[11px] sm:text-xs font-black flex items-center gap-1">
                      <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-sky-500 text-sky-500" />
                      <span>{foodB.score}</span>
                    </div>
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-500">
                      {isTa ? 'ஆரோக்கிய மதிப்பெண்' : isHi ? 'स्वास्थ्य स्कोर' : isEs ? 'Salud' : 'Health Score'}
                    </span>
                  </div>

                  <div className="pt-2 w-full mt-auto flex justify-center">
                    <button
                      onClick={() => setModalTarget('B')}
                      className="w-full max-w-[200px] py-1.5 sm:py-2 px-2 sm:px-3 rounded-xl bg-white dark:bg-slate-800 border border-sky-300 dark:border-sky-700/80 text-sky-700 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/50 text-[11px] sm:text-xs font-bold transition-all shadow-2xs flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer leading-tight"
                    >
                      <span className="truncate">{isTa ? 'உணவு B-ஐ மாற்று' : isHi ? 'आहार B बदलें' : isEs ? 'Cambiar Alimento B' : 'Change Food B'}</span>
                      <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Serving Size Selector Row */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-6 pt-3 sm:pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 min-w-0">
                <label className="text-[11px] sm:text-xs font-bold text-slate-500 truncate min-w-0">
                  {isTa ? `அளவு (${foodA.name}):` : isHi ? `मात्रा (${foodA.name}):` : isEs ? `Porción (${foodA.name}):` : `${foodA.name} Portion:`}
                </label>
                <div className="relative flex-1 min-w-0">
                  <select
                    aria-label={isTa ? `${foodA.name} பரிமாறல் அளவு` : isHi ? `${foodA.name} की मात्रा का आकार` : isEs ? `Tamaño de porción de ${foodA.name}` : `${foodA.name} portion size`}
                    value={portionA}
                    onChange={(e) => setPortionA(e.target.value as '100g' | 'serving')}
                    className="w-full appearance-none bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-200 py-1.5 sm:py-2 pl-2.5 sm:pl-3 pr-7 sm:pr-8 rounded-xl shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
                  >
                    <option value="100g">{isTa ? '100 கி (தரநிலை அளவு)' : isHi ? '100 ग्राम (मानक संदर्भ)' : isEs ? '100 g (Referencia Estándar)' : '100g (Standard Reference)'}</option>
                    <option value="serving">{isTa ? 'தரநிலைப் பரிமாறல் அளவு' : isHi ? 'मानक परोसने की मात्रा' : isEs ? 'Porción Estándar' : 'Standard Serving'}</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 sm:right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 min-w-0">
                <label className="text-[11px] sm:text-xs font-bold text-slate-500 truncate min-w-0">
                  {isTa ? `அளவு (${foodB.name}):` : isHi ? `मात्रा (${foodB.name}):` : isEs ? `Porción (${foodB.name}):` : `${foodB.name} Portion:`}
                </label>
                <div className="relative flex-1 min-w-0">
                  <select
                    aria-label={isTa ? `${foodB.name} பரிமாறல் அளவு` : isHi ? `${foodB.name} की मात्रा का आकार` : isEs ? `Tamaño de porción de ${foodB.name}` : `${foodB.name} portion size`}
                    value={portionB}
                    onChange={(e) => setPortionB(e.target.value as '100g' | 'serving')}
                    className="w-full appearance-none bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-200 py-1.5 sm:py-2 pl-2.5 sm:pl-3 pr-7 sm:pr-8 rounded-xl shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
                  >
                    <option value="100g">{isTa ? '100 கி (தரநிலை அளவு)' : isHi ? '100 ग्राम (मानक संदर्भ)' : isEs ? '100 g (Referencia Estándar)' : '100g (Standard Reference)'}</option>
                    <option value="serving">{isTa ? 'தரநிலைப் பரிமாறல் அளவு' : isHi ? 'मानक परोसने की मात्रा' : isEs ? 'Porción Estándar' : 'Standard Serving'}</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 sm:right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick View & Share Sidebar */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {isTa ? 'விரைவு ஒப்பீட்டு வழிகாட்டி' : isHi ? 'त्वरित तुलना नेविगेशन' : isEs ? 'Navegación Rápida' : 'Comparison Navigation'}
            </h3>

            <div className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <a
                href="#nutritional-comparison"
                className="flex items-center gap-2 hover:text-emerald-600 transition-colors py-1"
              >
                <span>📈</span>
                <span>{isTa ? 'நேருக்கு நேர் ஊட்டச்சத்து ஒப்பீடு' : isHi ? 'पोषण आमने-सामने' : isEs ? 'Nutrición Lado a Lado' : 'Nutritional Side-by-Side'}</span>
              </a>
              <a
                href="#health-benefits"
                className="flex items-center gap-2 hover:text-emerald-600 transition-colors py-1"
              >
                <span>🩺</span>
                <span>{isTa ? 'ஆரோக்கிய நன்மைகள்' : isHi ? 'स्वास्थ्य लाभ' : isEs ? 'Beneficios para la Salud' : 'Health Benefits'}</span>
              </a>
              <a
                href="#which-is-better"
                className="flex items-center gap-2 hover:text-emerald-600 transition-colors py-1"
              >
                <span>🏆</span>
                <span>{isTa ? 'எதற்கு எது சிறந்தது?' : isHi ? 'किसके लिए कौन बेहतर?' : isEs ? '¿Cuál Es Mejor Para?' : 'Which is Better For?'}</span>
              </a>
              <a
                href="#recommendation"
                className="flex items-center gap-2 hover:text-emerald-600 transition-colors py-1"
              >
                <span>⏰</span>
                <span>{isTa ? 'சிறந்த நேரம் & தீர்ப்பு' : isHi ? 'सही समय और निष्कर्ष' : isEs ? 'Mejor Hora y Veredicto' : 'Best Time & Verdict'}</span>
              </a>
              <a
                href="#similar-foods"
                className="flex items-center gap-2 hover:text-emerald-600 transition-colors py-1"
              >
                <span>🌱</span>
                <span>{isTa ? 'தொடர்புடைய பிற உணவுகள்' : isHi ? 'अन्य संबंधित आहार' : isEs ? 'Otros Alimentos Relacionados' : 'Related Healthy Foods'}</span>
              </a>
            </div>

            <div className="pt-2 space-y-2">
              <div className="relative group/status">
                <button
                  type="button"
                  onClick={() => setShareModalMode('status')}
                  aria-label={
                    isTa
                      ? `${foodA.name} மற்றும் ${foodB.name} ஒப்பீட்டு ஸ்டேட்டஸ் கார்டைப் பதிவிறக்கு`
                      : isHi
                      ? `${foodA.name} बनाम ${foodB.name} के लिए तुलना स्टेटस कार्ड डाउनलोड करें`
                      : isEs
                        ? `Descargar Tarjeta de Comparación para ${foodA.name} vs ${foodB.name}`
                        : `Download WhatsApp, Instagram & Facebook Compare Status Card for ${foodA.name} vs ${foodB.name}`
                  }
                  className="status-card-glow w-full py-2.5 rounded-xl border-2 border-emerald-400/80 dark:border-emerald-500/80 bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-200 text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isTa ? 'ஒப்பீட்டு ஸ்டேட்டஸ் கார்டு' : isHi ? 'तुलना स्टेटस कार्ड' : isEs ? 'Tarjeta de Comparación' : 'Compare Status Card'}</span>
                </button>

                <div
                  role="tooltip"
                  className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold whitespace-nowrap shadow-lg border border-slate-700/70 opacity-0 translate-y-1 group-hover/status:opacity-100 group-hover/status:translate-y-0 group-focus-within/status:opacity-100 group-focus-within/status:translate-y-0 transition-all duration-150 z-30"
                >
                  {isTa
                    ? 'WhatsApp / Instagram / Facebook-க்கான ஒப்பீட்டுக் கார்டு'
                    : isHi
                    ? 'WhatsApp / Instagram / Facebook के लिए तुलना कार्ड'
                    : isEs
                      ? 'Tarjeta para WhatsApp / Instagram / Facebook'
                      : 'WhatsApp / Instagram / Facebook Compare Status Card'}
                </div>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300 transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isTa ? 'ஒப்பீட்டைப் பகிர்க' : isHi ? 'तुलना साझा करें' : isEs ? 'Compartir Comparación' : 'Share Comparison'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. NUTRITIONAL COMPARISON DUAL BAR CHART SECTION */}
        <div id="nutritional-comparison" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24">
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {isTa ? 'ஊட்டச்சத்து பகுப்பாய்வு' : isHi ? 'पोषण विश्लेषण' : isEs ? 'Desglose Nutricional' : 'Nutritional Breakdown'}
                </h2>
                <p className="text-xs text-slate-500">
                  {isTa
                    ? 'தேர்ந்தெடுத்த அளவின் அடிப்படையில் நேருக்கு நேர் மதிப்புகள்'
                    : isHi
                    ? 'चयनित मात्रा के अनुसार आमने-सामने के मान'
                    : isEs
                      ? 'Valores lado a lado según la porción elegida'
                      : 'Side-by-side values per selected portion'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-bold">
                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block" /> {foodA.name}
                </span>
                <span className="flex items-center gap-1.5 text-sky-600 dark:text-sky-400">
                  <span className="w-3 h-3 rounded-full bg-sky-600 inline-block" /> {foodB.name}
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-1">
              {comparisonMetrics.map((item, idx) => {
                const maxVal = Math.max(1, item.rawA, item.rawB);
                const percentA = Math.min(100, Math.round((item.rawA / maxVal) * 100));
                const percentB = Math.min(100, Math.round((item.rawB / maxVal) * 100));

                return (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                      <span className="text-emerald-700 dark:text-emerald-400 w-20 sm:w-28 shrink-0 text-left flex items-center gap-1">
                        {item.advantage === 'A' && <Crown className="w-3 h-3 text-amber-500 shrink-0" />}
                        {item.valA}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300 font-bold text-center flex-1 min-w-0">
                        {item.name}
                      </span>
                      <span className="text-sky-700 dark:text-sky-400 w-20 sm:w-28 shrink-0 text-right flex items-center justify-end gap-1">
                        {item.valB}
                        {item.advantage === 'B' && <Crown className="w-3 h-3 text-amber-500 shrink-0" />}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 items-center">
                      <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex justify-end">
                        <div
                          className="h-full bg-emerald-600 rounded-full transition-all duration-700"
                          style={{ width: `${percentA}%` }}
                        />
                      </div>

                      <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex justify-start">
                        <div
                          className="h-full bg-sky-600 rounded-full transition-all duration-700"
                          style={{ width: `${percentB}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Which is Better for? */}
          <div
            id="which-is-better"
            className="lg:col-span-4 bg-emerald-50/50 dark:bg-emerald-950/30 rounded-3xl p-5 border border-emerald-100 dark:border-emerald-900/60 shadow-xs space-y-4 scroll-mt-24"
          >
            <div>
              <h3 className="text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
                {isTa ? 'எதற்கு எது சிறந்தது?' : isHi ? 'किसके लिए कौन बेहतर?' : isEs ? '¿Cuál Es Mejor Para?' : 'Which is Better For?'}
              </h3>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                {isTa
                  ? 'பேரூட்டச்சத்து & தாதுக்களின் அடிப்படையிலான முடிவு'
                  : isHi
                  ? 'मैक्रोन्यूट्रिएंट्स और खनिजों के आधार पर वस्तुनिष्ठ परिणाम'
                  : isEs
                    ? 'Resultado objetivo según macronutrientes y minerales'
                    : 'Data-driven outcome based on macronutrients & minerals'}
              </p>
            </div>

            <div className="space-y-3">
              {whichIsBetter.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-emerald-100 dark:border-emerald-900/40 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                        <IconComponent className={`w-3.5 h-3.5 ${item.iconColor}`} />
                        <span>{item.category}</span>
                      </div>
                      <span className="font-black text-emerald-700 dark:text-emerald-400">
                        {item.winner}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 pl-5">
                      {item.reason}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4. HEALTH BENEFITS SECTION */}
        <div id="health-benefits" className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch scroll-mt-24">
          {/* Food A Benefits Box */}
          <div className="bg-emerald-50/60 dark:bg-emerald-950/40 rounded-3xl p-5 sm:p-6 border border-emerald-100 dark:border-emerald-900/60 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <h3 className="text-base font-extrabold text-emerald-900 dark:text-emerald-200">
                {isTa ? `${foodA.name} முக்கிய நன்மைகள்` : isHi ? `${foodA.name} के प्रमुख लाभ` : isEs ? `Beneficios de ${foodA.name}` : `${foodA.name} Core Benefits`}
              </h3>
            </div>

            <div className="space-y-3.5">
              {foodA.benefits.map((b, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="p-2 rounded-xl shrink-0 mt-0.5 shadow-2xs bg-emerald-100/80 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
                    <Heart className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {b.title}
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Food B Benefits Box */}
          <div className="bg-sky-50/60 dark:bg-sky-950/40 rounded-3xl p-5 sm:p-6 border border-sky-100 dark:border-sky-900/60 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600" />
              <h3 className="text-base font-extrabold text-sky-900 dark:text-sky-200">
                {isTa ? `${foodB.name} முக்கிய நன்மைகள்` : isHi ? `${foodB.name} के प्रमुख लाभ` : isEs ? `Beneficios de ${foodB.name}` : `${foodB.name} Core Benefits`}
              </h3>
            </div>

            <div className="space-y-3.5">
              {foodB.benefits.map((b, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="p-2 rounded-xl shrink-0 mt-0.5 shadow-2xs bg-sky-100/80 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300">
                    <Brain className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {b.title}
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dietary Synergy Card */}
          <div className="bg-amber-50/50 dark:bg-amber-950/30 rounded-3xl p-5 sm:p-6 border border-amber-200/60 dark:border-amber-900/40 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 shadow-2xs">
                  <Lightbulb className="w-4 h-4 fill-amber-400 text-amber-500" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {isTa ? 'ஊட்டச்சத்து இணைப்பு' : isHi ? 'पोषण तालमेल' : isEs ? 'Sinergia Nutricional' : 'Dietary Synergy'}
                </h3>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                {isTa ? (
                  <>
                    <strong>{foodA.name}</strong> மற்றும் <strong>{foodB.name}</strong> ஆகியவற்றை இணைத்து உண்பது உயிர் கிடைப்புத்தன்மை கொண்ட பேரூட்டச்சத்துக்கள் மற்றும் இயற்கை ஆன்டிஆக்ஸிடன்ட்களின் சமச்சீரான தொகுப்பைத் தருகிறது. வாரம் முழுவதும் இவற்றை மாற்றி மாற்றிச் சேர்ப்பது குடல் நலத்தையும் ஊட்டச்சத்து உறிஞ்சுதலையும் மேம்படுத்தும்.
                  </>
                ) : isHi ? (
                  <>
                    <strong>{foodA.name}</strong> और <strong>{foodB.name}</strong> को मिलाकर खाने से जैव-उपलब्ध मैक्रोन्यूट्रिएंट्स और प्राकृतिक एंटीऑक्सीडेंट्स का संतुलित स्पेक्ट्रम मिलता है। सप्ताह भर इन्हें बारी-बारी से लेने से आंतों की विविधता और पोषण अवशोषण बेहतर होता है।
                  </>
                ) : isEs ? (
                  <>
                    Combinar <strong>{foodA.name}</strong> y <strong>{foodB.name}</strong> aporta un espectro más completo de macronutrientes y antioxidantes naturales. Alternarlos durante la semana favorece la diversidad de tu microbiota.
                  </>
                ) : (
                  <>
                    Combining <strong>{foodA.name}</strong> and <strong>{foodB.name}</strong> creates a balanced spectrum of both bioavailable macronutrients and cellular antioxidants. Alternating them throughout the week ensures a diverse microbiome and balanced amino acid uptake.
                  </>
                )}
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-amber-200/50 dark:border-amber-900/40 text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
              <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                {isTa ? 'இணைந்த ஊட்டச்சத்து மதிப்பீடு' : isHi ? 'संयुक्त पोषण रेटिंग' : isEs ? 'Valoración Nutricional Combinada' : 'Combined Nutritional Rating'}
              </div>
              <p>
                {isTa
                  ? 'இரு உணவுகளுமே உயர்தர இயற்கை முழு உணவுகளின் வரிசையில் இடம் பெறுகின்றன.'
                  : isHi
                  ? 'दोनों खाद्य पदार्थ उच्च पोषण मूल्य वाले प्राकृतिक आहार की श्रेणी में आते हैं।'
                  : isEs
                    ? 'Ambos alimentos destacan como opciones naturales de alto valor nutricional.'
                    : 'Both foods rank in the top tier of whole food dietary choices.'}
              </p>
            </div>
          </div>
        </div>

        {/* 5. RECOMMENDATION & OPTIMAL TIMING */}
        <div id="recommendation" className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center scroll-mt-24">
          <div className="md:col-span-8 flex items-start gap-4 border-l-4 border-emerald-600 pl-4">
            <div className="p-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {isTa ? 'ஊட்டச்சத்து தீர்ப்பு & பரிந்துரை' : isHi ? 'पोषण निष्कर्ष और सिफ़ारिश' : isEs ? 'Veredicto y Recomendación' : 'Nutritional Verdict & Recommendation'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {recommendationSynthesis}
              </p>
            </div>
          </div>

          <div className="md:col-span-4 bg-emerald-50/70 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/60 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 dark:text-emerald-200">
              <Utensils className="w-4 h-4 text-emerald-600" />
              <span>{isTa ? 'உண்பதற்குப் பரிந்துரைக்கப்பட்ட நேரம்' : isHi ? 'सेवन का अनुशंसित समय' : isEs ? 'Horario Recomendado' : 'Recommended Consumption Timing'}</span>
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
              <div>
                <strong>{foodA.name}:</strong>{' '}
                {(foodA.bestTime.morning || foodA.bestTime.afternoon || foodA.bestTime.evening || foodA.bestTime.night || foodA.bestTime.avoid || '').slice(0, 75)}...
              </div>
              <div>
                <strong>{foodB.name}:</strong>{' '}
                {(foodB.bestTime.afternoon || foodB.bestTime.evening || foodB.bestTime.morning || foodB.bestTime.night || foodB.bestTime.avoid || '').slice(0, 75)}...
              </div>
            </div>
          </div>
        </div>

        {/* 6. RELATED FOODS */}
        <div id="similar-foods" className="space-y-4 scroll-mt-24">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {isTa ? 'மற்ற உணவுகளுடன் ஒப்பிடுக' : isHi ? 'अन्य खाद्य पदार्थों से तुलना करें' : isEs ? 'Comparar con Otros Alimentos' : 'Compare with Other Foods'}
            </h2>
            <Link
              href={foodsPath}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5"
            >
              {isTa ? 'அனைத்து 450+ உணவுகளையும் காண்க' : isHi ? 'सभी 450+ खाद्य पदार्थ देखें' : isEs ? 'Explorar más de 450 alimentos' : 'Browse all 450+ foods'} <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {relatedFoods.map((item, idx) => (
              <div
                key={`${item.category || 'rel'}-${item.id}-${idx}`}
                role="button"
                tabIndex={0}
                aria-label={
                  isTa
                    ? `${foodA.name}-ஐ ${item.name} உடன் ஒப்பிடுக`
                    : isHi
                    ? `${foodA.name} की तुलना ${item.name} से करें`
                    : isEs
                      ? `Comparar ${foodA.name} con ${item.name}`
                      : `Compare ${foodA.name} with ${item.name}`
                }
                onClick={() => updateComparison(foodAId, item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    updateComparison(foodAId, item.id);
                  }
                }}
                title={
                  isTa
                    ? `${foodA.name}-ஐ ${item.name} உடன் ஒப்பிடுக`
                    : isHi
                    ? `${foodA.name} की तुलना ${item.name} से करें`
                    : isEs
                      ? `Comparar ${foodA.name} con ${item.name}`
                      : `Compare ${foodA.name} with ${item.name}`
                }
                className="group bg-white dark:bg-slate-900 rounded-3xl p-3.5 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center space-y-3 cursor-pointer relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-[10px] font-black border border-emerald-200 dark:border-emerald-800">
                  ⭐ {item.rating}
                </span>

                <div className="w-20 h-20 relative flex items-center justify-center pt-2">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/almonds-bowl.webp';
                    }}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>

                <div className="space-y-0.5">
                  <h3 className="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-[10px] text-slate-400 block">{item.category}</span>
                </div>

                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 group-hover:underline">
                  {isTa
                    ? `${foodA.name} உடன் ஒப்பிடுக →`
                    : isHi
                    ? `${foodA.name} से तुलना करें →`
                    : isEs
                      ? `Comparar con ${foodA.name} →`
                      : `Compare with ${foodA.name} →`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer locale={locale} />

      {/* Searchable Food Selection Modal */}
      <FoodSelectModal
        isOpen={modalTarget !== null}
        onClose={() => setModalTarget(null)}
        locale={locale}
        title={
          isTa
            ? `உணவு ${modalTarget || ''}-ஐத் தேர்ந்தெடுக்கவும்`
            : isHi
            ? `आहार ${modalTarget || ''} चुनें`
            : isEs
              ? `Elegir Alimento ${modalTarget || ''}`
              : `Select Food ${modalTarget || ''}`
        }
        currentFoodId={modalTarget === 'A' ? foodAId : foodBId}
        allFoods={allFoods}
        onSelect={(newFoodId) => {
          if (modalTarget === 'A') {
            updateComparison(newFoodId, foodBId);
          } else {
            updateComparison(foodAId, newFoodId);
          }
          setModalTarget(null);
        }}
      />

      {/* Rich Comparison Share & Status Card Modal */}
      <ShareComparisonModal
        isOpen={shareModalMode !== null}
        onClose={() => setShareModalMode(null)}
        locale={locale}
        foodA={foodA}
        foodB={foodB}
        summaryText={recommendationSynthesis}
        useStatusCard={shareModalMode === 'status'}
      />
    </div>
  );
}

export default function CompareFoodsClient({ locale = 'en' }: { locale?: SupportedLocale }) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#eef2f6] dark:bg-slate-950">
          <div className="text-sm font-bold text-slate-600 dark:text-slate-300 animate-pulse">
            {isTa ? 'உணவு ஒப்பீடு ஏற்றப்படுகிறது...' : isHi ? 'आहार तुलना लोड हो रही है...' : isEs ? 'Cargando comparación de alimentos...' : 'Loading food comparison...'}
          </div>
        </div>
      }
    >
      <CompareFoodsContent locale={locale} />
    </Suspense>
  );
}
