import enDict from '../data/i18n/en.json';
import esDict from '../data/i18n/es.json';
import hiDict from '../data/i18n/hi.json';
import taDict from '../data/i18n/ta.json';
import type { SupportedLocale } from './config';

export type EnDictionary = typeof enDict;
export type EsDictionary = typeof esDict;
export type HiDictionary = typeof hiDict;
export type TaDictionary = typeof taDict;

export function getDictionary(locale: SupportedLocale = 'en') {
  if (locale === 'es') {
    return esDict;
  }
  if (locale === 'hi') {
    return hiDict;
  }
  if (locale === 'ta') {
    return taDict;
  }
  return enDict;
}
