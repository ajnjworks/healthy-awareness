'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';

interface UseInfiniteScrollOptions {
  initialCount?: number;
  batchSize?: number;
  rootMargin?: string;
  threshold?: number;
}

interface StoredListState {
  visibleCount: number;
  scrollY: number;
  updatedAt: number;
}

const STATE_PREFIX = 'hl_list_state:';
const RESTORE_TARGET_KEY = 'hl_restore_target';
const POPSTATE_TS_KEY = 'hl_popstate_ts';

let popstateListenerAttached = false;

export function normalizeRoutePath(path?: string | null): string {
  if (!path) return '/';
  const cleaned = path.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned || '/';
}

export function markScrollRestore(targetPath?: string | null): boolean {
  if (typeof window === 'undefined' || !targetPath) return false;
  try {
    const norm = normalizeRoutePath(targetPath);
    const raw = sessionStorage.getItem(STATE_PREFIX + norm);
    const saved = raw ? (JSON.parse(raw) as Partial<StoredListState>) : null;
    if (saved && (saved.scrollY ?? 0) > 0) {
      sessionStorage.setItem(RESTORE_TARGET_KEY, norm);
      return true;
    }
    sessionStorage.removeItem(RESTORE_TARGET_KEY);
    return false;
  } catch {
    return false;
  }
}

export function saveScrollPositionForPath(path?: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    const key = STATE_PREFIX + normalizeRoutePath(path ?? window.location.pathname);
    const existingRaw = sessionStorage.getItem(key);
    const existing: Partial<StoredListState> = existingRaw ? JSON.parse(existingRaw) : {};
    sessionStorage.setItem(
      key,
      JSON.stringify({
        visibleCount: existing.visibleCount ?? 24,
        scrollY: window.scrollY,
        updatedAt: Date.now(),
      })
    );
  } catch {
    // ignore storage errors
  }
}

export function useInfiniteScroll(
  totalItems: number,
  options: UseInfiniteScrollOptions = {}
) {
  const {
    initialCount = 8,
    batchSize = 8,
    rootMargin = '300px',
    threshold = 0.1,
  } = options;

  const pathname = usePathname();
  const normalizedPath = normalizeRoutePath(pathname);
  const storageKey = STATE_PREFIX + normalizedPath;

  const [visibleCount, setVisibleCount] = useState(initialCount);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const visibleCountRef = useRef(visibleCount);
  visibleCountRef.current = visibleCount;

  const restoredForPathRef = useRef<string | null>(null);
  const isRestoringScrollRef = useRef(false);
  // Pages call resetCount() inside a mount useEffect; guard against wiping restored count
  const skipInitialResetRef = useRef(false);

  const resetCount = useCallback(() => {
    if (skipInitialResetRef.current) {
      skipInitialResetRef.current = false;
      return;
    }
    setVisibleCount(initialCount);
  }, [initialCount]);

  // Listen for browser Back/Forward so popstate can also trigger restoration
  useEffect(() => {
    if (typeof window === 'undefined' || popstateListenerAttached) return;
    popstateListenerAttached = true;
    window.addEventListener('popstate', () => {
      try {
        sessionStorage.setItem(POPSTATE_TS_KEY, String(Date.now()));
      } catch {
        // ignore
      }
    });
  }, []);

  // Restore visibleCount and scroll position BEFORE persist effect runs
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (restoredForPathRef.current === normalizedPath) return;

    let shouldRestore = false;
    try {
      const pendingTarget = sessionStorage.getItem(RESTORE_TARGET_KEY);
      const popstateTs = Number(sessionStorage.getItem(POPSTATE_TS_KEY) || '0');
      const isRecentPopstate = popstateTs > 0 && Date.now() - popstateTs < 2500;

      if (pendingTarget === normalizedPath || isRecentPopstate) {
        shouldRestore = true;
        if (pendingTarget === normalizedPath) {
          sessionStorage.removeItem(RESTORE_TARGET_KEY);
        }
        if (isRecentPopstate) {
          sessionStorage.removeItem(POPSTATE_TS_KEY);
        }
      }
    } catch {
      return;
    }

    if (!shouldRestore) return;
    restoredForPathRef.current = normalizedPath;

    let saved: StoredListState | null = null;
    try {
      const raw = sessionStorage.getItem(storageKey);
      if (raw) saved = JSON.parse(raw) as StoredListState;
    } catch {
      return;
    }

    if (!saved || saved.scrollY <= 0) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    isRestoringScrollRef.current = true;
    if (saved.visibleCount > initialCount) {
      skipInitialResetRef.current = true;
      setVisibleCount(Math.min(saved.visibleCount, totalItems || saved.visibleCount));
    }

    const targetY = saved.scrollY;
    const startTime = Date.now();
    let timer: ReturnType<typeof setInterval> | null = null;

    const tryScroll = () => {
      const maxScrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const elapsed = Date.now() - startTime;

      if (maxScrollable >= targetY - 20) {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      }

      // Keep syncing past the 280ms skeleton -> real cards swap and router scroll settle
      if (elapsed >= 420 && (maxScrollable >= targetY - 20 || elapsed > 1500)) {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
        isRestoringScrollRef.current = false;
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      }
    };

    requestAnimationFrame(tryScroll);
    timer = setInterval(tryScroll, 60);

    return () => {
      isRestoringScrollRef.current = false;
      if (timer) clearInterval(timer);
    };
  }, [normalizedPath, storageKey, initialCount, totalItems]);

  // Continuously persist scrollY while browsing (never clobbering active restore)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const persistState = () => {
      if (isRestoringScrollRef.current) return;
      try {
        sessionStorage.setItem(
          storageKey,
          JSON.stringify({
            visibleCount: visibleCountRef.current,
            scrollY: window.scrollY,
            updatedAt: Date.now(),
          })
        );
      } catch {
        // ignore storage errors
      }
    };

    let scrollTimer: ReturnType<typeof setTimeout> | null = null;
    const onScroll = () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(persistState, 100);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollTimer) clearTimeout(scrollTimer);
    };
  }, [storageKey]);

  // Keep saved visibleCount current whenever infinite scroll loads more batches
  useEffect(() => {
    if (typeof window === 'undefined' || isRestoringScrollRef.current) return;
    try {
      const raw = sessionStorage.getItem(storageKey);
      const existing: Partial<StoredListState> = raw ? JSON.parse(raw) : {};
      sessionStorage.setItem(
        storageKey,
        JSON.stringify({
          visibleCount,
          scrollY: existing.scrollY ?? window.scrollY,
          updatedAt: Date.now(),
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [visibleCount, storageKey]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    if (visibleCount >= totalItems) return;

    let timeoutId: NodeJS.Timeout | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setIsLoadingMore(true);
          if (timeoutId) clearTimeout(timeoutId);
          timeoutId = setTimeout(() => {
            setVisibleCount((prev) => Math.min(prev + batchSize, totalItems));
            setIsLoadingMore(false);
          }, 150);
        }
      },
      {
        root: null,
        rootMargin,
        threshold,
      }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [visibleCount, totalItems, batchSize, rootMargin, threshold]);

  return {
    visibleCount,
    setVisibleCount,
    resetCount,
    sentinelRef,
    isLoadingMore,
    hasMore: visibleCount < totalItems,
  };
}
