import React, { useId } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  score?: number;
  maxStars?: number;
  showNumeric?: boolean;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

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

const HealthRatingTooltipCard: React.FC<{
  id: string;
  label: string;
  tenPointScore: number;
  align?: 'left' | 'right';
  hoverClass?: string;
}> = ({
  id,
  label,
  tenPointScore,
  align = 'left',
  hoverClass = 'group-hover/rating:opacity-100 group-hover/rating:visible group-hover/rating:translate-y-0 group-focus-visible/rating:opacity-100 group-focus-visible/rating:visible group-focus-visible/rating:translate-y-0',
}) => {
    const activeTier = getActiveRatingTier(tenPointScore);
    const alignPos = align === 'right' ? 'right-0' : 'left-0';
    const arrowPos = align === 'right' ? 'right-3' : 'left-4';

    return (
      <div
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute top-full ${alignPos} mt-1.5 z-50 w-44 rounded-xl bg-white dark:bg-slate-900 p-1.5 shadow-lg border border-slate-200 dark:border-slate-700 space-y-1 opacity-0 invisible -translate-y-1 transition-all duration-150 text-left ${hoverClass}`}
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
                className={`flex items-center gap-1.5 rounded-full pr-2 p-0.5 text-[10px] font-bold transition-all ${tier.pillClass} ${isActive ? tier.activeRing : 'opacity-80'
                  }`}
              >
                <span className={`w-3 h-3 rounded-full shrink-0 ${tier.dotClass}`} />
                <span className={`w-11 whitespace-nowrap shrink-0 ${tier.rangeClass}`}>{tier.range}</span>
                <span className="flex-1 whitespace-nowrap text-slate-900 dark:text-white">{tier.text}</span>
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
  children?: React.ReactNode;
}

export const HealthRatingBadge: React.FC<HealthRatingBadgeProps> = ({
  score,
  label = 'Health Rating',
  pillClassName = '',
  wrapperClassName = '',
  tooltipAlign = 'right',
  children,
}) => {
  const tooltipId = useId();
  const tenPointScore = normalizeTenPointScore(score, 8.5);
  const tier = getActiveRatingTier(tenPointScore);

  const defaultColorClass =
    tier === 'poor'
      ? 'bg-rose-600 text-white'
      : tier === 'moderate'
        ? 'bg-amber-600 text-white'
        : 'bg-emerald-700 text-white';

  const hasPositionClass = /\b(absolute|fixed|sticky|relative)\b/.test(wrapperClassName);

  return (
    <div
      tabIndex={0}
      aria-describedby={tooltipId}
      aria-label={`${label}: ${tenPointScore.toFixed(1)} out of 10`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.stopPropagation();
        }
      }}
      className={`group/score ${hasPositionClass ? '' : 'relative'} inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl ${wrapperClassName}`}
    >
      <span
        className={`inline-flex items-center gap-1 shadow-xs ${pillClassName || `px-2.5 py-1 rounded-xl text-xs font-extrabold ${defaultColorClass}`}`}
      >
        {children ?? tenPointScore.toFixed(1)}
      </span>

      <HealthRatingTooltipCard
        id={tooltipId}
        label={label}
        tenPointScore={tenPointScore}
        align={tooltipAlign}
        hoverClass="group-hover/score:opacity-100 group-hover/score:visible group-hover/score:translate-y-0 group-focus-visible/score:opacity-100 group-focus-visible/score:visible group-focus-visible/score:translate-y-0"
      />
    </div>
  );
};

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  score,
  maxStars = 5,
  showNumeric = false,
  label = 'Health Rating',
  size = 'sm',
}) => {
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

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div
      tabIndex={0}
      aria-describedby={tooltipId}
      aria-label={`${label}: ${formattedRating} out of ${scaleMax}`}
      className="relative group/rating inline-flex items-center gap-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-default"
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

      {label && (
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {label}
        </span>
      )}

      {/* Hover & focus rating scale tooltip */}
      <HealthRatingTooltipCard
        id={tooltipId}
        label={label}
        tenPointScore={tenPointScore}
        align="left"
      />
    </div>
  );
};
