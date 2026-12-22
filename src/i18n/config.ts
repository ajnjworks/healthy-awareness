export const SUPPORTED_LOCALES = ['en', 'es'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: SupportedLocale = 'en';

export interface LocaleMeta {
  code: SupportedLocale;
  nativeLabel: string;
  shortLabel: string;
  pathPrefix: string;
  htmlLang: string;
  ogLocale: string;
}

export const LOCALE_META: Record<SupportedLocale, LocaleMeta> = {
  en: {
    code: 'en',
    nativeLabel: 'English',
    shortLabel: 'EN',
    pathPrefix: '',
    htmlLang: 'en',
    ogLocale: 'en_US',
  },
  es: {
    code: 'es',
    nativeLabel: 'Español',
    shortLabel: 'ES',
    pathPrefix: '/es',
    htmlLang: 'es',
    ogLocale: 'es_ES',
  },
};

/**
 * Only paths that have complete, natural-language translations for a locale
 * are mapped directly when switching languages; unpublished subpages safely
 * route to that locale's Home page so visitors never hit a 404 or mixed-language page.
 */
const SPANISH_TOP_FOOD_ROUTES = [
  '/healthy-foods/nuts-seeds/almonds/',
  '/healthy-foods/fruits/apple/',
  '/healthy-foods/fruits/banana/',
  '/healthy-foods/eggs/chicken-egg/',
  '/healthy-foods/greens/spinach/',
  '/healthy-foods/grains-cereals/oats/',
  '/healthy-foods/nuts-seeds/walnuts/',
  '/healthy-foods/fruits/avocado/',
  '/healthy-foods/fishes/salmon/',
  '/healthy-foods/spices/turmeric/',
  '/healthy-foods/seeds/chia-seeds/',
  '/healthy-foods/vegetables/broccoli/',
  '/healthy-foods/spices/garlic/',
  '/healthy-foods/spices/ginger/',
  '/healthy-foods/fruits/blueberry/',
  '/healthy-foods/grains-cereals/quinoa/',
  '/healthy-foods/seeds/flax-seeds/',
  '/healthy-foods/fruits/pomegranate/',
  '/healthy-foods/vegetables/sweet-potato/',
  '/healthy-foods/fruits/mango/',
  '/healthy-foods/dairy/plain-greek-yogurt/',
  '/healthy-foods/cooking-oils/olive-oil/',
  '/healthy-foods/pulses/chickpeas/',
  '/healthy-foods/beverages/green-tea/',
  '/healthy-foods/vegetables/carrot/',
  '/healthy-foods/fruits/orange/',
  '/healthy-foods/fruits/strawberry/',
  '/healthy-foods/vegetables/tomato/',
  '/healthy-foods/nuts-seeds/pistachios/',
  '/healthy-foods/seeds/pumpkin-seeds/',
];

const CORE_PUBLISHED_ROUTES = [
  '/',
  '/healthy-tips/',
  '/about-us/',
  '/faqs/',
  '/contact-us/',
  '/seasonal-foods/',
  '/compare-foods/',
  '/healthy-foods/',
  '/articles/',
  '/recipes/',
];

export const PUBLISHED_LOCALE_ROUTES: Record<SupportedLocale, Set<string>> = {
  en: new Set([...CORE_PUBLISHED_ROUTES, ...SPANISH_TOP_FOOD_ROUTES]),
  es: new Set([...CORE_PUBLISHED_ROUTES, ...SPANISH_TOP_FOOD_ROUTES]),
};

export function isSupportedLocale(value?: string | null): value is SupportedLocale {
  return value === 'en' || value === 'es';
}

export function getLocaleFromPathname(pathname?: string | null): SupportedLocale {
  if (!pathname) return DEFAULT_LOCALE;
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const loc of SUPPORTED_LOCALES) {
    if (loc === DEFAULT_LOCALE) continue;
    const prefix = LOCALE_META[loc].pathPrefix;
    if (clean === prefix || clean.startsWith(`${prefix}/`)) {
      return loc;
    }
  }
  return DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname?: string | null): string {
  if (!pathname) return '/';
  const loc = getLocaleFromPathname(pathname);
  if (loc === DEFAULT_LOCALE) return pathname || '/';
  const prefix = LOCALE_META[loc].pathPrefix;
  const stripped = pathname.slice(prefix.length);
  return stripped.startsWith('/') ? stripped : `/${stripped}`;
}

export function getLocaleSwitchHref(
  targetLocale: SupportedLocale,
  currentPathname?: string | null
): string {
  const basePath = stripLocalePrefix(currentPathname || '/');
  const normalized = basePath === '/' ? '/' : `${basePath.replace(/\/$/, '')}/`;

  if (targetLocale === DEFAULT_LOCALE) {
    return normalized;
  }

  const prefix = LOCALE_META[targetLocale].pathPrefix;
  const published = PUBLISHED_LOCALE_ROUTES[targetLocale];
  if (published.has(normalized)) {
    return normalized === '/' ? `${prefix}/` : `${prefix}${normalized}`;
  }
  return `${prefix}/`;
}

export function localizePath(
  path: string,
  locale: SupportedLocale = DEFAULT_LOCALE
): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const normalized = clean === '/' ? '/' : `${clean.replace(/\/$/, '')}/`;
  if (locale === DEFAULT_LOCALE) {
    return clean;
  }
  const prefix = LOCALE_META[locale].pathPrefix;
  if (PUBLISHED_LOCALE_ROUTES[locale].has(normalized)) {
    return normalized === '/' ? prefix || '/' : `${prefix}${clean}`;
  }
  return clean;
}
