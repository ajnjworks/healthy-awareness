'use client';

import React from 'react';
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
      heroImage: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-rose-50/70 via-slate-50 to-amber-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('fish') || t.includes('seafood')) {
    return {
      icon: <Fish className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-sky-600 shadow-sky-600/20',
      badgeBg: 'bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-300',
      heroImage: 'https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-sky-50/70 via-slate-50 to-indigo-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('vegetable')) {
    return {
      icon: <Carrot className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-amber-600 shadow-amber-600/20',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300',
      heroImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-amber-50/70 via-slate-50 to-emerald-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('spinach') || t.includes('green') || t.includes('keerai')) {
    return {
      icon: <Leaf className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-emerald-600 shadow-emerald-600/20',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300',
      heroImage: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-emerald-50/70 via-slate-50 to-teal-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('millet') || t.includes('grain') || t.includes('cereal')) {
    return {
      icon: <Wheat className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-amber-600 shadow-amber-600/20',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300',
      heroImage: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-amber-50/70 via-slate-50 to-yellow-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('pulse') || t.includes('dal') || t.includes('legume')) {
    return {
      icon: <Sprout className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-emerald-600 shadow-emerald-600/20',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300',
      heroImage: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-emerald-50/70 via-slate-50 to-amber-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('dairy') || t.includes('milk')) {
    return {
      icon: <Milk className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-sky-500 shadow-sky-500/20',
      badgeBg: 'bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-300',
      heroImage: 'https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-sky-50/70 via-slate-50 to-blue-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('egg')) {
    return {
      icon: <Egg className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-amber-500 shadow-amber-500/20',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300',
      heroImage: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-amber-50/70 via-slate-50 to-orange-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('seed')) {
    return {
      icon: <Sprout className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-teal-600 shadow-teal-600/20',
      badgeBg: 'bg-teal-100 dark:bg-teal-950/80 text-teal-600 dark:text-teal-300',
      heroImage: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-teal-50/70 via-slate-50 to-emerald-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('nut') || t.includes('dry fruit')) {
    return {
      icon: <Nut className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-amber-700 shadow-amber-700/20',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300',
      heroImage: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-amber-50/70 via-slate-50 to-orange-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('oil')) {
    return {
      icon: <Droplets className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-yellow-600 shadow-yellow-600/20',
      badgeBg: 'bg-yellow-100 dark:bg-yellow-950/80 text-yellow-600 dark:text-yellow-300',
      heroImage: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-yellow-50/70 via-slate-50 to-amber-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('beverage') || t.includes('juice') || t.includes('drink')) {
    return {
      icon: <GlassWater className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-orange-500 shadow-orange-500/20',
      badgeBg: 'bg-orange-100 dark:bg-orange-950/80 text-orange-600 dark:text-orange-300',
      heroImage: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-orange-50/70 via-slate-50 to-amber-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('spice')) {
    return {
      icon: <Flame className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-red-600 shadow-red-600/20',
      badgeBg: 'bg-red-100 dark:bg-red-950/80 text-red-600 dark:text-red-300',
      heroImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-red-50/70 via-slate-50 to-amber-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }
  if (t.includes('grocery') || t.includes('pantry')) {
    return {
      icon: <ShoppingBag className="w-6 h-6 sm:w-8 sm:h-8" />,
      iconBg: 'bg-emerald-600 shadow-emerald-600/20',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300',
      heroImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-emerald-50/70 via-slate-50 to-teal-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
    };
  }

  // Default: Fruits
  return {
    icon: <Apple className="w-6 h-6 sm:w-8 sm:h-8" />,
    iconBg: 'bg-emerald-600 shadow-emerald-600/20',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300',
    heroImage: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=1000&q=80',
    gradient: 'from-emerald-50/60 via-slate-50 to-amber-50/40 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900',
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
    <section className={`bg-gradient-to-r ${visuals.gradient} rounded-3xl p-5 sm:p-8 lg:p-10 border border-slate-200/90 dark:border-slate-800 shadow-sm relative overflow-hidden w-full max-w-full`}>
      {/* Background Hero Graphic */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 lg:w-5/12 hidden md:block pointer-events-none overflow-hidden">
        <img
          src={activeHeroImage}
          alt={`${categoryTitle} banner`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=1000&q=80';
          }}
          className="w-full h-full object-cover object-left opacity-90 dark:opacity-40"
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
