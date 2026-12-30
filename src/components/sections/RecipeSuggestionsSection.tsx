'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Clock, ArrowUpRight, ChefHat, AlertTriangle, PlusCircle } from 'lucide-react';

import recipesRaw from '../../data/recipesData.json';
import esRecipesRaw from '../../data/locales/es/recipesData.json';
import hiRecipesRaw from '../../data/locales/hi/recipesData.json';
import taRecipesRaw from '../../data/locales/ta/recipesData.json';
import { localizePath, type SupportedLocale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';
import {
  getPreservedHomeSelection,
  isPreservingHomeOnLocaleSwitch,
  updatePreservedHomeSelection,
} from '../../utils/localeScrollPreserver';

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
  recipes?: Array<Partial<RawRecipe>>;
  locale?: SupportedLocale;
  isWarning?: boolean;
}

export const RecipeSuggestionsSection: React.FC<RecipeSuggestionsSectionProps> = ({
  foodName,
  recipes: customRecipes,
  locale = 'en',
  isWarning = false,
}) => {
  const dict = getDictionary(locale);
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const displayName = foodName || (isEs ? 'Alimentos Saludables' : isHi ? 'स्वस्थ आहार' : isTa ? 'ஆரோக்கிய உணவுகள்' : 'Healthy Foods');

  const validCustomRecipes = (customRecipes || []).filter(
    (r): r is RawRecipe => Boolean(r && typeof r === 'object' && r.id && r.title)
  );
  const defaultPool = (isEs ? esRecipesRaw : isHi ? hiRecipesRaw : isTa ? taRecipesRaw : recipesRaw) as RawRecipe[];
  const [shuffledFallback, setShuffledFallback] = useState<RawRecipe[]>(() => defaultPool.slice(0, 3));

  useEffect(() => {
    const preserved = getPreservedHomeSelection();
    if (
      isPreservingHomeOnLocaleSwitch() &&
      Array.isArray(preserved.suggestionRecipeIds) &&
      preserved.suggestionRecipeIds.length > 0
    ) {
      const mapped = preserved.suggestionRecipeIds
        .map((id) => defaultPool.find((r) => r.id === id))
        .filter((r): r is RawRecipe => Boolean(r));
      if (mapped.length > 0) {
        setShuffledFallback(mapped.slice(0, 3));
        return;
      }
    }

    const pool = [...defaultPool];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const chosen = pool.slice(0, 3);
    setShuffledFallback(chosen);
    updatePreservedHomeSelection({ suggestionRecipeIds: chosen.map((r) => r.id) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, foodName]);

  if (isWarning) {
    return (
      <section
        id="recipes"
        className="scroll-mt-24 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-rose-200/80 dark:border-rose-900/50 shadow-sm space-y-5 w-full flex flex-col justify-between"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
              <ChefHat className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                {dict.recipes.title} {displayName}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {isEs
                  ? 'Orientación culinaria y nutricional'
                  : isHi
                    ? 'पाककला और पोषण मार्गदर्शन'
                    : isTa
                    ? 'சமையல் மற்றும் ஊட்டச்சத்து வழிகாட்டுதல்'
                    : 'Culinary nutrition & health guidance'}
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

        <div className="flex-1 rounded-2xl border border-rose-200/70 dark:border-rose-900/40 bg-rose-50/60 dark:bg-rose-950/20 p-6 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-11 h-11 rounded-full bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1 max-w-md">
            <p className="text-sm font-extrabold text-slate-900 dark:text-white">
              {isEs
                ? `Lo sentimos, no se recomiendan recetas saludables con ${displayName}.`
                : isHi
                  ? `क्षमा करें, ${displayName} के साथ कोई स्वास्थ्यवर्धक व्यंजन अनुशंसित नहीं है।`
                  : isTa
                  ? `மன்னிக்கவும், ${displayName} கொண்டு ஆரோக்கிய சமையல் பரிந்துரைக்கப்படவில்லை.`
                  : `Sorry, no healthy recipes are recommended with ${displayName}.`}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
              {isEs
                ? 'Este producto conlleva una advertencia de salud, refinamiento o moderación. Elige alternativas integrales de nuestro directorio de recetas.'
                : isHi
                  ? 'इस उत्पाद के लिए स्वास्थ्य, प्रोसेसिंग या सीमित मात्रा की चेतावनी है। कृपया हमारे रेसिपी संग्रह से साबुत व प्राकृतिक विकल्प चुनें।'
                  : isTa
                  ? 'இந்தப் பொருளுக்கு ஆரோக்கியம் அல்லது அளவு கட்டுப்பாடு குறித்த எச்சரிக்கை உள்ளது. எங்கள் சமையல் தொகுப்பிலிருந்து இயற்கை மாற்றுகளைத் தேர்ந்தெடுக்கவும்.'
                  : 'This item carries a health, refinement, or moderation warning. Choose whole, minimally processed alternatives from our recipe directory instead.'}
            </p>
          </div>
          <Link
            href={localizePath('/recipes', locale)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors shadow-xs"
          >
            <span>{isEs ? 'Ver Recetas Saludables' : isHi ? 'पौष्टिक व्यंजन देखें' : isTa ? 'ஆரோக்கிய சமையலைக் காண்க' : 'Browse Healthy Recipes'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    );
  }

  const rawList: RawRecipe[] =
    validCustomRecipes.length > 0 ? validCustomRecipes : shuffledFallback;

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
      r.image &&
        (r.image.startsWith('/recipes/images/') || r.image.startsWith('/beverages/images/'))
        ? r.image
        : '/recipes/images/healthy-recipes-placeholder.webp',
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
            href={localizePath(`/recipes/${recipe.id}`, locale)}
            className="group bg-slate-50/70 dark:bg-slate-800/40 rounded-2xl p-3.5 border border-slate-100 dark:border-slate-700/60 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all duration-300 flex flex-col justify-between space-y-3 cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="space-y-3">
              {/* Recipe Image Thumbnail */}
              <div className="relative h-36 w-full rounded-xl overflow-hidden shadow-xs bg-white dark:bg-slate-900">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      '/recipes/images/healthy-recipes-placeholder.webp';
                  }}
                  className={`w-full h-full ${recipe.image === '/recipes/images/healthy-recipes-placeholder.webp' ||
                    recipe.image.startsWith('/beverages/images/') ||
                    recipe.image.startsWith('/groceries/images/')
                    ? 'object-contain p-1.5 bg-white'
                    : 'object-cover'
                    } group-hover:scale-105 transition-transform duration-500`}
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
                {isEs ? 'Ver Receta' : isHi ? 'रेसिपी देखें' : isTa ? 'சமையலைக் காண்க' : 'View Recipe'} &rarr;
              </span>
            </div>
          </Link>
        ))}

        {normalizedRecipes.length < 3 && (
          <Link
            href={`${localizePath('/contact-us', locale)}?topic=recipe&food=${encodeURIComponent(displayName)}`}
            className={`group rounded-2xl p-5 border-2 border-dashed border-emerald-200/90 dark:border-emerald-800/70 bg-gradient-to-br from-emerald-50/75 via-white to-teal-50/50 dark:from-emerald-950/30 dark:via-slate-800/40 dark:to-teal-950/30 hover:border-emerald-400 dark:hover:border-emerald-600 transition-all duration-300 flex flex-col justify-between gap-4 shadow-xs hover:shadow-md ${
              normalizedRecipes.length === 1 ? 'md:col-span-2' : 'md:col-span-1'
            }`}
          >
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-950/80 border border-emerald-200/80 dark:border-emerald-800 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300 w-fit">
                <PlusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isEs
                    ? 'Aporte Comunitario'
                    : isHi
                    ? 'समुदाय योगदान'
                    : isTa
                    ? 'சமையல் பகிர்வு'
                    : 'Community Recipe'}
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                {isEs
                  ? `¿Tienes una receta saludable con ${displayName}?`
                  : isHi
                  ? `${displayName} से जुड़ी कोई पौष्टिक रेसिपी साझा करें?`
                  : isTa
                  ? `${displayName} கொண்டு சத்தான சமையல் குறிப்பு உள்ளதா?`
                  : `Have a healthy ${displayName} recipe?`}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {isEs
                  ? 'Envíanos tu plato nutritivo favorito a través de nuestra página de contacto y revisaremos incluirlo aquí.'
                  : isHi
                  ? 'हमसे संपर्क पेज के ज़रिए अपनी पसंदीदा स्वस्थ रेसिपी भेजें — चुनिंदा व्यंजन यहाँ शामिल किए जाएँगे।'
                  : isTa
                  ? 'உங்களுக்குத் தெரிந்த ஆரோக்கியமான சமையல் குறிப்பைத் தொடர்புப் பக்கம் வழியாகப் பகிருங்கள்; சிறந்தவை இங்கு இடம்பெறும்.'
                  : 'Share your favorite nutritious dish via our Contact Us page and our editorial team will review featuring it here.'}
              </p>
            </div>
            <div className="pt-2 border-t border-emerald-200/60 dark:border-emerald-800/60 flex items-center justify-between text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
              <span>
                {isEs
                  ? 'Enviar una Receta'
                  : isHi
                  ? 'रेसिपी भेजें'
                  : isTa
                  ? 'சமையல் குறிப்பைச் சமர்ப்பிக்க'
                  : 'Submit a Recipe'}
              </span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
            </div>
          </Link>
        )}
      </div>
    </section>
  );
};
