'use client';

import { useTheme } from '@/utils/useTheme';
import { buildAbsoluteSiteUrl } from '@/utils/seoBase';
import { localizePath, type SupportedLocale } from '@/i18n/config';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import {
  Info,
  FileSearch,
  Activity,
  Sprout,
  ExternalLink,
  UserCheck,
  Scale,
} from 'lucide-react';

import esLegalData from '../../data/locales/es/legalData.json';
import hiLegalData from '../../data/locales/hi/legalData.json';
import taLegalData from '../../data/locales/ta/legalData.json';

interface DisclaimerClientProps {
  locale?: SupportedLocale;
}

const EN_DISCLAIMER = {
  title: 'Disclaimer',
  subtitle: 'The information provided on Healthy Awareness is for general informational and educational purposes only.',
  introBanner:
    'Healthy Awareness is dedicated to helping you make informed choices for a healthier life. However, it is important to understand the limitations of the information we provide.',
  commitmentTitle: 'Our Commitment',
  commitmentBody:
    'Healthy Awareness is committed to providing high-quality, evidence-based information to support your journey towards better health. Our goal is to empower you with knowledge, not replace the advice of healthcare professionals.',
  commitmentCta:
    'If you have any concerns about your health, please consult a qualified healthcare provider.',
  heroAlt: 'Fresh rosemary sprigs, eucalyptus leaves, and ceramic bowl of berries and citrus slices banner',
  points: [
    {
      id: 1,
      title: '1. Not a Substitute for Professional Advice',
      content:
        'The content on this website, including text, graphics, images, videos and other material, is not intended as a substitute for professional medical advice, diagnosis or treatment. Always seek the advice of your physician, registered dietitian, or other qualified healthcare provider with any questions you may have regarding a medical condition or diet and before starting any new diet, nutrition plan, supplement or exercise program.',
    },
    {
      id: 2,
      title: '2. Individual Results May Vary',
      content:
        "Every individual's health needs and responses to food and lifestyle changes are different. The information on this site may not be suitable for everyone. Results from the use of information on this website may vary from person to person.",
    },
    {
      id: 3,
      title: '3. No Guarantees',
      content:
        'While we strive to provide accurate, up-to-date and reliable information, Healthy Awareness does not make any warranties or representations regarding the accuracy, completeness, or adequacy of the information provided. We do not guarantee any specific results from following the information on this website.',
    },
    {
      id: 4,
      title: '4. External Links',
      content:
        'Our website may contain links to external websites or resources for additional information. We are not responsible for the content or practices of these external sites and do not endorse any products, services or information offered by third parties.',
    },
    {
      id: 5,
      title: '5. Personal Responsibility',
      content:
        'You are responsible for your own health decisions. Please use your own judgment and consult with a healthcare professional before making any changes to your diet, lifestyle or treatment plan.',
    },
    {
      id: 6,
      title: '6. Content Updates',
      content:
        'Information on this website may be updated from time to time without prior notice. We encourage you to review this disclaimer periodically.',
    },
  ],
};

const POINT_ICONS = [
  <FileSearch key="1" className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  <Activity key="2" className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  <Sprout key="3" className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  <ExternalLink key="4" className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  <UserCheck key="5" className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
  <Scale key="6" className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
];

export default function DisclaimerClient({ locale = 'en' }: DisclaimerClientProps) {
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Disclaimer');

  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const copy = isTa
    ? { ...taLegalData.disclaimer, heroAlt: taLegalData.ui.disclaimerHeroAlt }
    : isHi
      ? { ...hiLegalData.disclaimer, heroAlt: hiLegalData.ui.disclaimerHeroAlt }
      : isEs
        ? { ...esLegalData.disclaimer, heroAlt: esLegalData.ui.disclaimerHeroAlt }
        : EN_DISCLAIMER;

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Foods') {
      router.push(localizePath('/healthy-foods', locale));
    } else {
      router.push(locale === 'en' ? '/' : `/${locale}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: `${copy.title} - Healthy Awareness`,
            url: buildAbsoluteSiteUrl(localizePath('/disclaimer', locale)),
            description: copy.subtitle,
          }),
        }}
      />

      <Navbar
        locale={locale}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={handleNavClick}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <Breadcrumb homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'} homeHref={isTa ? '/ta/' : isHi ? '/hi/' : isEs ? '/es/' : '/'} items={[{ label: copy.title }]} />

        <HeroBanner
          title={copy.title}
          subtitle={copy.subtitle}
          heroImage="/images/banners/disclaimer.webp"
          heroAlt={copy.heroAlt}
        />

        <section className="bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-900/60 rounded-2xl p-5 sm:p-6 flex items-start gap-4 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/80 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-200 dark:border-emerald-800">
            <Info className="w-5 h-5 stroke-[2.5]" />
          </div>
          <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 leading-relaxed">
            {copy.introBanner}
          </p>
        </section>

        <section className="space-y-4">
          {copy.points.map((point, index) => (
            <div
              key={point.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/70 dark:border-slate-800 shadow-2xs hover:shadow-xs transition-all duration-200 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                {POINT_ICONS[index] || POINT_ICONS[0]}
              </div>
              <div className="space-y-2 flex-1">
                <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                  {point.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {point.content}
                </p>
              </div>
            </div>
          ))}
        </section>

        <section className="bg-gradient-to-r from-[#eaf5ea] to-[#f4fbf4] dark:from-slate-900 dark:to-emerald-950/40 rounded-3xl p-6 sm:p-8 border border-emerald-200/60 dark:border-emerald-900/60 shadow-xs relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/70 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <Sprout className="w-5 h-5 stroke-[2.5]" />
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                  {copy.commitmentTitle}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                {copy.commitmentBody}
              </p>

              <div className="pt-1">
                <p className="text-xs sm:text-sm font-black text-emerald-800 dark:text-emerald-300">
                  {copy.commitmentCta}
                </p>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-center md:justify-end items-center">
              <div className="w-36 h-36 relative flex items-center justify-center">
                <svg viewBox="0 0 160 160" className="w-full h-full">
                  <circle cx="80" cy="80" r="70" fill="#a7f3d0" opacity="0.3" />
                  <path d="M80 140 C80 140, 40 100, 40 60 C40 38, 58 20, 80 20 C102 20, 120 38, 120 60 C120 100, 80 140, 80 140 Z" fill="#15803d" />
                  <path d="M80 30 L80 125" stroke="#a7f3d0" strokeWidth="3" strokeLinecap="round" />
                  <path d="M80 50 C65 60, 60 75, 60 75" fill="none" stroke="#a7f3d0" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M80 75 C95 85, 100 100, 100 100" fill="none" stroke="#a7f3d0" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
