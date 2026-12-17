'use client';

import React from 'react';
import { withBasePath } from '../../utils/shareUtils';
import {
  Apple,
  Award,
  Beef,
  Carrot,
  Droplets,
  Egg,
  Fish,
  Flame,
  GlassWater,
  Leaf,
  Milk,
  Nut,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Wheat,
} from 'lucide-react';

interface FoodListingBannerProps {
  categoryTitle?: string;
  categoryDescription?: string;
  itemCountText?: string;
  categoryIcon?: React.ReactNode;
  heroImage?: string;
}

function getCategoryVisuals(title: string) {
  const t = (title || '').toLowerCase();

  if (t.includes('meat') || t.includes('poultry')) {
    return {
      icon: <Beef className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-rose-600 shadow-rose-600/20',
      badgeBg: 'bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-300',
      heroImage: '/images/banners/meats.webp',
    };
  }
  if (t.includes('fish') || t.includes('seafood')) {
    return {
      icon: <Fish className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-sky-600 shadow-sky-600/20',
      badgeBg: 'bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-300',
      heroImage: '/images/banners/fishes.webp',
    };
  }
  if (t.includes('vegetable')) {
    return {
      icon: <Carrot className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-amber-600 shadow-amber-600/20',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300',
      heroImage: '/images/banners/vegetables.webp',
    };
  }
  if (t.includes('sprout') || t.includes('microgreen')) {
    return {
      icon: <Sprout className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-emerald-600 shadow-emerald-600/20',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300',
      heroImage: '/images/banners/sprouts.webp',
    };
  }
  if (t.includes('spinach') || /\bgreens?\b/.test(t) || t.includes('keerai')) {
    return {
      icon: <Leaf className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-emerald-600 shadow-emerald-600/20',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300',
      heroImage: '/images/banners/greens.webp',
    };
  }
  if (t.includes('millet')) {
    return {
      icon: <Wheat className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-amber-600 shadow-amber-600/20',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300',
      heroImage: '/images/banners/millets.webp',
    };
  }
  if (t.includes('grain') || t.includes('cereal')) {
    return {
      icon: <Wheat className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-amber-600 shadow-amber-600/20',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300',
      heroImage: '/images/banners/grains-cereals.webp',
    };
  }
  if (t.includes('pulse') || t.includes('dal') || t.includes('legume')) {
    return {
      icon: <Sprout className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-emerald-600 shadow-emerald-600/20',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300',
      heroImage: '/images/banners/pulses.webp',
    };
  }
  if (t.includes('dairy') || t.includes('milk')) {
    return {
      icon: <Milk className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-sky-500 shadow-sky-500/20',
      badgeBg: 'bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-300',
      heroImage: '/images/banners/dairy.webp',
    };
  }
  if (/\beggs?\b/.test(t)) {
    return {
      icon: <Egg className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-amber-500 shadow-amber-500/20',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300',
      heroImage: '/images/banners/eggs.webp',
    };
  }
  if (/\bnuts?\b/.test(t) || t.includes('dry fruit')) {
    return {
      icon: <Nut className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-amber-700 shadow-amber-700/20',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300',
      heroImage: '/images/banners/nuts-seeds.webp',
    };
  }
  if (/\bseeds?\b/.test(t)) {
    return {
      icon: <Sprout className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-teal-600 shadow-teal-600/20',
      badgeBg: 'bg-teal-100 dark:bg-teal-950/80 text-teal-600 dark:text-teal-300',
      heroImage: '/images/banners/seeds.webp',
    };
  }
  if (/\boils?\b/.test(t)) {
    return {
      icon: <Droplets className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-yellow-600 shadow-yellow-600/20',
      badgeBg: 'bg-yellow-100 dark:bg-yellow-950/80 text-yellow-600 dark:text-yellow-300',
      heroImage: '/images/banners/cooking-oils.webp',
    };
  }
  if (t.includes('beverage') || t.includes('juice') || t.includes('drink')) {
    return {
      icon: <GlassWater className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-orange-500 shadow-orange-500/20',
      badgeBg: 'bg-orange-100 dark:bg-orange-950/80 text-orange-600 dark:text-orange-300',
      heroImage: '/images/banners/beverages.webp',
    };
  }
  if (t.includes('spice')) {
    return {
      icon: <Flame className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-red-600 shadow-red-600/20',
      badgeBg: 'bg-red-100 dark:bg-red-950/80 text-red-600 dark:text-red-300',
      heroImage: '/images/banners/spices.webp',
    };
  }
  if (t.includes('sweetener') || t.includes('sugar')) {
    return {
      icon: <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-purple-600 shadow-purple-600/20',
      badgeBg: 'bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-300',
      heroImage: '/images/banners/sweeteners.webp',
    };
  }
  if (t.includes('grocer') || t.includes('pantry')) {
    return {
      icon: <ShoppingBag className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-emerald-600 shadow-emerald-600/20',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300',
      heroImage: '/images/banners/groceries.webp',
    };
  }

  // Default: Fruits
  return {
    icon: <Apple className="w-6 h-6 sm:w-8 sm:h-8" />,
    iconBg: 'bg-emerald-600 shadow-emerald-600/20',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300',
    heroImage: '/images/banners/fruits.webp',
  };
}

export const FoodListingBanner: React.FC<FoodListingBannerProps> = ({
  categoryTitle = 'Fruits',
  categoryDescription = "Nature's sweetest gifts! Packed with vitamins, minerals, antioxidants and fiber for a healthier you.",
  itemCountText = '30+ Fruits',
  categoryIcon,
  heroImage,
}) => {
  const visuals = getCategoryVisuals(categoryTitle);
  const activeIcon = categoryIcon || visuals.icon;
  const activeHeroImage = heroImage || visuals.heroImage;

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-8 lg:p-10 border border-slate-200/90 dark:border-slate-800 shadow-sm relative overflow-hidden w-full max-w-full">
      {/* Full-Width White-Merged Right-Subject Banner */}
      <div className="absolute inset-0 hidden md:block pointer-events-none overflow-hidden">
        <img
          src={withBasePath(activeHeroImage)}
          alt={`${categoryTitle} banner`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = withBasePath('/images/banners/fruits.webp');
          }}
          className="w-full h-full object-cover object-right opacity-100 dark:opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-white via-white/85 to-transparent dark:from-slate-900 dark:via-slate-900/90 dark:to-transparent"
        />
      </div>

      <div className="relative z-10 max-w-2xl space-y-4 sm:space-y-6">
        {/* Title & Icon Header */}
        <div className="flex items-start gap-3 sm:gap-4">
          <div className={`p-2.5 sm:p-3.5 rounded-2xl ${visuals.iconBg} text-white shadow-md shrink-0`}>
            {activeIcon}
          </div>
          <div className="space-y-1 sm:space-y-2 min-w-0">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight break-words">
              {categoryTitle}
            </h1>
            <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-xl">
              {categoryDescription}
            </p>
          </div>
        </div>

        {/* 3 Stat Badges */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1 sm:pt-2">
          <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-xs">
            <div className={`p-1 sm:p-1.5 rounded-xl ${visuals.badgeBg} shrink-0`}>
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="text-xs">
              <span className="font-extrabold text-slate-900 dark:text-white">{itemCountText}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-xs">
            <div className="p-1 sm:p-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300 shrink-0">
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
              Research Based Information
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-xs">
            <div className="p-1 sm:p-1.5 rounded-xl bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-300 shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="text-xs">
              <span className="font-extrabold text-slate-900 dark:text-white">100%</span>
              <span className="text-slate-500 dark:text-slate-400 ml-1 font-semibold">Reliable</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
