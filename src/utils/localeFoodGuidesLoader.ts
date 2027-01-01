import type { SupportedLocale } from '@/i18n/config';

export interface LocaleFoodGuideEntry {
  categorySlug?: string;
  name?: string;
  bestFor?: string;
  type?: string;
  description?: string;
  benefits?: Array<{ title?: string; desc?: string }>;
  bestTime?: {
    morning?: string;
    afternoon?: string;
    evening?: string;
    night?: string;
    avoid?: string;
  };
}

const cachedGuides: Partial<Record<SupportedLocale, Record<string, LocaleFoodGuideEntry>>> = {};
const inFlightLoads: Partial<Record<SupportedLocale, Promise<Record<string, LocaleFoodGuideEntry>>>> = {};

export function getCachedLocaleFoodGuides(
  locale: SupportedLocale
): Record<string, LocaleFoodGuideEntry> | undefined {
  return cachedGuides[locale];
}

/** Lazily load only the requested locale's foodGuides JSON so all locales are not bundled into every client page. */
export function loadLocaleFoodGuides(
  locale: SupportedLocale
): Promise<Record<string, LocaleFoodGuideEntry>> {
  if (locale === 'en') {
    return Promise.resolve({});
  }
  const existing = cachedGuides[locale];
  if (existing) {
    return Promise.resolve(existing);
  }
  const pending = inFlightLoads[locale];
  if (pending) {
    return pending;
  }

  let loader: Promise<{ default: unknown }>;
  if (locale === 'ta') {
    loader = import('../data/locales/ta/foodGuidesLite.json');
  } else if (locale === 'hi') {
    loader = import('../data/locales/hi/foodGuidesLite.json');
  } else {
    loader = import('../data/locales/es/foodGuidesLite.json');
  }

  const promise = loader
    .then((mod) => {
      const data = ((mod && 'default' in mod ? mod.default : mod) || {}) as Record<
        string,
        LocaleFoodGuideEntry
      >;
      cachedGuides[locale] = data;
      delete inFlightLoads[locale];
      return data;
    })
    .catch((err) => {
      delete inFlightLoads[locale];
      throw err;
    });

  inFlightLoads[locale] = promise;
  return promise;
}
