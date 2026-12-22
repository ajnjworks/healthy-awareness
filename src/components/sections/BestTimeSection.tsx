import React from 'react';
import { Sun, CloudSun, Sunset, Moon, AlertCircle } from 'lucide-react';
import { BestTimeInfo } from '../../types/food';
import type { SupportedLocale } from '../../i18n/config';
import { getDictionary } from '../../i18n/getDictionary';

interface BestTimeSectionProps {
  bestTime: BestTimeInfo | string;
  locale?: SupportedLocale;
}

export const BestTimeSection: React.FC<BestTimeSectionProps> = ({ bestTime, locale = 'en' }) => {
  const dict = getDictionary(locale);
  const normalized: BestTimeInfo =
    typeof bestTime === 'string'
      ? { afternoon: bestTime }
      : bestTime || {};

  const slots = [
    normalized.morning && {
      key: 'morning',
      label: dict.bestTime.morning,
      text: normalized.morning,
      cardClass: 'bg-amber-50/70 dark:bg-amber-950/35 border-amber-100 dark:border-amber-900/50',
      iconWrapClass: 'bg-amber-100 dark:bg-amber-900/60 text-amber-600 dark:text-amber-300',
      icon: <Sun className="w-4 h-4 fill-amber-400" />,
    },
    normalized.afternoon && {
      key: 'afternoon',
      label: dict.bestTime.afternoon,
      text: normalized.afternoon,
      cardClass: 'bg-sky-50/70 dark:bg-sky-950/30 border-sky-100 dark:border-sky-900/50',
      iconWrapClass: 'bg-sky-100 dark:bg-sky-900/60 text-sky-600 dark:text-sky-300',
      icon: <CloudSun className="w-4 h-4" />,
    },
    normalized.evening && {
      key: 'evening',
      label: dict.bestTime.evening,
      text: normalized.evening,
      cardClass: 'bg-indigo-50/60 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-900/50',
      iconWrapClass: 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-300',
      icon: <Sunset className="w-4 h-4" />,
    },
    normalized.night && {
      key: 'night',
      label: dict.bestTime.night,
      text: normalized.night,
      cardClass: 'bg-violet-50/60 dark:bg-violet-950/30 border-violet-100 dark:border-violet-900/50',
      iconWrapClass: 'bg-violet-100 dark:bg-violet-900/60 text-violet-600 dark:text-violet-300',
      icon: <Moon className="w-4 h-4 fill-violet-400" />,
    },
    normalized.avoid && {
      key: 'avoid',
      label: dict.bestTime.avoid,
      text: normalized.avoid,
      cardClass: 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200/80 dark:border-rose-900/50',
      iconWrapClass: 'bg-rose-100 dark:bg-rose-900/60 text-rose-600 dark:text-rose-300',
      icon: <AlertCircle className="w-4 h-4" />,
    },
  ].filter(Boolean) as Array<{
    key: string;
    label: string;
    text: string;
    cardClass: string;
    iconWrapClass: string;
    icon: React.ReactNode;
  }>;

  return (
    <section id="best-time" className="scroll-mt-24 bg-amber-50/90 dark:bg-amber-950/30 rounded-3xl p-4 sm:p-5 border border-amber-200/80 dark:border-amber-900/40 shadow-sm space-y-3 w-full h-full flex flex-col">
      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
        {dict.bestTime.title}
      </h3>

      <div className="space-y-2.5 flex-1 flex flex-col justify-center">
        {slots.map((slot) => (
          <div
            key={slot.key}
            className={`p-3 rounded-2xl border space-y-1 ${slot.cardClass}`}
          >
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-xl shrink-0 ${slot.iconWrapClass}`}>
                {slot.icon}
              </div>
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                {slot.label}
              </h4>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
              {slot.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
