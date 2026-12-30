'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChefHat, Clock, Flame, Utensils } from 'lucide-react';
import recipesRaw from '../../data/recipesData.json';
import esRecipesRaw from '../../data/locales/es/recipesData.json';
import hiRecipesRaw from '../../data/locales/hi/recipesData.json';
import taRecipesRaw from '../../data/locales/ta/recipesData.json';
import { localizePath, type SupportedLocale } from '../../i18n/config';
import {
  getPreservedHomeSelection,
  isPreservingHomeOnLocaleSwitch,
  updatePreservedHomeSelection,
} from '../../utils/localeScrollPreserver';

interface HomeRecipeItem {
  id: string;
  title: string;
  category: string;
  prepTime: string;
  calories?: string;
  difficulty?: string;
  tag: string;
  description: string;
  image: string;
  badgeColor: string;
}

interface HomeRecipesSectionProps {
  locale?: SupportedLocale;
}

export const HomeRecipesSection: React.FC<HomeRecipesSectionProps> = ({ locale = 'en' }) => {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const pool = (
    isEs ? esRecipesRaw : isHi ? hiRecipesRaw : isTa ? taRecipesRaw : recipesRaw
  ) as HomeRecipeItem[];
  const [featuredRecipes, setFeaturedRecipes] = useState<HomeRecipeItem[]>(() => pool.slice(0, 3));

  useEffect(() => {
    const preserved = getPreservedHomeSelection();
    if (isPreservingHomeOnLocaleSwitch() && Array.isArray(preserved.homeRecipeIds) && preserved.homeRecipeIds.length > 0) {
      const mapped = preserved.homeRecipeIds
        .map((id) => pool.find((r) => r.id === id))
        .filter((r): r is HomeRecipeItem => Boolean(r));
      if (mapped.length > 0) {
        setFeaturedRecipes(mapped.slice(0, 3));
        return;
      }
    }

    const next = [...pool];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    const chosen = next.slice(0, 3);
    setFeaturedRecipes(chosen);
    updatePreservedHomeSelection({ homeRecipeIds: chosen.map((r) => r.id) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);
  return (
    <section aria-labelledby="home-recipes-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-6">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/80 dark:border-emerald-800 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                <ChefHat aria-hidden="true" className="w-3.5 h-3.5" />
                <span>
                  {isEs ? 'Recetas de Alimentos Reales' : isHi ? 'प्राकृतिक आहार व्यंजन' : isTa ? 'இயற்கை உணவு சமையல்' : 'Whole-Food Recipes'}
                </span>
              </div>
              <h2
                id="home-recipes-heading"
                className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight"
              >
                {isEs
                  ? 'Recetas Saludables y Sencillas'
                  : isHi
                  ? 'सरल और पौष्टिक व्यंजन'
                  : isTa
                  ? 'எளிய மற்றும் சத்தான ஆரோக்கிய சமையல்'
                  : 'Healthy Recipes Made Simple'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium max-w-2xl">
                {isEs
                  ? 'Platos equilibrados, batidos, sopas y meriendas rápidas con ingredientes naturales.'
                  : isHi
                  ? 'ताज़ी व प्राकृतिक सामग्री से तैयार संतुलित बाउल, स्मूदी, सूप और हल्के स्नैक्स।'
                  : isTa
                  ? 'இயற்கை பொருட்களால் விரைவாகத் தயாரிக்கக்கூடிய சமச்சீர் உணவுகள், ஸ்மூத்தி, சூப் மற்றும் சிற்றுண்டிகள்.'
                  : 'Quick, balanced bowls, smoothies, soups, and snacks crafted from whole natural ingredients.'}
              </p>
            </div>

            <Link
              href={localizePath('/recipes', locale)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors shrink-0"
            >
              <span>
                {isEs
                  ? 'Explorar Recetas Saludables'
                  : isHi
                  ? 'सभी पौष्टिक व्यंजन देखें'
                  : isTa
                  ? 'அனைத்து சமையல் குறிப்புகளையும் காண்க'
                  : 'Browse Healthy Recipes'}
              </span>
              <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </Link>
          </div>

          {/* 3 Featured Recipe Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredRecipes.map((recipe) => {
              const isScene = recipe.image.startsWith('/recipes/images/') || recipe.image.startsWith('/images/');
              return (
                <Link
                  key={recipe.id}
                  href={localizePath(`/recipes/${recipe.id}`, locale)}
                  className="group bg-slate-50/70 dark:bg-slate-800/40 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 hover:border-emerald-300 dark:hover:border-emerald-700 overflow-hidden shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Card Thumbnail */}
                    <div
                      className={`relative h-44 w-full overflow-hidden ${
                        isScene ? 'bg-slate-100 dark:bg-slate-800' : 'bg-white'
                      }`}
                    >
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        loading="lazy"
                        className={`w-full h-full ${
                          isScene ? 'object-cover' : 'object-contain p-2'
                        } group-hover:scale-105 transition-transform duration-500`}
                      />
                      <span
                        className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-2xs ${recipe.badgeColor}`}
                      >
                        {recipe.category}
                      </span>
                      {recipe.difficulty && (
                        <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-slate-900/80 text-white backdrop-blur-xs">
                          {recipe.difficulty}
                        </span>
                      )}
                    </div>

                    {/* Card Details */}
                    <div className="p-4 space-y-1.5">
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                        {recipe.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-medium line-clamp-2 leading-relaxed">
                        {recipe.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Metadata */}
                  <div className="px-4 pb-4 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{recipe.prepTime}</span>
                    </span>
                    {recipe.calories ? (
                      <span className="flex items-center gap-1">
                        <Flame aria-hidden="true" className="w-3.5 h-3.5 text-amber-500" />
                        <span>{recipe.calories}</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Utensils aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>{recipe.tag}</span>
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
