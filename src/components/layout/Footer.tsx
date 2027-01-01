'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Send, Check } from 'lucide-react';
import { BrandLogoMark } from '../common/BrandLogoMark';
import { SHOW_NEWSLETTER } from '@/utils/featureFlags';
import { localizePath, type SupportedLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { useVegMode } from '@/utils/vegMode';

interface FooterProps {
  locale?: SupportedLocale;
}

export const Footer: React.FC<FooterProps> = ({ locale = 'en' }) => {
  const dict = getDictionary(locale);
  const [vegOnly] = useVegMode();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [copyrightYear, setCopyrightYear] = useState(2027);

  useEffect(() => {
    setCopyrightYear(Math.max(2027, new Date().getFullYear()));
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="bg-slate-900 text-white border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className={`${SHOW_NEWSLETTER ? 'md:col-span-4' : 'md:col-span-6'} space-y-4`}>
            <div className="flex items-center gap-2">
              <BrandLogoMark className="w-[58px] h-[58px]" />
              <div className="flex flex-col justify-center pt-0.5">
                <span className="text-xl font-bold tracking-tight text-white leading-none">
                  Healthy
                </span>
                <span className="text-xs font-semibold text-emerald-400 tracking-wider leading-tight mt-0.5">
                  Awareness
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {dict.footer.brandDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div className={`${SHOW_NEWSLETTER ? 'md:col-span-2' : 'md:col-span-3'} space-y-3`}>
            <h2 className="text-sm font-bold text-white tracking-wider uppercase">{dict.footer.explore}</h2>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><Link href={locale === 'en' ? '/' : `/${locale}`} className="hover:text-emerald-400 transition-colors">{dict.nav.home}</Link></li>
              <li><Link href={localizePath('/healthy-foods', locale)} className="hover:text-emerald-400 transition-colors">{dict.nav.foods}</Link></li>
              <li><Link href={localizePath('/healthy-tips', locale)} className="hover:text-emerald-400 transition-colors">{dict.nav.healthyTips}</Link></li>
              <li><Link href={localizePath('/recipes', locale)} className="hover:text-emerald-400 transition-colors">{dict.nav.recipes}</Link></li>
              <li><Link href={localizePath('/about-us', locale)} className="hover:text-emerald-400 transition-colors">{dict.nav.aboutUs}</Link></li>
              <li><Link href={localizePath('/faqs', locale)} className="hover:text-emerald-400 transition-colors">{dict.nav.faqs}</Link></li>
              <li><Link href={localizePath('/contact-us', locale)} className="hover:text-emerald-400 transition-colors">{dict.nav.contactUs}</Link></li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className={`${SHOW_NEWSLETTER ? 'md:col-span-2' : 'md:col-span-3'} space-y-3`}>
            <h2 className="text-sm font-bold text-white tracking-wider uppercase">{dict.footer.categories}</h2>
            <ul className="space-y-2 text-xs text-slate-300">
              {(() => {
                const catNames = 'categoryNames' in dict ? (dict.categoryNames as Record<string, string>) : undefined;
                return (
                  <>
                    <li><Link href={localizePath('/healthy-foods/fruits', locale)} className="hover:text-emerald-400 transition-colors">{catNames?.['fruits'] || 'Fruits'}</Link></li>
                    <li><Link href={localizePath('/healthy-foods/vegetables', locale)} className="hover:text-emerald-400 transition-colors">{catNames?.['vegetables'] || 'Vegetables'}</Link></li>
                    <li><Link href={localizePath('/healthy-foods/greens', locale)} className="hover:text-emerald-400 transition-colors">{catNames?.['greens'] || 'Spinach & Greens'}</Link></li>
                    <li><Link href={localizePath('/healthy-foods/sprouts', locale)} className="hover:text-emerald-400 transition-colors">{catNames?.['sprouts'] || 'Sprouts & Microgreens'}</Link></li>
                    <li><Link href={localizePath('/healthy-foods/nuts-seeds', locale)} className="hover:text-emerald-400 transition-colors">{catNames?.['nuts-seeds'] || 'Nuts & Seeds'}</Link></li>
                    {!vegOnly && (
                      <li><Link href={localizePath('/healthy-foods/fishes', locale)} className="hover:text-emerald-400 transition-colors">{catNames?.['fishes'] || 'Fishes & Seafood'}</Link></li>
                    )}
                    {!vegOnly && (
                      <li><Link href={localizePath('/healthy-foods/eggs', locale)} className="hover:text-emerald-400 transition-colors">{catNames?.['eggs'] || 'Eggs'}</Link></li>
                    )}
                  </>
                );
              })()}
            </ul>
          </div>

          {/* Newsletter Box */}
          {SHOW_NEWSLETTER && (
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-sm font-bold text-white tracking-wider uppercase">{dict.footer.stayUpdated}</h2>
            <p className="text-xs text-slate-300">
              {dict.footer.newsletterSubtitle}
            </p>
            {subscribed ? (
              <div
                role="status"
                aria-live="polite"
                className="p-3 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 flex items-center gap-2 text-xs font-bold animate-fade-in"
              >
                <Check aria-hidden="true" className="w-4 h-4 text-emerald-400" />
                <span>
                  {locale === 'ta'
                    ? 'சந்தா சேர்ந்தமைக்கு நன்றி! ஆரோக்கிய குறிப்புகள் விரைவில் வரும்.'
                    : locale === 'hi'
                    ? 'सदस्यता लेने के लिए धन्यवाद! स्वास्थ्य सुझाव जल्द ही मिलेंगे।'
                    : locale === 'es'
                    ? '¡Gracias por suscribirte! Pronto recibirás consejos saludables.'
                    : 'Thank you for subscribing! Healthy tips on the way.'}
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={dict.footer.emailPlaceholder}
                  aria-label="Email address for nutrition updates"
                  required
                  className="w-full min-w-0 px-4 py-2.5 rounded-full bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  aria-label={dict.footer.subscribe}
                  className="p-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shrink-0 cursor-pointer transition-colors"
                >
                  <Send aria-hidden="true" className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
          )}
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {copyrightYear} {dict.footer.copyright}</p>
          <div className="flex items-center gap-3 sm:gap-4 text-slate-300 flex-wrap">
            <Link href={localizePath('/privacy-policy', locale)} className="hover:text-emerald-400 transition-colors">{dict.nav.privacyPolicy}</Link>
            <span aria-hidden="true">|</span>
            <Link href={localizePath('/terms-and-conditions', locale)} className="hover:text-emerald-400 transition-colors">{dict.nav.termsAndConditions}</Link>
            <span aria-hidden="true">|</span>
            <Link href={localizePath('/disclaimer', locale)} className="hover:text-emerald-400 transition-colors">{('disclaimer' in dict.footer ? (dict.footer as Record<string, string>).disclaimer : undefined) || 'Disclaimer'}</Link>
            <span aria-hidden="true">|</span>
            <Link href={localizePath('/sitemap', locale)} className="hover:text-emerald-400 transition-colors">{('sitemap' in dict.footer ? (dict.footer as Record<string, string>).sitemap : undefined) || 'Sitemap'}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
