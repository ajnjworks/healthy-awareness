'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Lightbulb, ArrowRight, Sparkles, RotateCw } from 'lucide-react';
import {
  getFactsForCategory,
  getDailyFactIndex,
  normalizeCategoryKey,
  DidYouKnowFact,
} from '../../data/didYouKnowData';

interface DidYouKnowCardProps {
  category?: string;
  className?: string;
}

export const DidYouKnowCard: React.FC<DidYouKnowCardProps> = ({
  category: propCategory,
  className = '',
}) => {
  const pathname = usePathname() || '';

  // Resolve category key from prop or active URL pathname
  const resolvedCategory = useMemo(() => {
    if (propCategory) return normalizeCategoryKey(propCategory);
    return normalizeCategoryKey(pathname);
  }, [propCategory, pathname]);

  // Retrieve facts list for this category
  const facts: DidYouKnowFact[] = useMemo(() => {
    return getFactsForCategory(resolvedCategory);
  }, [resolvedCategory]);

  // Initial index matches SSR for hydration safety
  const [factIndex, setFactIndex] = useState<number>(() => {
    return getDailyFactIndex(facts.length);
  });

  // Pick a fresh random fact every time user visits, refreshes, or changes category
  useEffect(() => {
    if (facts.length > 1) {
      const randomIndex = Math.floor(Math.random() * facts.length);
      setFactIndex(randomIndex);
    }
  }, [resolvedCategory, facts.length]);

  const handleNextFact = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFactIndex((prev) => (prev + 1) % facts.length);
  };

  const currentFact = useMemo(() => {
    if (!facts || facts.length === 0) return null;
    return facts[factIndex % facts.length] || facts[0];
  }, [facts, factIndex]);

  if (!currentFact) return null;

  return (
    <div
      className={`bg-emerald-50/90 dark:bg-emerald-950/40 rounded-3xl p-5 border border-emerald-200/90 dark:border-emerald-800/60 space-y-3.5 shadow-sm transition-all relative overflow-hidden group ${className}`}
    >
      {/* Header: Clean "Did You Know?" Title with Shuffle / Next Fact button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 shrink-0">
            <Lightbulb className="w-4 h-4 fill-amber-400 dark:fill-amber-400" />
          </div>
          <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
            Did You Know?
          </h4>
          <button
            onClick={handleNextFact}
            title="Show another interesting fact"
            className="p-1 rounded-lg text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-100/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Show another fact"
          >
            <RotateCw className="w-3 h-3" />
          </button>
        </div>

        {/* Subtle pill for featured food */}
        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 shadow-2xs max-w-[140px] truncate">
          <Sparkles className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="truncate">{currentFact.foodName}</span>
        </span>
      </div>

      {/* Fact Text */}
      <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
        {currentFact.fact}
      </p>

      {/* High-Resolution Food Image */}
      <div className="relative h-32 sm:h-36 w-full rounded-2xl overflow-hidden border border-emerald-200/70 dark:border-emerald-800/60 shadow-xs group/img bg-white dark:bg-slate-800/60 p-2 flex items-center justify-center">
        <img
          src={currentFact.image}
          alt={currentFact.foodName}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/fruits/images/apple.webp';
          }}
          className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover/img:scale-105 transition-transform duration-500"
        />

        {/* Overlay Badges */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-900/80 text-white backdrop-blur-xs">
            {currentFact.badge}
          </span>
          {currentFact.foodUrl && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-600/95 text-white backdrop-blur-xs flex items-center gap-1">
              Explore <ArrowRight className="w-2.5 h-2.5" />
            </span>
          )}
        </div>

        {currentFact.foodUrl && (
          <Link
            href={currentFact.foodUrl}
            className="absolute inset-0 z-10"
            aria-label={`Explore ${currentFact.foodName}`}
          />
        )}
      </div>
    </div>
  );
};
