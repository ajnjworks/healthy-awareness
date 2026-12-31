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
  Leaf,
  ShieldCheck,
  Heart,
  Users,
  Apple,
  Target,
  Eye,
  Gem,
  CheckCircle2,
  BookOpen,
  Lightbulb,
  ClipboardList,
  Scale,
  Utensils,
  Activity,
  Smile,
  ArrowRight,
  FileText,
} from 'lucide-react';

import enAboutData from '../../data/aboutUsData.json';

export type AboutUsDataset = typeof enAboutData;

interface AboutUsClientProps {
  aboutData?: AboutUsDataset;
  locale?: SupportedLocale;
}

const PROVIDE_CARD_STYLES = [
  {
    box: 'bg-amber-50/60 dark:bg-slate-800 border border-amber-100 dark:border-slate-700',
    iconBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300',
  },
  {
    box: 'bg-amber-50/60 dark:bg-slate-800 border border-amber-100 dark:border-slate-700',
    iconBg: 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300',
  },
  {
    box: 'bg-emerald-50/60 dark:bg-slate-800 border border-emerald-100 dark:border-slate-700',
    iconBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300',
  },
  {
    box: 'bg-sky-50/60 dark:bg-slate-800 border border-sky-100 dark:border-slate-700',
    iconBg: 'bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300',
  },
  {
    box: 'bg-emerald-50/60 dark:bg-slate-800 border border-emerald-100 dark:border-slate-700 col-span-2 sm:col-span-1',
    iconBg: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300',
  },
];

export default function AboutUsClient({
  aboutData = enAboutData,
  locale = 'en',
}: AboutUsClientProps) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('About Us');

  const homePath = localizePath('/', locale);
  const aboutPath = localizePath('/about-us', locale);

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      router.push(homePath);
    } else if (navItem === 'Foods') {
      router.push('/healthy-foods');
    } else if (navItem === 'AboutUs' || navItem === 'About Us') {
      router.push(aboutPath);
    } else {
      router.push(homePath);
    }
  };

  const renderBadgeIcon = (icon: string, sizeClass = 'w-5 h-5') => {
    switch (icon) {
      case 'ShieldCheck':
        return <ShieldCheck className={sizeClass} />;
      case 'Heart':
        return <Heart className={sizeClass} />;
      case 'Users':
        return <Users className={sizeClass} />;
      case 'Apple':
        return <Apple className={sizeClass} />;
      case 'BookOpen':
        return <BookOpen className={sizeClass} />;
      case 'Lightbulb':
        return <Lightbulb className={sizeClass} />;
      case 'ClipboardList':
        return <ClipboardList className={sizeClass} />;
      case 'Scale':
        return <Scale className={sizeClass} />;
      case 'Utensils':
        return <Utensils className={sizeClass} />;
      case 'Activity':
        return <Activity className={sizeClass} />;
      case 'Smile':
        return <Smile className={sizeClass} />;
      case 'FileText':
        return <FileText className={sizeClass} />;
      default:
        return <Leaf className={sizeClass} />;
    }
  };

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* Schema.org JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: isTa
              ? 'எங்களைப் பற்றி - Healthy Awareness'
              : isEs
              ? 'Sobre Nosotros - Healthy Awareness'
              : isHi
              ? 'हमारे बारे में - Healthy Awareness'
              : 'About Us - Healthy Awareness',
            url: buildAbsoluteSiteUrl(aboutPath),
            description: aboutData.hero.subtitle,
          }),
        }}
      />

      {/* Sticky Header Navigation */}
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={handleNavClick}
        locale={locale}
      />

      {/* Main Content Layout Container */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb
          homeLabel={isTa ? 'முகப்பு' : isEs ? 'Inicio' : isHi ? 'होम' : 'Home'}
          homeHref={homePath}
          items={[{ label: isTa ? 'எங்களைப் பற்றி' : isEs ? 'Sobre Nosotros' : isHi ? 'हमारे बारे में' : 'About Us' }]}
        />

        {/* 1. HERO SECTION (Split Screen Banner) */}
        <HeroBanner
          leftSpanCols="lg:col-span-6"
          rightSpanCols="lg:col-span-6"
          title={
            <h1
              className={`font-black tracking-tight text-slate-900 dark:text-white break-words ${
                isTa || isHi
                  ? 'text-xl sm:text-2xl lg:text-3xl leading-[1.28]'
                  : 'text-2xl sm:text-3xl lg:text-4xl leading-snug'
              }`}
            >
              {aboutData.hero.title}{' '}
              <span className="text-emerald-600 dark:text-emerald-400">
                {aboutData.hero.titleHighlight}
              </span>
            </h1>
          }
          subtitle={aboutData.hero.subtitle}
          extraContent={
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {aboutData.hero.badges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex flex-col items-center text-center p-3 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40 space-y-2 min-w-0"
                >
                  <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-300 shrink-0">
                    {renderBadgeIcon(badge.icon)}
                  </div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight break-words w-full">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          }
          heroImage="/images/banners/about-us.webp"
          heroAlt={
            isTa
              ? 'சூரிய ஒளி படும் மேசையில் புதிய சாலட், பெர்ரி பழங்கள், அவகேடோ மற்றும் ஆரஞ்சுகளைப் பகிர்ந்து மகிழும் குடும்பம்'
              : isEs
              ? 'Familia disfrutando ensaladas frescas, frutos rojos, aguacate y cítricos en una mesa soleada'
              : isHi
              ? 'धूप में सजी मेज़ पर ताज़े सलाद, बेरी, एवोकाडो और संतरे का आनंद लेता परिवार'
              : 'Happy family sharing fresh salads, berries, avocado, and oranges around a sunlit dining table'
          }
        />

        {/* 2. OUR PURPOSE SECTION */}
        <section className="bg-emerald-50/40 dark:bg-slate-900/90 rounded-3xl p-6 sm:p-8 lg:p-10 border border-emerald-100 dark:border-slate-800 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Circular Veggie Image (3 cols) */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-lg border-4 border-white dark:border-slate-800 shrink-0">
                <img
                  src={aboutData.purpose.graphic}
                  alt={isTa ? 'புதிய காய்கறிகள் நிறைந்த கிண்ணம்' : isEs ? 'Tazón de verduras frescas' : isHi ? 'ताज़ी सब्ज़ियों का बाउल' : 'Fresh vegetables bowl'}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/tips/tip-2-rainbow-plants.webp';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Middle Main Content (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
                  {aboutData.purpose.tag}
                </span>
              </div>

              <h2
                className={`font-black text-slate-900 dark:text-white tracking-tight ${
                  isTa || isHi
                    ? 'text-xl sm:text-2xl lg:text-[1.75rem] leading-[1.3]'
                    : 'text-2xl sm:text-3xl leading-snug'
                }`}
              >
                {aboutData.purpose.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {aboutData.purpose.description1}
              </p>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {aboutData.purpose.description2}
              </p>

              <div className="bg-emerald-100/70 dark:bg-emerald-950/60 p-3.5 rounded-2xl border border-emerald-200 dark:border-emerald-800/80">
                <p className="text-xs font-bold text-emerald-900 dark:text-emerald-200 leading-relaxed">
                  {aboutData.purpose.highlight}
                </p>
              </div>
            </div>

            {/* Right 3 Feature Cards (4 cols) */}
            <div className="lg:col-span-4 space-y-3">
              {aboutData.purpose.features.map((feat) => (
                <div
                  key={feat.id}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs"
                >
                  <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 shrink-0">
                    {renderBadgeIcon(feat.icon)}
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                      {feat.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CORE PILLARS (Our Mission, Our Vision, Our Values) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Our Mission */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 flex flex-col">
            <div className="space-y-3">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest block">
                    {aboutData.pillars.mission.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                    {aboutData.pillars.mission.title}
                  </h3>
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
              {aboutData.pillars.mission.description}
            </p>
          </div>

          {/* Card 2: Our Vision */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 flex flex-col">
            <div className="space-y-3">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <Eye className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest block">
                    {aboutData.pillars.vision.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                    {aboutData.pillars.vision.title}
                  </h3>
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
              {aboutData.pillars.vision.description}
            </p>
          </div>

          {/* Card 3: Our Values */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Gem className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
                {aboutData.pillars.values.tag}
              </span>
            </div>

            <ul className="space-y-2.5 pt-1">
              {aboutData.pillars.values.items.map((val, idx) => (
                <li key={idx} className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                      {val.title}
                    </h4>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 pl-6 font-medium">
                    {val.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. WHAT WE PROVIDE RIBBON BAR */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5 text-center">
          <h3 className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest flex items-center justify-center gap-2">
            <span>🌿</span>{' '}
            {isTa ? 'நாங்கள் வழங்குவது' : isEs ? 'QUÉ OFRECEMOS' : isHi ? 'हम क्या प्रदान करते हैं' : 'WHAT WE PROVIDE'}{' '}
            <span>🌿</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5">
            {aboutData.whatWeProvide.map((item, idx) => {
              const style = PROVIDE_CARD_STYLES[idx % PROVIDE_CARD_STYLES.length];
              return (
                <div
                  key={item.id}
                  className={`p-3 sm:p-3.5 rounded-2xl flex flex-col items-center text-center space-y-2 min-w-0 ${style.box}`}
                >
                  <div className={`p-2.5 rounded-full shrink-0 ${style.iconBg}`}>
                    {renderBadgeIcon(item.icon)}
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white break-words w-full">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium break-words w-full">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. CALL TO ACTION BANNER */}
        <section className="bg-gradient-to-r from-emerald-50/80 via-slate-50 to-emerald-50/60 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 rounded-3xl p-6 sm:p-10 border border-emerald-100 dark:border-slate-800 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Heart Fruit Graphic (3 cols) */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-lg border-4 border-white dark:border-slate-800 shrink-0">
                <img
                  src={aboutData.cta.graphic}
                  alt={isTa ? 'புதிய ஆரோக்கியப் பழங்கள்' : isEs ? 'Frutas frescas saludables' : isHi ? 'ताज़े सेहतमंद फल' : 'Heart shaped fruit collection'}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/articles/eat-fruits.webp';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Center Content & Button (5 cols) */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <h2
                className={`font-black text-slate-900 dark:text-white tracking-tight ${
                  isTa || isHi
                    ? 'text-xl sm:text-2xl lg:text-3xl leading-[1.28]'
                    : 'text-2xl sm:text-3xl lg:text-4xl leading-tight'
                }`}
              >
                {aboutData.cta.title}{' '}
                <span className="text-emerald-600 dark:text-emerald-400">
                  {aboutData.cta.titleHighlight}
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {aboutData.cta.subtitle}
              </p>

              <div className="pt-2">
                <button
                  onClick={() => router.push(localizePath('/healthy-foods', locale))}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                >
                  <span>{aboutData.cta.buttonText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right 4 Lifestyle Badges (4 cols) */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-2.5 sm:gap-3">
              {aboutData.cta.pills.map((pill, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-2.5 p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-2xs min-w-0"
                >
                  <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 shrink-0">
                    {renderBadgeIcon(pill.icon, 'w-4 h-4')}
                  </div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-snug break-words min-w-0">
                    {pill.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. HEALTHY AWARENESS IN NUMBERS */}
        <section className="space-y-5 text-center">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            {isTa
              ? 'எண்ணிக்கையில் Healthy Awareness'
              : isEs
              ? 'Healthy Awareness en Números'
              : isHi
              ? 'आँकड़ों में Healthy Awareness'
              : 'Healthy Awareness in Numbers'}
          </h3>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {aboutData.stats.map((stat, idx) => {
              const isGoalCard = idx === aboutData.stats.length - 1;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center text-center sm:text-left gap-2.5 sm:gap-4 min-w-0"
                >
                  <div className="p-2.5 sm:p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 shrink-0">
                    {renderBadgeIcon(stat.icon, `w-6 h-6 ${isGoalCard ? 'fill-emerald-600 text-emerald-600' : ''}`)}
                  </div>
                  <div className="space-y-0.5 min-w-0 w-full flex-1">
                    <span
                      className={
                        isGoalCard
                          ? 'block text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider break-words'
                          : 'block text-xl sm:text-2xl font-black text-slate-900 dark:text-white break-words'
                      }
                    >
                      {stat.number}
                    </span>
                    <span
                      className={
                        isGoalCard
                          ? 'block text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white leading-snug break-words'
                          : 'block text-xs font-semibold text-slate-500 dark:text-slate-400 leading-snug break-words'
                      }
                    >
                      {stat.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer locale={locale} />
    </div>
  );
}
