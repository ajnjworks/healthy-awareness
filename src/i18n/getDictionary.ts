import enDict from '../data/i18n/en.json';
import esDict from '../data/i18n/es.json';
import type { SupportedLocale } from './config';

export type EnDictionary = typeof enDict;
export type EsDictionary = typeof esDict;

export function getDictionary(locale: SupportedLocale = 'en') {
  if (locale === 'es') {
    return esDict;
  }
  return enDict;
}
