'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import { SortDropdown, SortOption } from '../../components/ui/SortDropdown';
import { localizePath, type SupportedLocale } from '@/i18n/config';

import { FRUITS_LIST } from '../../data/fruitsData';
import { VEGETABLES_LIST } from '../../data/vegetablesData';
import { GREENS_LIST } from '../../data/greensData';
import { GROCERIES_LIST } from '../../data/groceriesData';
import { NUTS_SEEDS_LIST } from '../../data/nutsSeedsData';
import { FISHES_LIST } from '../../data/fishesData';
import { MEATS_LIST } from '../../data/meatsData';
import { EGGS_LIST } from '../../data/eggsData';
import { SWEETENERS_LIST } from '../../data/sweetenersData';
import { BEVERAGES_LIST } from '../../data/beveragesData';
import { COOKINGOILS_LIST } from '../../data/cookingOilsData';
import { GRAINSCEREALS_LIST } from '../../data/grainsCerealsData';
import { DAIRY_LIST } from '../../data/dairyData';
import { SEEDS_LIST } from '../../data/seedsData';
import { PULSES_LIST } from '../../data/pulsesData';
import { MILLETS_LIST } from '../../data/milletsData';
import { SPICES_LIST } from '../../data/spicesData';
import { SPROUTS_LIST } from '../../data/sproutsData';
import {
  Apple,
  Salad,
  Wheat,
  Fish,
  Milk,
  Nut,
  Sparkles,
  Flame,
  CupSoda,
  Search,
  X,
  ArrowRight,
  Bookmark,
  Leaf,
  Heart,
  ShieldCheck,
  Smile,
  ShoppingBag,
  Egg,
  Utensils,
  Sprout,
} from 'lucide-react';
import { useTheme } from '../../utils/useTheme';

interface CategoryItem {
  id: string;
  name: string;
  count: number;
  description: string;
  image: string;
  link: string;
  icon: React.ReactNode;
}

const ES_CATEGORY_TEXT: Record<string, { name: string; description: string }> = {
  fruits: {
    name: 'Frutas',
    description: 'Dulzor natural cargado de vitaminas, fibra soluble y antioxidantes protectores.',
  },
  vegetables: {
    name: 'Verduras',
    description: 'Raíces, crucíferas, hortalizas y calabazas frescas para tu nutrición diaria.',
  },
  greens: {
    name: 'Hojas Verdes y Espinacas',
    description: 'Hojas ricas en hierro, folato y clorofila como espinaca, acelga, moringa y rúcula.',
  },
  millets: {
    name: 'Mijos Antiguos',
    description: 'Cereales ancestrales ricos en fibra prebiótica, minerales y energía de liberación lenta.',
  },
  pulses: {
    name: 'Legumbres y Lentejas',
    description: 'Lentejas, garbanzos, alubias y frijoles ricos en proteína vegetal y fibra saludable.',
  },
  dairy: {
    name: 'Leche y Lácteos',
    description: 'Yogur probiótico, kéfir, queso fresco, leche entera y suero fermentado natural.',
  },
  seeds: {
    name: 'Semillas Nutritivas',
    description: 'Chía, linaza, calabaza, sésamo y girasol con omega-3 vegetal, zinc y fibra.',
  },
  sprouts: {
    name: 'Brotes y Germinados',
    description: 'Germinados vivos ricos en enzimas, sulforafano y micronutrientes altamente biodisponibles.',
  },
  'grains-cereals': {
    name: 'Cereales y Granos',
    description: 'Trigos antiguos, pseudocereales completos, avena beta-glucano y arroces integrales.',
  },
  groceries: {
    name: 'Despensa Saludable',
    description: 'Básicos de cocina natural: harinas integrales, granos, legumbres y condimentos reales.',
  },
  'nuts-seeds': {
    name: 'Frutos Secos',
    description: 'Almendras, nueces, pistachos y anacardos ricos en grasas saludables y vitamina E.',
  },
  fishes: {
    name: 'Pescados y Mariscos',
    description: 'Pescados azules ricos en omega-3, especies costeras y mariscos de alto valor proteico.',
  },
  meats: {
    name: 'Carnes y Aves',
    description: 'Cortes magros de ave, carnes de pastura y fuentes de proteína completa, hierro y B12.',
  },
  eggs: {
    name: 'Huevos y Variedades',
    description: 'Referencia de proteína completa con colina, luteína y grasas saludables en la yema.',
  },
  'cooking-oils': {
    name: 'Aceites y Grasas Saludables',
    description: 'Aceite de oliva virgen extra, aguacate, sésamo y opciones prensadas en frío.',
  },
  beverages: {
    name: 'Bebidas e Hidratación',
    description: 'Agua de coco, jugos naturales prensados en frío, infusiones herbales y tés verdes.',
  },
  sweeteners: {
    name: 'Endulzantes Naturales',
    description: 'Miel cruda, azúcar de coco o dátil y endulzantes botánicos sin refinar.',
  },
  spices: {
    name: 'Especias y Hierbas',
    description: 'Cúrcuma, comino, pimienta negra, canela, jengibre y ajo terapéutico de uso diario.',
  },
};

const HI_CATEGORY_TEXT: Record<string, { name: string; description: string }> = {
  fruits: {
    name: 'फल',
    description: 'विटामिन, घुलनशील फाइबर और एंटीऑक्सीडेंट से भरपूर ताज़े व स्वास्थ्यवर्धक फल।',
  },
  vegetables: {
    name: 'सब्ज़ियाँ',
    description: 'दैनिक पोषण के लिए जड़ वाली, पत्तेदार, बेल वाली और ताज़गी से भरपूर सब्ज़ियाँ।',
  },
  greens: {
    name: 'हरी पत्तेदार सब्ज़ियाँ',
    description: 'आयरन, फोलेट और क्लोरोफिल से भरपूर पालक, चौलाई, सहजन के पत्ते और मेथी साग।',
  },
  millets: {
    name: 'मोटे अनाज (मिलेट्स)',
    description: 'प्रीबायोटिक फाइबर, खनिज और धीमी ऊर्जा देने वाले रागी, बाजरा, ज्वार और कंगनी जैसे अनाज।',
  },
  pulses: {
    name: 'दालें और फलियां',
    description: 'वनस्पति प्रोटीन और पाचन-अनुकूल फाइबर से भरपूर दालें, चना, राजमा और लोबिया।',
  },
  dairy: {
    name: 'दूध और डेयरी',
    description: 'ताज़ा पनीर, प्रोबायोटिक दही, हल्की छाछ, दूध और कैल्शियम युक्त डेयरी विकल्प।',
  },
  seeds: {
    name: 'बीज',
    description: 'ओमेगा-3, जिंक और फाइबर से भरपूर चिया, अलसी, कद्दू, तिल और सूरजमुखी के बीज।',
  },
  sprouts: {
    name: 'अंकुरित अनाज',
    description: 'प्राकृतिक एंजाइम, सल्फोराफेन और सुपाच्य सूक्ष्म पोषक तत्वों से भरपूर जीवंत अंकुरण।',
  },
  'grains-cereals': {
    name: 'अनाज और धान्य',
    description: 'साबुत गेहूँ, ब्राउन राइस, ओट्स, क्विनोआ और पारंपरिक पौष्टिक अनाज।',
  },
  groceries: {
    name: 'रसोई सामग्री',
    description: 'साबुत आटा, दालें, सिरका, बेकिंग सामग्री और दैनिक सेहतमंद रसोई की ज़रूरी चीज़ें।',
  },
  'nuts-seeds': {
    name: 'सूखे मेवे',
    description: 'स्वस्थ वसा और विटामिन-E से भरपूर बादाम, अखरोट, पिस्ता, काजू और मखाना।',
  },
  fishes: {
    name: 'मछली और समुद्री भोजन',
    description: 'ओमेगा-3 से समृद्ध ताज़ी मछलियाँ और उच्च प्रोटीन वाले तटीय समुद्री खाद्य पदार्थ।',
  },
  meats: {
    name: 'मांस और पोल्ट्री',
    description: 'कम वसा वाले पोल्ट्री कट और पूर्ण प्रोटीन, आयरन व विटामिन B12 के स्रोत।',
  },
  eggs: {
    name: 'अंडे',
    description: 'कोलीन, ल्यूटिन और संपूर्ण अमीनो एसिड से भरपूर अंडे के विविध पोषक रूप।',
  },
  'cooking-oils': {
    name: 'खाद्य तेल',
    description: 'कच्ची घानी सरसों तेल, एक्स्ट्रा वर्जिन ऑलिव ऑयल, तिल और नारियल तेल जैसे शुद्ध विकल्प।',
  },
  beverages: {
    name: 'स्वास्थ्यवर्धक पेय',
    description: 'ताज़ा नारियल पानी, हर्बल काढ़े, ग्रीन टी, कोल्ड-प्रेस्ड जूस और प्राकृतिक पेय।',
  },
  sweeteners: {
    name: 'मीठे विकल्प',
    description: 'कच्चा शहद, खजूर गुड़, नारियल शक्कर और अपरिष्कृत प्राकृतिक मिठास के विकल्प।',
  },
  spices: {
    name: 'मसाले और जड़ी-बूटियाँ',
    description: 'हल्दी, जीरा, काली मिर्च, दालचीनी, अदरक और लहसुन जैसे औषधीय रसोई मसाले।',
  },
};

export default function HealthyFoodsClient({ locale = 'en' }: { locale?: SupportedLocale }) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Foods');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  const homePath = localizePath('/', locale);
  const foodsPath = localizePath('/healthy-foods', locale);
  const contactPath = localizePath('/contact-us', locale);

  const CATEGORY_SORT_OPTIONS: SortOption[] = isHi
    ? [
        { value: 'popular', label: 'लोकप्रिय' },
        { value: 'items', label: 'सर्वाधिक खाद्य पदार्थ' },
        { value: 'name', label: 'नाम: क से ज्ञ / A से Z' },
        { value: 'name-desc', label: 'नाम: उल्टा क्रम' },
      ]
    : isEs
      ? [
          { value: 'popular', label: 'Populares' },
          { value: 'items', label: 'Más Alimentos' },
          { value: 'name', label: 'Nombre: A a Z' },
          { value: 'name-desc', label: 'Nombre: Z a A' },
        ]
      : [
          { value: 'popular', label: 'Popular' },
          { value: 'items', label: 'Most Items' },
          { value: 'name', label: 'Name: A to Z' },
          { value: 'name-desc', label: 'Name: Z to A' },
        ];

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

  const baseCategories: CategoryItem[] = [
    {
      id: 'fruits',
      name: 'Fruits',
      count: FRUITS_LIST.length,
      description: 'Natural sweetness packed with vitamins, minerals and antioxidants.',
      image: '/images/categories/fruits.webp',
      link: '/healthy-foods/fruits',
      icon: <Apple className="w-4 h-4 text-amber-500" />,
    },
    {
      id: 'vegetables',
      name: 'Vegetables',
      count: VEGETABLES_LIST.length,
      description: 'Crisp roots, gourds, alliums, cruciferous and pods for daily culinary nutrition.',
      image: '/images/categories/vegetables.webp',
      link: '/healthy-foods/vegetables',
      icon: <Salad className="w-4 h-4 text-emerald-500" />,
    },
    {
      id: 'greens',
      name: 'Spinach & Greens',
      count: GREENS_LIST.length,
      description: 'Iron-rich spinach, traditional amaranth, moringa leaves, methi and fresh culinary greens.',
      image: '/images/categories/greens.webp',
      link: '/healthy-foods/greens',
      icon: <Leaf className="w-4 h-4 text-emerald-600" />,
    },
    {
      id: 'millets',
      name: 'Ancient Millets',
      count: MILLETS_LIST.length,
      description: 'Siridhanya positive healers, sprouted malts, ancient African fonio and climate-resilient supergrains.',
      image: '/images/categories/millets.webp',
      link: '/healthy-foods/millets',
      icon: <Wheat className="w-4 h-4 text-amber-600" />,
    },
    {
      id: 'pulses',
      name: 'Pulses, Dals & Legumes',
      count: PULSES_LIST.length,
      description: '30 protein-rich whole sprouting grams, traditional split dals, heritage lentils, Kashmiri rajma, and Mediterranean beans.',
      image: '/images/categories/pulses.webp',
      link: '/healthy-foods/pulses',
      icon: <Sprout className="w-4 h-4 text-emerald-600" />,
    },
    {
      id: 'dairy',
      name: 'Milk & Dairy',
      count: DAIRY_LIST.length,
      description: 'Fresh paneer, probiotic dahi curd, light buttermilk, whole milk, Greek yogurt and cheeses.',
      image: '/images/categories/dairy.webp',
      link: '/healthy-foods/dairy',
      icon: <Milk className="w-4 h-4 text-sky-500" />,
    },
    {
      id: 'seeds',
      name: 'Nutrient-Dense Seeds',
      count: SEEDS_LIST.length,
      description: 'Raw chia, flax, pumpkin, sesame and sunflower seeds loaded with omega-3s, zinc and fiber.',
      image: '/images/categories/seeds.webp',
      link: '/healthy-foods/seeds',
      icon: <Sprout className="w-4 h-4 text-teal-600" />,
    },
    {
      id: 'sprouts',
      name: 'Sprouts & Microgreens',
      count: SPROUTS_LIST.length,
      description: 'Living enzyme powerhouses: broccoli sulforaphane, green moong, sprouted chickpeas, and tender sunflower shoots.',
      image: '/images/categories/sprouts.webp',
      link: '/healthy-foods/sprouts',
      icon: <Sprout className="w-4 h-4 text-emerald-500" />,
    },
    {
      id: 'grains-cereals',
      name: 'Grains & Cereals',
      count: GRAINSCEREALS_LIST.length,
      description: 'Ancestral heritage wheats, complete pseudocereals, ancient heirloom rices and wholesome beta-glucan oats.',
      image: '/images/categories/grains-cereals.webp',
      link: '/healthy-foods/grains-cereals',
      icon: <Wheat className="w-4 h-4 text-yellow-600" />,
    },
    {
      id: 'groceries',
      name: 'Groceries & Pantry',
      count: GROCERIES_LIST.length,
      description: 'Ancient grains, millets, protein pulses, pure flours, cold-pressed oils and healing spices.',
      image: '/images/categories/groceries.webp',
      link: '/healthy-foods/groceries',
      icon: <ShoppingBag className="w-4 h-4 text-orange-600" />,
    },
    {
      id: 'nuts-seeds',
      name: 'Dry Fruits, Nuts & Seeds',
      count: NUTS_SEEDS_LIST.length,
      description: 'Powerhouses of heart-healthy omega fats, plant protein, fiber and neuro-protective minerals.',
      image: '/images/categories/nuts-seeds.webp',
      link: '/healthy-foods/nuts-seeds',
      icon: <Nut className="w-4 h-4 text-amber-700" />,
    },
    {
      id: 'fishes',
      name: 'Fishes & Seafood',
      count: FISHES_LIST.length,
      description: 'Cold-water fatty fish, coastal varieties, crustaceans, mollusks and omega-3 rich roe.',
      image: '/images/categories/fishes.webp',
      link: '/healthy-foods/fishes',
      icon: <Fish className="w-4 h-4 text-sky-500" />,
    },
    {
      id: 'meats',
      name: 'Meats & Poultry',
      count: MEATS_LIST.length,
      description: 'Lean poultry, pasture-raised meats, prime steak cuts and bioavailable organ meats.',
      image: '/images/categories/meats.webp',
      link: '/healthy-foods/meats',
      icon: <Utensils className="w-4 h-4 text-rose-500" />,
    },
    {
      id: 'eggs',
      name: 'Eggs & Specialty Varieties',
      count: EGGS_LIST.length,
      description: 'The gold standard of protein! Whole poultry eggs, egg whites, golden yolks and heritage eggs.',
      image: '/images/categories/eggs.webp',
      link: '/healthy-foods/eggs',
      icon: <Egg className="w-4 h-4 text-yellow-500" />,
    },
    {
      id: 'cooking-oils',
      name: 'Cooking Oils & Healthy Fats',
      count: COOKINGOILS_LIST.length,
      description: 'Extra virgin olive oil, cold-pressed groundnut, mustard, sesame and coconut oils.',
      image: '/images/categories/cooking-oils.webp',
      link: '/healthy-foods/cooking-oils',
      icon: <Flame className="w-4 h-4 text-amber-500" />,
    },
    {
      id: 'beverages',
      name: 'Beverages & Hydration',
      count: BEVERAGES_LIST.length,
      description: '57 fresh cold-pressed fruit juices (Mosambi, Carrot, Watermelon, ABC), green cleansers, and herbal teas.',
      image: '/images/categories/beverages.webp',
      link: '/healthy-foods/beverages',
      icon: <CupSoda className="w-4 h-4 text-cyan-500" />,
    },
    {
      id: 'sweeteners',
      name: 'Sweeteners & Traditional Sugars',
      count: SWEETENERS_LIST.length,
      description: 'Raw therapeutic honeys, unrefined maple & date sugars, zero-calorie botanicals and prebiotic syrups.',
      image: '/images/categories/sweeteners.webp',
      link: '/healthy-foods/sweeteners',
      icon: <Sparkles className="w-4 h-4 text-purple-500" />,
    },
    {
      id: 'spices',
      name: 'Spices & Herbs',
      count: SPICES_LIST.length,
      description: 'Curcumin-rich turmeric, cumin, black pepper, cinnamon, ginger and therapeutic garlic.',
      image: '/images/categories/spices.webp',
      link: '/healthy-foods/spices',
      icon: <Sparkles className="w-4 h-4 text-purple-500" />,
    },
  ];

  const mainCategories: CategoryItem[] = isHi
    ? baseCategories.map((cat) => ({
        ...cat,
        name: HI_CATEGORY_TEXT[cat.id]?.name || cat.name,
        description: HI_CATEGORY_TEXT[cat.id]?.description || cat.description,
      }))
    : isEs
      ? baseCategories.map((cat) => ({
          ...cat,
          name: ES_CATEGORY_TEXT[cat.id]?.name || cat.name,
          description: ES_CATEGORY_TEXT[cat.id]?.description || cat.description,
        }))
      : baseCategories;

  const filteredCategories = mainCategories.filter((cat) => {
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return cat.name.toLowerCase().includes(q) || cat.description.toLowerCase().includes(q);
    }
    return true;
  });

  const sortedCategories = [...filteredCategories].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'name-desc') {
      return b.name.localeCompare(a.name);
    }
    if (sortBy === 'items' || sortBy === 'articles') {
      return b.count - a.count;
    }
    return 0;
  });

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
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full min-w-0 overflow-x-clip">
        {/* Breadcrumb Navigation */}
        <Breadcrumb
          homeLabel={isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}
          homeHref={homePath}
          items={[{ label: isHi ? 'पौष्टिक आहार' : isEs ? 'Alimentos Saludables' : 'Healthy Foods' }]}
        />

        {/* Header Hero Section */}
        <HeroBanner
          title={isHi ? 'पौष्टिक आहार निर्देशिका' : isEs ? 'Alimentos Saludables' : 'Healthy Foods'}
          subtitle={
            isHi
              ? 'हमारी 18 प्राकृतिक आहार श्रेणियों को देखें। किसी भी श्रेणी को चुनकर उसके लाभ, कैलोरी, पोषण जानकारी और दैनिक सुझाव जानें।'
              : isEs
                ? 'Explora nuestras 18 categorías de alimentos naturales. Elige una categoría para descubrir beneficios, calorías, guías prácticas y consejos diarios.'
                : 'Explore a wide range of healthy food categories. Choose a category to discover benefits, nutrition facts, meal ideas, tips and much more.'
          }
          extraContent={<div className="w-12 h-1 bg-emerald-600 rounded-full mt-1" />}
          heroImage="/images/banners/healthy-foods.webp"
          heroAlt={isHi ? 'पौष्टिक आहार निर्देशिका बैनर' : isEs ? 'Directorio de Alimentos Saludables' : 'Healthy Food Directory Banner'}
        />

        {/* Search & Sort Controls Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm w-full min-w-0">
          {/* Search Box */}
          <div className="relative w-full sm:flex-1 sm:max-w-md min-w-0">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="text"
              aria-label={isHi ? 'खाद्य श्रेणियाँ खोजें' : isEs ? 'Buscar categorías de alimentos' : 'Search food categories'}
              placeholder={
                isHi
                  ? 'श्रेणी खोजें (जैसे फल, मिलेट्स, मसाले)...'
                  : isEs
                    ? 'Buscar categorías (ej. frutas, semillas, especias)...'
                    : 'Search categories (e.g. fruits, millets, spices)...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-600 text-xs sm:text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/25 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={isHi ? 'श्रेणी खोज साफ़ करें' : isEs ? 'Limpiar búsqueda de categorías' : 'Clear category search'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Count & Sort Dropdown */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 sm:hidden">
              {sortedCategories.length} {isHi ? 'में से' : isEs ? 'de' : 'of'} {mainCategories.length}{' '}
              {isHi ? 'श्रेणियाँ' : isEs ? 'categorías' : 'categories'}
            </span>
            <SortDropdown
              value={sortBy}
              onChange={setSortBy}
              options={CATEGORY_SORT_OPTIONS}
              label={isHi ? 'क्रमबद्ध करें:' : isEs ? 'Ordenar por:' : 'Sort by:'}
              ariaLabel={isHi ? 'श्रेणियाँ क्रमबद्ध करें' : isEs ? 'Ordenar categorías' : 'Sort categories'}
            />
          </div>
        </div>

        {/* Main Content Grid (All Categories) */}
        <div className="space-y-5 w-full min-w-0">
          <div id="categories-grid-header" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 scroll-mt-24">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {isHi ? 'सभी श्रेणियाँ' : isEs ? 'Todas las Categorías' : 'All Categories'}
              </h2>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {sortedCategories.length === 0
                  ? isHi
                    ? `"${searchQuery}" के लिए कोई श्रेणी नहीं मिली`
                    : isEs
                      ? `No se encontraron categorías para "${searchQuery}"`
                      : `No categories found matching "${searchQuery}"`
                  : isHi
                    ? `${mainCategories.length} में से 1-${sortedCategories.length} श्रेणियाँ दिखाई जा रही हैं`
                    : isEs
                      ? `Mostrando 1-${sortedCategories.length} de ${mainCategories.length} categorías`
                      : `Showing 1-${sortedCategories.length} of ${mainCategories.length} categories`}
              </span>
            </div>
          </div>

          {sortedCategories.length === 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/90 dark:border-slate-800 shadow-sm text-center space-y-3">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {isHi
                  ? `"${searchQuery}" से कोई खाद्य श्रेणी मेल नहीं खाई।`
                  : isEs
                    ? `Ninguna categoría coincidió con "${searchQuery}".`
                    : `No food categories matched "${searchQuery}".`}
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all cursor-pointer"
              >
                {isHi ? 'खोज साफ़ करें' : isEs ? 'Limpiar Búsqueda' : 'Clear Search'}
              </button>
            </div>
          )}

          {/* 4-Column Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
            {sortedCategories.map((cat) => (
              <div
                key={cat.id}
                role="link"
                tabIndex={0}
                aria-label={isHi ? `${cat.name} श्रेणी देखें` : isEs ? `Explorar categoría ${cat.name}` : `Explore ${cat.name} category`}
                onClick={() => router.push(localizePath(cat.link, locale))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    router.push(localizePath(cat.link, locale));
                  }
                }}
                className="group bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-3 cursor-pointer w-full max-w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <div className="w-full aspect-square bg-slate-50 dark:bg-slate-800/60 rounded-2xl flex items-center justify-center overflow-hidden p-3 shrink-0">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
                    }}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 rounded-2xl"
                  />
                </div>

                <div className="space-y-1 flex-1 flex flex-col justify-start">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed line-clamp-3">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:underline">
                    <span>
                      {cat.count} {isHi ? 'खाद्य पदार्थ' : isEs ? 'elementos' : 'items'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            ))}

            {/* Callout Card */}
            <div className="bg-emerald-50/70 dark:bg-emerald-950/40 rounded-3xl p-5 border border-emerald-100 dark:border-emerald-900/60 shadow-xs flex flex-col justify-between space-y-4 text-center items-center">
              <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                <Bookmark className="w-5 h-5" />
              </div>

              <div className="space-y-1">
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                  {isHi ? 'जो आप खोज रहे हैं वह नहीं मिला?' : isEs ? '¿No encuentras lo que buscas?' : "Can't find what you're looking for?"}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {isHi
                    ? 'हमें बताएँ! हम अपनी खाद्य निर्देशिका में लगातार नए आइटम जोड़ रहे हैं।'
                    : isEs
                      ? '¡Escríbenos! Ampliamos continuamente nuestro directorio de alimentos.'
                      : "Let us know! We're always adding new categories."}
                </p>
              </div>

              <button
                onClick={() => router.push(contactPath)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <span>{isHi ? 'संपर्क करें' : isEs ? 'Contáctanos' : 'Contact Us'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Feature Highlights Ribbon */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-800 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0">
              <Leaf className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                {isHi ? 'बेहतर विकल्प' : isEs ? 'Mejores Decisiones' : 'Better Choices'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isHi
                  ? 'अपने शरीर और स्वास्थ्य लक्ष्यों के लिए सही आहार चुनें।'
                  : isEs
                    ? 'Encuentra los alimentos adecuados para tus metas de bienestar.'
                    : 'Find the right foods for your body and health goals.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                {isHi ? 'संतुलित पोषण' : isEs ? 'Nutrición Equilibrada' : 'Balanced Nutrition'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isHi
                  ? 'सभी आवश्यक पोषक तत्व पाने के लिए विविध खाद्य समूह शामिल करें।'
                  : isEs
                    ? 'Combina grupos de alimentos para cubrir nutrientes esenciales.'
                    : 'Eat a variety of foods and get all essential nutrients.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                {isHi ? 'मज़बूत प्रतिरक्षा' : isEs ? 'Defensas Fuertes' : 'Stronger Immunity'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isHi
                  ? 'प्राकृतिक खाद्य पदार्थ आपकी रोग प्रतिरोधक क्षमता और ऊर्जा बढ़ाते हैं।'
                  : isEs
                    ? 'Los alimentos reales fortalecen tus defensas y energía diaria.'
                    : 'Natural foods help boost your immunity and energy.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0">
              <Smile className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                {isHi ? 'स्वस्थ जीवनशैली' : isEs ? 'Estilo de Vida Sano' : 'Healthy Lifestyle'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                {isHi
                  ? 'प्रतिदिन सही भोजन चुनना सक्रिय और खुशहाल जीवन की नींव रखता है।'
                  : isEs
                    ? 'Elegir bien cada día impulsa una vida más activa y plena.'
                    : 'Good food choices lead to a happy and healthy life.'}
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
