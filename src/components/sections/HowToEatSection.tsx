'use client';

import React from 'react';
import { AlertTriangle, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import { getCategorySlug } from '../../utils/foodUrl';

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
}

const CATEGORY_BANNER_IMAGES: Record<string, string> = {
  greens: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
  groceries: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
  vegetables: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
  fruits: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80',
  'grains-cereals': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
  'cooking-oils': 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
  'nuts-seeds': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
  seeds: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
  spices: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80',
  fishes: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=600&q=80',
  meats: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=600&q=80',
  dairy: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
  eggs: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80',
  pulses: 'https://images.unsplash.com/photo-1585994192701-f1a505c817ea?auto=format&fit=crop&w=600&q=80',
  millets: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
  beverages: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80',
  sweeteners: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80',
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
}) => {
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
            {isWarning ? 'What to Watch Out For & Better Swaps' : 'How to Eat'}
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
              {isWarning ? 'Consumption Caution' : 'Recommended Daily Intake'}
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
            src={withBasePath('/images/did-you-know-bulb.jpg')}
            alt=""
            className="w-full h-full object-cover object-center opacity-20 dark:opacity-10 mix-blend-multiply"
          />
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-100/90 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300">
              <Lightbulb className="w-5 h-5 fill-amber-400" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              Did You Know?
            </h3>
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
    </div>
  );
};
