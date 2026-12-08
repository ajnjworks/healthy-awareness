import productDetailsRaw from '../data/productDetailsData.json';
import { getCategorySlug } from './foodUrl';

import beveragesCatalog from '../data/beveragesCatalog.json';
import cookingOilsCatalog from '../data/cookingOilsCatalog.json';
import dairyCatalog from '../data/dairyCatalog.json';
import eggsCatalog from '../data/eggsCatalog.json';
import fishesCatalog from '../data/fishesCatalog.json';
import fruitsCatalog from '../data/fruitsCatalog.json';
import grainsCerealsCatalog from '../data/grainsCerealsCatalog.json';
import groceriesCatalog from '../data/groceriesCatalog.json';
import meatsCatalog from '../data/meatsCatalog.json';
import milletsCatalog from '../data/milletsCatalog.json';
import nutsSeedsCatalog from '../data/nutsSeedsCatalog.json';
import pulsesCatalog from '../data/pulsesCatalog.json';
import seedsCatalog from '../data/seedsCatalog.json';
import spicesCatalog from '../data/spicesCatalog.json';
import sweetenersCatalog from '../data/sweetenersCatalog.json';
import vegetablesCatalog from '../data/vegetablesCatalog.json';
import greensCatalog from '../data/greensCatalog.json';
import sproutsCatalog from '../data/sproutsCatalog.json';

import beveragesData from '../data/beveragesData.json';
import cookingOilsData from '../data/cookingOilsData.json';
import dairyData from '../data/dairyData.json';
import eggsData from '../data/eggsData.json';
import fishesData from '../data/fishesData.json';
import fruitsData from '../data/fruitsData.json';
import grainsCerealsData from '../data/grainsCerealsData.json';
import groceriesData from '../data/groceriesData.json';
import meatsData from '../data/meatsData.json';
import milletsData from '../data/milletsData.json';
import nutsSeedsData from '../data/nutsSeedsData.json';
import pulsesData from '../data/pulsesData.json';
import seedsData from '../data/seedsData.json';
import spicesData from '../data/spicesData.json';
import sweetenersData from '../data/sweetenersData.json';
import vegetablesData from '../data/vegetablesData.json';
import greensData from '../data/greensData.json';
import sproutsData from '../data/sproutsData.json';

const CATALOG_MAP: Record<string, { records?: Array<{ id?: string; slug?: string }> }> = {
  'beverages': beveragesCatalog,
  'cooking-oils': cookingOilsCatalog,
  'dairy': dairyCatalog,
  'eggs': eggsCatalog,
  'fishes': fishesCatalog,
  'fruits': fruitsCatalog,
  'grains-cereals': grainsCerealsCatalog,
  'greens': greensCatalog,
  'spinach': greensCatalog,
  'keeraigal': greensCatalog,
  'groceries': groceriesCatalog,
  'meats': meatsCatalog,
  'millets': milletsCatalog,
  'nuts-seeds': nutsSeedsCatalog,
  'pulses': pulsesCatalog,
  'seeds': seedsCatalog,
  'spices': spicesCatalog,
  'sprouts': sproutsCatalog,
  'sweeteners': sweetenersCatalog,
  'vegetables': vegetablesCatalog,
};

const DATA_LIST_MAP: Record<string, Array<{ id?: string }>> = {
  'beverages': (beveragesData as any).beveragesList,
  'cooking-oils': (cookingOilsData as any).cookingOilsList,
  'dairy': (dairyData as any).dairyList,
  'eggs': (eggsData as any).eggsList,
  'fishes': (fishesData as any).fishesList,
  'fruits': (fruitsData as any).fruitsList,
  'grains-cereals': (grainsCerealsData as any).grainsCerealsList,
  'greens': (greensData as any).greensList,
  'spinach': (greensData as any).greensList,
  'keeraigal': (greensData as any).greensList,
  'groceries': (groceriesData as any).groceriesList,
  'meats': (meatsData as any).meatsList,
  'millets': (milletsData as any).milletsList,
  'nuts-seeds': (nutsSeedsData as any).nutsSeedsList,
  'pulses': (pulsesData as any).pulsesList,
  'seeds': (seedsData as any).seedsList,
  'spices': (spicesData as any).spicesList,
  'sprouts': (sproutsData as any).sproutsList,
  'sweeteners': (sweetenersData as any).sweetenersList,
  'vegetables': (vegetablesData as any).vegetablesList,
};

export function getCategoryStaticParams(categorySlug: string): { id: string }[] {
  const ids = new Set<string>();

  // 1. From productDetailsData.json matching this category slug
  const details = productDetailsRaw as Record<string, any>;
  for (const [key, item] of Object.entries(details)) {
    const slug = getCategorySlug(item.category);
    if (slug === categorySlug || (categorySlug === 'vegetables' && slug === 'greens')) {
      if (item.id) ids.add(item.id);
      ids.add(key);
    }
  }

  // 2. From category catalog
  const catalog = CATALOG_MAP[categorySlug];
  if (catalog?.records && Array.isArray(catalog.records)) {
    for (const record of catalog.records) {
      if (record.id) ids.add(record.id);
      if (record.slug) ids.add(record.slug);
    }
  }

  // 3. From category data list (guarantees cross-listed items like cloves in groceries or seeds in nuts-seeds)
  const dataList = DATA_LIST_MAP[categorySlug];
  if (Array.isArray(dataList)) {
    for (const item of dataList) {
      if (item.id) ids.add(item.id);
    }
  }

  if (categorySlug === 'vegetables') {
    for (const record of greensCatalog.records) {
      if (record.id) ids.add(record.id);
      if (record.slug) ids.add(record.slug);
    }
    if (Array.isArray((greensData as any).greensList)) {
      for (const item of (greensData as any).greensList) {
        if (item.id) ids.add(item.id);
      }
    }
  }

  return Array.from(ids).map((id) => ({ id }));
}
