'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import type { SupportedLocale } from '../../i18n/config';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionSectionProps {
  faqs?: FaqItem[];
  locale?: SupportedLocale;
}

const defaultFaqsEn: FaqItem[] = [
  {
    question: 'How should this food be stored for maximum freshness?',
    answer: 'Store in an airtight container or breathable crisper drawer in a cool, dry place to maintain peak flavor, texture, and nutritional value.',
  },
  {
    question: 'What is the best time of day to consume this food?',
    answer: 'Consuming whole healthy foods in the morning or as part of mindful meals provides sustained metabolic energy and supports optimal nutrient absorption.',
  },
  {
    question: 'Does this food support daily wellness and digestion?',
    answer: 'Yes! It delivers essential micronutrients, vitamins, and dietary fiber that nourish beneficial gut bacteria and support long-term vitality.',
  },
];

const defaultFaqsEs: FaqItem[] = [
  {
    question: '¿Cómo conservar este alimento para mantener su frescura?',
    answer: 'Guárdalo en un recipiente hermético o en un lugar fresco y seco (o refrigerado según el alimento) para preservar mejor sus vitaminas, textura y sabor natural.',
  },
  {
    question: '¿Cuál es el mejor momento del día para consumirlo?',
    answer: 'Incluir alimentos naturales en el desayuno o dentro de comidas principales equilibradas favorece una mejor absorción y energía sostenida.',
  },
  {
    question: '¿Ayuda a la digestión y al bienestar diario?',
    answer: 'Sí. Aporta micronutrientes esenciales, antioxidantes y fibra natural que respaldan la microbiota intestinal y la salud general.',
  },
];

const defaultFaqsHi: FaqItem[] = [
  {
    question: 'ताज़गी बनाए रखने के लिए इस खाद्य पदार्थ को कैसे रखें?',
    answer: 'स्वाद, बनावट और पोषक तत्व सुरक्षित रखने के लिए इसे एयरटाइट डिब्बे या ठंडी, सूखी जगह (या आवश्यकतानुसार फ्रिज) में रखें।',
  },
  {
    question: 'इसे खाने का सबसे अच्छा समय कौन-सा है?',
    answer: 'सुबह या संतुलित मुख्य भोजन के साथ प्राकृतिक खाद्य पदार्थ लेने से शरीर को लगातार ऊर्जा मिलती है और पोषक तत्वों का अवशोषण बेहतर होता है।',
  },
  {
    question: 'क्या यह दैनिक पाचन और सेहत के लिए लाभकारी है?',
    answer: 'जी हाँ। इसमें आवश्यक सूक्ष्म पोषक तत्व, विटामिन और प्राकृतिक फाइबर होते हैं जो पाचन तंत्र और संपूर्ण स्वास्थ्य को सहारा देते हैं।',
  },
];

const defaultFaqsTa: FaqItem[] = [
  {
    question: 'புத்துணர்ச்சியைக் காக்க இந்த உணவை எவ்வாறு சேமிக்க வேண்டும்?',
    answer: 'சுவை, தன்மை மற்றும் ஊட்டச்சத்துக்களைப் பாதுகாக்க காற்றுப் புகாத பாத்திரத்தில் குளிர்ந்த, உலர்ந்த இடத்தில் (அல்லது தேவைக்கேற்ப குளிர்சாதனப் பெட்டியில்) சேமிக்கவும்.',
  },
  {
    question: 'இந்த உணவை உண்பதற்கான சிறந்த நேரம் எது?',
    answer: 'காலையிலோ அல்லது சமச்சீரான முக்கிய உணவுகளுடனோ இயற்கை உணவுகளைச் சேர்த்துக்கொள்வது சீரான ஆற்றலையும் சத்துக்கள் எளிதில் உறிஞ்சப்படுவதையும் ஆதரிக்கிறது.',
  },
  {
    question: 'இது தினசரி செரிமானத்திற்கும் ஆரோக்கியத்திற்கும் உதவுமா?',
    answer: 'ஆம். இதில் உள்ள அத்தியாவசிய நுண்ணூட்டச்சத்துக்கள், வைட்டமின்கள் மற்றும் இயற்கை நார்ச்சத்து குடல் நலனையும் ஒட்டுமொத்த ஆரோக்கியத்தையும் மேம்படுத்துகின்றன.',
  },
];

export const FaqAccordionSection: React.FC<FaqAccordionSectionProps> = ({
  faqs: customFaqs,
  locale = 'en',
}) => {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const faqs =
    customFaqs && customFaqs.length > 0
      ? customFaqs
      : isTa
        ? defaultFaqsTa
        : isHi
        ? defaultFaqsHi
        : isEs
          ? defaultFaqsEs
          : defaultFaqsEn;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faqs" className="scroll-mt-24 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300">
          <HelpCircle className="w-5 h-5" />
        </div>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
          {isTa ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : isHi ? 'अक्सर पूछे जाने वाले प्रश्न' : isEs ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
        </h3>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`border rounded-2xl overflow-hidden transition-colors duration-200 ${
                isOpen
                  ? 'border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-slate-800/80 shadow-2xs'
                  : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <button
                onClick={() => toggleFaq(idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${idx}`}
                className="w-full flex items-center justify-between p-4 text-left text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white cursor-pointer select-none transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ease-in-out ${
                    isOpen ? 'rotate-180 text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                  }`}
                />
              </button>

              <div className={`accordion-collapse ${isOpen ? 'expanded' : ''}`}>
                <div>
                  <div
                    id={`faq-answer-${idx}`}
                    className={`px-4 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed border-t border-slate-100 dark:border-slate-700/60 pt-3 transition-opacity duration-300 ease-in-out ${
                      isOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
