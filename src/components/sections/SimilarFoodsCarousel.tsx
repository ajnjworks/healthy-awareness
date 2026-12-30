'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getFoodUrl } from '../../utils/foodUrl';

import { localizePath, type SupportedLocale } from '../../i18n/config';

interface SimilarFoodItem {
  id: string;
  name: string;
  rating: number;
  image: string;
}

interface SimilarFoodsCarouselProps {
  similarFoods?: SimilarFoodItem[];
  locale?: SupportedLocale;
}

export const SimilarFoodsCarousel: React.FC<SimilarFoodsCarouselProps> = ({
  locale = 'en',
  similarFoods = [
    {
      id: 'banana',
      name: 'Banana',
      rating: 9.0,
      image: '/fruits/images/banana.webp',
    },
    {
      id: 'blueberry',
      name: 'Blueberry',
      rating: 8.7,
      image: '/fruits/images/blueberry.webp',
    },
    {
      id: 'orange',
      name: 'Orange',
      rating: 9.1,
      image: '/fruits/images/orange.webp',
    },
    {
      id: 'mango',
      name: 'Mango',
      rating: 8.9,
      image: '/fruits/images/mango.webp',
    },
    {
      id: 'pomegranate',
      name: 'Pomegranate',
      rating: 9.0,
      image: '/fruits/images/pomegranate.webp',
    },
    {
      id: 'strawberry',
      name: 'Strawberry',
      rating: 9.1,
      image: '/fruits/images/strawberry.webp',
    },
  ],
}) => {
  const router = useRouter();
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';

  if (!similarFoods || similarFoods.length === 0) {
    return null;
  }

  return (
    <section id="similar-foods" className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
          {isTa
            ? 'நீங்கள் விரும்பக்கூடிய ஒத்த உணவுகள்'
            : isHi
              ? 'समान खाद्य पदार्थ जो आपको पसंद आ सकते हैं'
              : isEs
                ? 'Alimentos Similares que Podrían Gustarte'
                : 'Similar Foods You May Like'}
        </h3>
      </div>

      {/* 6-Column Grid Layout matching 12-column full page width */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {similarFoods.map((item) => {
          const itemPath = localizePath(getFoodUrl(item.id), locale);
          return (
            <div
              key={item.id}
              role="link"
              tabIndex={0}
              aria-label={
                isTa
                  ? `${item.name} ஊட்டச்சத்து விவரங்களைக் காண்க`
                  : isHi
                    ? `${item.name} का पोषण विवरण देखें`
                    : isEs
                      ? `Ver detalles nutricionales de ${item.name}`
                      : `View ${item.name} nutrition details`
              }
              onClick={() => router.push(itemPath)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  router.push(itemPath);
                }
              }}
              className="group bg-white dark:bg-slate-900 rounded-3xl p-3 sm:p-3.5 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700 hover:-translate-y-1 transition-all duration-300 w-full cursor-pointer text-center space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-100/70 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/60 p-2 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
                  }}
                  className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-0.5">
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors line-clamp-2 min-h-[2rem] leading-snug">
                  {item.name}
                </h4>
                <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span>{(item.rating ?? 4.8).toFixed(1)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
