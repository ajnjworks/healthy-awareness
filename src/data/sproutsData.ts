import rawData from './sproutsData.json';
import rawCatalog from './sproutsCatalog.json';
import { FruitCatalogRecord, FruitProduct, FruitSubCategory } from './fruitsData';

export const SPROUTS_CATALOG: FruitCatalogRecord[] = rawCatalog.records as unknown as FruitCatalogRecord[];
export const SPROUTS_DATASET_META = rawCatalog.dataset;

export const SPROUTS_SUB_CATEGORIES: FruitSubCategory[] = rawData.subCategories as unknown as FruitSubCategory[];
export const SPROUTS_LIST: FruitProduct[] = rawData.sproutsList as unknown as FruitProduct[];
