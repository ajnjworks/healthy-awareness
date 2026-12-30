'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ChefHat, PenLine } from 'lucide-react';
import { localizePath, type SupportedLocale } from '@/i18n/config';

interface ContributionBarProps {
  type: 'article' | 'recipe';
  locale?: SupportedLocale;
}

export const ContributionBar: React.FC<ContributionBarProps> = ({
  type,
  locale = 'en',
}) => {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const isRecipe = type === 'recipe';

  const contactHref = `${localizePath('/contact-us', locale)}?topic=${isRecipe ? 'recipe' : 'article'}`;

  const promptText = isRecipe
    ? isTa
      ? 'உங்கள் குடும்பம் விரும்பும் சத்தான சமையல் குறிப்பு உள்ளதா? எங்களுடன் பகிருங்கள்.'
      : isHi
      ? 'क्या आपके पास कोई स्वादिष्ट और पौष्टिक घरेलू रेसिपी है? हमारे साथ साझा करें।'
      : isEs
      ? '¿Tienes una receta nutritiva y saludable favorita? Compártela con nuestra comunidad.'
      : 'Have a wholesome, nutritious recipe your family loves? Share it with our community.'
    : isTa
    ? 'ஊட்டச்சத்து அல்லது ஆரோக்கியக் கட்டுரை பகிர விரும்புகிறீர்களா? எங்களுக்கு அனுப்புங்கள்.'
    : isHi
    ? 'क्या आप कोई उपयोगी पोषण या स्वास्थ्य लेख साझा करना चाहते हैं? हमें भेजें।'
    : isEs
    ? '¿Tienes un artículo o guía de nutrición basada en evidencia para compartir?'
    : 'Have an insightful health or nutrition article to share? Submit your draft to our editorial team.';

  const ctaText = isRecipe
    ? isTa
      ? 'சமையல் குறிப்பைப் பகிர'
      : isHi
      ? 'रेसिपी भेजें'
      : isEs
      ? 'Enviar Receta'
      : 'Submit a Recipe'
    : isTa
    ? 'கட்டுரை சமர்ப்பிக்க'
    : isHi
    ? 'लेख भेजें'
    : isEs
    ? 'Enviar Artículo'
    : 'Submit an Article';

  return (
    <div className="rounded-2xl px-4 sm:px-5 py-3 bg-gradient-to-r from-emerald-50/90 via-white to-teal-50/70 dark:from-emerald-950/40 dark:via-slate-900 dark:to-teal-950/30 border border-emerald-200/80 dark:border-emerald-800/60 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
          {isRecipe ? (
            <ChefHat className="w-4 h-4" aria-hidden="true" />
          ) : (
            <PenLine className="w-4 h-4" aria-hidden="true" />
          )}
        </div>
        <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 leading-snug">
          {promptText}
        </p>
      </div>

      <Link
        href={contactHref}
        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-2xs transition-colors shrink-0 self-start sm:self-auto"
      >
        <span>{ctaText}</span>
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
};
