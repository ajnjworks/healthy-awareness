'use client';

import React, { useId, useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { Star } from 'lucide-react';
import { getLocaleFromPathname, type SupportedLocale } from '@/i18n/config';

interface StarRatingProps {
  rating: number;
  score?: number;
  maxStars?: number;
  showNumeric?: boolean;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  locale?: SupportedLocale;
}

const RATING_LABEL_BY_LOCALE: Record<SupportedLocale, string> = {
  en: 'Health Rating',
  es: 'Calificación de Salud',
  hi: 'स्वास्थ्य स्कोर',
  ta: 'ஆரோக்கிய மதிப்பீடு',
};

const TIER_TEXT_BY_LOCALE: Record<SupportedLocale, Record<'excellent' | 'moderate' | 'poor', string>> = {
  en: { excellent: 'Excellent!', moderate: 'Moderate', poor: 'Poor' },
  es: { excellent: '¡Excelente!', moderate: 'Moderado', poor: 'Bajo' },
  hi: { excellent: 'उत्कृष्ट!', moderate: 'मध्यम', poor: 'कमज़ोर' },
  ta: { excellent: 'மிகச்சிறந்தது!', moderate: 'மிதமானது', poor: 'குறைவு' },
};

const HEALTH_RATING_TIERS = [
  {
    key: 'excellent',
    range: '8.0 - 10',
    text: 'Excellent!',
    dotClass: 'bg-lime-500',
    pillClass:
      'bg-lime-200/80 dark:bg-emerald-950/80 text-lime-900 dark:text-emerald-300',
    rangeClass: 'text-lime-800 dark:text-emerald-300',
    activeRing: 'ring-2 ring-lime-600/60 dark:ring-emerald-400/70',
  },
  {
    key: 'moderate',
    range: '6.0 - 7.9',
    text: 'Moderate',
    dotClass: 'bg-amber-400',
    pillClass:
      'bg-amber-200/80 dark:bg-amber-950/80 text-amber-950 dark:text-amber-300',
    rangeClass: 'text-amber-800 dark:text-amber-300',
    activeRing: 'ring-2 ring-amber-500/70 dark:ring-amber-400/70',
  },
  {
    key: 'poor',
    range: '< 6.0',
    text: 'Poor',
    dotClass: 'bg-rose-600',
    pillClass:
      'bg-rose-200/85 dark:bg-rose-950/80 text-rose-950 dark:text-rose-300',
    rangeClass: 'text-rose-800 dark:text-rose-300',
    activeRing: 'ring-2 ring-rose-500/70 dark:ring-rose-400/70',
  },
] as const;

function normalizeTenPointScore(raw: number | string | undefined, fallback = 8.5): number {
  const num = Number(raw);
  if (!Number.isFinite(num)) return fallback;
  return num > 10 ? num / 10 : num;
}

function getActiveRatingTier(tenPointScore: number) {
  return tenPointScore >= 8 ? 'excellent' : tenPointScore >= 6 ? 'moderate' : 'poor';
}

function useRatingTooltip(defaultAlign: 'left' | 'right') {
  const [isOpen, setIsOpen] = useState(false);
  const [resolvedAlign, setResolvedAlign] = useState<'left' | 'right'>(defaultAlign);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateAlignment = useCallback(() => {
    if (typeof window === 'undefined' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const tooltipWidth = 176; // w-44
    const gutter = 12;

    if (defaultAlign === 'left') {
      if (rect.left + tooltipWidth + gutter > window.innerWidth && rect.right - tooltipWidth >= gutter) {
        setResolvedAlign('right');
      } else {
        setResolvedAlign('left');
      }
    } else {
      if (rect.right - tooltipWidth < gutter && rect.left + tooltipWidth + gutter <= window.innerWidth) {
        setResolvedAlign('left');
      } else {
        setResolvedAlign('right');
      }
    }
  }, [defaultAlign]);

  useEffect(() => {
    if (!isOpen) return;
    updateAlignment();

    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, updateAlignment]);

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      updateAlignment();
      setIsOpen(true);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      setIsOpen(false);
    }
  };

  const handleToggleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateAlignment();
    setIsOpen((prev) => !prev);
  };

  return {
    isOpen,
    resolvedAlign,
    containerRef,
    handlePointerEnter,
    handlePointerLeave,
    handleToggleClick,
  };
}

const HealthRatingTooltipCard: React.FC<{
  id: string;
  label: string;
  tenPointScore: number;
  align?: 'left' | 'right';
  isOpen: boolean;
  locale: SupportedLocale;
}> = ({
  id,
  label,
  tenPointScore,
  align = 'left',
  isOpen,
  locale,
}) => {
  const activeTier = getActiveRatingTier(tenPointScore);
  const alignPos = align === 'right' ? 'right-0' : 'left-0';
  const arrowPos = align === 'right' ? 'right-3' : 'left-4';
  const tierLabels = TIER_TEXT_BY_LOCALE[locale] || TIER_TEXT_BY_LOCALE.en;

  return (
    <div
      id={id}
      role="tooltip"
      className={`pointer-events-none absolute top-full ${alignPos} mt-1.5 z-[60] w-44 rounded-xl bg-white dark:bg-slate-900 p-1.5 shadow-lg border border-slate-200 dark:border-slate-700 space-y-1 transition-all duration-150 text-left ${
        isOpen
          ? 'opacity-100 visible translate-y-0'
          : 'opacity-0 invisible -translate-y-1'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute -top-1 ${arrowPos} w-2 h-2 rotate-45 bg-white dark:bg-slate-900 border-l border-t border-slate-200 dark:border-slate-700`}
      />
      <div className="flex items-center justify-between text-[10px] font-extrabold text-slate-800 dark:text-slate-100 pb-0.5 border-b border-slate-100 dark:border-slate-800">
        <span>{label}</span>
        <span>{tenPointScore.toFixed(1)}/10</span>
      </div>

      <div className="space-y-1">
        {HEALTH_RATING_TIERS.map((tier) => {
          const isActive = activeTier === tier.key;
          return (
            <div
              key={tier.key}
              className={`flex items-center gap-1.5 rounded-full pr-2 p-0.5 text-[10px] font-bold transition-all ${tier.pillClass} ${
                isActive ? tier.activeRing : 'opacity-80'
              }`}
            >
              <span className={`w-3 h-3 rounded-full shrink-0 ${tier.dotClass}`} />
              <span className={`w-11 whitespace-nowrap shrink-0 ${tier.rangeClass}`}>{tier.range}</span>
              <span className="flex-1 whitespace-nowrap text-slate-900 dark:text-white">{tierLabels[tier.key]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface HealthRatingBadgeProps {
  score: number | string;
  label?: string;
  pillClassName?: string;
  wrapperClassName?: string;
  tooltipAlign?: 'left' | 'right';
  locale?: SupportedLocale;
  children?: React.ReactNode;
}

export const HealthRatingBadge: React.FC<HealthRatingBadgeProps> = ({
  score,
  label,
  pillClassName = '',
  wrapperClassName = '',
  tooltipAlign = 'right',
  locale: propLocale,
  children,
}) => {
  const pathname = usePathname();
  const activeLocale = propLocale ?? getLocaleFromPathname(pathname || '/');
  const resolvedLabel = label || RATING_LABEL_BY_LOCALE[activeLocale] || RATING_LABEL_BY_LOCALE.en;
  const tooltipId = useId();
  const tenPointScore = normalizeTenPointScore(score, 8.5);
  const tier = getActiveRatingTier(tenPointScore);
  const {
    isOpen,
    resolvedAlign,
    containerRef,
    handlePointerEnter,
    handlePointerLeave,
    handleToggleClick,
  } = useRatingTooltip(tooltipAlign);

  const defaultColorClass =
    tier === 'poor'
      ? 'bg-rose-600 text-white'
      : tier === 'moderate'
        ? 'bg-amber-600 text-white'
        : 'bg-emerald-700 text-white';

  const hasPositionClass = /\b(absolute|fixed|sticky|relative)\b/.test(wrapperClassName);

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`${hasPositionClass ? '' : 'relative'} inline-flex ${isOpen ? 'z-40' : ''} ${wrapperClassName}`}
    >
      <button
        type="button"
        onClick={handleToggleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
          }
        }}
        aria-describedby={tooltipId}
        aria-expanded={isOpen}
        aria-label={`${resolvedLabel}: ${tenPointScore.toFixed(1)}/10`}
        className="inline-flex rounded-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        <span
          className={`inline-flex items-center gap-1 shadow-xs ${pillClassName || `px-2.5 py-1 rounded-xl text-xs font-extrabold ${defaultColorClass}`}`}
        >
          {children ?? tenPointScore.toFixed(1)}
        </span>
      </button>

      <HealthRatingTooltipCard
        id={tooltipId}
        label={resolvedLabel}
        tenPointScore={tenPointScore}
        align={resolvedAlign}
        isOpen={isOpen}
        locale={activeLocale}
      />
    </div>
  );
};

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  score,
  maxStars = 5,
  showNumeric = false,
  label,
  size = 'sm',
  locale: propLocale,
}) => {
  const pathname = usePathname();
  const activeLocale = propLocale ?? getLocaleFromPathname(pathname || '/');
  const resolvedLabel = label ?? RATING_LABEL_BY_LOCALE[activeLocale] ?? RATING_LABEL_BY_LOCALE.en;
  const tooltipId = useId();
  const rawNumeric = Number(rating) || 0;
  const numericRating = rawNumeric > 10 ? rawNumeric / 10 : rawNumeric;
  const hasTenPointScore = score !== undefined && Number.isFinite(Number(score));
  const scaleMax = hasTenPointScore || numericRating > maxStars ? 10 : maxStars;

  const tenPointScore = hasTenPointScore
    ? normalizeTenPointScore(score, 0)
    : scaleMax === 10
      ? numericRating
      : numericRating * 2;

  const displayRating = hasTenPointScore ? tenPointScore : numericRating;
  const formattedRating = displayRating.toFixed(1);
  const starScore = scaleMax === 10 ? (displayRating / 10) * maxStars : displayRating;

  const {
    isOpen,
    resolvedAlign,
    containerRef,
    handlePointerEnter,
    handlePointerLeave,
    handleToggleClick,
  } = useRatingTooltip('left');

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`relative inline-flex ${isOpen ? 'z-40' : ''}`}
    >
      <button
        type="button"
        onClick={handleToggleClick}
        aria-describedby={tooltipId}
        aria-expanded={isOpen}
        aria-label={`${resolvedLabel}: ${formattedRating}/${scaleMax}`}
        className="inline-flex items-center gap-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
      >
        <div className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
          {Array.from({ length: maxStars }).map((_, idx) => {
            const fillRatio = Math.max(0, Math.min(1, starScore - idx));
            return (
              <span key={idx} className={`relative inline-block ${iconSizes[size]} shrink-0`}>
                <Star
                  className={`${iconSizes[size]} fill-slate-200 dark:fill-slate-700 text-slate-300 dark:text-slate-600`}
                />
                {fillRatio > 0 && (
                  <span
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${Math.round(fillRatio * 100)}%` }}
                  >
                    <Star className={`${iconSizes[size]} fill-amber-400 text-amber-400`} />
                  </span>
                )}
              </span>
            );
          })}
        </div>

        {showNumeric && (
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            {formattedRating}
          </span>
        )}

        {resolvedLabel && (
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {resolvedLabel}
          </span>
        )}
      </button>

      {/* Hover & tap rating scale tooltip */}
      <HealthRatingTooltipCard
        id={tooltipId}
        label={resolvedLabel}
        tenPointScore={tenPointScore}
        align={resolvedAlign}
        isOpen={isOpen}
        locale={activeLocale}
      />
    </div>
  );
};
