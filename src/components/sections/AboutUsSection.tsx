import React from 'react';
import Link from 'next/link';
import { Apple, ArrowRight, Eye, Heart, Leaf, Users } from 'lucide-react';
import aboutData from '../../data/aboutUsData.json';

function getFeatureIcon(iconName: string) {
  switch (iconName) {
    case 'Apple':
      return <Apple aria-hidden="true" className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    case 'Heart':
      return <Heart aria-hidden="true" className="w-5 h-5 text-rose-500 dark:text-rose-400" />;
    case 'Users':
      return <Users aria-hidden="true" className="w-5 h-5 text-sky-600 dark:text-sky-400" />;
    default:
      return <Leaf aria-hidden="true" className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
  }
}

export const AboutUsSection: React.FC = () => {
  return (
    <section
      aria-labelledby="home-about-heading"
      className="py-4 sm:py-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy & Trust Badges */}
            <div className="lg:col-span-6 space-y-4">
              <h2
                id="home-about-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight"
              >
                {aboutData.purpose.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {aboutData.purpose.description1}
              </p>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {aboutData.purpose.description2}
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-2 pt-1">
                {aboutData.hero.badges.map((badge) => (
                  <span
                    key={badge.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    <Leaf aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{badge.label}</span>
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/healthy-foods"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Browse 18 Food Categories</span>
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Pillars Grid */}
            <div className="lg:col-span-6 space-y-3.5">
              {aboutData.purpose.features.map((feature) => (
                <div
                  key={feature.id}
                  className="p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shrink-0 shadow-2xs">
                    {getFeatureIcon(feature.icon)}
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full-Width Our Vision Bar at Bottom */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="w-full p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-50/90 via-white to-sky-50/70 dark:from-emerald-950/40 dark:via-slate-800/60 dark:to-sky-950/30 border border-emerald-200/80 dark:border-emerald-800/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5 flex-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <Eye aria-hidden="true" className="w-4 h-4" />
                  <span>{aboutData.pillars.vision.tag}</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                  {aboutData.pillars.vision.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {aboutData.pillars.vision.description}
                </p>
              </div>
              <Link
                href="/about-us"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors shrink-0 self-start lg:self-center"
              >
                <span>Read More About Us</span>
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
