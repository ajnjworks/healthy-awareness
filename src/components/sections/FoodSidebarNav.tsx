'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Home,
  PieChart,
  Shield,
  Clock,
  Utensils,
  BookOpen,
  GitCompare,
  HelpCircle,
} from 'lucide-react';

import { localizePath, type SupportedLocale } from '@/i18n/config';
import promoRecipeImages from '@/data/promoRecipeImages.json';
import {
  getPreservedHomeSelection,
  isPreservingHomeOnLocaleSwitch,
  updatePreservedHomeSelection,
} from '@/utils/localeScrollPreserver';
import { useVegMode } from '@/utils/vegMode';

interface PromoRecipeImage {
  image: string;
  alt: string;
  isVeg: boolean;
}

interface FoodSidebarNavProps {
  activeSection: string;
  onSectionClick: (id: string) => void;
  locale?: SupportedLocale;
}

export const FoodSidebarNav: React.FC<FoodSidebarNavProps> = ({
  activeSection,
  onSectionClick,
  locale = 'en',
}) => {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const [vegOnly] = useVegMode();
  const promoList = promoRecipeImages as PromoRecipeImage[];
  const [promo, setPromo] = useState<PromoRecipeImage>(
    () =>
      promoList[0] || {
        image: '/recipes/images/green-detox-smoothie.webp',
        alt: 'Green Detox Smoothie',
        isVeg: true,
      }
  );

  useEffect(() => {
    const pool = vegOnly ? promoList.filter((item) => item.isVeg) : promoList;
    if (pool.length === 0) return;

    const preserved = getPreservedHomeSelection();
    if (isPreservingHomeOnLocaleSwitch() && preserved.sidebarPromoImage) {
      const matched = pool.find((item) => item.image === preserved.sidebarPromoImage);
      if (matched) {
        setPromo(matched);
        return;
      }
    }

    const picked = pool[Math.floor(Math.random() * pool.length)];
    setPromo(picked);
    updatePreservedHomeSelection({ sidebarPromoImage: picked.image });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vegOnly]);

  const navItems = [
    { id: 'overview', label: isEs ? 'Resumen' : isHi ? 'सारांश' : isTa ? 'சுருக்கம்' : 'Overview', icon: <Home className="w-4 h-4" /> },
    { id: 'nutrition', label: isEs ? 'Nutrición' : isHi ? 'पोषण' : isTa ? 'ஊட்டச்சத்து' : 'Nutrition', icon: <PieChart className="w-4 h-4" /> },
    { id: 'benefits', label: isEs ? 'Beneficios' : isHi ? 'लाभ' : isTa ? 'நன்மைகள்' : 'Benefits', icon: <Shield className="w-4 h-4" /> },
    { id: 'best-time', label: isEs ? 'Mejor Hora' : isHi ? 'सही समय' : isTa ? 'உகந்த நேரம்' : 'Best Time', icon: <Clock className="w-4 h-4" /> },
    { id: 'how-to-eat', label: isEs ? 'Cómo Comerlo' : isHi ? 'कैसे खाएँ' : isTa ? 'உண்ணும் முறை' : 'How to Eat', icon: <Utensils className="w-4 h-4" /> },
    { id: 'recipes', label: isEs ? 'Recetas' : isHi ? 'व्यंजन' : isTa ? 'சமையல்' : 'Recipes', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'compare', label: isEs ? 'Comparar' : isHi ? 'तुलना' : isTa ? 'ஒப்பீடு' : 'Compare', icon: <GitCompare className="w-4 h-4" /> },
    { id: 'faqs', label: isEs ? 'Preguntas' : isHi ? 'प्रश्न' : isTa ? 'கேள்விகள்' : 'FAQs', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  return (
    <div className="sticky top-24 space-y-6">
      {/* Navigation List Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-3 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-1">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSectionClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <span className={isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Promotional Sidebar Card Widget */}
      <div className="bg-gradient-to-br from-emerald-50 to-green-100 dark:from-emerald-950/40 dark:to-slate-900 rounded-3xl p-5 border border-emerald-200 dark:border-emerald-800/60 shadow-xs relative overflow-hidden space-y-3">
        <h4 className="text-sm sm:text-base font-extrabold text-emerald-950 dark:text-emerald-200 leading-tight">
          {isEs
            ? 'Come sano hoy para un mejor mañana'
            : isHi
            ? 'बेहतर कल के लिए आज स्वस्थ भोजन चुनें'
            : isTa
            ? 'நலமான நாளைக்கு இன்றே ஆரோக்கிய உணவு'
            : 'Eat healthy today for a better tomorrow'}
        </h4>
        <Link
          href={localizePath('/recipes', locale)}
          className="block relative w-full aspect-16/9 rounded-2xl overflow-hidden shadow-xs border border-emerald-200 dark:border-emerald-800 group"
        >
          <img
            src={promo.image}
            alt={
              isEs
                ? 'Plato saludable y receta natural'
                : isHi
                ? 'पौष्टिक और स्वादिष्ट प्राकृतिक व्यंजन'
                : isTa
                ? 'ஆரோக்கியமான இயற்கை சமையல் உணவு'
                : promo.alt
            }
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/tips/tip-2-rainbow-plants.webp';
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
      </div>
    </div>
  );
};
