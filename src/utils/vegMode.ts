'use client';

import { useCallback, useEffect, useState } from 'react';
import { getCategorySlug } from './foodUrl';

export const VEG_MODE_STORAGE_KEY = 'hl_veg_only';
export const VEG_MODE_EVENT = 'hl:veg-mode-change';

/**
 * Pure Vegetarian excludes Meat & Poultry, Fishes & Seafood, and Eggs,
 * while retaining Dairy and all plant foods.
 */
export const NON_VEG_CATEGORY_SLUGS = new Set(['meats', 'fishes', 'eggs']);

export function isNonVegCategorySlug(slug?: string | null): boolean {
  if (!slug) return false;
  return NON_VEG_CATEGORY_SLUGS.has(String(slug).toLowerCase().trim());
}

/**
 * Returns true if the URL path points to a non-vegetarian category or food detail page
 * (with or without a locale prefix such as /ta, /es, /hi).
 */
export function isNonVegRoutePath(pathname?: string | null): boolean {
  if (!pathname) return false;
  const parts = pathname.split('/').filter(Boolean);
  const offset = parts[0] === 'es' || parts[0] === 'hi' || parts[0] === 'ta' ? 1 : 0;
  const first = parts[offset]?.toLowerCase();
  if (first === 'healthy-foods') {
    return isNonVegCategorySlug(parts[offset + 1]);
  }
  return isNonVegCategorySlug(first);
}

export function isVegetarianFoodEntry(entry: {
  categorySlug?: string;
  categoryId?: string;
  category?: string;
}): boolean {
  if (entry.categorySlug && isNonVegCategorySlug(entry.categorySlug)) return false;
  if (entry.categoryId && isNonVegCategorySlug(entry.categoryId)) return false;
  if (entry.category) {
    const slug = getCategorySlug(entry.category);
    if (isNonVegCategorySlug(slug)) return false;
  }
  return true;
}

export function getStoredVegMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(VEG_MODE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setStoredVegMode(next: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(VEG_MODE_STORAGE_KEY, next ? 'true' : 'false');
    window.dispatchEvent(new CustomEvent<boolean>(VEG_MODE_EVENT, { detail: next }));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

/**
 * Hydration-safe shared hook that syncs the Pure Veg toggle across all
 * components on the page and persists the preference in localStorage.
 */
export function useVegMode(): [boolean, (next: boolean) => void, () => void] {
  const [vegOnly, setVegOnlyState] = useState(false);

  useEffect(() => {
    setVegOnlyState(getStoredVegMode());

    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<boolean>).detail;
      setVegOnlyState(typeof detail === 'boolean' ? detail : getStoredVegMode());
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === VEG_MODE_STORAGE_KEY) {
        setVegOnlyState(e.newValue === 'true');
      }
    };

    window.addEventListener(VEG_MODE_EVENT, onCustom);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(VEG_MODE_EVENT, onCustom);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const setVegOnly = useCallback((next: boolean) => {
    setVegOnlyState(next);
    setStoredVegMode(next);
  }, []);

  const toggleVegOnly = useCallback(() => {
    const next = !getStoredVegMode();
    setVegOnlyState(next);
    setStoredVegMode(next);
  }, []);

  return [vegOnly, setVegOnly, toggleVegOnly];
}
