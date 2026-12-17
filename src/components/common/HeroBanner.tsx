import React from 'react';
import { withBasePath } from '../../utils/shareUtils';

interface HeroBannerProps {
  badge?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  extraContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  heroImage?: string;
  heroAlt?: string;
  imageFit?: 'contain' | 'cover';
  className?: string;
  leftSpanCols?: string; // default lg:col-span-7
  rightSpanCols?: string; // default lg:col-span-5
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  badge,
  title,
  subtitle,
  extraContent,
  rightContent,
  heroImage,
  heroAlt = 'Page hero banner',
  imageFit = 'contain',
  className = '',
  leftSpanCols = 'lg:col-span-7',
  rightSpanCols = 'lg:col-span-5',
}) => {
  return (
    <section className={`relative z-20 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-8 lg:px-10 lg:py-9 border border-slate-200/90 dark:border-slate-800 shadow-sm w-full max-w-full ${heroImage ? 'md:min-h-[280px] lg:min-h-[320px] flex items-center' : ''} ${className}`}>
      {heroImage && (
        <div className="absolute inset-0 hidden md:block pointer-events-none rounded-3xl overflow-hidden">
          <img
            src={withBasePath(heroImage)}
            alt={heroAlt}
            className={
              imageFit === 'cover'
                ? 'w-full h-full object-cover object-right opacity-100 dark:opacity-35'
                : 'absolute inset-y-0 right-0 h-full w-auto max-w-none object-contain object-right opacity-100 dark:opacity-35'
            }
          />
          <div
            aria-hidden="true"
            className={
              imageFit === 'cover'
                ? 'absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-white via-white/85 to-transparent dark:from-slate-900 dark:via-slate-900/90 dark:to-transparent'
                : 'absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-white via-white/95 via-55% to-transparent dark:from-slate-900 dark:via-slate-900/95 dark:via-55% dark:to-transparent'
            }
          />
        </div>
      )}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center w-full min-w-0">
        {/* Left Content Column */}
        <div className={`${leftSpanCols} space-y-3.5 flex flex-col justify-center items-start text-left w-full min-w-0`}>
          {badge && <div>{badge}</div>}

          {typeof title === 'string' ? (
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight break-words">
              {title}
            </h1>
          ) : (
            title
          )}

          {subtitle && (
            typeof subtitle === 'string' ? (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-xl">
                {subtitle}
              </p>
            ) : (
              subtitle
            )
          )}

          {extraContent && <div className="pt-1 w-full min-w-0">{extraContent}</div>}
        </div>

        {/* Right Graphic/Content Column */}
        {rightContent && (
          <div className={`${rightSpanCols} relative flex justify-center lg:justify-end items-center w-full max-w-full min-w-0 overflow-hidden`}>
            {rightContent}
          </div>
        )}
      </div>
    </section>
  );
};
