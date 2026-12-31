'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Heart,
  Moon,
  Sun,
  ChevronDown,
  Menu,
  X,
  Leaf,
  Apple,
  Salad,
  Nut,
  Fish,
  Utensils,
  Egg,
  BookOpen,
  ArrowLeftRight,
  Calendar,
  ArrowRight,
  ShoppingBag,
  Wheat,
  Flame,
  CupSoda,
  Cookie,
  Sparkles,
  Coffee,
  Milk,
  Sprout,
  Globe,
  Check
} from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

import siteStats from '../../data/siteStats.json';
import { SearchAutocomplete } from '../search/SearchAutocomplete';
import { BrandLogoMark } from '../common/BrandLogoMark';
import {
  SUPPORTED_LOCALES,
  LOCALE_META,
  getLocaleFromPathname,
  getLocaleSwitchHref,
  localizePath,
  stripLocalePrefix,
  type SupportedLocale,
} from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { trackAnalyticsEvent } from '@/utils/analytics';
import {
  markLocaleSwitchHomePreservation,
  saveLocaleScrollSnapshot,
} from '@/utils/localeScrollPreserver';
import {
  getLocalizedFoodsMenuStrings,
  getLocalizedNavCategoryInfo,
  getLocalizedNavColumnInfo,
} from '@/utils/navCategoryMeta';
import { isNonVegCategorySlug, isNonVegRoutePath, useVegMode } from '@/utils/vegMode';
import enDict from '../../data/i18n/en.json';

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  activeNav: string;
  onNavClick: (navItem: string) => void;
  locale?: SupportedLocale;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  onToggleDarkMode,
  activeNav,
  onNavClick,
  locale,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const activeLocale = locale || getLocaleFromPathname(pathname);
  const dict = getDictionary(activeLocale);
  const navDict = dict.nav as typeof enDict.nav & {
    searchPlaceholder?: string;
    explorePrefix?: string;
    exploreSuffix?: string;
    seasonalProduce?: string;
  };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [exploreDropdownOpen, setExploreDropdownOpen] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);
  const [mobileFoodsOpen, setMobileFoodsOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState<'desktop' | 'mobile' | null>(null);
  const [vegOnly, , toggleVegOnly] = useVegMode();
  const desktopLanguageRef = useRef<HTMLDivElement | null>(null);
  const mobileLanguageRef = useRef<HTMLDivElement | null>(null);

  const renderGlobalSearchForm = (
    formClassName: string,
    inputClassName: string,
    dropdownAlign: 'left' | 'right' | 'full' = 'right'
  ) => (
    <SearchAutocomplete
      inputName="navSearch"
      ariaLabel="Search fruits, vegetables, groceries, meats, and more"
      placeholder={navDict.searchPlaceholder || 'Search fruits, vegetables, groceries, meats, etc...'}
      inputWrapperClassName={formClassName}
      formClassName="relative flex items-center w-full"
      iconClassName="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 absolute left-3 pointer-events-none"
      inputClassName={`rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-300/90 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-emerald-500/50 transition-all font-medium ${inputClassName}`}
      submitIconClassName="w-3.5 h-3.5"
      submitAriaLabel="Submit food search"
      dropdownAlign={dropdownAlign}
      onNavigate={() => setMobileMenuOpen(false)}
      onSubmitQuery={(query) => {
        setMobileMenuOpen(false);
        router.push(`${localizePath('/search', activeLocale)}?q=${encodeURIComponent(query)}`);
      }}
    />
  );

  const foodsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const exploreTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!categoriesDropdownOpen && !exploreDropdownOpen && !mobileMenuOpen && !languageMenuOpen) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCategoriesDropdownOpen(false);
        setExploreDropdownOpen(false);
        setMobileMenuOpen(false);
        setLanguageMenuOpen(null);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (!languageMenuOpen) return;
      const target = e.target as Node;
      const inDesktop = desktopLanguageRef.current?.contains(target);
      const inMobile = mobileLanguageRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setLanguageMenuOpen(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [categoriesDropdownOpen, exploreDropdownOpen, mobileMenuOpen, languageMenuOpen]);

  const handleMouseEnter = (type: 'foods' | 'explore') => {
    if (type === 'foods') {
      if (foodsTimeoutRef.current) clearTimeout(foodsTimeoutRef.current);
      setCategoriesDropdownOpen(true);
    } else {
      if (exploreTimeoutRef.current) clearTimeout(exploreTimeoutRef.current);
      setExploreDropdownOpen(true);
    }
  };

  const handleMouseLeave = (type: 'foods' | 'explore') => {
    if (type === 'foods') {
      foodsTimeoutRef.current = setTimeout(() => {
        setCategoriesDropdownOpen(false);
      }, 150);
    } else {
      exploreTimeoutRef.current = setTimeout(() => {
        setExploreDropdownOpen(false);
      }, 150);
    }
  };

  const compactTaNavLabels: Record<string, string> = {
    Home: 'முகப்பு',
    Foods: 'உணவுகள்',
    Explore: 'கண்டறிய',
    'Healthy Tips': 'நலக் குறிப்புகள்',
    'About Us': 'எங்களைப் பற்றி',
    'Contact Us': 'தொடர்பு',
  };

  const navLinks = [
    { id: 'Home', label: activeLocale === 'ta' ? compactTaNavLabels.Home : dict.nav.home, path: activeLocale === 'en' ? '/' : LOCALE_META[activeLocale].pathPrefix },
    { id: 'Foods', label: activeLocale === 'ta' ? compactTaNavLabels.Foods : dict.nav.foods, path: localizePath('/healthy-foods', activeLocale), hasSubmenu: true, submenuType: 'foods' },
    { id: 'Explore', label: activeLocale === 'ta' ? compactTaNavLabels.Explore : dict.nav.discover, hasSubmenu: true, submenuType: 'explore' },
    { id: 'Healthy Tips', label: activeLocale === 'ta' ? compactTaNavLabels['Healthy Tips'] : dict.nav.healthyTips, path: localizePath('/healthy-tips', activeLocale) },
    { id: 'About Us', label: activeLocale === 'ta' ? compactTaNavLabels['About Us'] : dict.nav.aboutUs, path: localizePath('/about-us', activeLocale) },
    { id: 'Contact Us', label: activeLocale === 'ta' ? compactTaNavLabels['Contact Us'] : dict.nav.contactUs, path: localizePath('/contact-us', activeLocale) },
  ];

  const foodsMenuStrings = getLocalizedFoodsMenuStrings(activeLocale);

  const categorySubmenu = [
    {
      id: 'fruits',
      label: 'Fruits',
      subtitle: 'Sweet, juicy & antioxidant rich fruits',
      icon: <Apple className="w-4 h-4 text-amber-500" />,
      path: '/healthy-foods/fruits',
    },
    {
      id: 'vegetables',
      label: 'Vegetables',
      subtitle: 'Roots, gourds, alliums & crisp veggies',
      icon: <Salad className="w-4 h-4 text-emerald-500" />,
      path: '/healthy-foods/vegetables',
    },
    {
      id: 'greens',
      label: 'Spinach & Greens',
      subtitle: 'Nutrient-rich spinach, moringa & herbal greens',
      icon: <Leaf className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
      path: '/healthy-foods/greens',
    },
    {
      id: 'groceries',
      label: 'Groceries & Pantry',
      subtitle: 'Wholesome grains, millets, pulses & oils',
      icon: <ShoppingBag className="w-4 h-4 text-orange-500" />,
      path: '/healthy-foods/groceries',
    },
    {
      id: 'nuts-seeds',
      label: 'Dry Fruits, Nuts & Seeds',
      subtitle: 'Healthy omega fats & plant protein',
      icon: <Nut className="w-4 h-4 text-yellow-600" />,
      path: '/healthy-foods/nuts-seeds',
    },
    {
      id: 'fishes',
      label: 'Fishes & Seafood',
      subtitle: 'Marine Omega-3 EPA/DHA, fish & roe',
      icon: <Fish className="w-4 h-4 text-sky-500" />,
      path: '/healthy-foods/fishes',
    },
    {
      id: 'meats',
      label: 'Meats & Poultry',
      subtitle: 'Lean poultry, steak cuts & organ meats',
      icon: <Utensils className="w-4 h-4 text-rose-500" />,
      path: '/healthy-foods/meats',
    },
    {
      id: 'eggs',
      label: 'Eggs',
      subtitle: 'Gold standard protein, choline & lutein',
      icon: <Egg className="w-4 h-4 text-yellow-500" />,
      path: '/healthy-foods/eggs',
    },
    {
      id: 'grains-cereals',
      label: 'Grains & Cereals',
      subtitle: 'Staple rice, whole wheat, oats & dalia',
      icon: <Wheat className="w-4 h-4 text-yellow-600" />,
      path: '/healthy-foods/grains-cereals',
    },
    {
      id: 'cooking-oils',
      label: 'Cooking Oils & Fats',
      subtitle: 'Cold-pressed virgin oils & olive oil',
      icon: <Flame className="w-4 h-4 text-amber-500" />,
      path: '/healthy-foods/cooking-oils',
    },
    {
      id: 'beverages',
      label: 'Beverages & Hydration',
      subtitle: 'Coconut water, brewed teas & coffee',
      icon: <CupSoda className="w-4 h-4 text-cyan-500" />,
      path: '/healthy-foods/beverages',
    },
    {
      id: 'sweeteners',
      label: 'Sweeteners & Sugars',
      subtitle: 'Raw honey, organic jaggery & sugars',
      icon: <Sparkles className="w-4 h-4 text-purple-500" />,
      path: '/healthy-foods/sweeteners',
    },
    {
      id: 'millets',
      label: 'Ancient Millets',
      subtitle: 'Ragi, bajra, jowar & heritage millets',
      icon: <Wheat className="w-4 h-4 text-amber-600" />,
      path: '/healthy-foods/millets',
    },
    {
      id: 'pulses',
      label: 'Pulses, Dals & Legumes',
      subtitle: 'Toor, moong, rajma, chana & soybeans',
      icon: <Sprout className="w-4 h-4 text-emerald-600" />,
      path: '/healthy-foods/pulses',
    },
    {
      id: 'dairy',
      label: 'Milk & Dairy',
      subtitle: 'Paneer, curd, buttermilk & cheeses',
      icon: <Milk className="w-4 h-4 text-sky-500" />,
      path: '/healthy-foods/dairy',
    },
    {
      id: 'seeds',
      label: 'Nutrient-Dense Seeds',
      subtitle: 'Chia, flax, pumpkin & sesame seeds',
      icon: <Sprout className="w-4 h-4 text-teal-600" />,
      path: '/healthy-foods/seeds',
    },
    {
      id: 'spices',
      label: 'Spices & Herbs',
      subtitle: 'Turmeric, pepper, cumin, ginger & garlic',
      icon: <Sparkles className="w-4 h-4 text-purple-500" />,
      path: '/healthy-foods/spices',
    },
    {
      id: 'sprouts',
      label: 'Sprouts & Microgreens',
      subtitle: 'Sulforaphane, live enzymes & shoot greens',
      icon: <Sprout className="w-4 h-4 text-emerald-500" />,
      path: '/healthy-foods/sprouts',
    },
  ].map((item) => {
    const localized = getLocalizedNavCategoryInfo(activeLocale, item.id, {
      label: item.label,
      subtitle: item.subtitle,
    });
    return {
      ...item,
      label: localized.label,
      subtitle: localized.subtitle,
    };
  });

  const exploreSubmenu = [
    {
      id: 'seasonal-foods',
      label: dict.nav.seasonalFoods,
      subtitle:
        activeLocale === 'es'
          ? 'Frutas y verduras frescas de cada estación'
          : activeLocale === 'hi'
          ? 'हर मौसम के अनुसार ताज़े फल और सब्ज़ियाँ'
          : activeLocale === 'ta'
          ? 'ஒவ்வொரு பருவத்திற்கும் ஏற்ற புதிய பழங்கள் & காய்கறிகள்'
          : 'Discover fresh & in-season produce',
      icon: <Calendar className="w-4 h-4 text-emerald-500" />,
      path: localizePath('/seasonal-foods', activeLocale),
    },
    {
      id: 'compare-foods',
      label: dict.nav.compareFoods,
      subtitle:
        activeLocale === 'es'
          ? 'Comparación nutricional lado a lado'
          : activeLocale === 'hi'
          ? 'दो खाद्य पदार्थों की सीधी पोषण तुलना'
          : activeLocale === 'ta'
          ? 'இரு உணவுகளின் நேரடி ஊட்டச்சத்து ஒப்பீடு'
          : 'Side-by-side nutritional comparison',
      icon: <ArrowLeftRight className="w-4 h-4 text-amber-500" />,
      path: localizePath('/compare-foods', activeLocale),
    },
    {
      id: 'articles',
      label: dict.nav.articles,
      subtitle:
        activeLocale === 'es'
          ? 'Guías y consejos basados en ciencia'
          : activeLocale === 'hi'
          ? 'शोध-आधारित पोषण लेख और मार्गदर्शिका'
          : activeLocale === 'ta'
          ? 'ஆய்வு சார்ந்த ஊட்டச்சத்து வழிகாட்டிகளும் கட்டுரைகளும்'
          : 'Science-backed nutrition guides & tips',
      icon: <BookOpen className="w-4 h-4 text-sky-500" />,
      path: localizePath('/articles', activeLocale),
    },
    {
      id: 'recipes',
      label: dict.nav.recipes,
      subtitle:
        activeLocale === 'es'
          ? 'Platos, batidos y comidas saludables'
          : activeLocale === 'hi'
          ? 'पौष्टिक कटोरे, स्मूदी और संतुलित व्यंजन'
          : activeLocale === 'ta'
          ? 'சத்தான கிண்ண உணவுகள், ஸ்மூத்தி & எளிய சமையல்'
          : 'Wholesome bowls, smoothies & clean meals',
      icon: <Utensils className="w-4 h-4 text-rose-500" />,
      path: localizePath('/recipes', activeLocale),
    },
  ];

  const foodCategoryColumns = [
    {
      title: 'Produce & Living Greens',
      badge: 'Living & Raw',
      badgeColor: 'text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/60',
      ids: ['fruits', 'vegetables', 'greens', 'sprouts', 'beverages'],
    },
    {
      title: 'Grains & Pulses',
      badge: 'Complex Carbs',
      badgeColor: 'text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/60',
      ids: ['grains-cereals', 'millets', 'pulses', 'groceries'],
    },
    {
      title: 'Proteins & Dairy',
      badge: 'Nutrient-Dense',
      badgeColor: 'text-sky-700 bg-sky-50 dark:text-sky-300 dark:bg-sky-950/60',
      ids: ['fishes', 'meats', 'eggs', 'dairy'],
    },
    {
      title: 'Nuts, Seeds & Spices',
      badge: 'Healthy Fats & Spices',
      badgeColor: 'text-purple-700 bg-purple-50 dark:text-purple-300 dark:bg-purple-950/60',
      ids: ['nuts-seeds', 'seeds', 'spices', 'cooking-oils', 'sweeteners'],
    },
  ].map((col, idx) => {
    const localized = getLocalizedNavColumnInfo(activeLocale, idx, {
      title: col.title,
      badge: col.badge,
    });
    return {
      ...col,
      title: localized.title,
      badge: localized.badge,
    };
  });

  const renderLanguageDropdown = (slot: 'desktop' | 'mobile') => {
    const isOpen = languageMenuOpen === slot;
    const activeMeta = LOCALE_META[activeLocale];

    return (
      <div
        ref={slot === 'desktop' ? desktopLanguageRef : mobileLanguageRef}
        className="relative shrink-0"
      >
        <button
          type="button"
          onClick={() => setLanguageMenuOpen(isOpen ? null : slot)}
          aria-label={`${dict.nav.language}: ${activeMeta.nativeLabel}`}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          title={`${dict.nav.language} (${activeMeta.nativeLabel})`}
          className="h-9 sm:h-10 px-2.5 sm:px-3 rounded-full inline-flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-300/90 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-emerald-50 hover:border-emerald-300 dark:hover:bg-slate-700 dark:hover:border-emerald-600 shadow-xs text-xs font-extrabold transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span className="tracking-wide">{activeMeta.shortLabel}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-500 dark:text-slate-400 transition-transform duration-150 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <div
            role="menu"
            aria-label={dict.nav.language}
            className="absolute right-0 mt-2 w-52 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl pt-1.5 overflow-hidden z-50"
          >
            <div className="px-3.5 py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {dict.nav.language}
              </span>
            </div>
            <div className="p-1.5 space-y-0.5">
              {SUPPORTED_LOCALES.map((loc) => {
                const isCurrent = activeLocale === loc;
                const meta = LOCALE_META[loc];
                const switchHref = getLocaleSwitchHref(loc, pathname);
                const normPath = (p: string) =>
                  !p || p === '/' ? '/' : `${p.replace(/\/+$/, '')}/`;
                const isEquivalentRoute =
                  normPath(stripLocalePrefix(switchHref)) ===
                  normPath(stripLocalePrefix(pathname || '/'));
                return (
                  <Link
                    key={loc}
                    role="menuitemradio"
                    aria-checked={isCurrent}
                    href={switchHref}
                    scroll={false}
                    lang={meta.htmlLang}
                    hrefLang={meta.htmlLang}
                    onClick={(e) => {
                      setLanguageMenuOpen(null);
                      setMobileMenuOpen(false);
                      if (isCurrent) {
                        e.preventDefault();
                        return;
                      }
                      if (isEquivalentRoute) {
                        saveLocaleScrollSnapshot(switchHref);
                        markLocaleSwitchHomePreservation();
                      }
                      trackAnalyticsEvent('language_switch', {
                        from_locale: activeLocale,
                        to_locale: loc,
                      });
                      if (isEquivalentRoute) {
                        if (typeof window !== 'undefined' && window.location.search) {
                          e.preventDefault();
                          router.push(`${switchHref}${window.location.search}`, {
                            scroll: false,
                          });
                        }
                      }
                    }}
                    className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                      isCurrent
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center justify-center w-6 h-5 rounded-md text-[10px] font-black ${
                          isCurrent
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {meta.shortLabel}
                      </span>
                      <span>{meta.nativeLabel}</span>
                    </span>
                    {isCurrent && (
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
            </div>
            <div className="border-t border-slate-100 dark:border-slate-800 px-3 py-2 bg-slate-50/70 dark:bg-slate-800/40">
              <Link
                href={`${localizePath('/contact-us', activeLocale)}?topic=language`}
                onClick={() => {
                  setLanguageMenuOpen(null);
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors group"
              >
                <span className="leading-snug">
                  {activeLocale === 'ta'
                    ? 'மேலும் மொழிகள் விரைவில்'
                    : activeLocale === 'hi'
                    ? 'अधिक भाषाएँ जल्द आ रही हैं'
                    : activeLocale === 'es'
                    ? 'Más idiomas próximamente'
                    : 'More languages coming soon'}
                </span>
                <span className="shrink-0 font-extrabold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                  {activeLocale === 'ta'
                    ? 'பரிந்துரைக்க'
                    : activeLocale === 'hi'
                    ? 'सुझाव दें'
                    : activeLocale === 'es'
                    ? 'Sugerir'
                    : 'Request'}{' '}
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>
    );
  };

  const vegLabelFull =
    activeLocale === 'ta'
      ? 'சைவம் மட்டும்'
      : activeLocale === 'hi'
      ? 'केवल शाकाहारी'
      : activeLocale === 'es'
      ? 'Solo Vegetariano'
      : 'Veg Only';

  const vegLabelShort =
    activeLocale === 'ta'
      ? 'சைவம்'
      : activeLocale === 'hi'
      ? 'शाकाहारी'
      : 'Veg';

  const renderVegToggleButton = (compact = false) => (
    <button
      type="button"
      role="switch"
      aria-checked={vegOnly}
      onClick={() => {
        const enablingVeg = !vegOnly;
        trackAnalyticsEvent('veg_mode_toggle', {
          enabled: enablingVeg,
          locale: activeLocale,
        });
        toggleVegOnly();
        if (enablingVeg && isNonVegRoutePath(pathname)) {
          setMobileMenuOpen(false);
          router.push(localizePath('/healthy-foods', activeLocale));
        }
      }}
      title={vegLabelFull}
      aria-label={vegLabelFull}
      className={`h-9 sm:h-10 ${
        compact ? 'px-2 gap-1.5' : 'px-2 xl:px-2.5 gap-1.5'
      } rounded-full inline-flex items-center border text-xs font-extrabold transition-all cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 shadow-xs ${
        vegOnly
          ? 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500/80 dark:border-emerald-600 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/70'
          : 'bg-slate-100 dark:bg-slate-800 border-slate-300/90 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 hover:border-emerald-300 dark:hover:bg-slate-700 dark:hover:border-emerald-600'
      }`}
    >
      <span
        aria-hidden="true"
        className="w-3.5 h-3.5 rounded-[3px] border-[1.5px] border-emerald-600 dark:border-emerald-400 bg-white dark:bg-slate-900 flex items-center justify-center shrink-0"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
      </span>
      <span className={compact ? 'hidden sm:inline' : 'hidden xl:inline'}>
        {vegLabelShort}
      </span>
      <span
        aria-hidden="true"
        className={`relative inline-flex h-[18px] w-8 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${
          vegOnly
            ? 'bg-emerald-600 dark:bg-emerald-500'
            : 'bg-slate-300 dark:bg-slate-600'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform duration-200 ${
            vegOnly ? 'translate-x-3.5' : 'translate-x-0'
          }`}
        />
      </span>
    </button>
  );

  const renderThemeToggleButton = () => (
    <button
      type="button"
      onClick={onToggleDarkMode}
      title="Switch light / dark mode"
      aria-label="Toggle theme"
      aria-pressed={darkMode}
      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 border border-slate-300/90 dark:border-slate-700 text-slate-800 dark:text-amber-300 hover:bg-emerald-50 hover:border-emerald-300 dark:hover:bg-slate-700 dark:hover:border-emerald-600 shadow-xs transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      <Sun aria-hidden="true" className="w-5 h-5 text-amber-400 fill-amber-400/25 hidden dark:block" />
      <Moon aria-hidden="true" className="w-5 h-5 text-slate-800 fill-slate-800/15 block dark:hidden" />
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800 shadow-xs transition-colors">
      {/* Dimmed backdrop overlay to clearly separate navigation from the page below */}
      {(categoriesDropdownOpen || exploreDropdownOpen) && (
        <div
          className="fixed inset-x-0 bottom-0 top-16 lg:top-20 bg-slate-950/25 dark:bg-black/50 backdrop-blur-[2px] transition-opacity duration-200 pointer-events-auto"
          onClick={() => {
            setCategoriesDropdownOpen(false);
            setExploreDropdownOpen(false);
          }}
        />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 xl:gap-3 h-16 lg:h-20">
          {/* Logo */}
          <Link
            href={activeLocale === 'en' ? '/' : `${LOCALE_META[activeLocale].pathPrefix}/`}
            onClick={() => onNavClick('Home')}
            aria-label="Healthy Awareness — Go to homepage"
            className="flex items-center gap-1.5 xl:gap-2 cursor-pointer select-none shrink-0 rounded-xl"
          >
            <BrandLogoMark className="w-[42px] h-[42px] sm:w-[48px] sm:h-[48px] xl:w-[54px] xl:h-[54px]" />
            <div className="flex flex-col justify-center pt-0.5">
              <span className="text-base sm:text-lg xl:text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-none whitespace-nowrap">
                Healthy
              </span>
              <span className="text-[11px] sm:text-xs xl:text-sm font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider leading-tight mt-0.5 whitespace-nowrap">
                Awareness
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Visible on Large screens >= 1024px) */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0">
            {navLinks.map((link) => {
              const canonicalPath = stripLocalePrefix(pathname);
              const isActive =
                activeNav === link.id ||
                (link.id === 'Home' && canonicalPath === '/') ||
                (link.submenuType === 'foods' && (canonicalPath.startsWith('/healthy-foods') || activeNav === 'Foods')) ||
                (link.submenuType === 'explore' &&
                  (['/seasonal-foods', '/compare-foods', '/articles', '/recipes'].some((p) => canonicalPath.startsWith(p)) ||
                    ['Compare', 'Articles', 'Seasonal Foods', 'Healthy Recipes', 'Recipes'].includes(activeNav))) ||
                (activeNav === 'AboutUs' && link.id === 'About Us') ||
                (Boolean(link.path) && link.id !== 'Home' && Boolean(pathname?.startsWith(link.path!)));

              if (link.hasSubmenu) {
                const isFoods = link.submenuType === 'foods';
                const isOpen = isFoods ? categoriesDropdownOpen : exploreDropdownOpen;
                const setIsOpen = isFoods ? setCategoriesDropdownOpen : setExploreDropdownOpen;
                const items = isFoods ? categorySubmenu : exploreSubmenu;
                const submenuType = isFoods ? 'foods' : 'explore';

                return (
                  <div
                    key={link.id}
                    className={isFoods ? "static" : "relative"}
                    onMouseEnter={() => handleMouseEnter(submenuType)}
                    onMouseLeave={() => handleMouseLeave(submenuType)}
                  >
                    {link.path ? (
                      <Link
                        href={link.path}
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => {
                          onNavClick(link.id);
                          setIsOpen(false);
                        }}
                        className={`relative flex items-center gap-1 whitespace-nowrap shrink-0 py-2 font-semibold transition-colors rounded-lg cursor-pointer ${
                          activeLocale === 'ta'
                            ? 'px-1.5 xl:px-2.5 text-xs xl:text-[13px]'
                            : 'px-2 xl:px-3 text-[13px] xl:text-sm'
                        } ${isActive
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                          }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown className={`w-3.5 h-3.5 opacity-70 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        {isActive && (
                          <span className="absolute bottom-0 left-2 right-2 xl:left-3 xl:right-3 h-0.5 bg-emerald-600 dark:bg-emerald-400 rounded-full" />
                        )}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen(!isOpen)}
                        className={`relative flex items-center gap-1 whitespace-nowrap shrink-0 py-2 font-semibold transition-colors rounded-lg cursor-pointer ${
                          activeLocale === 'ta'
                            ? 'px-1.5 xl:px-2.5 text-xs xl:text-[13px]'
                            : 'px-2 xl:px-3 text-[13px] xl:text-sm'
                        } ${isActive
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                          }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown className={`w-3.5 h-3.5 opacity-70 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        {isActive && (
                          <span className="absolute bottom-0 left-2 right-2 xl:left-3 xl:right-3 h-0.5 bg-emerald-600 dark:bg-emerald-400 rounded-full" />
                        )}
                      </button>
                    )}

                    {/* Submenu Dropdown: Fat Mega-Menu for Foods (Zero Scrollbar), Compact for Explore */}
                    {isOpen && (
                      <div
                        className={
                          isFoods
                            ? 'absolute left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 top-full pt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150'
                            : 'absolute left-0 top-full pt-2 w-72 z-50 animate-in fade-in slide-in-from-top-2 duration-150'
                        }
                      >
                        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl shadow-slate-900/25 dark:shadow-black/70 border border-slate-200/90 dark:border-slate-700/80 ring-1 ring-slate-950/5 dark:ring-white/10 p-4 overflow-hidden">
                          {isFoods ? (
                            <>
                              {/* Fat Menu Top Header */}
                              <div className="flex items-center justify-between px-1 pb-2.5 mb-3 border-b border-slate-100 dark:border-slate-800">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-white">
                                    {foodsMenuStrings.heading}
                                  </span>
                                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
                                    {vegOnly ? 15 : 18} {foodsMenuStrings.categoriesSuffix}
                                  </span>
                                </div>
                                <Link
                                  href={localizePath('/healthy-foods', activeLocale)}
                                  onClick={() => setIsOpen(false)}
                                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 hover:underline flex items-center gap-1 group"
                                >
                                  <span>{foodsMenuStrings.browseAll}</span>
                                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                </Link>
                              </div>

                              {/* Fat Menu 4-Column Grid: 5 items per column = 20 items (No Scrollbar) */}
                              <div className="grid grid-cols-4 gap-3 lg:gap-5">
                                {foodCategoryColumns.map((col, idx) => (
                                  <div key={idx} className="space-y-1">
                                    <div className="flex items-center justify-between pb-1.5 px-2 border-b border-slate-100 dark:border-slate-800/80 mb-1">
                                      <span className="text-[11px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                        {col.title}
                                      </span>
                                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md ${col.badgeColor}`}>
                                        {col.badge}
                                      </span>
                                    </div>
                                    <div className="space-y-0.5">
                                      {col.ids.map((id) => {
                                        if (vegOnly && isNonVegCategorySlug(id)) return null;
                                        const sub = categorySubmenu.find((c) => c.id === id);
                                        if (!sub) return null;
                                        return (
                                          <Link
                                            key={sub.id}
                                            href={localizePath(sub.path, activeLocale)}
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-emerald-50/80 dark:hover:bg-slate-800/80 transition-all text-left group cursor-pointer border border-transparent hover:border-emerald-100 dark:hover:border-slate-700/60"
                                          >
                                            <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-white dark:group-hover:bg-slate-700 group-hover:shadow-xs transition-colors shrink-0">
                                              {sub.icon}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                                                {sub.label}
                                              </div>
                                              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                                                {sub.subtitle}
                                              </div>
                                            </div>
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Fat Menu Bottom Highlight Bar */}
                              <div className="flex items-center justify-between px-3.5 py-2 bg-slate-50/90 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800/80 mt-3">
                                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                                  <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                  <span>
                                    {foodsMenuStrings.explorePrefix} <strong>{siteStats.totalFoods}+</strong> {foodsMenuStrings.exploreSuffix}
                                  </span>
                                </div>
                                <div className="flex items-center gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                                  <Link
                                    href={localizePath('/compare-foods', activeLocale)}
                                    onClick={() => setIsOpen(false)}
                                    className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                                  >
                                    {dict.nav.compareFoods}
                                  </Link>
                                  <span>•</span>
                                  <Link
                                    href={localizePath('/seasonal-foods', activeLocale)}
                                    onClick={() => setIsOpen(false)}
                                    className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                                  >
                                    {navDict.seasonalProduce || 'Seasonal Produce'}
                                  </Link>
                                </div>
                              </div>
                            </>
                          ) : (
                            <div className="space-y-1">
                              {items.map((sub) => (
                                <Link
                                  key={sub.id}
                                  href={sub.path}
                                  onClick={() => {
                                    setIsOpen(false);
                                  }}
                                  className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 dark:hover:bg-slate-800/80 transition-colors text-left group cursor-pointer border border-transparent hover:border-emerald-100 dark:hover:border-slate-700/60"
                                >
                                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-white dark:group-hover:bg-slate-700 group-hover:shadow-xs shrink-0 transition-colors">
                                    {sub.icon}
                                  </div>
                                  <div className="space-y-0.5 min-w-0 flex-1">
                                    <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                      {sub.label}
                                    </div>
                                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                      {sub.subtitle}
                                    </div>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={link.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    if (link.path) {
                      router.push(link.path);
                    } else {
                      onNavClick(link.id);
                    }
                  }}
                  className={`relative whitespace-nowrap shrink-0 py-2 font-semibold transition-colors rounded-lg cursor-pointer ${
                    activeLocale === 'ta'
                      ? 'px-1.5 xl:px-2.5 text-xs xl:text-[13px]'
                      : 'px-2 xl:px-3 text-[13px] xl:text-sm'
                  } ${isActive
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 xl:left-3 xl:right-3 h-0.5 bg-emerald-600 dark:bg-emerald-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Utilities (Search Input + Veg Only + Language + Theme) */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-2 shrink-0">
            {/* Top Search Bar */}
            {renderGlobalSearchForm('shrink-0', 'pl-7 pr-6 py-1.5 text-xs w-24 xl:w-36 2xl:w-48')}

            {/* Veg Only toggle */}
            {renderVegToggleButton(false)}

            {/* Language dropdown */}
            {renderLanguageDropdown('desktop')}

            {/* Dark/Light mode toggle */}
            {renderThemeToggleButton()}
          </div>

          {/* Tablet inline global search (768px - 1023px) */}
          <div className="hidden md:flex lg:hidden flex-1 max-w-sm mx-4 min-w-0">
            {renderGlobalSearchForm('w-full', 'w-full pl-8 pr-9 py-1.5 text-xs')}
          </div>

          {/* Mobile & Tablet menu (language + theme + hamburger; veg toggle moves next to search on < md) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="hidden md:inline-flex">{renderVegToggleButton(true)}</span>
            {renderLanguageDropdown('mobile')}
            {renderThemeToggleButton()}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X aria-hidden="true" className="w-6 h-6" /> : <Menu aria-hidden="true" className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Global Search Bar + Veg Toggle (< 768px) */}
        <div className="md:hidden pb-2.5 flex items-center gap-2">
          <div className="flex-1 min-w-0">
            {renderGlobalSearchForm('w-full', 'w-full pl-9 pr-9 py-2 text-xs sm:text-sm', 'full')}
          </div>
          <div className="shrink-0">{renderVegToggleButton(true)}</div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-2"
        >
          {navLinks.map((link) => {
            if (link.hasSubmenu) {
              const isFoods = link.submenuType === 'foods';
              const isOpen = isFoods ? mobileFoodsOpen : mobileExploreOpen;
              const setIsOpen = isFoods ? setMobileFoodsOpen : setMobileExploreOpen;
              const items = isFoods
                ? categorySubmenu.filter((sub) => !vegOnly || !isNonVegCategorySlug(sub.id))
                : exploreSubmenu;

              return (
                <div key={link.id} className="space-y-1">
                  <div className="flex items-center justify-between w-full px-4 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60">
                    {link.path ? (
                      <Link
                        href={link.path}
                        onClick={() => {
                          onNavClick(link.id);
                          setMobileMenuOpen(false);
                        }}
                        className="flex-1 font-semibold text-sm text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 py-1"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex-1 text-left font-semibold text-sm text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 py-1 cursor-pointer"
                      >
                        {link.label}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsOpen(!isOpen);
                      }}
                      aria-label={`Toggle ${link.label} subcategories`}
                      className="p-1.5 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white rounded-md cursor-pointer"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="pl-4 space-y-1 border-l-2 border-emerald-100 dark:border-slate-800 ml-4 py-1">
                      {items.map((sub) => (
                        <Link
                          key={sub.id}
                          href={localizePath(sub.path, activeLocale)}
                          onClick={() => {
                            onNavClick(sub.label);
                            setMobileMenuOpen(false);
                          }}
                          className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                        >
                          {sub.icon}
                          <span>{sub.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={link.id}
                onClick={() => {
                  if (link.path) {
                    router.push(link.path);
                  } else {
                    onNavClick(link.id);
                  }
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2.5 rounded-lg font-semibold text-sm cursor-pointer ${activeNav === link.id
                  ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400'
                  : 'text-slate-700 dark:text-slate-300'
                  }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
