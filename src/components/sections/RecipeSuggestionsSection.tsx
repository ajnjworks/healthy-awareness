'use client';

import React from 'react';
import Link from 'next/link';
import { Clock, ArrowUpRight, ChefHat } from 'lucide-react';

import recipesRaw from '../../data/recipesData.json';
import esRecipesRaw from '../../data/locales/es/recipesData.json';
import { localizePath, type SupportedLocale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';

interface RawRecipe {
  id: string;
  title: string;
  category?: string;
  prepTime?: string;
  time?: string;
  servings?: string;
  calories?: string;
  difficulty?: string;
  tag?: string;
  description?: string;
  image?: string;
  badgeColor?: string;
}

interface NormalizedRecipe {
  id: string;
  title: string;
  category: string;
  prepTime: string;
  servings: string;
  calories: string;
  difficulty: string;
  description: string;
  image: string;
  badgeColor: string;
}

interface RecipeSuggestionsSectionProps {
  foodName?: string;
  recipes?: RawRecipe[];
  locale?: SupportedLocale;
}

export const RecipeSuggestionsSection: React.FC<RecipeSuggestionsSectionProps> = ({
  foodName,
  recipes: customRecipes,
  locale = 'en',
}) => {
  const dict = getDictionary(locale);
  const isEs = locale === 'es';
  const displayName = foodName || (isEs ? 'Alimentos Saludables' : 'Healthy Foods');

  const rawList: RawRecipe[] =
    customRecipes && customRecipes.length > 0
      ? customRecipes
      : ((isEs ? esRecipesRaw : recipesRaw) as RawRecipe[]);

  // Normalize fields across both dataset structures
  const normalizedRecipes: NormalizedRecipe[] = rawList.slice(0, 3).map((r, idx) => ({
    id: r.id || `recipe-${idx}`,
    title: r.title || `Nutritious ${displayName} Bowl`,
    category: r.category || 'Nutritious Bowl',
    prepTime: r.prepTime || r.time || '15 mins',
    servings: r.servings || '2 servings',
    calories: r.calories || '210 kcal',
    difficulty: r.difficulty || 'Easy',
    description:
      r.description ||
      `A delicious, nutrient-dense culinary recipe prepared with fresh ${displayName} for balanced daily energy, healthy digestion, and optimal cellular nourishment.`,
    image:
      r.image ||
      '/images/articles/clean-eating-schedule.webp',
    badgeColor:
      r.badgeColor ||
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800',
  }));

  return (
    <section id="recipes" className="scroll-mt-24 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5 w-full flex flex-col">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
            <ChefHat className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              {dict.recipes.title} {displayName}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {dict.recipes.subtitle}
            </p>
          </div>
        </div>
        <Link
          href={localizePath('/recipes', locale)}
          className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5 cursor-pointer"
        >
          {dict.recipes.exploreAll} <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 3 Recipe Cards Grid - Click navigates to dedicated recipe page */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {normalizedRecipes.map((recipe) => (
          <Link
            key={recipe.id}
            href={`/recipes/${recipe.id}`}
            className="group bg-slate-50/70 dark:bg-slate-800/40 rounded-2xl p-3.5 border border-slate-100 dark:border-slate-700/60 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all duration-300 flex flex-col justify-between space-y-3 cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="space-y-3">
              {/* Recipe Image Thumbnail */}
              <div className="relative h-36 w-full rounded-xl overflow-hidden shadow-xs bg-slate-100 dark:bg-slate-800">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      '/images/articles/clean-eating-schedule.webp';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-xs border ${recipe.badgeColor}`}>
                  {recipe.category}
                </span>
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-slate-900/80 text-white backdrop-blur-xs">
                  {recipe.difficulty}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-1">
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors flex items-center justify-between gap-1">
                  <span className="line-clamp-1">{recipe.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-600" />
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium line-clamp-2 leading-relaxed">
                  {recipe.description}
                </p>
              </div>
            </div>

            {/* Recipe Meta Info (Prep Time & Link prompt) */}
            <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                {recipe.prepTime}
              </span>
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-extrabold group-hover:translate-x-0.5 transition-transform">
                View Recipe &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
