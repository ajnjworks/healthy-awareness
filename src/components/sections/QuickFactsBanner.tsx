'use client';

import React, { useEffect, useState } from 'react';
import { Lightbulb, Leaf, Sprout, Smile, Utensils } from 'lucide-react';

import quickFactsRaw from '../../data/quickFactsData.json';
import { getAllFacts } from '../../data/didYouKnowData';
import type { SupportedLocale } from '@/i18n/config';
import {
  getPreservedHomeSelection,
  isPreservingHomeOnLocaleSwitch,
  updatePreservedHomeSelection,
} from '@/utils/localeScrollPreserver';

const ES_TRUST_FEATURES = [
  { title: '100 % Natural', subtitle: 'Sin aditivos dañinos', iconName: 'Leaf' },
  { title: 'Rico en Nutrientes', subtitle: 'Vitaminas y minerales', iconName: 'Sprout' },
  { title: 'Salud Digestiva', subtitle: 'Fibra prebiótica real', iconName: 'Utensils' },
  { title: 'Uso Versátil', subtitle: 'Fácil en cada comida', iconName: 'Smile' },
];

const HI_TRUST_FEATURES = [
  { title: '100% प्राकृतिक', subtitle: 'हानिकारक मिलावट से मुक्त', iconName: 'Leaf' },
  { title: 'पोषक तत्वों से भरपूर', subtitle: 'विटामिन और खनिज युक्त', iconName: 'Sprout' },
  { title: 'पाचन के अनुकूल', subtitle: 'प्राकृतिक फाइबर से समृद्ध', iconName: 'Utensils' },
  { title: 'दैनिक उपयोग में सरल', subtitle: 'हर भोजन में आसान शामिल', iconName: 'Smile' },
];

const TA_TRUST_FEATURES = [
  { title: '100% இயற்கையானது', subtitle: 'தீங்கு விளைவிக்கும் கலப்பற்றது', iconName: 'Leaf' },
  { title: 'ஊட்டச்சத்து மிகுந்தது', subtitle: 'வைட்டமின்கள் & தாதுக்கள்', iconName: 'Sprout' },
  { title: 'சிறந்த செரிமானம்', subtitle: 'இயற்கை நார்ச்சத்து நிறைந்தது', iconName: 'Utensils' },
  { title: 'தினசரிப் பயன்பாடு', subtitle: 'ஒவ்வொரு வேளையும் எளிது', iconName: 'Smile' },
];

export const QuickFactsBanner: React.FC<{ locale?: SupportedLocale }> = ({
  locale = 'en',
}) => {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Leaf':
        return <Leaf className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Sprout':
        return <Sprout className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Smile':
        return <Smile className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Utensils':
      default:
        return <Utensils className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  const defaultDidYouKnow = isEs
    ? {
        title: '¿Sabías Que?',
        fact: 'Las almendras tienen una piel ligeramente amarga con taninos que reducen la absorción mineral; remojarlas 8 horas y pelarlas optimiza sus nutrientes.',
        image: quickFactsRaw.didYouKnow.image,
      }
    : isHi
    ? {
        title: 'क्या आप जानते हैं?',
        fact: 'बादाम के भूरे छिलके में हल्का कड़वापन और टैनिन होते हैं जो खनिजों के अवशोषण को कम करते हैं; रात भर 8 घंटे भिगोकर छिलका उतारने से इसके पोषक तत्व और पाचन क्षमता बेहतर होती है।',
        image: quickFactsRaw.didYouKnow.image,
      }
    : isTa
    ? {
        title: 'உங்களுக்குத் தெரியுமா?',
        fact: 'பாதாமின் பழுப்புத் தோலில் லேசான துவர்ப்பும் டானின்களும் உள்ளதால் தாதுக்கள் உறிஞ்சப்படுவது குறையலாம்; இரவு முழுவதும் 8 மணி நேரம் ஊறவைத்துத் தோல் நீக்கி உண்பதால் அதன் ஊட்டச்சத்து முழுமையாகக் கிடைக்கும்.',
        image: quickFactsRaw.didYouKnow.image,
      }
    : quickFactsRaw.didYouKnow;

  const [didYouKnow, setDidYouKnow] = useState(defaultDidYouKnow);

  useEffect(() => {
    const facts = getAllFacts(locale);
    if (!Array.isArray(facts) || facts.length === 0) return;

    const preserved = getPreservedHomeSelection();
    if (isPreservingHomeOnLocaleSwitch() && (preserved.factId || typeof preserved.factIndex === 'number')) {
      const byId = preserved.factId ? facts.find((f) => f.id === preserved.factId) : undefined;
      const fallbackByIdx =
        typeof preserved.factIndex === 'number'
          ? facts[preserved.factIndex % facts.length]
          : undefined;
      const matched = byId || fallbackByIdx;
      if (matched) {
        setDidYouKnow({
          title: defaultDidYouKnow.title,
          fact: matched.fact,
          image: matched.image || defaultDidYouKnow.image,
        });
        return;
      }
    }

    const pickedIdx = Math.floor(Math.random() * facts.length);
    const picked = facts[pickedIdx];
    if (!picked) return;
    setDidYouKnow({
      title: defaultDidYouKnow.title,
      fact: picked.fact,
      image: picked.image || defaultDidYouKnow.image,
    });
    updatePreservedHomeSelection({ factId: picked.id, factIndex: pickedIdx });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);
  const trustFeatures = isEs
    ? ES_TRUST_FEATURES
    : isHi
    ? HI_TRUST_FEATURES
    : isTa
    ? TA_TRUST_FEATURES
    : quickFactsRaw.trustFeatures;

  return (
    <section className="pt-2">
      {/* Outer Single Combined Banner Container */}
      <div className="bg-emerald-50/90 dark:bg-emerald-950/40 rounded-3xl p-5 sm:p-6 border border-emerald-200/90 dark:border-emerald-800/60 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Did You Know Callout */}
          <div className="lg:col-span-5 flex items-center gap-4 lg:border-r border-emerald-200/70 dark:border-emerald-800/60 lg:pr-6">
            <div className="p-2.5 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300 shrink-0">
              <Lightbulb className="w-6 h-6 fill-amber-400" />
            </div>
            <div className="space-y-1 flex-1">
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{didYouKnow.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {didYouKnow.fact}
              </p>
            </div>
            <div className="w-20 h-14 rounded-2xl overflow-hidden border-2 border-white dark:border-slate-800 shadow-xs shrink-0 hidden xl:block">
              <img
                src={didYouKnow.image}
                alt={didYouKnow.title}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/walnuts-bowl.webp';
                }}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: 4 Trust Features Row */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
            {trustFeatures.map((feat, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-2.5 min-w-0">
                <div className="p-2 rounded-xl bg-white dark:bg-slate-900 shadow-xs shrink-0 border border-emerald-100 dark:border-slate-800">
                  {getIcon(feat.iconName)}
                </div>
                <div className="space-y-0.5 min-w-0 w-full flex-1">
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white leading-snug break-words">
                    {feat.title}
                  </h5>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-snug break-words">
                    {feat.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
