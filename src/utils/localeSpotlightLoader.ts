import type { SupportedLocale } from '@/i18n/config';

const cachedSpotlight: Partial<Record<SupportedLocale, Record<string, any>>> = {};
const inFlightLoads: Partial<Record<SupportedLocale, Promise<Record<string, any>>>> = {};

export function getCachedLocaleSpotlight(
  locale: SupportedLocale
): Record<string, any> | undefined {
  return cachedSpotlight[locale];
}

export function setCachedLocaleSpotlight(
  locale: SupportedLocale,
  data: Record<string, any>
): void {
  if (locale === 'en' || !data) return;
  cachedSpotlight[locale] = data;
}

/** Lazily load only the requested locale's homeSpotlightData.json so all 4 locales aren't bundled into every Home chunk. */
export function loadLocaleSpotlight(
  locale: SupportedLocale
): Promise<Record<string, any>> {
  if (locale === 'en') {
    return Promise.resolve({});
  }
  const existing = cachedSpotlight[locale];
  if (existing) {
    return Promise.resolve(existing);
  }
  const pending = inFlightLoads[locale];
  if (pending) {
    return pending;
  }

  let loader: Promise<{ default: unknown }>;
  if (locale === 'ta') {
    loader = import('../data/locales/ta/homeSpotlightData.json');
  } else if (locale === 'hi') {
    loader = import('../data/locales/hi/homeSpotlightData.json');
  } else {
    loader = import('../data/locales/es/homeSpotlightData.json');
  }

  const promise = loader
    .then((mod) => {
      const data = ((mod && 'default' in mod ? mod.default : mod) || {}) as Record<string, any>;
      cachedSpotlight[locale] = data;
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
