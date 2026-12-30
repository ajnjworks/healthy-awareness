'use client';

const STORAGE_KEY = 'hl_locale_scroll_state';
const MAX_AGE_MS = 8000;

export interface LocaleScrollSnapshot {
  targetPath: string;
  scrollY: number;
  maxScroll: number;
  ratio: number;
  anchorId: string | null;
  anchorOffset: number;
  ts: number;
}

function normalizePath(path: string): string {
  if (!path) return '/';
  const clean = path.split('?')[0].split('#')[0];
  if (clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

function findCurrentSectionAnchor(): { id: string | null; offset: number } {
  if (typeof document === 'undefined') return { id: null, offset: 0 };

  const candidates = document.querySelectorAll<HTMLElement>(
    'section[id], footer[id], [id$="-section"], [id$="-heading"], #overview, #benefits, #nutrition, #how-to-eat, #best-time, #compare, #recipes, #faqs, #similar-foods'
  );

  let bestAbove: { id: string; top: number } | null = null;
  let bestBelow: { id: string; top: number } | null = null;

  candidates.forEach((el) => {
    const id = el.id;
    if (!id || id === 'main-content') return;
    const rect = el.getBoundingClientRect();
    if (rect.height <= 0 && rect.width <= 0) return;

    // Prefer section/heading sitting at or just above the sticky navbar threshold
    if (rect.top <= 160 && rect.bottom > 70) {
      if (!bestAbove || rect.top > bestAbove.top) {
        bestAbove = { id, top: rect.top };
      }
    } else if (rect.top > 160 && rect.top < window.innerHeight * 0.55) {
      if (!bestBelow || rect.top < bestBelow.top) {
        bestBelow = { id, top: rect.top };
      }
    }
  });

  if (bestAbove) {
    const chosen: { id: string; top: number } = bestAbove;
    return { id: chosen.id, offset: chosen.top };
  }
  if (bestBelow) {
    const chosen: { id: string; top: number } = bestBelow;
    return { id: chosen.id, offset: chosen.top };
  }
  return { id: null, offset: 0 };
}

/**
 * Save scroll position and nearest visible section anchor before navigating
 * to the same page in another language.
 */
export function saveLocaleScrollSnapshot(targetPath: string): void {
  if (typeof window === 'undefined') return;
  const scrollY = window.scrollY || window.pageYOffset || 0;
  if (scrollY <= 10) return;

  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const anchor = findCurrentSectionAnchor();

  const snapshot: LocaleScrollSnapshot = {
    targetPath: normalizePath(targetPath),
    scrollY,
    maxScroll,
    ratio: Math.min(1, Math.max(0, scrollY / maxScroll)),
    anchorId: anchor.id,
    anchorOffset: anchor.offset,
    ts: Date.now(),
  };

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

/**
 * Read and consume a pending language-switch scroll snapshot if it matches
 * the newly active route.
 */
export function consumeLocaleScrollSnapshot(
  currentPathname: string
): LocaleScrollSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LocaleScrollSnapshot;
    if (!parsed || Date.now() - parsed.ts > MAX_AGE_MS) {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
    if (normalizePath(currentPathname) !== normalizePath(parsed.targetPath)) {
      return null;
    }
    sessionStorage.removeItem(STORAGE_KEY);
    return parsed;
  } catch {
    return null;
  }
}

export function computeTargetScrollY(snapshot: LocaleScrollSnapshot): number {
  if (typeof window === 'undefined') return snapshot.scrollY;

  if (snapshot.anchorId) {
    const el = document.getElementById(snapshot.anchorId);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.height > 0 || rect.width > 0) {
        const y = (window.scrollY || window.pageYOffset || 0) + rect.top - snapshot.anchorOffset;
        return Math.max(0, Math.round(y));
      }
    }
  }

  const newMax = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  if (newMax <= 0) return 0;

  // Use raw scrollY when page heights are similar; fall back proportionally if height differs significantly
  const heightDiff = Math.abs(newMax - snapshot.maxScroll) / Math.max(1, snapshot.maxScroll);
  if (heightDiff > 0.15 || snapshot.scrollY > newMax) {
    return Math.max(0, Math.round(snapshot.ratio * newMax));
  }
  return Math.max(0, Math.round(snapshot.scrollY));
}

export interface PreservedHomeSelection {
  dailyPickId?: string;
  selectedFoodId?: string;
  trendingIds?: string[];
  homeRecipeIds?: string[];
  suggestionRecipeIds?: string[];
  factId?: string;
  factIndex?: number;
  sidebarPromoImage?: string;
  vegOnly?: boolean;
}

let preservedHomeSelection: PreservedHomeSelection = {};
let preserveHomeUntil = 0;

/**
 * Marks an in-memory SPA language transition window so dynamic homepage
 * widgets retain the currently displayed items instead of re-rolling.
 * Full browser refreshes clear JS memory and re-roll normally.
 */
export function markLocaleSwitchHomePreservation(): void {
  preserveHomeUntil = Date.now() + 2500;
}

export function isPreservingHomeOnLocaleSwitch(): boolean {
  return Date.now() <= preserveHomeUntil;
}

export function getPreservedHomeSelection(): PreservedHomeSelection {
  return preservedHomeSelection;
}

export function updatePreservedHomeSelection(partial: Partial<PreservedHomeSelection>): void {
  preservedHomeSelection = { ...preservedHomeSelection, ...partial };
}
