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
import { FoodCard } from '../../components/foods/FoodCard';
import { InfiniteScrollSentinel } from '../../components/foods/InfiniteScrollSentinel';
import { useInfiniteScroll } from '../../utils/useInfiniteScroll';
import { getFoodUrl, getCategorySlug } from '../../utils/foodUrl';
import { SortDropdown, SortOption } from '../../components/ui/SortDropdown';
import type { FruitProduct } from '../../data/fruitsData';
import {
  Search,
  X,
  LayoutGrid,
  List as ListIcon,
  Filter,
  Heart,
  Flame,
  Clock,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';

import searchData from '../../data/searchResultsData.json';
import {
  getCachedLocaleFoodGuides,
  loadLocaleFoodGuides,
  type LocaleFoodGuideEntry,
} from '../../utils/localeFoodGuidesLoader';
import { SearchAutocomplete } from '../../components/search/SearchAutocomplete';
import { scoreSmartMatch } from '../../utils/smartSearchMatcher';
import { isNonVegCategorySlug, useVegMode } from '../../utils/vegMode';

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

const HI_CATEGORY_LABELS: Record<string, string> = {
  all: 'सभी श्रेणियाँ',
  fruits: 'फल',
  vegetables: 'सब्ज़ियाँ',
  greens: 'हरी पत्तेदार सब्ज़ियाँ',
  groceries: 'किराना व दैनिक सामग्री',
  'nuts-seeds': 'मेवे और सूखे फल',
  fishes: 'मछली व समुद्री आहार',
  meats: 'मांस व मुर्गी',
  eggs: 'अंडे',
  sweeteners: 'प्राकृतिक मिठास',
  beverages: 'स्वास्थ्यवर्धक पेय',
  'cooking-oils': 'खाना पकाने के तेल',
  'grains-cereals': 'अनाज और धान्य',
  dairy: 'दूध व डेयरी उत्पाद',
  seeds: 'पोषक बीज',
  pulses: 'दालें और फलियां',
  millets: 'मोटे अनाज (मिलेट्स)',
  spices: 'मसाले और जड़ी-बूटियाँ',
  sprouts: 'अंकुरित अनाज व माइक्रोग्रीन्स',
};

const HI_BENEFIT_LABELS: Record<string, string> = {
  heart: 'हृदय स्वास्थ्य',
  immunity: 'रोग प्रतिरोधक क्षमता',
  digestion: 'पाचन स्वास्थ्य',
  energy: 'निरंतर ऊर्जा',
  weight: 'वज़न प्रबंधन',
  brain: 'मस्तिष्क स्वास्थ्य',
  skin: 'दमकती त्वचा',
  muscle: 'मांसपेशी विकास',
  bone: 'हड्डियाँ और जोड़',
};

const HI_FOOD_TYPE_LABELS: Record<string, string> = {
  fresh: 'ताज़ा',
  raw: 'कच्चा / प्राकृतिक',
  organic: 'जैविक / साबुत',
  processed: 'किराना / पैकेट बंद',
};

const HI_DIET_TYPE_LABELS: Record<string, string> = {
  veg: 'शाकाहारी',
  vegan: 'वीगन (पूर्ण वनस्पति)',
  gf: 'ग्लूटेन-मुक्त',
};

const HI_POPULAR_SEARCHES = ['फल', 'सब्ज़ियाँ', 'बादाम', 'पालक', 'सैल्मन मछली', 'ओट्स'];

const HI_CHIP_LABELS: Record<string, string> = {
  calories: 'कैलोरी',
  fiber: 'फाइबर',
  protein: 'प्रोटीन',
  carbs: 'कार्ब्स',
  fat: 'वसा',
  sugars: 'प्राकृतिक शर्करा',
  'vit c': 'विटामिन C',
  'vit a': 'विटामिन A',
  'vit e': 'विटामिन E',
  potassium: 'पोटैशियम',
  calcium: 'कैल्शियम',
  iron: 'आयरन',
  magnesium: 'मैग्नीशियम',
  '84 trace minerals': '84 सूक्ष्म खनिज',
  unrefined: 'अपरिष्कृत',
  'digestive sulfur': 'पाचक सल्फर',
  'trace minerals': 'सूक्ष्म खनिज',
};

const ES_CHIP_LABELS: Record<string, string> = {
  calories: 'Calorías',
  fiber: 'Fibra',
  protein: 'Proteína',
  carbs: 'Carbos',
  fat: 'Grasa',
  sugars: 'Azúcares',
  'vit c': 'Vit. C',
  'vit a': 'Vit. A',
  'vit e': 'Vit. E',
  potassium: 'Potasio',
  calcium: 'Calcio',
  iron: 'Hierro',
  magnesium: 'Magnesio',
  '84 trace minerals': '84 Minerales',
  unrefined: 'Sin Refinar',
  'digestive sulfur': 'Azufre Digestivo',
  'trace minerals': 'Oligoelementos',
};

const TA_CATEGORY_LABELS: Record<string, string> = {
  all: 'அனைத்து வகைகளும்',
  fruits: 'பழங்கள்',
  vegetables: 'காய்கறிகள்',
  greens: 'கீரைகள் & பச்சை இலைகள்',
  groceries: 'மளிகைப் பொருட்கள்',
  'nuts-seeds': 'உலர் பழங்கள் & கொட்டைகள்',
  fishes: 'மீன் & கடல் உணவுகள்',
  meats: 'இறைச்சி & கோழி',
  eggs: 'முட்டை',
  sweeteners: 'இயற்கை இனிப்புகள்',
  beverages: 'ஆரோக்கிய பானங்கள்',
  'cooking-oils': 'சமையல் எண்ணெய்கள்',
  'grains-cereals': 'தானியங்கள்',
  dairy: 'பால் & பால் பொருட்கள்',
  seeds: 'சத்து விதைகள்',
  pulses: 'பருப்பு வகைகள்',
  millets: 'பாரம்பரிய சிறுதானியங்கள்',
  spices: 'மசாலா & மூலிகைகள்',
  sprouts: 'முளைகட்டிய தானியங்கள்',
};

const TA_BENEFIT_LABELS: Record<string, string> = {
  heart: 'இதய ஆரோக்கியம்',
  immunity: 'நோய் எதிர்ப்பு சக்தி',
  digestion: 'செரிமான நலம்',
  energy: 'நீடித்த ஆற்றல்',
  weight: 'எடை மேலாண்மை',
  brain: 'மூளை ஆரோக்கியம்',
  skin: 'பளபளக்கும் சருமம்',
  muscle: 'தசை வலிமை',
  bone: 'எலும்புகள் & மூட்டுகள்',
};

const TA_FOOD_TYPE_LABELS: Record<string, string> = {
  fresh: 'புதியது',
  raw: 'பச்சை / இயற்கை',
  organic: 'இயற்கை / முழுமையானது',
  processed: 'மளிகை / பதப்படுத்தியது',
};

const TA_DIET_TYPE_LABELS: Record<string, string> = {
  veg: 'சைவம்',
  vegan: 'முழு தாவர உணவு (வீகன்)',
  gf: 'குளூட்டன் இல்லாதது',
};

const TA_POPULAR_SEARCHES = ['பழங்கள்', 'காய்கறிகள்', 'பாதாம்', 'பசலைக்கீரை', 'சால்மன் மீன்', 'ஓட்ஸ்'];

const TA_CHIP_LABELS: Record<string, string> = {
  calories: 'கலோரிகள்',
  fiber: 'நார்ச்சத்து',
  protein: 'புரதம்',
  carbs: 'கார்போஹைட்ரேட்',
  fat: 'கொழுப்பு',
  sugars: 'இயற்கை சர்க்கரை',
  'vit c': 'வைட்டமின் C',
  'vit a': 'வைட்டமின் A',
  'vit e': 'வைட்டமின் E',
  potassium: 'பொட்டாசியம்',
  calcium: 'கால்சியம்',
  iron: 'இரும்புச்சத்து',
  magnesium: 'மெக்னீசியம்',
  '84 trace minerals': '84 நுண்ணூட்ட தாதுக்கள்',
  unrefined: 'சுத்திகரிக்கப்படாதது',
  'digestive sulfur': 'செரிமான கந்தகம்',
  'trace minerals': 'நுண்ணூட்ட தாதுக்கள்',
};

function parseSearchNutrientChip(raw: string, locale: SupportedLocale = 'en'): { label: string; value?: string; icon: string } {
  const colonIdx = raw.indexOf(':');
  const rawLabel = (colonIdx > 0 ? raw.slice(0, colonIdx) : raw).trim();
  const value = colonIdx > 0 ? raw.slice(colonIdx + 1).trim() : undefined;
  const lower = rawLabel.toLowerCase();

  let icon = 'Droplets';
  if (lower.includes('cal') || lower.includes('energ')) icon = 'Zap';
  else if (lower.includes('fib')) icon = 'Leaf';
  else if (lower.includes('vit') || lower.includes('c ')) icon = 'Sun';
  else if (lower.includes('protein')) icon = 'HeartPulse';
  else if (lower.includes('calc')) icon = 'Milk';
  else if (lower.includes('carb')) icon = 'Wheat';
  else if (lower.includes('mineral') || lower.includes('unrefined') || lower.includes('sulfur')) icon = 'Sparkles';

  const label =
    locale === 'ta'
      ? TA_CHIP_LABELS[lower] || rawLabel
      : locale === 'hi'
      ? HI_CHIP_LABELS[lower] || rawLabel
      : locale === 'es'
      ? ES_CHIP_LABELS[lower] || rawLabel
      : rawLabel;
  return value ? { label, value, icon } : { label, icon };
}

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
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [vegOnly] = useVegMode();
  const [activeNav, setActiveNav] = useState('Foods');
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([]);
  const [selectedFoodTypes, setSelectedFoodTypes] = useState<string[]>([]);
  const [selectedDietTypes, setSelectedDietTypes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [localeGuides, setLocaleGuides] = useState<Record<string, LocaleFoodGuideEntry>>(
    () => getCachedLocaleFoodGuides(locale) || {}
  );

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

  const SEARCH_SORT_OPTIONS: SortOption[] = isTa
    ? [
        { value: 'relevance', label: 'பொருத்தம்' },
        { value: 'score', label: 'ஆரோக்கிய மதிப்பீடு: அதிகம் முதல் குறைவு' },
        { value: 'score-asc', label: 'ஆரோக்கிய மதிப்பீடு: குறைவு முதல் அதிகம்' },
        { value: 'name', label: 'பெயர்: A முதல் Z' },
        { value: 'name-desc', label: 'பெயர்: Z முதல் A' },
      ]
    : isHi
    ? [
        { value: 'relevance', label: 'प्रासंगिकता' },
        { value: 'score', label: 'स्वास्थ्य रेटिंग: अधिक से कम' },
        { value: 'score-asc', label: 'स्वास्थ्य रेटिंग: कम से अधिक' },
        { value: 'name', label: 'नाम: A से Z' },
        { value: 'name-desc', label: 'नाम: Z से A' },
      ]
    : isEs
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
    if (!isEs && !isHi && !isTa) {
      return searchData.results.map((item) => ({
        ...item,
        enName: item.name,
        enCategory: item.category,
        enSubtitle: item.subtitle,
      }));
    }
    if (isTa) {
      return searchData.results.map((item) => {
        const guide = localeGuides[item.id];
        const catLabel = TA_CATEGORY_LABELS[item.categoryId] || guide?.type || item.category;
        return {
          ...item,
          enName: item.name,
          enCategory: item.category,
          enSubtitle: item.subtitle,
          name: guide?.name || item.name,
          subtitle: guide?.bestFor || item.subtitle,
          category: catLabel,
          actionText: 'விவரங்களைக் காண்க',
        };
      });
    }
    if (isHi) {
      return searchData.results.map((item) => {
        const guide = localeGuides[item.id];
        const catLabel = HI_CATEGORY_LABELS[item.categoryId] || guide?.type || item.category;
        return {
          ...item,
          enName: item.name,
          enCategory: item.category,
          enSubtitle: item.subtitle,
          name: guide?.name || item.name,
          subtitle: guide?.bestFor || item.subtitle,
          category: catLabel,
          actionText: 'विवरण देखें',
        };
      });
    }
    return searchData.results.map((item) => {
      const guide = localeGuides[item.id];
      const catLabel = ES_CATEGORY_LABELS[item.categoryId] || guide?.type || item.category;
      return {
        ...item,
        enName: item.name,
        enCategory: item.category,
        enSubtitle: item.subtitle,
        name: guide?.name || item.name,
        subtitle: guide?.bestFor || item.subtitle,
        category: catLabel.toUpperCase(),
        actionText: 'Ver Detalles',
      };
    });
  }, [isEs, isHi, isTa, localeGuides]);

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

  const { queryMatchedResults, usedFuzzySearch } = useMemo(() => {
    const activePool = vegOnly
      ? localizedResults.filter((item) => !isNonVegCategorySlug(item.categoryId))
      : localizedResults;
    const rawQ = query.trim();
    if (!rawQ) {
      return { queryMatchedResults: activePool, usedFuzzySearch: false };
    }

    const exactMatches: Array<{ item: (typeof localizedResults)[0]; rank: number }> = [];
    const fuzzyMatches: Array<{ item: (typeof localizedResults)[0]; rank: number }> = [];

    for (const item of activePool) {
      const tags = (item as { tags?: string[] }).tags || [];
      const match = scoreSmartMatch(rawQ, {
        name: item.name,
        secondary: [
          item.enName || '',
          item.category,
          item.enCategory || '',
          item.categoryId,
          item.id.replace(/-/g, ' '),
          item.botanicalName || '',
          ...tags,
        ],
        body: [item.subtitle, item.enSubtitle || '', ...(item.nutrients || [])],
      });
      if (match.score <= 0) continue;
      if (match.isFuzzy) {
        fuzzyMatches.push({ item, rank: match.score });
      } else {
        exactMatches.push({ item, rank: match.score });
      }
    }

    if (exactMatches.length > 0) {
      exactMatches.sort((a, b) => b.rank - a.rank || b.item.score - a.item.score);
      return {
        queryMatchedResults: exactMatches.map((x) => x.item),
        usedFuzzySearch: false,
      };
    }

    fuzzyMatches.sort((a, b) => b.rank - a.rank || b.item.score - a.item.score);
    return {
      queryMatchedResults: fuzzyMatches.map((x) => x.item),
      usedFuzzySearch: fuzzyMatches.length > 0,
    };
  }, [query, localizedResults, vegOnly]);

  useEffect(() => {
    if (vegOnly && isNonVegCategorySlug(selectedCategory)) {
      setSelectedCategory('all');
    }
  }, [vegOnly, selectedCategory]);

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
    return searchData.categories
      .filter((cat) => !vegOnly || !isNonVegCategorySlug(cat.id))
      .map((cat) => {
        const count =
          cat.id === 'all'
            ? uniqueQueryMatchedResults.length
            : queryMatchedResults.filter((i) => i.categoryId === cat.id).length;
        return {
          ...cat,
          label: isTa ? TA_CATEGORY_LABELS[cat.id] || cat.label : isHi ? HI_CATEGORY_LABELS[cat.id] || cat.label : isEs ? ES_CATEGORY_LABELS[cat.id] || cat.label : cat.label,
          count,
        };
      });
  }, [queryMatchedResults, uniqueQueryMatchedResults, isEs, isHi, isTa, vegOnly]);

  const dynamicBenefits = useMemo(() => {
    const source =
      selectedCategory === 'all'
        ? uniqueQueryMatchedResults
        : queryMatchedResults.filter((i) => i.categoryId === selectedCategory);

    return searchData.benefits.map((b) => ({
      ...b,
      label: isTa ? TA_BENEFIT_LABELS[b.id] || b.label : isHi ? HI_BENEFIT_LABELS[b.id] || b.label : isEs ? ES_BENEFIT_LABELS[b.id] || b.label : b.label,
      count: source.filter((i) => i.benefits.includes(b.id)).length,
    }));
  }, [selectedCategory, uniqueQueryMatchedResults, queryMatchedResults, isEs, isHi, isTa]);

  const dynamicFoodTypes = useMemo(() => {
    const source =
      selectedCategory === 'all'
        ? uniqueQueryMatchedResults
        : queryMatchedResults.filter((i) => i.categoryId === selectedCategory);

    return searchData.foodTypes.map((ft) => ({
      ...ft,
      label: isTa ? TA_FOOD_TYPE_LABELS[ft.id] || ft.label : isHi ? HI_FOOD_TYPE_LABELS[ft.id] || ft.label : isEs ? ES_FOOD_TYPE_LABELS[ft.id] || ft.label : ft.label,
      count: source.filter((i) => i.foodType === ft.id).length,
    }));
  }, [selectedCategory, uniqueQueryMatchedResults, queryMatchedResults, isEs, isHi, isTa]);

  const dynamicDietTypes = useMemo(() => {
    const source =
      selectedCategory === 'all'
        ? uniqueQueryMatchedResults
        : queryMatchedResults.filter((i) => i.categoryId === selectedCategory);

    return searchData.dietTypes.map((dt) => ({
      ...dt,
      label: isTa ? TA_DIET_TYPE_LABELS[dt.id] || dt.label : isHi ? HI_DIET_TYPE_LABELS[dt.id] || dt.label : isEs ? ES_DIET_TYPE_LABELS[dt.id] || dt.label : dt.label,
      count: source.filter((i) => i.dietTypes.includes(dt.id)).length,
    }));
  }, [selectedCategory, uniqueQueryMatchedResults, queryMatchedResults, isEs, isHi, isTa]);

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

  const {
    visibleCount,
    resetCount,
    sentinelRef,
    isLoadingMore,
    hasMore,
  } = useInfiniteScroll(filteredResults.length, {
    initialCount: 12,
    batchSize: 12,
  });

  useEffect(() => {
    resetCount();
  }, [query, selectedCategory, selectedBenefits, selectedFoodTypes, selectedDietTypes, sortBy, resetCount]);

  const visibleResults = filteredResults.slice(0, visibleCount);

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

  const rawPopularList = isTa ? TA_POPULAR_SEARCHES : isHi ? HI_POPULAR_SEARCHES : isEs ? ES_POPULAR_SEARCHES : searchData.popularSearches;
  const popularList = vegOnly
    ? rawPopularList.filter((term) => !/salmon|salmón|सैल्मन|சால்மன்/i.test(term))
    : rawPopularList;

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SearchResultsPage',
            name: isTa
              ? `"${query}"-க்கான தேடல் முடிவுகள் - Healthy Awareness`
              : isHi
              ? `"${query}" के लिए खोज परिणाम - Healthy Awareness`
              : isEs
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
          homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}
          homeHref={locale === 'en' ? '/' : `/${locale}/`}
          items={[{ label: isTa ? 'தேடல் முடிவுகள்' : isHi ? 'खोज परिणाम' : isEs ? 'Resultados de Búsqueda' : 'Search Results' }]}
        />

        <HeroBanner
          title={isTa ? 'தேடல் முடிவுகள்' : isHi ? 'खोज परिणाम' : isEs ? 'Resultados de Búsqueda' : 'Search Results'}
          subtitle={
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
              {query ? (
                <>
                  {isTa ? 'தேடல் முடிவுகள்: ' : isHi ? 'इनके लिए परिणाम: ' : isEs ? 'Mostrando resultados para ' : 'Showing results for '}
                  <strong className="text-emerald-700 dark:text-emerald-400 font-extrabold">
                    &ldquo;{query}&rdquo;
                  </strong>
                </>
              ) : isTa ? (
                'ஒவ்வொரு வகையிலும் உள்ள ஊட்டச்சத்து நிறைந்த இயற்கை உணவுகளைக் கண்டறியுங்கள்'
              ) : isHi ? (
                'हर श्रेणी में पोषक तत्वों से भरपूर सभी प्राकृतिक खाद्य पदार्थ खोजें'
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
                isTa
                  ? 'பழங்கள், காய்கறிகள், மளிகை, தானியங்கள் தேடவும்...'
                  : isHi
                  ? 'फल, सब्ज़ियाँ, किराना, अनाज आदि खोजें...'
                  : isEs
                  ? 'Buscar frutas, verduras, abarrotes, carnes, etc...'
                  : 'Search fruits, vegetables, groceries, meats, etc...'
              }
              ariaLabel={
                isTa
                  ? 'பழங்கள், காய்கறிகள், மளிகை மற்றும் பல உணவுகளைத் தேடுங்கள்'
                  : isHi
                  ? 'फल, सब्ज़ियाँ, किराना और अन्य खाद्य पदार्थ खोजें'
                  : isEs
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
              submitAriaLabel={isTa ? 'உணவுத் தேடலைச் சமர்ப்பி' : isHi ? 'खाद्य खोज सबमिट करें' : isEs ? 'Buscar alimento' : 'Submit food search'}
              dropdownAlign="full"
            />
          }
          heroImage={searchHeroImage}
          imageFit={filteredResults.length > 0 ? 'cover' : 'contain'}
          heroAlt={
            filteredResults.length > 0 && firstResult?.category
              ? `${firstResult.category}`
              : query
                ? `${isTa ? 'தேடல் முடிவுகள்' : isHi ? 'खोज परिणाम' : isEs ? 'Resultados para' : 'Search results for'} ${query}`
                : isTa
                  ? 'ஆரோக்கிய உணவுகளின் தொகுப்பு'
                  : isHi
                  ? 'स्वस्थ खाद्य पदार्थों का संग्रह'
                  : isEs
                    ? 'Selección de alimentos saludables'
                    : 'Healthy food assortment'
          }
        />

        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/70 dark:border-slate-800 shadow-2xs">
          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
            <span>
              {isTa ? 'மொத்தம் ' : isHi ? 'कुल ' : isEs ? 'Se encontraron ' : 'Found '}
              <span className="text-emerald-700 dark:text-emerald-400 font-extrabold">{filteredResults.length}</span>{' '}
              {isTa
                ? query
                  ? `"${query}"-க்கான முடிவுகள்`
                  : 'உணவு முடிவுகள் பட்டியலில் உள்ளன'
                : isHi
                ? query
                  ? `"${query}" के लिए परिणाम मिले`
                  : 'खाद्य परिणाम सूची में उपलब्ध'
                : isEs
                ? query
                  ? `resultados para "${query}"`
                  : 'resultados en el catálogo'
                : `results ${query ? `for "${query}"` : 'in catalog'}`}
            </span>
            {usedFuzzySearch && query && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                {isTa
                  ? `நெருக்கமான பொருத்தங்கள் காட்டப்படுகின்றன`
                  : isHi
                  ? 'मिलते-जुलते निकटतम परिणाम दिखाए जा रहे हैं'
                  : isEs
                  ? 'Mostrando coincidencias cercanas'
                  : 'Showing smart closest matches'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <SortDropdown
              value={sortBy}
              onChange={setSortBy}
              options={SEARCH_SORT_OPTIONS}
              label={isTa ? 'வரிசைப்படுத்து:' : isHi ? 'क्रमबद्ध करें:' : isEs ? 'Ordenar por:' : 'Sort by:'}
              ariaLabel={isTa ? 'தேடல் முடிவுகளை வரிசைப்படுத்து' : isHi ? 'परिणाम क्रमबद्ध करें' : isEs ? 'Ordenar resultados' : 'Sort search results'}
            />

            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#1c6628] text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
                aria-label={isTa ? 'கட்டக் காட்சி' : isHi ? 'ग्रिड दृश्य' : isEs ? 'Vista en Cuadrícula' : 'Grid View'}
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
                aria-label={isTa ? 'பட்டியல் காட்சி' : isHi ? 'सूची दृश्य' : isEs ? 'Vista en Lista' : 'List View'}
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
                    {isTa ? 'முடிவுகளை வடிகட்டு' : isHi ? 'परिणाम फ़िल्टर करें' : isEs ? 'Filtrar Resultados' : 'Filter Results'}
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
                  {isTa ? 'அனைத்தையும் நீக்கு' : isHi ? 'सभी हटाएँ' : isEs ? 'Limpiar' : 'Clear All'}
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
                  <span>{isTa ? 'வகைகள்' : isHi ? 'श्रेणियाँ' : isEs ? 'Categorías' : 'Categories'}</span>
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
                    <span>{isTa ? 'ஆரோக்கிய நன்மைகள்' : isHi ? 'स्वास्थ्य लाभ' : isEs ? 'Beneficio para la Salud' : 'Health Benefit'}</span>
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
                    <span>{isTa ? 'உணவு வகை' : isHi ? 'आहार प्रकार' : isEs ? 'Tipo de Alimento' : 'Food Type'}</span>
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
                    <span>{isTa ? 'உணவு முறை' : isHi ? 'आहार शैली' : isEs ? 'Tipo de Dieta' : 'Diet Type'}</span>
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
                  {isTa ? 'நீங்கள் தேடுவது கிடைக்கவில்லையா?' : isHi ? 'जो खोज रहे हैं वह नहीं मिला?' : isEs ? '¿No encuentras lo que buscas?' : "Can't find what you're looking for?"}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  {isTa ? 'எங்களுக்குத் தெரியப்படுத்துங்கள், நாங்கள் சேர்க்கிறோம்!' : isHi ? 'हमें बताएँ, हम इसे जोड़ देंगे!' : isEs ? '¡Cuéntanos y lo agregaremos!' : "Let us know and we'll add it!"}
                </p>
                <button
                  onClick={() => setShowRequestModal(true)}
                  className="w-full py-2 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-2xs transition-colors cursor-pointer"
                >
                  {isTa ? 'புதிய உணவைப் பரிந்துரைக்க' : isHi ? 'नया आहार सुझाएँ' : isEs ? 'Solicitar Alimento' : 'Request a Food'}
                </button>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-6 space-y-6">
            {filteredResults.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-[28px] p-8 border border-slate-200/70 dark:border-slate-800 text-center space-y-3">
                <Search className="w-10 h-10 text-slate-400 mx-auto" />
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {isTa ? 'உணவு முடிவுகள் எதுவும் கிடைக்கவில்லை' : isHi ? 'कोई खाद्य परिणाम नहीं मिला' : isEs ? 'No se encontraron alimentos' : 'No food results found'}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {isTa
                    ? 'உங்கள் தற்போதைய தேடல் அல்லது வடிகட்டிகளுக்குப் பொருந்தும் உணவுகள் எதுவும் கிடைக்கவில்லை.'
                    : isHi
                    ? 'आपकी वर्तमान खोज या फ़िल्टर के अनुसार कोई खाद्य पदार्थ नहीं मिला।'
                    : isEs
                    ? 'No encontramos alimentos que coincidan con tu búsqueda o filtros actuales.'
                    : "We couldn't find any foods matching your current search or filter criteria."}
                </p>
                <button
                  onClick={handleClearAllFilters}
                  className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold hover:bg-emerald-200 transition-colors cursor-pointer"
                >
                  {isTa ? 'அனைத்து வடிகட்டிகளையும் நீக்கு' : isHi ? 'सभी फ़िल्टर हटाएँ' : isEs ? 'Limpiar Todos los Filtros' : 'Clear All Filters'}
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'
                    : 'flex flex-col gap-3.5'
                }
              >
                {visibleResults.map((item) => {
                  const cardItem: FruitProduct = {
                    id: item.id,
                    name: item.name,
                    score: Number(item.score) || 8.5,
                    subtitle: item.subtitle,
                    category: item.categoryId || item.category,
                    image: item.image,
                    nutrients: (item.nutrients || []).map((n) => parseSearchNutrientChip(n, locale)),
                  };
                  return (
                    <FoodCard
                      key={`${item.categoryId}-${item.id}`}
                      item={cardItem}
                      viewMode={viewMode}
                      categoryContext={item.categoryId || item.category}
                      locale={locale}
                    />
                  );
                })}
              </div>
            )}

            <InfiniteScrollSentinel
              sentinelRef={sentinelRef}
              hasMore={hasMore}
              isLoadingMore={isLoadingMore}
              totalItems={filteredResults.length}
              viewMode={viewMode}
              variant="food"
              count={viewMode === 'grid' ? 3 : 2}
              itemTypeLabel={isTa ? 'முடிவுகள்' : isHi ? 'परिणाम' : isEs ? 'resultados' : 'results'}
            />
          </div>

          <aside className="lg:col-span-3 space-y-6">
            <DidYouKnowCard category={activeCategoryKey} />

            <div className="bg-white dark:bg-slate-900 rounded-[28px] p-5 border border-slate-200/70 dark:border-slate-800 shadow-2xs space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                  {isTa ? 'பிரபலமான தேடல்கள்' : isHi ? 'लोकप्रिय खोजें' : isEs ? 'Búsquedas Populares' : 'Popular Searches'}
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
                {isTa ? 'தொடர்புடைய முக்கிய உணவுகள்' : isHi ? 'संबंधित प्रमुख आहार' : isEs ? 'Alimentos Destacados' : 'Related Foods'}
              </h3>

              <div className="space-y-2.5">
                {searchData.relatedFoods
                  .filter((rf) => !vegOnly || !isNonVegCategorySlug(rf.category))
                  .map((rf) => {
                  const rfName = isTa || isHi || isEs ? localeGuides[rf.id]?.name || rf.name : rf.name;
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
                  <span>{isTa ? 'அனைத்து வகைகளையும் காண்க' : isHi ? 'सभी श्रेणियाँ देखें' : isEs ? 'Ver todas las categorías' : 'View all categories'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-[#f0f3eb] dark:bg-slate-900 rounded-[28px] p-5 border border-emerald-100/80 dark:border-slate-800 shadow-2xs space-y-3">
              <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <Heart className="w-4 h-4 fill-emerald-600 text-emerald-600" />
                <h3 className="text-xs font-black tracking-tight text-slate-900 dark:text-white">
                  {isTa ? 'நலமாக உண்ணுங்கள், நலமாக வாழுங்கள்!' : isHi ? 'स्वस्थ खाएँ, स्वस्थ जिएँ!' : isEs ? '¡Come Sano, Vive Mejor!' : 'Eat Healthy, Live Healthy!'}
                </h3>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                {isTa
                  ? 'சிறந்த வாழ்க்கைக்கு மேலும் பல சத்தான உணவுகள் மற்றும் தினசரி ஆரோக்கிய குறிப்புகளை ஆராயுங்கள்.'
                  : isHi
                  ? 'बेहतर जीवन के लिए और अधिक पौष्टिक आहार व दैनिक सुझाव देखें।'
                  : isEs
                  ? 'Explora más alimentos naturales y consejos diarios para tu bienestar.'
                  : 'Explore more healthy foods and tips for a better life.'}
              </p>

              <button
                onClick={() => router.push(localizePath('/healthy-foods', locale))}
                className="w-full py-2.5 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-2xs transition-colors cursor-pointer"
              >
                {isTa ? 'இப்போது காண்க' : isHi ? 'अभी देखें' : isEs ? 'Explorar Ahora' : 'Explore Now'}
              </button>
            </div>
          </aside>
        </section>

        {showRequestModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-[28px] max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {isTa ? 'புதிய உணவைப் பரிந்துரைக்கவும்' : isHi ? 'नया खाद्य पदार्थ सुझाएँ' : isEs ? 'Solicitar un Alimento' : 'Request a Food Item'}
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
                    {isTa ? 'கோரிக்கை சமர்ப்பிக்கப்பட்டது!' : isHi ? 'अनुरोध प्राप्त हुआ!' : isEs ? '¡Solicitud Enviada!' : 'Food Request Submitted!'}
                  </h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                    {isTa
                      ? 'நன்றி! எங்கள் ஊட்டச்சத்து நிபுணர்கள் விரைவில் இதை மதிப்பாய்வு செய்து பட்டியலில் சேர்ப்பார்கள்.'
                      : isHi
                      ? 'धन्यवाद! हमारी पोषण टीम शीघ्र ही इसकी समीक्षा कर सूची में जोड़ेगी।'
                      : isEs
                      ? '¡Gracias! Nuestro equipo editorial lo revisará pronto.'
                      : 'Thank you! Our nutritionists will review and add this food item soon.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRequestSubmit} className="space-y-4">
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                    {isTa
                      ? 'எங்கள் வழிகாட்டியில் நீங்கள் தேடும் உணவு இல்லையா? அதன் பெயரைக் குறிப்பிடுங்கள், அதன் ஊட்டச்சத்து விவரங்களைச் சேர்ப்போம்!'
                      : isHi
                      ? 'क्या हमारी निर्देशिका में कोई आहार नहीं मिला? उसका नाम बताएँ और हम उसका पोषण विवरण जोड़ देंगे!'
                      : isEs
                      ? '¿No encuentras algún alimento? Dinos su nombre para incluir su perfil nutricional.'
                      : "Can't find a food item in our directory? Tell us the name and we'll add its nutrition profile!"}
                  </p>

                  <input
                    type="text"
                    required
                    aria-label={isTa ? 'உணவுப் பொருளின் பெயர்' : isHi ? 'खाद्य पदार्थ का नाम' : isEs ? 'Nombre del alimento' : 'Missing food name'}
                    placeholder={
                      isTa
                        ? 'உணவின் பெயரை உள்ளிடவும் (எ.கா. டிராகன் பழம், சியா விதை)'
                        : isHi
                        ? 'नाम लिखें (जैसे ड्रैगन फ्रूट, चिया बीज)'
                        : isEs
                        ? 'Ingresa el nombre (ej. Pitahaya, Chía)'
                        : 'Enter food name (e.g. Dragonfruit, Chia Pudding)'
                    }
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
                      {isTa ? 'ரத்து செய்' : isHi ? 'रद्द करें' : isEs ? 'Cancelar' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-2xs cursor-pointer"
                    >
                      {isTa ? 'கோரிக்கையை அனுப்பு' : isHi ? 'अनुरोध भेजें' : isEs ? 'Enviar Solicitud' : 'Submit Request'}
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
          {locale === 'ta' ? 'தேடல் முடிவுகள் ஏற்றப்படுகின்றன...' : locale === 'es' ? 'Cargando resultados...' : 'Loading Search Results...'}
        </div>
      }
    >
      <SearchResultsContent locale={locale} />
    </Suspense>
  );
}
