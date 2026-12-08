import React from 'react';
import { Star } from 'lucide-react';
import { ProgressBar } from '../ui/ProgressBar';
import i18n from '../../data/i18n/en.json';

import { HealthScoreBreakdown } from '../../types/food';

interface HealthScoreCardProps {
  score?: {
    overall?: number;
    ratingText?: string;
    breakdown?: HealthScoreBreakdown | Record<string, any>;
  };
}

export const HealthScoreCard: React.FC<HealthScoreCardProps> = ({ score }) => {
  const overallNum =
    typeof score?.overall === 'number'
      ? score.overall > 10
        ? score.overall / 10
        : score.overall
      : 8.5;

  const ratingText =
    score?.ratingText ||
    (overallNum >= 9 ? 'Exceptional' : overallNum >= 8 ? 'Excellent' : 'Good');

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

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3 w-full h-full flex flex-col">
      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
        {i18n.healthScore.title}
      </h3>

      <div className="flex items-center gap-4">
        {/* Overall Score Circle Badge */}
        <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 min-w-28 text-center space-y-1">
          <div className="w-16 h-16 rounded-full border-4 border-emerald-500 flex items-center justify-center bg-white dark:bg-slate-900 shadow-inner">
            <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
              {overallNum.toFixed(1)}
            </span>
          </div>
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {ratingText}
          </span>
          <div className="flex items-center gap-0.5 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-amber-400" />
            ))}
          </div>
        </div>

        {/* Individual Breakdown Bars */}
        <div className="flex-1 space-y-2">
          {itemsToRender.map(([key, val]) => {
            const i18nLabel = (i18n.healthScore.breakdown as Record<string, string>)[key];
            const label = i18nLabel || (key.charAt(0).toUpperCase() + key.slice(1));
            const numVal = typeof val === 'number' ? (val > 10 ? val / 10 : val) : 8.0;
            return (
              <ProgressBar
                key={key}
                label={label}
                value={numVal}
                max={10}
                color="bg-emerald-500"
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
