import React from 'react';

interface ProgressRingProps {
  percentage: number;
  label: string;
  amount: string;
  size?: number;
  strokeWidth?: number;
  color?: string;
}

const TAILWIND_COLOR_TO_HEX: Array<[string, string]> = [
  ['emerald', '#10b981'],
  ['green', '#16a34a'],
  ['teal', '#14b8a6'],
  ['cyan', '#06b6d4'],
  ['sky', '#0ea5e9'],
  ['blue', '#3b82f6'],
  ['indigo', '#6366f1'],
  ['purple', '#a855f7'],
  ['violet', '#8b5cf6'],
  ['amber', '#f59e0b'],
  ['yellow', '#eab308'],
  ['orange', '#f97316'],
  ['rose', '#f43f5e'],
  ['red', '#ef4444'],
];

function resolveStrokeColor(color?: string): string {
  if (!color || typeof color !== 'string') return '#16a34a';
  const trimmed = color.trim();
  if (
    trimmed.startsWith('#') ||
    trimmed.startsWith('rgb') ||
    trimmed.startsWith('hsl') ||
    trimmed.startsWith('var(')
  ) {
    return trimmed;
  }
  const lower = trimmed.toLowerCase();
  for (const [token, hex] of TAILWIND_COLOR_TO_HEX) {
    if (lower.includes(token)) return hex;
  }
  return '#16a34a';
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  percentage,
  label,
  amount,
  size = 110,
  strokeWidth = 8,
  color = '#16a34a',
}) => {
  const strokeColor = resolveStrokeColor(color);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const parsedPct = typeof percentage === 'number'
    ? percentage
    : Number.parseFloat(String(percentage ?? 0));
  const safePercentage = Number.isFinite(parsedPct)
    ? Math.min(100, Math.max(0, parsedPct))
    : 0;
  const strokeDashoffset = circumference - (safePercentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center group">
      <div className="relative inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background track circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-slate-100 dark:text-slate-800"
          />
          {/* Animated progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
            {amount}
          </span>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {safePercentage}%
          </span>
        </div>
      </div>
      <span className="mt-2 text-xs font-semibold text-slate-700 dark:text-slate-300 text-center leading-snug break-words max-w-full px-1">
        {label}
      </span>
    </div>
  );
};
