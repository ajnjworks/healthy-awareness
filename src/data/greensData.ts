import greensRaw from './greensData.json';
import greensCatalogRaw from './greensCatalog.json';
import { FruitCatalogRecord, FruitProduct, FruitSubCategory } from './fruitsData';

export const GREENS_CATALOG: FruitCatalogRecord[] = greensCatalogRaw.records as unknown as FruitCatalogRecord[];
export const GREENS_DATASET_META = greensCatalogRaw.dataset;

export const GREENS_SUB_CATEGORIES: FruitSubCategory[] = greensRaw.subCategories as FruitSubCategory[];
export const GREENS_LIST: FruitProduct[] = greensRaw.greensList as FruitProduct[];
