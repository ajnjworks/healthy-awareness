'use client';

import { useTheme } from '@/utils/useTheme';
import { SHOW_NEWSLETTER } from '@/utils/featureFlags';
import { buildAbsoluteSiteUrl } from '@/utils/seoBase';
import { localizePath, type SupportedLocale } from '@/i18n/config';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import {
  ChevronRight,
  Calendar,
  FileText,
  Monitor,
  Info,
  ShieldCheck,
  User,
  Edit3,
  Link as LinkIcon,
  AlertTriangle,
  RefreshCw,
  Scale,
  Mail,
  Headphones,
  ArrowRight,
  List,
} from 'lucide-react';

import enLegalData from '../../data/legalData.json';
import esLegalData from '../../data/locales/es/legalData.json';
import hiLegalData from '../../data/locales/hi/legalData.json';
import taLegalData from '../../data/locales/ta/legalData.json';

interface TermsClientProps {
  locale?: SupportedLocale;
}

export default function TermsClient({ locale = 'en' }: TermsClientProps) {
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('');
  const [activeSection, setActiveSection] = useState('acceptance');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const legal = isTa ? taLegalData : isHi ? hiLegalData : isEs ? esLegalData : enLegalData;
  const terms = legal.terms;
  const ui = isTa ? taLegalData.ui : isHi ? hiLegalData.ui : isEs ? esLegalData.ui : null;

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Foods') {
      router.push(localizePath('/healthy-foods', locale));
    } else {
      router.push(locale === 'en' ? '/' : `/${locale}`);
    }
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  const getSectionIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText': return <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Monitor': return <Monitor className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Info': return <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'User': return <User className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Edit3': return <Edit3 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Link': return <LinkIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'AlertTriangle': return <AlertTriangle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'RefreshCw': return <RefreshCw className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Scale': return <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Mail': return <Mail className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      default: return <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  const contactHref = localizePath('/contact-us', locale);
  const privacyHref = localizePath('/privacy-policy', locale);
  const disclaimerHref = localizePath('/disclaimer', locale);
  const faqsHref = localizePath('/faqs', locale);

  return (
    <div className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: `${terms.title} - Healthy Awareness`,
            url: buildAbsoluteSiteUrl(localizePath('/terms-and-conditions', locale)),
            description: terms.subtitle,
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
        <Breadcrumb homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'} homeHref={isTa ? '/ta/' : isHi ? '/hi/' : isEs ? '/es/' : '/'} items={[{ label: terms.title }]} />

        <HeroBanner
          title={terms.title}
          subtitle={terms.subtitle}
          extraContent={
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 shadow-2xs">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>{ui?.lastUpdatedPrefix || 'Last updated:'} {terms.lastUpdated}</span>
              </div>
            </div>
          }
          heroImage="/images/banners/terms-and-conditions.webp"
          heroAlt={ui?.termsHeroAlt || 'Minimalist linen clipboard, brass pen, wooden balance scale, sage sprigs, almonds, and green tea banner'}
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-[28px] p-6 sm:p-8 border border-slate-200/70 dark:border-slate-800 shadow-xs space-y-8">
            {terms.sections.map((sec) => (
              <div
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 space-y-3 pb-6 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center shrink-0">
                    {getSectionIcon(sec.icon)}
                  </div>
                  <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                    {sec.number}. {sec.title}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed pl-13">
                  {sec.content}
                </p>

                {sec.id === 'contact-us' && (
                  <div className="pl-13 pt-1">
                    <Link
                      href={contactHref}
                      className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{ui?.contactUs || 'Contact Us'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 border border-slate-200/70 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400">
                  <List className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">
                  {ui?.onThisPage || 'On This Page'}
                </h3>
              </div>

              <ul className="space-y-2 text-xs font-semibold">
                {terms.sections.map((sec) => (
                  <li key={sec.id}>
                    <button
                      onClick={() => scrollToSection(sec.id)}
                      className={`text-left transition-colors hover:text-emerald-700 cursor-pointer block ${
                        activeSection === sec.id
                          ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {sec.number}. {sec.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#f0f3eb] dark:bg-slate-900 rounded-[28px] p-6 border border-emerald-100/80 dark:border-slate-800 shadow-2xs space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#d1fae5] dark:bg-emerald-950/80 text-[#059669] dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5 stroke-[2]" />
                </div>
                <h3 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">
                  {ui?.needHelp || 'Need Help?'}
                </h3>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {ui?.termsHelpDesc || "If you have any questions about these Terms and Conditions, we're here to help."}
              </p>

              <div className="pt-1">
                <Link
                  href={contactHref}
                  className="px-5 py-2.5 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-2xs transition-colors cursor-pointer inline-block"
                >
                  {ui?.contactUs || 'Contact Us'}
                </Link>
              </div>
            </div>

            {SHOW_NEWSLETTER && (
            <div className="bg-[#f0f3eb] dark:bg-slate-900 rounded-[28px] p-6 border border-emerald-100/80 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  {ui?.stayUpdated || 'Stay Updated'}
                </h3>
              </div>

              <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                {ui?.newsletterDesc || 'Subscribe to our newsletter for the latest health tips, articles, and updates.'}
              </p>

              {subscribed ? (
                <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 text-xs font-bold text-center">
                  {ui?.subscribedMsg || 'Subscribed successfully!'}
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <input
                    type="email"
                    aria-label={ui?.emailPlaceholder || 'Email address for updates'}
                    required
                    placeholder={ui?.emailPlaceholder || 'Enter your email'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-xs transition-colors cursor-pointer"
                  >
                    {ui?.subscribeNow || 'Subscribe Now'}
                  </button>
                </form>
              )}

              <p className="text-[10px] text-slate-400 text-center font-medium">
                {ui?.noSpam || 'No spam. Unsubscribe anytime.'}
              </p>
            </div>
            )}

            <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 border border-slate-200/70 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2">
                <LinkIcon className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  {ui?.quickLinks || 'Quick Links'}
                </h3>
              </div>

              <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <li>
                  <Link href={privacyHref} className="hover:text-emerald-700 transition-colors flex items-center justify-between">
                    <span>{ui?.privacyLabel || 'Privacy Policy'}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                </li>
                <li>
                  <Link href={disclaimerHref} className="hover:text-emerald-700 transition-colors flex items-center justify-between">
                    <span>{ui?.disclaimerLabel || 'Disclaimer'}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                </li>
                <li>
                  <Link href={`${privacyHref}#cookies`} className="hover:text-emerald-700 transition-colors flex items-center justify-between">
                    <span>{ui?.cookieLabel || 'Cookie Policy'}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                </li>
                <li>
                  <Link href={faqsHref} className="hover:text-emerald-700 transition-colors flex items-center justify-between">
                    <span>{ui?.faqs || 'FAQs'}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                </li>
                <li>
                  <Link href={contactHref} className="hover:text-emerald-700 transition-colors flex items-center justify-between">
                    <span>{ui?.contactUs || 'Contact Us'}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
