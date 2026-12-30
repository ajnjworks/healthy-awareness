'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  consumeLocaleScrollSnapshot,
  computeTargetScrollY,
} from '@/utils/localeScrollPreserver';

/**
 * Restores the visitor's scroll position / nearest section anchor after
 * switching languages in the Navbar.
 */
export function LocaleScrollRestorer() {
  const pathname = usePathname() || '/';

  useEffect(() => {
    const snapshot = consumeLocaleScrollSnapshot(pathname);
    if (!snapshot) return;

    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };

    window.addEventListener('wheel', cancel, { passive: true, once: true });
    window.addEventListener('touchstart', cancel, { passive: true, once: true });

    const apply = () => {
      if (cancelled) return;
      const y = computeTargetScrollY(snapshot);
      window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
    };

    const rafId = window.requestAnimationFrame(apply);
    const timers = [50, 150, 320, 520].map((ms) => window.setTimeout(apply, ms));

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
    };
  }, [pathname]);

  return null;
}
