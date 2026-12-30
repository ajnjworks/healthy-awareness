'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Lightbulb, ArrowRight, Sparkles, RotateCw, Download } from 'lucide-react';
import { getLocaleFromPathname, localizePath, type SupportedLocale } from '@/i18n/config';
import {
  getFactsForCategory,
  getDailyFactIndex,
  normalizeCategoryKey,
  DidYouKnowFact,
} from '../../data/didYouKnowData';
import { ShareFoodModal } from '../modals/ShareFoodModal';

interface DidYouKnowCardProps {
  category?: string;
  className?: string;
  locale?: SupportedLocale;
}

export const DidYouKnowCard: React.FC<DidYouKnowCardProps> = ({
  category: propCategory,
  className = '',
  locale: propLocale,
}) => {
  const pathname = usePathname() || '';
  const activeLocale = propLocale ?? getLocaleFromPathname(pathname);
  const isEs = activeLocale === 'es';
  const isHi = activeLocale === 'hi';
  const isTa = activeLocale === 'ta';

  // Resolve category key from prop or active URL pathname
  const resolvedCategory = useMemo(() => {
    if (propCategory) return normalizeCategoryKey(propCategory);
    return normalizeCategoryKey(pathname);
  }, [propCategory, pathname]);

  // Retrieve facts list for this category
  const facts: DidYouKnowFact[] = useMemo(() => {
    return getFactsForCategory(resolvedCategory, activeLocale);
  }, [resolvedCategory, activeLocale]);

  // Initial index matches SSR for hydration safety
  const [factIndex, setFactIndex] = useState<number>(() => {
    return getDailyFactIndex(facts.length);
  });
  const [isStatusCardOpen, setIsStatusCardOpen] = useState(false);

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

  const localizedFoodUrl = currentFact.foodUrl
    ? localizePath(currentFact.foodUrl, activeLocale)
    : undefined;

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
            {isTa ? 'உங்களுக்குத் தெரியுமா?' : isHi ? 'क्या आप जानते हैं?' : isEs ? '¿Sabías Que?' : 'Did You Know?'}
          </h4>
          <button
            onClick={handleNextFact}
            title={isTa ? 'மற்றொரு சுவாரசியத் தகவலைக் காண்க' : isHi ? 'एक और रोचक तथ्य देखें' : isEs ? 'Mostrar otro dato interesante' : 'Show another interesting fact'}
            className="p-1 rounded-lg text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-100/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label={isTa ? 'அடுத்த தகவலைக் காண்க' : isHi ? 'अगला तथ्य देखें' : isEs ? 'Mostrar otro dato' : 'Show another fact'}
          >
            <RotateCw className="w-3 h-3" />
          </button>
        </div>

        {/* Subtle pill for featured food + Status Card button */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 shadow-2xs max-w-[115px] truncate">
            <Sparkles className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="truncate">{currentFact.foodName}</span>
          </span>

          <div className="relative group/dykbtn">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsStatusCardOpen(true);
              }}
              aria-label={
                isTa
                  ? `${currentFact.foodName} தகவல் அட்டையை WhatsApp, Instagram மற்றும் Facebook-க்குப் பதிவிறக்கவும்`
                  : isHi
                  ? `${currentFact.foodName} का व्हाट्सएप, इंस्टाग्राम और फेसबुक तथ्य स्टेटस कार्ड डाउनलोड करें`
                  : isEs
                  ? `Descargar tarjeta de dato de ${currentFact.foodName} para WhatsApp, Instagram y Facebook`
                  : `Download WhatsApp, Instagram & Facebook Fact Status Card for ${currentFact.foodName}`
              }
              className="status-card-glow-amber p-1.5 rounded-full bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 border-2 border-amber-400/85 dark:border-amber-500/80 hover:bg-amber-50 dark:hover:bg-amber-950/60 transition-all cursor-pointer flex items-center justify-center"
            >
              <Download className="w-3 h-3" aria-hidden="true" />
            </button>

            <div
              role="tooltip"
              className="pointer-events-none absolute top-full right-0 mt-1.5 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[10px] font-semibold whitespace-nowrap shadow-lg border border-slate-700/70 opacity-0 -translate-y-1 group-hover/dykbtn:opacity-100 group-hover/dykbtn:translate-y-0 group-focus-within/dykbtn:opacity-100 group-focus-within/dykbtn:translate-y-0 transition-all duration-150 z-30"
            >
              {isTa
                ? 'WhatsApp / Instagram / Facebook தகவல் அட்டை'
                : isHi
                ? 'WhatsApp / Instagram / Facebook तथ्य स्टेटस कार्ड'
                : isEs
                ? 'Tarjeta de Dato para WhatsApp / Instagram / Facebook'
                : 'WhatsApp / Instagram / Facebook Fact Status Card'}
            </div>
          </div>
        </div>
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
          {localizedFoodUrl && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-600/95 text-white backdrop-blur-xs flex items-center gap-1">
              {isTa ? 'அறிக' : isHi ? 'जानें' : isEs ? 'Explorar' : 'Explore'} <ArrowRight className="w-2.5 h-2.5" />
            </span>
          )}
        </div>

        {localizedFoodUrl && (
          <Link
            href={localizedFoodUrl}
            className="absolute inset-0 z-10"
            aria-label={isTa ? `${currentFact.foodName} காண்க` : isHi ? `${currentFact.foodName} देखें` : isEs ? `Explorar ${currentFact.foodName}` : `Explore ${currentFact.foodName}`}
          />
        )}
      </div>
      <ShareFoodModal
        isOpen={isStatusCardOpen}
        onClose={() => setIsStatusCardOpen(false)}
        title={
          isTa
            ? `${currentFact.foodName} — உங்களுக்குத் தெரியுமா?`
            : isHi
            ? `${currentFact.foodName} — क्या आप जानते हैं?`
            : isEs
            ? `${currentFact.foodName} — ¿Sabías Que?`
            : `${currentFact.foodName} — Did You Know?`
        }
        description={currentFact.fact}
        imageSrc={currentFact.image}
        category={currentFact.badge || (isTa ? 'ஊட்டச்சத்து தகவல்' : isHi ? 'पोषण तथ्य' : isEs ? 'Dato Nutricional' : 'Food Fact')}
        tags={[
          currentFact.foodName,
          currentFact.badge || (isTa ? 'ஊட்டச்சத்து தகவல்' : isHi ? 'पोषण तथ्य' : isEs ? 'Dato Nutricional' : 'Nutrition Fact'),
          isTa ? 'இயற்கை ஆரோக்கியம்' : isHi ? 'प्राकृतिक स्वास्थ्य' : isEs ? 'Salud Natural' : 'Natural Health',
        ]}
        sharePath={localizedFoodUrl}
        useStatusCard
        modalTitle={
          isTa
            ? 'WhatsApp / Instagram / Facebook தகவல் அட்டை'
            : isHi
            ? 'WhatsApp / Instagram / Facebook तथ्य स्टेटस कार्ड'
            : isEs
            ? 'Tarjeta de Dato para WhatsApp / Instagram / Facebook'
            : 'WhatsApp / Instagram / Facebook Fact Status Card'
        }
        cardLabel={isTa ? 'உங்களுக்குத் தெரியுமா?' : isHi ? 'क्या आप जानते हैं?' : isEs ? '¿SABÍAS QUE?' : 'DID YOU KNOW?'}
        locale={activeLocale}
      />
    </div>
  );
};
