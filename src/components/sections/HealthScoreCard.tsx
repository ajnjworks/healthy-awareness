import React from 'react';
import { Star } from 'lucide-react';
import { ProgressBar } from '../ui/ProgressBar';
import type { SupportedLocale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';

import { HealthScoreBreakdown } from '../../types/food';

interface HealthScoreCardProps {
  score?: {
    overall?: number;
    ratingText?: string;
    breakdown?: HealthScoreBreakdown | Record<string, any>;
  };
  locale?: SupportedLocale;
}

export const HealthScoreCard: React.FC<HealthScoreCardProps> = ({ score, locale = 'en' }) => {
  const dict = getDictionary(locale);
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const overallNum =
    typeof score?.overall === 'number'
      ? score.overall > 10
        ? score.overall / 10
        : score.overall
      : 8.5;

  const isDanger = overallNum < 6;
  const isModerate = overallNum >= 6 && overallNum < 8;

  const ratingText =
    score?.ratingText ||
    (overallNum >= 9
      ? isEs
        ? 'Excepcional'
        : isHi
        ? 'असाधारण'
        : isTa
        ? 'மிகச்சிறப்பு'
        : 'Exceptional'
      : overallNum >= 8
      ? dict.healthScore.excellent
      : overallNum >= 6
      ? isEs
        ? 'Moderado / Limitar'
        : isHi
        ? 'संतुलित / सीमित'
        : isTa
        ? 'மிதமானது / அளவோடு'
        : 'Moderate / Limit'
      : isEs
      ? 'Limitar / Evitar'
      : isHi
      ? 'सीमित करें / बचें'
      : isTa
      ? 'குறைக்கவும் / தவிர்க்கவும்'
      : 'Limit / Avoid');

  const starCount = Math.max(1, Math.min(5, Math.round(overallNum / 2)));

  const boxStyle = isDanger
    ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800/80'
    : isModerate
    ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800/80'
    : 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/80';

  const circleBorder = isDanger
    ? 'border-rose-500'
    : isModerate
    ? 'border-amber-500'
    : 'border-emerald-500';

  const numColor = isDanger
    ? 'text-rose-600 dark:text-rose-400'
    : isModerate
    ? 'text-amber-600 dark:text-amber-400'
    : 'text-emerald-600 dark:text-emerald-400';

  const labelColor = isDanger
    ? 'text-rose-700 dark:text-rose-300'
    : isModerate
    ? 'text-amber-700 dark:text-amber-300'
    : 'text-emerald-700 dark:text-emerald-300';

  const barColor = isDanger
    ? 'bg-rose-500'
    : isModerate
    ? 'bg-amber-500'
    : 'bg-emerald-500';

  // Breakdown entries: support dynamic categories (e.g. muscle, blood, bone for meats, brain/eye for eggs, heart/skin for fruits)
  const breakdown = score?.breakdown || {};
  const breakdownEntries = Object.entries(breakdown);

  // Default fallback if breakdown is empty
  const defaultEntries: [string, number][] = [
    ['heart', 8.5],
    ['brain', 8.0],
    ['energy', 9.0],
    ['immunity', 8.5],
    ['skin', 8.0],
  ];

  const itemsToRender = breakdownEntries.length > 0 ? breakdownEntries : defaultEntries;

  const EXTRA_BREAKDOWN_LABELS: Record<string, Record<string, string>> = {
    es: {
      muscle: 'Músculo',
      blood: 'Sangre',
      bone: 'Huesos',
      eye: 'Visión',
      eyes: 'Visión',
      liver: 'Hígado',
      metabolism: 'Metabolismo',
      digestion: 'Digestión',
      hydration: 'Hidratación',
      gut: 'Intestino',
    },
    hi: {
      muscle: 'मांसपेशियाँ',
      blood: 'रक्त स्वास्थ्य',
      bone: 'हड्डियाँ',
      eye: 'नेत्र स्वास्थ्य',
      eyes: 'नेत्र स्वास्थ्य',
      liver: 'लिवर',
      metabolism: 'मेटाबॉलिज़्म',
      digestion: 'पाचन',
      hydration: 'जलयोजन',
      gut: 'आंत स्वास्थ्य',
    },
    ta: {
      muscle: 'தசை வலிமை',
      blood: 'இரத்த நலம்',
      bone: 'எலும்பு நலம்',
      eye: 'கண் நலம்',
      eyes: 'கண் நலம்',
      liver: 'கல்லீரல்',
      metabolism: 'வளர்சிதை மாற்றம்',
      digestion: 'செரிமானம்',
      hydration: 'நீரேற்றம்',
      gut: 'குடல் நலம்',
    },
  };

  return (
    <section
      className={`bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border shadow-sm space-y-3 w-full h-full flex flex-col ${
        isDanger
          ? 'border-rose-300 dark:border-rose-800/80'
          : 'border-slate-200/90 dark:border-slate-800'
      }`}
    >
      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
        {dict.healthScore.title}
      </h3>

      <div className="flex items-center gap-4">
        {/* Overall Score Circle Badge */}
        <div className={`flex flex-col items-center justify-center p-3 rounded-2xl border min-w-28 text-center space-y-1 ${boxStyle}`}>
          <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center bg-white dark:bg-slate-900 shadow-inner ${circleBorder}`}>
            <span className={`text-2xl font-black ${numColor}`}>
              {overallNum.toFixed(1)}
            </span>
          </div>
          <span className={`text-xs font-bold ${labelColor}`}>
            {ratingText}
          </span>
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < starCount
                    ? isDanger
                      ? 'fill-rose-500 text-rose-500'
                      : 'fill-amber-400 text-amber-400'
                    : 'fill-slate-200 text-slate-300 dark:fill-slate-700 dark:text-slate-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Individual Breakdown Bars */}
        <div className="flex-1 space-y-2">
          {itemsToRender.map(([key, val]) => {
            const lowerKey = key.toLowerCase().trim();
            const i18nLabel =
              (dict.healthScore.breakdown as Record<string, string>)[lowerKey] ||
              EXTRA_BREAKDOWN_LABELS[locale]?.[lowerKey];
            const label = i18nLabel || (key.charAt(0).toUpperCase() + key.slice(1));
            const numVal = typeof val === 'number' ? (val > 10 ? val / 10 : val) : 8.0;
            return (
              <ProgressBar
                key={key}
                label={label}
                value={numVal}
                max={10}
                color={barColor}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
