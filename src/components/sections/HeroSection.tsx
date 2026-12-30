'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FoodSearchBar } from './FoodSearchBar';

import heroSlidesRaw from '../../data/heroData.json';
import { localizePath, type SupportedLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';

interface HeroSlide {
  id: string;
  categoryLabel?: string;
  categoryHref?: string;
  titlePart1: string;
  titlePart2: string;
  titleHighlight: string;
  subtitle: string;
  image: string;
  alt: string;
}

interface HeroSectionProps {
  onSearch: (query: string) => void;
  activeQuery: string;
  locale?: SupportedLocale;
}

const AUTO_ADVANCE_MS = 5000;

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSearch,
  activeQuery,
  locale = 'en',
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const baseSlides = heroSlidesRaw as HeroSlide[];
  const dict = getDictionary(locale) as any;
  const localizedSlides = locale !== 'en' && Array.isArray(dict?.homeHero?.slides)
    ? baseSlides.map((s, idx) => ({
        ...s,
        ...(dict.homeHero.slides[idx] || {}),
      }))
    : baseSlides;
  const heroSlides = localizedSlides;

  useEffect(() => {
    if (heroSlides.length <= 1 || isPaused || activeQuery.trim().length > 0) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [heroSlides.length, isPaused, activeQuery]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  const heroTitleSizeClass =
    locale === 'ta'
      ? 'text-2xl sm:text-3xl lg:text-[2.05rem] xl:text-[2.3rem] leading-[1.24]'
      : locale === 'hi'
        ? 'text-2xl sm:text-3xl lg:text-[2.2rem] xl:text-[2.5rem] leading-[1.2]'
        : 'text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-[2.9rem] leading-[1.12]';

  return (
    <section
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured food categories"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative z-20 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-8 lg:px-10 lg:py-8 border border-slate-200/90 dark:border-slate-800 shadow-sm min-h-[320px] sm:min-h-[380px] lg:min-h-[410px] flex items-center">
          {/* White-Merged Right-Subject Background Banner (Crossfade) */}
          <div className="absolute inset-0 hidden lg:block pointer-events-none rounded-3xl overflow-hidden">
            {heroSlides.map((s, idx) => {
              const isActive = idx === currentSlide;
              return (
                <img
                  key={s.id}
                  src={s.image}
                  alt={isActive ? s.alt : ''}
                  aria-hidden={!isActive}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/banners/fruits.webp';
                  }}
                  className={`absolute inset-0 w-full h-full object-cover object-right transition-opacity duration-700 ease-in-out ${
                    isActive ? 'opacity-100 dark:opacity-35' : 'opacity-0'
                  }`}
                />
              );
            })}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-white via-white/90 to-transparent dark:from-slate-900 dark:via-slate-900/90 dark:to-transparent z-10"
            />
          </div>

          {/* Left Content Column */}
          <div className="relative z-10 w-full lg:w-[58%] xl:w-[55%] space-y-4 sm:space-y-5">
            <div className="space-y-2.5 sm:space-y-3">
              {/* Category Spotlight Pill Crossfade */}
              <div className="grid grid-cols-1 items-center">
                {heroSlides.map((s, idx) => {
                  const isActive = idx === currentSlide;
                  return (
                    <div
                      key={s.id}
                      aria-hidden={!isActive}
                      style={{ gridArea: '1 / 1' }}
                      className={`col-start-1 row-start-1 transition-all duration-700 ease-in-out ${
                        isActive
                          ? 'opacity-100 translate-y-0 z-10'
                          : 'opacity-0 translate-y-1 pointer-events-none select-none'
                      }`}
                    >
                      {s.categoryLabel && s.categoryHref && (
                        <Link
                          href={localizePath(s.categoryHref, locale)}
                          tabIndex={isActive ? 0 : -1}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/80 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors"
                        >
                          <span>{s.categoryLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Main Headline Crossfade */}
              <h1 className={`grid grid-cols-1 font-black text-slate-900 dark:text-white tracking-tight ${heroTitleSizeClass}`}>
                {heroSlides.map((s, idx) => {
                  const isActive = idx === currentSlide;
                  return (
                    <span
                      key={s.id}
                      aria-hidden={!isActive}
                      style={{ gridArea: '1 / 1' }}
                      className={`col-start-1 row-start-1 transition-all duration-700 ease-in-out ${
                        isActive
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-1 pointer-events-none select-none'
                      }`}
                    >
                      {s.titlePart1}
                      <br />
                      {s.titlePart2}
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {s.titleHighlight}
                      </span>
                    </span>
                  );
                })}
              </h1>

              {/* Subtitle Crossfade */}
              <div className="grid grid-cols-1 max-w-lg">
                {heroSlides.map((s, idx) => {
                  const isActive = idx === currentSlide;
                  return (
                    <p
                      key={s.id}
                      aria-hidden={!isActive}
                      style={{ gridArea: '1 / 1' }}
                      className={`col-start-1 row-start-1 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed transition-all duration-700 ease-in-out ${
                        isActive
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-1 pointer-events-none select-none'
                      }`}
                    >
                      {s.subtitle}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Interactive Search Component */}
            <FoodSearchBar onSearch={onSearch} activeQuery={activeQuery} locale={locale} />

            {/* Carousel Controls & Dots */}
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {heroSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentSlide === idx
                        ? 'w-7 bg-emerald-600 dark:bg-emerald-400'
                        : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                    }`}
                    aria-label={`Show ${s.categoryLabel ?? `slide ${idx + 1}`}`}
                    aria-current={currentSlide === idx ? 'true' : 'false'}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
