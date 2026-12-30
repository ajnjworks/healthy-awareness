'use client';

import React, { useState } from 'react';
import { ChevronRight, AlertTriangle, Sparkles } from 'lucide-react';
import { ProgressRing } from '../ui/ProgressRing';
import { NutritionRing, QuickNutrient } from '../../types/food';
import { NutritionFactsModal } from '../modals/NutritionFactsModal';

import type { SupportedLocale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';

interface NutritionDashboardProps {
  nutritionRings: NutritionRing[];
  quickNutrients: QuickNutrient[];
  foodName?: string;
  category?: string;
  servingSize?: string;
  calories?: string | number;
  locale?: SupportedLocale;
  isWarning?: boolean;
}

const NUTRITION_RING_COLOR = '#16a34a';

export const NutritionDashboard: React.FC<NutritionDashboardProps> = ({
  nutritionRings,
  quickNutrients,
  foodName,
  category,
  servingSize,
  calories,
  locale = 'en',
  isWarning = false,
}) => {
  const dict = getDictionary(locale);
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const [showNutritionModal, setShowNutritionModal] = useState(false);

  const safeRings = Array.isArray(nutritionRings) ? nutritionRings : [];
  const safeQuick = Array.isArray(quickNutrients) ? quickNutrients : [];
  const allZeroRings =
    safeRings.length === 0 || safeRings.every((r) => Number(r.percentage || 0) <= 0);

  const ringsGridClass =
    safeRings.length <= 1
      ? 'grid-cols-1'
      : safeRings.length === 2
      ? 'grid-cols-2'
      : safeRings.length === 3
      ? 'grid-cols-3'
      : 'grid-cols-2 sm:grid-cols-4';

  const quickGridClass =
    safeQuick.length <= 2
      ? 'grid-cols-2'
      : safeQuick.length === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : safeQuick.length === 4
      ? 'grid-cols-2 sm:grid-cols-4'
      : safeQuick.length === 5
      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
      : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6';

  return (
    <>
      <section id="nutrition" className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5 w-full flex flex-col justify-between">
        {/* Header & View Full Link */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            {dict.nutrition.title} <span className="text-xs font-normal text-slate-500">({dict.nutrition.perServing})</span>
          </h2>
          <button
            onClick={() => setShowNutritionModal(true)}
            aria-label={
              isHi
                ? 'संपूर्ण विस्तृत पोषण तालिका देखें'
                : isEs
                  ? 'Ver tabla nutricional detallada completa'
                  : isTa
                  ? 'முழு விரிவான ஊட்டச்சத்து அட்டவணையைக் காண்க'
                  : 'View Full Detailed Nutritional Table'
            }
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            {isHi ? 'पूरा पोषण देखें' : isEs ? 'Ver Nutrición Completa' : isTa ? 'முழு ஊட்டச்சத்தையும் காண்க' : 'View Full Nutrition'} <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Circular Percentage Progress Gauges or Zero-Nutrition Profile */}
        {allZeroRings ? (
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
              isWarning
                ? 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-200/80 dark:border-rose-900/50'
                : 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200/80 dark:border-emerald-900/50'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`p-2 rounded-xl shrink-0 ${
                  isWarning
                    ? 'bg-rose-100 dark:bg-rose-900/60 text-rose-600 dark:text-rose-300'
                    : 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-300'
                }`}
              >
                {isWarning ? <AlertTriangle className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {isWarning
                    ? isEs
                      ? 'Valor Nutricional Nulo (No Nutritivo / Sintético)'
                      : isHi
                      ? 'शून्य पोषण मूल्य (गैर-पौष्टिक / सिंथेटिक)'
                      : isTa
                      ? 'பூஜ்ஜிய ஊட்டச்சத்து மதிப்பு (செயற்கை / ஊட்டமற்றது)'
                      : 'Zero Nutritional Value (Non-Nutritive / Synthetic)'
                    : isEs
                    ? 'Perfil Botánico Sin Calorías ni Azúcar'
                    : isHi
                    ? 'कैलोरी और चीनी रहित वनस्पति प्रोफ़ाइल'
                    : isTa
                    ? 'கலோரி மற்றும் சர்க்கரையற்ற தாவரவியல் விவரம்'
                    : 'Zero-Calorie & Sugar-Free Botanical Profile'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {isWarning
                    ? isEs
                      ? `${foodName || 'Este producto'} aporta 0 kcal, 0 g de proteína y 0 g de fibra dietética, sin vitaminas ni nutrientes esenciales.`
                      : isHi
                      ? `${foodName || 'यह उत्पाद'} 0 kcal ऊर्जा, 0 ग्राम प्रोटीन और 0 ग्राम फाइबर देता है — इसमें आवश्यक विटामिन या पोषण नहीं होता।`
                      : isTa
                      ? `${foodName || 'இந்த உணவு'} 0 kcal ஆற்றல், 0 கி புரதம் மற்றும் 0 கி நார்ச்சத்து மட்டுமே கொண்டுள்ளது — இதில் அத்தியாவசிய வைட்டமின்களோ சத்துகளோ இல்லை.`
                      : `${foodName || 'This item'} provides 0 kcal energy, 0 g protein, and 0 g dietary fiber—no vitamins or essential macro nourishment.`
                    : isEs
                    ? `${foodName || 'Este extracto botánico'} contiene de forma natural 0 kcal y 0 g de azúcares por porción, aportando fitonutrientes sin elevar la glucosa.`
                    : isHi
                    ? `${foodName || 'यह वनस्पति अर्क'} प्राकृतिक रूप से प्रति सर्विंग 0 kcal और 0 ग्राम चीनी रखता है तथा ब्लड शुगर बढ़ाए बिना फाइटोन्यूट्रिएंट्स देता है।`
                    : isTa
                    ? `${foodName || 'இந்தத் தாவரப் பொருள்'} இயற்கையாகவே 0 kcal ஆற்றலும் 0 கி சர்க்கரையும் கொண்டுள்ளதால் இரத்த சர்க்கரையை உயர்த்தாமல் தாவரச் சத்துகளைத் தருகிறது.`
                    : `${foodName || 'This botanical extract'} naturally contains 0 kcal and 0 g sugars per serving while supplying plant phytonutrients without spiking blood glucose.`}
                </p>
              </div>
            </div>

            {safeRings.length > 0 && (
              <div className={`grid ${ringsGridClass} gap-2 pt-1`}>
                {safeRings.map((ring, idx) => (
                  <div
                    key={idx}
                    className="bg-white/90 dark:bg-slate-900/70 rounded-xl px-3 py-2 border border-slate-200/70 dark:border-slate-700/60 text-center"
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {ring.label}
                    </span>
                    <span className="text-sm font-black text-slate-900 dark:text-white">
                      {ring.amount}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className={`grid ${ringsGridClass} gap-3 py-2 border-b border-slate-100 dark:border-slate-800 pb-5`}>
            {safeRings.map((ring, idx) => (
              <ProgressRing
                key={idx}
                percentage={ring.percentage}
                label={ring.label}
                amount={ring.amount}
                color={NUTRITION_RING_COLOR}
                size={98}
              />
            ))}
          </div>
        )}

        {/* Quick Nutrients Grid Pills */}
        {safeQuick.length > 0 && (
          <div className={`grid ${quickGridClass} gap-2`}>
            {safeQuick.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-700/60 flex flex-col items-center justify-center text-center space-y-0.5 min-w-0"
              >
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 break-words">{item.label}</span>
                <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white break-words">{item.value}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Nutrition Facts Modal */}
      <NutritionFactsModal
        isOpen={showNutritionModal}
        onClose={() => setShowNutritionModal(false)}
        foodName={foodName || 'Detailed Food Profile'}
        category={category}
        servingSize={servingSize}
        calories={calories}
        nutritionRings={nutritionRings}
        quickNutrients={quickNutrients}
        locale={locale}
      />
    </>
  );
};
