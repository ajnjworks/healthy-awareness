'use client';

import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Download, Lightbulb, Sparkles } from 'lucide-react';
import { getCategorySlug } from '../../utils/foodUrl';
import type { SupportedLocale } from '../../i18n/config';
import { ShareFoodModal } from '../modals/ShareFoodModal';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const withBasePath = (src: string) =>
  BASE_PATH && src && src.startsWith('/') && !src.startsWith(`${BASE_PATH}/`)
    ? `${BASE_PATH}${src}`
    : src;

interface HowToEatSectionProps {
  howToEat?: {
    bullets?: string[];
    tips?: string[];
    recommendedDose?: string;
    title?: string;
    image?: string;
  };
  didYouKnow?: {
    fact?: string;
    image?: string;
  };
  category?: string;
  foodName?: string;
  foodImage?: string;
  isWarning?: boolean;
  locale?: SupportedLocale;
}

const CATEGORY_BANNER_IMAGES: Record<string, string> = {
  greens: '/images/banners/greens.webp',
  groceries: '/images/banners/groceries.webp',
  vegetables: '/images/banners/vegetables.webp',
  fruits: '/images/banners/fruits.webp',
  'grains-cereals': '/images/banners/grains-cereals.webp',
  'cooking-oils': '/images/banners/cooking-oils.webp',
  'nuts-seeds': '/images/banners/nuts-seeds.webp',
  seeds: '/images/banners/seeds.webp',
  spices: '/images/banners/spices.webp',
  fishes: '/images/banners/fishes.webp',
  meats: '/images/banners/meats.webp',
  dairy: '/images/banners/dairy.webp',
  eggs: '/images/banners/eggs.webp',
  pulses: '/images/banners/pulses.webp',
  millets: '/images/banners/millets.webp',
  beverages: '/images/banners/beverages.webp',
  sweeteners: '/images/banners/sweeteners.webp',
};

const getCategoryDefaultBullets = (slug: string, name?: string) => {
  const item = name || 'this food';
  switch (slug) {
    case 'greens':
      return [
        `Wash ${item} thoroughly under cold running water to remove any fine soil residue.`,
        'Steam, sauté lightly, or simmer with dal to retain essential folate and bioavailable iron.',
        'Pair with a splash of fresh lemon juice or vitamin C to dramatically boost non-heme iron absorption.',
        'Store wrapped loosely in a breathable cloth bag in the refrigerator crisper to keep crisp.',
      ];
    case 'cooking-oils':
      return [
        `Use measured portions of ${item} for sautéing, dressing, and culinary preparations.`,
        'Avoid overheating past the smoke point to preserve beneficial fatty acids.',
        'Drizzle raw over salads and warm vegetables to boost fat-soluble vitamin uptake.',
        'Store tightly capped in a cool, dark pantry away from heat and light.',
      ];
    case 'groceries':
    case 'grains-cereals':
    case 'millets':
      return [
        `Cook ${item} thoroughly by boiling, steaming, or traditional recipes.`,
        'Pair with fresh vegetables, lentils, or lean proteins for balanced blood sugar.',
        'Incorporate into wholesome grain bowls, curries, or daily family meals.',
        'Store in a clean, airtight container in a cool, dry pantry.',
      ];
    case 'vegetables':
      return [
        `Wash ${item} thoroughly under cold running water before culinary preparation.`,
        'Steam, sauté lightly, or stir-fry to retain heat-sensitive vitamins and minerals.',
        'Pair with a splash of healthy oil to maximize carotenoid and antioxidant absorption.',
        'Add generously to daily curries, soups, salads, and vegetable medleys.',
      ];
    case 'fishes':
      return [
        `Prepare ${item} by steaming, grilling, baking, or light pan-searing.`,
        'Avoid deep frying to preserve delicate marine omega-3 fatty acids (EPA & DHA).',
        'Pair with fresh leafy greens and citrus to aid mineral absorption.',
        'Keep strictly refrigerated until cooking and consume while fresh.',
      ];
    case 'meats':
      return [
        `Cook ${item} thoroughly to recommended internal temperatures.`,
        'Bake, braise, or grill with aromatic herbs and antioxidant-rich marinades.',
        'Pair with fiber-rich greens and whole grains to support balanced digestion.',
        'Store chilled below 4°C (40°F) and use within safe freshness windows.',
      ];
    case 'spices':
      return [
        `Add ${item} in measured culinary pinches to curries, teas, and dressings.`,
        'Pair with healthy fats or warm water to activate essential phytonutrients.',
        'Incorporate into daily cooking to boost flavor and antioxidant intake.',
        'Store in airtight spice jars protected from moisture and sunlight.',
      ];
    case 'dairy':
    case 'eggs':
      return [
        `Enjoy ${item} as part of balanced breakfast bowls, smoothies, or wholesome meals.`,
        'Prepare with gentle heat to preserve sensitive proteins and enzymes.',
        'Pair with whole grains and fruits for balanced macronutrient delivery.',
        'Store refrigerated below 4°C (40°F) to ensure maximum freshness.',
      ];
    case 'nuts-seeds':
    case 'seeds':
      return [
        `Enjoy a handful of ${item} raw, lightly roasted, or soaked overnight.`,
        'Sprinkle over morning oatmeal, yogurt, salads, or smoothies.',
        'Chew thoroughly to optimize digestion and absorption of healthy lipids.',
        'Store sealed in a cool, dry spot or refrigerator to preserve freshness.',
      ];
    default:
      return [
        `Incorporate ${item} as part of a mindful, balanced daily diet.`,
        'Enjoy whole or gently prepared to preserve vital micronutrients.',
        'Combine with colorful vegetables and whole foods for optimal synergy.',
        'Stay well-hydrated and practice mindful eating throughout the day.',
      ];
  }
};

export const HowToEatSection: React.FC<HowToEatSectionProps> = ({
  howToEat,
  didYouKnow,
  category,
  foodName,
  foodImage,
  isWarning = false,
  locale = 'en',
}) => {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const [isStatusCardOpen, setIsStatusCardOpen] = useState(false);
  const catSlug = getCategorySlug(category);
  const defaultCategoryBanner = CATEGORY_BANNER_IMAGES[catSlug] || CATEGORY_BANNER_IMAGES.groceries;

  const rawBullets =
    howToEat?.bullets && howToEat.bullets.length > 0
      ? howToEat.bullets
      : howToEat?.tips && howToEat.tips.length > 0
      ? howToEat.tips
      : [];

  const bullets =
    rawBullets.length > 0
      ? rawBullets
      : getCategoryDefaultBullets(catSlug, foodName);

  const howToEatImage = howToEat?.image || foodImage || defaultCategoryBanner;

  const recommendedDose =
    howToEat?.recommendedDose ||
    howToEat?.title ||
    (catSlug === 'cooking-oils'
      ? '1–2 tablespoons daily is recommended for healthy adults.'
      : catSlug === 'nuts-seeds' || catSlug === 'seeds'
      ? 'A handful (approx. 25–30g) daily is ideal.'
      : catSlug === 'spices'
      ? '1/2 to 1 teaspoon across daily culinary meals.'
      : 'Incorporate mindfully into your balanced daily diet.');

  const didYouKnowFact =
    didYouKnow?.fact ||
    `${foodName || 'This food'} provides synergistic vitamins, essential minerals, and bioactive phytonutrients that naturally support daily energy, gut health, and cellular well-being.`;

  const didYouKnowImage = didYouKnow?.image || foodImage || defaultCategoryBanner;

  return (
    <div id="how-to-eat" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Column: How to Eat or Safe Swaps Card (7 cols) */}
      <div
        className={`lg:col-span-7 rounded-3xl p-5 sm:p-6 border shadow-sm space-y-5 flex flex-col justify-between ${
          isWarning
            ? 'bg-rose-50/70 dark:bg-slate-900 border-rose-200/80 dark:border-rose-900/50'
            : 'bg-emerald-50/70 dark:bg-slate-900 border-emerald-200/80 dark:border-slate-800'
        }`}
      >
        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            {isWarning
              ? isTa
                ? 'கவனிக்க வேண்டியவை & சிறந்த மாற்றுகள்'
                : isHi
                ? 'सावधानियाँ और बेहतर विकल्प'
                : isEs
                  ? 'Precauciones y Mejores Alternativas'
                  : 'What to Watch Out For & Better Swaps'
              : isTa
                ? 'எவ்வாறு உண்பது'
                : isHi
                ? 'कैसे सेवन करें'
                : isEs
                  ? 'Cómo Comerlo'
                  : 'How to Eat'}
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-5">
            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 flex-1">
              {bullets.map((bullet: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2.5">
                  {isWarning ? (
                    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Graphic Image - Displays product photograph */}
            <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-xs border-2 border-white dark:border-slate-800 shrink-0 bg-white dark:bg-slate-800">
              <img
                src={howToEatImage}
                alt={foodName ? `${foodName} illustration` : 'Food illustration'}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = defaultCategoryBanner;
                }}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Recommended Daily Intake or Limit Banner Box */}
        <div
          className={`rounded-2xl p-3.5 border flex items-center gap-3 ${
            isWarning
              ? 'bg-rose-100/70 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/80'
              : 'bg-emerald-100/70 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80'
          }`}
        >
          <div
            className={`p-2 rounded-xl bg-white dark:bg-slate-900 shrink-0 shadow-xs ${
              isWarning ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {isWarning ? <AlertTriangle className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          </div>
          <div className="space-y-0.5 text-xs">
            <h4
              className={`font-extrabold ${
                isWarning ? 'text-rose-950 dark:text-rose-200' : 'text-emerald-950 dark:text-emerald-200'
              }`}
            >
              {isWarning
                ? isTa
                  ? 'உட்கொள்ளும் முன் கவனிக்க வேண்டியது'
                  : isHi
                  ? 'सेवन संबंधी सावधानी'
                  : isEs
                    ? 'Precaución de Consumo'
                    : 'Consumption Caution'
                : isTa
                  ? 'பரிந்துரைக்கப்படும் தினசரி அளவு'
                  : isHi
                  ? 'दैनिक अनुशंसित मात्रा'
                  : isEs
                    ? 'Porción Diaria Recomendada'
                    : 'Recommended Daily Intake'}
            </h4>
            <p className="text-slate-700 dark:text-slate-300 font-medium">
              {recommendedDose}
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Did You Know? Callout Box (5 cols) */}
      <div className="lg:col-span-5 relative overflow-hidden bg-amber-50/90 dark:bg-amber-950/30 rounded-3xl p-5 sm:p-6 border border-amber-200/80 dark:border-amber-900/40 shadow-sm flex flex-col justify-between space-y-4">
        {/* Full-Card Low-Opacity Botanical Bulb Watermark Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden flex items-center justify-center"
        >
          <img
            src={withBasePath('/images/did-you-know-bulb.webp')}
            alt=""
            className="w-full h-full object-cover object-center opacity-20 dark:opacity-10 mix-blend-multiply"
          />
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-100/90 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300">
                <Lightbulb className="w-5 h-5 fill-amber-400" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                {isTa ? 'உங்களுக்குத் தெரியுமா?' : isHi ? 'क्या आप जानते हैं?' : isEs ? '¿Sabías Que?' : 'Did You Know?'}
              </h3>
            </div>

            <div className="relative group/dykstatus shrink-0">
              <button
                type="button"
                onClick={() => setIsStatusCardOpen(true)}
                className="status-card-glow-amber inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-amber-400/85 dark:border-amber-500/80 bg-white dark:bg-slate-900 text-[11px] font-extrabold text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/70 transition-all cursor-pointer"
                aria-label={
                  isTa
                    ? `${foodName || 'இந்த உணவிற்கான'} தகவல் அட்டையைப் பதிவிறக்கவும்`
                    : isHi
                    ? `${foodName || 'इस आहार'} के लिए रोचक तथ्य कार्ड डाउनलोड करें`
                    : isEs
                      ? `Descargar Tarjeta de Dato Curioso para ${foodName || 'este alimento'}`
                      : `Download WhatsApp, Instagram & Facebook Fact Status Card for ${foodName || 'this food'}`
                }
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isTa ? 'தகவல் அட்டை' : isHi ? 'तथ्य स्टेटस कार्ड' : isEs ? 'Tarjeta de Dato' : 'Fact Status Card'}</span>
              </button>

              <div
                role="tooltip"
                className="pointer-events-none absolute top-full right-0 mt-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold whitespace-nowrap shadow-lg border border-slate-700/70 opacity-0 -translate-y-1 group-hover/dykstatus:opacity-100 group-hover/dykstatus:translate-y-0 group-focus-within/dykstatus:opacity-100 group-focus-within/dykstatus:translate-y-0 transition-all duration-150 z-30"
              >
                {isTa
                  ? 'WhatsApp / Instagram / Facebook தகவல் அட்டை'
                  : isHi
                  ? 'WhatsApp / Instagram / Facebook के लिए रोचक तथ्य कार्ड'
                  : isEs
                    ? 'Tarjeta de Dato para WhatsApp / Instagram / Facebook'
                    : 'WhatsApp / Instagram / Facebook Fact Status Card'}
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
            {didYouKnowFact}
          </p>
        </div>

        {/* Right Product Image */}
        <div className="relative z-10 flex justify-end items-end pt-1">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center dark:bg-slate-800/70 dark:p-1.5 dark:border dark:border-slate-700/70">
            <img
              src={withBasePath(didYouKnowImage)}
              alt={foodName ? `${foodName} fact illustration` : 'Did You Know food graphic'}
              onError={(e) => {
                (e.target as HTMLImageElement).src = defaultCategoryBanner;
              }}
              className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
            />
          </div>
        </div>
      </div>

      <ShareFoodModal
        isOpen={isStatusCardOpen}
        onClose={() => setIsStatusCardOpen(false)}
        title={
          foodName
            ? `${foodName} — ${isTa ? 'உங்களுக்குத் தெரியுமா?' : isHi ? 'क्या आप जानते हैं?' : isEs ? '¿Sabías Que?' : 'Did You Know?'}`
            : isTa
              ? 'உங்களுக்குத் தெரியுமா?'
              : isHi
              ? 'क्या आप जानते हैं?'
              : isEs
                ? '¿Sabías Que?'
                : 'Did You Know?'
        }
        description={didYouKnowFact}
        imageSrc={didYouKnowImage}
        category={category || (isTa ? 'ஊட்டச்சத்து தகவல்' : isHi ? 'रोचक तथ्य' : isEs ? 'Dato Curioso' : 'Food Fact')}
        tags={
          isTa
            ? [category || 'ஊட்டச்சத்து தகவல்', 'உண்மை ஊட்டச்சத்து', 'இயற்கை ஆரோக்கியம்']
            : isHi
            ? [category || 'रोचक तथ्य', 'सच्चा पोषण', 'प्राकृतिक स्वास्थ्य']
            : isEs
              ? [category || 'Dato Curioso', 'Nutrición Real', 'Salud Natural']
              : [category || 'Food Fact', 'Nutrition Trivia', 'Natural Health']
        }
        useStatusCard
        modalTitle={
          isTa
            ? 'WhatsApp / Instagram / Facebook தகவல் அட்டை'
            : isHi
            ? 'WhatsApp / Instagram / Facebook के लिए रोचक तथ्य कार्ड'
            : isEs
              ? 'Tarjeta de Dato para WhatsApp / Instagram / Facebook'
              : 'WhatsApp / Instagram / Facebook Fact Status Card'
        }
        cardLabel={isTa ? 'உங்களுக்குத் தெரியுமா?' : isHi ? 'क्या आप जानते हैं?' : isEs ? '¿SABÍAS QUE?' : 'DID YOU KNOW?'}
        downloadLabel={isTa ? 'தகவல் அட்டை' : isHi ? 'तथ्य स्टेटस कार्ड' : isEs ? 'Tarjeta de Dato' : 'Fact Status Card'}
        locale={locale}
      />
    </div>
  );
};
