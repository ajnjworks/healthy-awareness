import React from 'react';
import { Lightbulb, Leaf, Sprout, Smile, Utensils } from 'lucide-react';

import quickFactsRaw from '../../data/quickFactsData.json';
import type { SupportedLocale } from '@/i18n/config';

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

export const QuickFactsBanner: React.FC<{ locale?: SupportedLocale }> = ({
  locale = 'en',
}) => {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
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

  const didYouKnow = isEs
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
    : quickFactsRaw.didYouKnow;
  const trustFeatures = isEs
    ? ES_TRUST_FEATURES
    : isHi
    ? HI_TRUST_FEATURES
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
                alt="Almonds photo"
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
              <div key={idx} className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white dark:bg-slate-900 shadow-xs shrink-0 border border-emerald-100 dark:border-slate-800">
                  {getIcon(feat.iconName)}
                </div>
                <div className="space-y-0.5 min-w-0">
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {feat.title}
                  </h5>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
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
