'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Download } from 'lucide-react';
import { FoodComparison } from '../../types/food';
import { localizePath, type SupportedLocale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';
import {
  buildComparedFoodFromSummary,
  buildComparisonVerdict,
  type ComparedFoodData,
} from '../../utils/comparisonVerdict';
import { ShareComparisonModal } from '../modals/ShareComparisonModal';

interface FoodComparisonCardProps {
  target: FoodComparison;
  competitor: FoodComparison;
  comparedTarget?: ComparedFoodData;
  comparedCompetitor?: ComparedFoodData;
  locale?: SupportedLocale;
}

const defaultTarget: FoodComparison = {
  id: 'target',
  name: 'Current Food',
  serving: 'Per 100g',
  image: '/images/almonds-bowl.webp',
  calories: 52,
  protein: '0.3 g',
  fiber: '2.4 g',
  omega3: 'Low',
  bestFor: 'Daily Nutrition',
};

const defaultCompetitor: FoodComparison = {
  id: 'competitor',
  name: 'Comparison Food',
  serving: 'Per 100g',
  image: '/dairy/images/whole-milk.webp',
  calories: 60,
  protein: '3.2 g',
  fiber: '0.0 g',
  omega3: 'Low',
  bestFor: 'Bone Health',
};

// Distinct fallback benchmarks if target and competitor ever collide
const FALLBACK_BENCHMARKS: Record<string, FoodComparison> = {
  walnuts: {
    id: 'walnuts',
    name: 'Walnuts',
    serving: 'Per 100g raw',
    image: '/images/walnuts-bowl.webp',
    calories: 654,
    protein: '15.2 g',
    fiber: '6.7 g',
    omega3: 'Very High',
    bestFor: 'Brain & Cardiovascular Vitality',
  },
  almonds: {
    id: 'almonds',
    name: 'Almonds',
    serving: 'Per 100g raw',
    image: '/images/almonds-bowl.webp',
    calories: 579,
    protein: '21.2 g',
    fiber: '12.5 g',
    omega3: 'Vitamin E Rich',
    bestFor: 'Daily Wellness & Nutrition',
  },
  spinach: {
    id: 'spinach',
    name: 'Spinach',
    serving: 'Per 100g raw',
    image: '/greens/images/spinach.webp',
    calories: 23,
    protein: '2.9 g',
    fiber: '2.2 g',
    omega3: 'Moderate',
    bestFor: 'Iron & Immune Defense',
  },
  salmon: {
    id: 'salmon',
    name: 'Salmon',
    serving: 'Per 100g raw',
    image: '/fishes/images/salmon.webp',
    calories: 208,
    protein: '20.4 g',
    fiber: '0 g',
    omega3: 'Very High',
    bestFor: 'Omega-3 EPA/DHA & Lean Protein',
  },
  oats: {
    id: 'oats',
    name: 'Oats',
    serving: 'Per 100g',
    image: '/groceries/images/oats.webp',
    calories: 389,
    protein: '16.9 g',
    fiber: '10.6 g',
    omega3: 'Moderate',
    bestFor: 'Beta-Glucan Fiber & Satiety',
  },
};

export const FoodComparisonCard: React.FC<FoodComparisonCardProps> = ({
  target,
  competitor,
  comparedTarget,
  comparedCompetitor,
  locale = 'en',
}) => {
  const dict = getDictionary(locale);
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const [isStatusCardOpen, setIsStatusCardOpen] = useState(false);
  const t = { ...defaultTarget, ...target };
  let comp = { ...defaultCompetitor, ...competitor };

  // Safety check: ensure target and competitor are never identical
  const tName = (t.name || '').toLowerCase().trim();
  const compName = (comp.name || '').toLowerCase().trim();

  if (t.id === comp.id || tName === compName) {
    if (tName.includes('almond')) {
      comp = FALLBACK_BENCHMARKS.walnuts;
    } else if (tName.includes('broccoli')) {
      comp = FALLBACK_BENCHMARKS.spinach;
    } else if (tName.includes('chicken') || tName.includes('meat') || tName.includes('fish')) {
      comp = FALLBACK_BENCHMARKS.salmon;
    } else if (tName.includes('bread') || tName.includes('grain')) {
      comp = FALLBACK_BENCHMARKS.oats;
    } else {
      comp = FALLBACK_BENCHMARKS.walnuts;
    }
  }

  const comparePath = `${localizePath('/compare-foods', locale)}?foodA=${encodeURIComponent(t.id || 'almonds')}&foodB=${encodeURIComponent(comp.id || 'walnuts')}`;

  const comparedA = useMemo(
    () => comparedTarget || buildComparedFoodFromSummary(t),
    [comparedTarget, t.id, t.name, t.image, t.calories, t.protein, t.fiber, t.bestFor]
  );
  const comparedB = useMemo(
    () => comparedCompetitor || buildComparedFoodFromSummary(comp),
    [comparedCompetitor, comp.id, comp.name, comp.image, comp.calories, comp.protein, comp.fiber, comp.bestFor]
  );
  const comparisonVerdict = useMemo(
    () => buildComparisonVerdict(comparedA, comparedB),
    [comparedA, comparedB]
  );

  return (
    <section id="compare" className="scroll-mt-24 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
          {dict.comparison.title}
        </h3>
        <div className="flex items-center gap-2.5">
          <div className="relative group/comparestatus">
            <button
              type="button"
              onClick={() => setIsStatusCardOpen(true)}
              aria-label={
                isEs
                  ? `Descargar Tarjeta de Comparación para ${t.name} vs ${comp.name}`
                  : isHi
                  ? `${t.name} बनाम ${comp.name} का तुलना स्टेटस कार्ड डाउनलोड करें`
                  : `Download WhatsApp, Instagram & Facebook Compare Status Card comparing ${t.name} vs ${comp.name}`
              }
              className="status-card-glow inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-emerald-400/80 dark:border-emerald-500/80 bg-emerald-50 dark:bg-emerald-950/80 text-[11px] font-extrabold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {isEs ? 'Tarjeta de Comparación' : isHi ? 'तुलना स्टेटस कार्ड' : isTa ? 'ஒப்பீட்டு நிலை அட்டை' : 'Compare Status Card'}
              </span>
            </button>

            <div
              role="tooltip"
              className="pointer-events-none absolute top-full right-0 mt-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold whitespace-nowrap shadow-lg border border-slate-700/70 opacity-0 -translate-y-1 group-hover/comparestatus:opacity-100 group-hover/comparestatus:translate-y-0 group-focus-within/comparestatus:opacity-100 group-focus-within/comparestatus:translate-y-0 transition-all duration-150 z-30"
            >
              {isEs
                ? 'Tarjeta de Comparación para WhatsApp / Instagram / Facebook'
                : isHi
                ? 'WhatsApp / Instagram / Facebook तुलना स्टेटस कार्ड'
                : isTa
                ? 'WhatsApp / Instagram / Facebook ஒப்பீட்டு நிலை அட்டை'
                : 'WhatsApp / Instagram / Facebook Compare Status Card'}
            </div>
          </div>

          <Link
            href={comparePath}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            {isEs ? 'Comparación Completa' : isHi ? 'पूरी तुलना देखें' : isTa ? 'முழு ஒப்பீடு காண்க' : 'Full Comparison'} <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Side by side food header with VS badge aligned with table columns below */}
      <div className="relative grid grid-cols-12 gap-2 items-center bg-amber-50/70 dark:bg-amber-950/30 p-4 rounded-2xl border border-amber-100 dark:border-amber-900/40 text-center">
        {/* Left Spacer / Label */}
        <div className="col-span-4 text-left pl-1 hidden sm:block">
          <span className="text-xs font-bold text-amber-800/60 dark:text-amber-300/60 uppercase tracking-wider">{dict.comparison.title}</span>
        </div>

        {/* Target Food - Column 5 to 8 */}
        <div className="col-span-6 sm:col-span-4 flex flex-col items-center space-y-1">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-emerald-500 shadow-xs bg-white dark:bg-slate-800 p-1 flex items-center justify-center">
            <img
              src={t.image}
              alt={t.name}
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
              }}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-sm font-extrabold text-slate-900 dark:text-white">{t.name}</span>
          <span className="text-[11px] font-semibold text-slate-500">{t.serving}</span>
        </div>

        {/* VS Badge Floating Centered Between Target and Competitor Foods */}
        <div className="absolute left-1/2 sm:left-[66.666%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-600 text-white font-black text-[10px] sm:text-xs flex items-center justify-center shadow-md border-2 border-white dark:border-slate-900">
            {dict.comparison.vs}
          </div>
        </div>

        {/* Competitor Food - Column 9 to 12 */}
        <div className="col-span-6 sm:col-span-4 flex flex-col items-center space-y-1">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-amber-400 shadow-xs bg-white dark:bg-slate-800 p-1 flex items-center justify-center">
            <img
              src={comp.image}
              alt={comp.name}
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
              }}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-sm font-extrabold text-slate-900 dark:text-white">{comp.name}</span>
          <span className="text-[11px] font-semibold text-slate-500">{comp.serving}</span>
        </div>
      </div>

      {/* Comparison Attribute Table */}
      <div className="space-y-1.5 text-xs sm:text-sm font-medium pt-1">
        <div className="grid grid-cols-12 py-2 border-b border-slate-100 dark:border-slate-800/80 items-center">
          <span className="col-span-4 text-slate-500 font-semibold">{dict.comparison.calories}</span>
          <span className="col-span-4 font-extrabold text-center text-slate-900 dark:text-white">{t.calories} kcal</span>
          <span className="col-span-4 font-bold text-center text-slate-600 dark:text-slate-300">{comp.calories} kcal</span>
        </div>

        <div className="grid grid-cols-12 py-2 border-b border-slate-100 dark:border-slate-800/80 items-center">
          <span className="col-span-4 text-slate-500 font-semibold">{dict.comparison.protein}</span>
          <span className="col-span-4 font-extrabold text-center text-slate-900 dark:text-white">{t.protein}</span>
          <span className="col-span-4 font-bold text-center text-slate-600 dark:text-slate-300">{comp.protein}</span>
        </div>

        <div className="grid grid-cols-12 py-2 border-b border-slate-100 dark:border-slate-800/80 items-center">
          <span className="col-span-4 text-slate-500 font-semibold">{dict.comparison.fiber}</span>
          <span className="col-span-4 font-extrabold text-center text-slate-900 dark:text-white">{t.fiber}</span>
          <span className="col-span-4 font-bold text-center text-slate-600 dark:text-slate-300">{comp.fiber}</span>
        </div>

        <div className="grid grid-cols-12 py-2 border-b border-slate-100 dark:border-slate-800/80 items-center">
          <span className="col-span-4 text-slate-500 font-semibold">{dict.comparison.omega3}</span>
          <span className="col-span-4 font-extrabold text-center text-slate-900 dark:text-white">{t.omega3}</span>
          <span className="col-span-4 font-bold text-center text-slate-600 dark:text-slate-300">{comp.omega3}</span>
        </div>

        <div className="grid grid-cols-12 py-2 items-center">
          <span className="col-span-4 text-slate-500 font-semibold">{dict.comparison.bestFor}</span>
          <span className="col-span-4 font-extrabold text-center text-slate-900 dark:text-white">{t.bestFor}</span>
          <span className="col-span-4 font-bold text-center text-slate-600 dark:text-slate-300">{comp.bestFor}</span>
        </div>
      </div>

      <ShareComparisonModal
        isOpen={isStatusCardOpen}
        onClose={() => setIsStatusCardOpen(false)}
        foodA={comparedA}
        foodB={comparedB}
        summaryText={comparisonVerdict}
        sharePath={comparePath}
        useStatusCard
      />
    </section>
  );
};
