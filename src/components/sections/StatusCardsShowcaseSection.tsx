'use client';

import React from 'react';
import Link from 'next/link';
import {
  Apple,
  ArrowRight,
  Download,
  Lightbulb,
  Scale,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { localizePath, type SupportedLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';

const WhatsAppBrandIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75 0 1.785.48 3.457 1.318 4.896L2.4 21.6l4.84-1.132A9.708 9.708 0 0 0 12 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Z"
      fill="#25D366"
    />
    <path
      d="M16.58 14.37c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"
      fill="#ffffff"
    />
  </svg>
);

const InstagramBrandIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="ig-brand-grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F58529" />
        <stop offset="45%" stopColor="#DD2A7B" />
        <stop offset="100%" stopColor="#8134AF" />
      </linearGradient>
    </defs>
    <rect x="2.25" y="2.25" width="19.5" height="19.5" rx="5.5" fill="url(#ig-brand-grad)" />
    <rect x="5.75" y="5.75" width="12.5" height="12.5" rx="3.75" stroke="#ffffff" strokeWidth="1.75" />
    <circle cx="12" cy="12" r="3" stroke="#ffffff" strokeWidth="1.75" />
    <circle cx="16.1" cy="7.9" r="1" fill="#ffffff" />
  </svg>
);

const FacebookBrandIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="9.75" fill="#1877F2" />
    <path
      d="M15.12 12.75l.47-3.04h-2.92V7.74c0-.83.41-1.64 1.71-1.64h1.32V3.51S14.5 3.3 13.35 3.3c-2.4 0-3.97 1.45-3.97 4.08v2.33H6.72v3.04h2.66v7.35a10.1 10.1 0 0 0 3.29 0v-7.35h2.45Z"
      fill="#ffffff"
    />
  </svg>
);

interface StatusCardFeatureItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  href: string;
  icon: React.ReactNode;
  cardClass: string;
  badgeClass: string;
  iconBoxClass: string;
  ctaClass: string;
}

const STATUS_CARD_FEATURES: StatusCardFeatureItem[] = [
  {
    id: 'food-status-card',
    badge: 'FOOD OVERVIEW',
    title: 'Food Status Card',
    description:
      'Save a clean 9:16 card with the food photo, Health Rating ★ score, key nutrient highlights, and direct site link.',
    highlights: ['Food Photo & Rating', 'Nutrient Tags'],
    ctaLabel: 'Try on Apple Guide',
    href: '/healthy-foods/fruits/apple',
    icon: <Apple className="w-5 h-5" aria-hidden="true" />,
    cardClass:
      'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-900/50',
    badgeClass:
      'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    iconBoxClass:
      'bg-emerald-600 text-white shadow-xs',
    ctaClass:
      'text-emerald-700 dark:text-emerald-300 hover:text-emerald-800 dark:hover:text-emerald-200',
  },
  {
    id: 'fact-status-card',
    badge: 'DID YOU KNOW?',
    title: 'Fact Status Card',
    description:
      'Download bite-sized botanical trivia and nutrition facts from any food’s Did You Know section for daily status updates.',
    highlights: ['Botanical Trivia', 'Shareable Quote'],
    ctaLabel: 'Try on Did You Know?',
    href: '/healthy-foods/fruits/apple#how-to-eat',
    icon: <Lightbulb className="w-5 h-5" aria-hidden="true" />,
    cardClass:
      'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-900/50',
    badgeClass:
      'bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    iconBoxClass:
      'bg-amber-500 text-white shadow-xs',
    ctaClass:
      'text-amber-700 dark:text-amber-300 hover:text-amber-800 dark:hover:text-amber-200',
  },
  {
    id: 'compare-status-card',
    badge: 'SIDE-BY-SIDE VS',
    title: 'Compare Status Card',
    description:
      'Turn any Food A vs Food B matchup into a visual comparison snapshot showing calories, protein, fiber, and quick verdict.',
    highlights: ['Calories & Protein', 'Quick Verdict'],
    ctaLabel: 'Compare Two Foods',
    href: '/compare-foods',
    icon: <Scale className="w-5 h-5" aria-hidden="true" />,
    cardClass:
      'bg-sky-50/70 dark:bg-sky-950/20 border-sky-200/80 dark:border-sky-900/50',
    badgeClass:
      'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800',
    iconBoxClass:
      'bg-sky-600 text-white shadow-xs',
    ctaClass:
      'text-sky-700 dark:text-sky-300 hover:text-sky-800 dark:hover:text-sky-200',
  },
  {
    id: 'tip-status-card',
    badge: 'HEALTHY TIPS',
    title: 'Tip Status Card',
    description:
      'Download daily wellness habits and Tip of the Day cards with crisp habit photos and full-tips site links.',
    highlights: ['Tip of the Day', 'Daily Habits'],
    ctaLabel: 'Explore Healthy Tips',
    href: '/healthy-tips',
    icon: <Sparkles className="w-5 h-5" aria-hidden="true" />,
    cardClass:
      'bg-violet-50/70 dark:bg-violet-950/20 border-violet-200/80 dark:border-violet-900/50',
    badgeClass:
      'bg-white dark:bg-slate-900 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800',
    iconBoxClass:
      'bg-violet-600 text-white shadow-xs',
    ctaClass:
      'text-violet-700 dark:text-violet-300 hover:text-violet-800 dark:hover:text-violet-200',
  },
];

export const StatusCardsShowcaseSection: React.FC<{ locale?: SupportedLocale }> = ({
  locale = 'en',
}) => {
  const dict = getDictionary(locale) as any;
  const sc = locale !== 'en' ? dict?.homeStatusCards : null;
  const cards: StatusCardFeatureItem[] = STATUS_CARD_FEATURES.map((item, idx) => ({
    ...item,
    href: item.href.startsWith('/') ? localizePath(item.href, locale) : item.href,
    badge: String(sc?.cards?.[idx]?.badge || item.badge),
    title: String(sc?.cards?.[idx]?.title || item.title),
    description: String(sc?.cards?.[idx]?.description || item.description),
    highlights: Array.isArray(sc?.cards?.[idx]?.highlights)
      ? (sc.cards[idx].highlights as string[])
      : item.highlights,
    ctaLabel: String(sc?.cards?.[idx]?.ctaLabel || item.ctaLabel),
  }));

  return (
    <section
      aria-labelledby="home-status-cards-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-6">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25D366]/12 dark:bg-[#25D366]/20 border border-[#25D366]/40 text-[11px] font-extrabold text-emerald-800 dark:text-emerald-200 shadow-2xs">
                  <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                  <span>{sc?.waPill || 'WhatsApp Status'}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/10 via-pink-500/12 to-purple-500/12 dark:from-amber-500/20 dark:via-pink-500/20 dark:to-purple-500/20 border border-pink-300/70 dark:border-pink-700/60 text-[11px] font-extrabold text-pink-700 dark:text-pink-200 shadow-2xs">
                  <InstagramBrandIcon className="w-4 h-4 shrink-0" />
                  <span>{sc?.igPill || 'Instagram Stories'}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1877F2]/10 dark:bg-[#1877F2]/20 border border-[#1877F2]/35 text-[11px] font-extrabold text-[#1877F2] dark:text-sky-300 shadow-2xs">
                  <FacebookBrandIcon className="w-4 h-4 shrink-0" />
                  <span>{sc?.fbPill || 'Facebook Stories'}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/80 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{sc?.pngPill || '9:16 PNG • etc.'}</span>
                </span>
              </div>

              <h2
                id="home-status-cards-heading"
                className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight"
              >
                {sc?.heading || 'Share Healthy Knowledge on WhatsApp, Instagram, Facebook & More'}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {sc?.subtitle ||
                  'Every food guide, healthy tip, and comparison includes 4 ready-to-post 9:16 mobile image cards — download as PNG or share directly to WhatsApp, Instagram, Facebook, etc.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href={localizePath('/healthy-foods', locale)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{sc?.ctaFoods || 'Explore Food Cards'}</span>
              </Link>
              <Link
                href={localizePath('/compare-foods', locale)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors"
              >
                <span>{sc?.ctaCompare || 'Compare Foods'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 4 Card Types Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl p-5 border flex flex-col justify-between space-y-4 transition-shadow hover:shadow-md ${item.cardClass}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconBoxClass}`}>
                      {item.icon}
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold tracking-wider ${item.badgeClass}`}>
                      {item.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700/80 text-[11px] font-bold text-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 text-xs font-extrabold transition-colors ${item.ctaClass}`}
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
