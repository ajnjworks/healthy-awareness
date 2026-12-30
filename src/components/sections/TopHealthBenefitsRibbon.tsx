'use client';

import React from 'react';
import { Heart, Brain, Scale, Droplet, Shield, Sparkles } from 'lucide-react';

import type { SupportedLocale } from '@/i18n/config';

export const TopHealthBenefitsRibbon: React.FC<{ locale?: SupportedLocale }> = ({
  locale = 'en',
}) => {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const ribbonBenefits = [
    {
      title: isTa ? 'மேம்படுத்தும்' : isEs ? 'Mejora' : isHi ? 'बेहतर' : 'Improves',
      label: isTa ? 'இதய ஆரோக்கியம்' : isEs ? 'Salud Cardíaca' : isHi ? 'हृदय स्वास्थ्य' : 'Heart Health',
      icon: <Heart className="w-5 h-5 text-rose-500 fill-rose-400" />,
      bgColor: 'bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/50',
    },
    {
      title: isTa ? 'ஆதரிக்கும்' : isEs ? 'Apoya' : isHi ? 'सहायक' : 'Supports',
      label: isTa ? 'மூளைச் செயல்பாடு' : isEs ? 'Función Cerebral' : isHi ? 'मस्तिष्क कार्य' : 'Brain Function',
      icon: <Brain className="w-5 h-5 text-sky-500 fill-sky-400" />,
      bgColor: 'bg-sky-50 dark:bg-sky-950/40 border-sky-100 dark:border-sky-900/50',
    },
    {
      title: isTa ? 'உதவும்' : isEs ? 'Ayuda en' : isHi ? 'मददगार' : 'Helps in',
      label: isTa ? 'எடை மேலாண்மை' : isEs ? 'Control de Peso' : isHi ? 'वज़न संतुलन' : 'Weight Management',
      icon: <Scale className="w-5 h-5 text-emerald-600" />,
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/50',
    },
    {
      title: isTa ? 'சீராக்கும்' : isEs ? 'Regula' : isHi ? 'नियंत्रक' : 'Controls',
      label: isTa ? 'இரத்த சர்க்கரை' : isEs ? 'Azúcar en Sangre' : isHi ? 'ब्लड शुगर' : 'Blood Sugar',
      icon: <Droplet className="w-5 h-5 text-red-500 fill-red-400" />,
      bgColor: 'bg-red-50 dark:bg-red-950/40 border-red-100 dark:border-red-900/50',
    },
    {
      title: isTa ? 'நிறைந்தது' : isEs ? 'Rico en' : isHi ? 'समृद्ध' : 'Rich in',
      label: isTa ? 'ஆன்டிஆக்ஸிடன்ட்கள்' : isEs ? 'Antioxidantes' : isHi ? 'एंटीऑक्सीडेंट्स' : 'Antioxidants',
      icon: <Shield className="w-5 h-5 text-amber-500 fill-amber-400" />,
      bgColor: 'bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/50',
    },
    {
      title: isTa ? 'ஊக்குவிக்கும்' : isEs ? 'Favorece' : isHi ? 'निखार' : 'Promotes',
      label: isTa ? 'ஆரோக்கிய சருமம்' : isEs ? 'Piel Saludable' : isHi ? 'स्वस्थ त्वचा' : 'Healthy Skin',
      icon: <Sparkles className="w-5 h-5 text-purple-500 fill-purple-400" />,
      bgColor: 'bg-purple-50 dark:bg-purple-950/40 border-purple-100 dark:border-purple-900/50',
    },
  ];

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
        {isTa ? 'முக்கிய ஆரோக்கிய நன்மைகள்' : isEs ? 'Beneficios Clave para tu Salud' : isHi ? 'प्रमुख स्वास्थ्य लाभ' : 'Top Health Benefits'}
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {ribbonBenefits.map((item, idx) => (
          <div
            key={idx}
            className={`flex items-center gap-3 p-3 rounded-2xl border ${item.bgColor} shadow-2xs hover:scale-102 transition-transform duration-200`}
          >
            <div className="p-2 rounded-xl bg-white dark:bg-slate-900 shadow-xs shrink-0">
              {item.icon}
            </div>
            <div className="space-y-0.5 min-w-0">
              <span className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                {item.title}
              </span>
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                {item.label}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
