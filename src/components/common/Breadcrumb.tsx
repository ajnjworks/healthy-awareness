'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { markScrollRestore } from '../../utils/useInfiniteScroll';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  homeLabel?: string;
  homeHref?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  homeLabel = 'Home',
  homeHref = '/',
}) => {
  return (
    <nav aria-label="Breadcrumb" className="min-w-0 max-w-full">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 min-w-0 max-w-full list-none p-0 m-0">
        <li>
          <Link href={homeHref} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            {homeLabel}
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="inline-flex items-center gap-1.5 min-w-0 max-w-full">
              <ChevronRight aria-hidden="true" className="w-3.5 h-3.5 opacity-60 text-slate-400 shrink-0" />
              {isLast || !item.path ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="text-emerald-700 dark:text-emerald-400 font-bold truncate"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.path}
                  scroll={false}
                  onClick={() => {
                    const hasSaved = markScrollRestore(item.path);
                    if (!hasSaved && typeof window !== 'undefined') {
                      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
                    }
                  }}
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors truncate"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
