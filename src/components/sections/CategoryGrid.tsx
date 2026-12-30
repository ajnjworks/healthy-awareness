'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../../data/foodsData';
import { CategoryCard } from './CategoryCard';
import type { SupportedLocale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';
import { isNonVegCategorySlug, useVegMode } from '../../utils/vegMode';

interface CategoryGridProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  locale?: SupportedLocale;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  selectedCategory,
  onSelectCategory,
  locale = 'en',
}) => {
  const dict = getDictionary(locale);
  const [vegOnly] = useVegMode();
  const visibleCategories = vegOnly
    ? CATEGORIES.filter((cat) => !isNonVegCategorySlug(cat.id))
    : CATEGORIES;
  const categoryNames =
    locale !== 'en' && 'categoryNames' in dict
      ? (dict as { categoryNames: Record<string, string> }).categoryNames
      : undefined;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons]);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(260, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative group/slider">
          {/* Left Slider Arrow */}
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label={
              locale === 'es'
                ? 'Desplazar categorías a la izquierda'
                : locale === 'hi'
                ? 'श्रेणियाँ बाईं ओर स्क्रॉल करें'
                : locale === 'ta'
                ? 'பிரிவுகளை இடதுபுறம் நகர்த்தவும்'
                : 'Scroll categories left'
            }
            disabled={!canScrollLeft}
            className={`absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 shadow-lg border border-slate-200/90 dark:border-slate-700 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-slate-700 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200 cursor-pointer ${
              canScrollLeft
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-90 pointer-events-none'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Horizontal Scrollable Category Track */}
          <div
            ref={scrollRef}
            onScroll={updateScrollButtons}
            className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-1.5 px-0.5"
          >
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="w-[138px] sm:w-[152px] lg:w-[162px] shrink-0 snap-start"
              >
                <CategoryCard
                  category={{
                    ...category,
                    name: categoryNames?.[category.id] ?? category.name,
                  }}
                  isSelected={selectedCategory === category.id}
                  onSelect={onSelectCategory}
                />
              </div>
            ))}
          </div>

          {/* Right Slider Arrow */}
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label={
              locale === 'es'
                ? 'Desplazar categorías a la derecha'
                : locale === 'hi'
                ? 'श्रेणियाँ दाईं ओर स्क्रॉल करें'
                : locale === 'ta'
                ? 'பிரிவுகளை வலதுபுறம் நகர்த்தவும்'
                : 'Scroll categories right'
            }
            disabled={!canScrollRight}
            className={`absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-100 shadow-lg border border-slate-200/90 dark:border-slate-700 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-slate-700 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200 cursor-pointer ${
              canScrollRight
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-90 pointer-events-none'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
