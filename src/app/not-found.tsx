'use client';

import { useTheme } from '@/utils/useTheme';
import { buildAbsoluteSiteUrl } from '@/utils/seoBase';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { HeroBanner } from '../components/common/HeroBanner';
import {
  Home,
  LayoutGrid,
  ArrowRight,
  Lightbulb,
  Utensils,
  Apple,
  Leaf,
  FileText,
  Scale,
  Users,
  Search,
  Mail,
  Headphones,
  ShieldCheck,
  HelpCircle,
  GitFork,
  CheckCircle2,
  Wrench,
  HelpCircle as QuestionIcon,
} from 'lucide-react';

export default function NotFoundPage() {
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('');

  
  
  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      router.push('/');
    } else if (navItem === 'Foods') {
      router.push('/healthy-foods');
    } else {
      router.push('/');
    }
  };

  const quickLinks = [
    { title: 'Healthy Tips', icon: <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />, path: '/healthy-tips' },
    { title: 'Healthy Recipes', icon: <Utensils className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />, path: '/recipes' },
    { title: 'Healthy Foods', icon: <Apple className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />, path: '/healthy-foods' },
    { title: 'Seasonal Foods', icon: <Leaf className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />, path: '/seasonal-foods' },
    { title: 'Health Articles', icon: <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />, path: '/articles' },
    { title: 'Compare Foods', icon: <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />, path: '/compare-foods' },
  ];

  const essentialPages = [
    {
      title: 'About Us',
      description: 'Share your mission, vision and the story behind Healthy Awareness.',
      icon: <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      path: '/about-us',
    },
    {
      title: 'Health Articles',
      description: 'Explore insightful articles on nutrition, wellness, and healthy living.',
      icon: <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      path: '/articles',
    },
    {
      title: 'Healthy Recipes',
      description: 'Browse delicious and nutritious recipes with easy filtering options.',
      icon: <Utensils className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      path: '/recipes',
    },
    {
      title: 'Seasonal Foods',
      description: 'Discover fresh seasonal produce and peak nutrition for every season.',
      icon: <Leaf className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      path: '/seasonal-foods',
    },
    {
      title: 'Healthy Tips',
      description: 'Actionable wellness advice, healthy habits, and daily nutrition tips.',
      icon: <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      path: '/healthy-tips',
    },
    {
      title: 'Compare Foods',
      description: 'Compare nutrition, benefits and facts side-by-side instantly.',
      icon: <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      path: '/compare-foods',
    },
    {
      title: 'Contact Us',
      description: 'Contact form, address, map and other ways to reach you.',
      icon: <Headphones className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      path: '/contact-us',
    },
    {
      title: 'Privacy Policy',
      description: 'Let visitors know how you collect, use and protect their data.',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      path: '/privacy-policy',
    },
    {
      title: 'Terms & Conditions',
      description: 'Define the rules and guidelines for using your website.',
      icon: <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      path: '/terms-and-conditions',
    },
    {
      title: 'FAQ',
      description: 'Answer common questions and help users quickly find what they need.',
      icon: <HelpCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      path: '/faqs',
    },
  ];

  return (
    <div className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* Schema.org JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: '404 - Page Not Found - Healthy Awareness',
            url: buildAbsoluteSiteUrl('/404'),
            description: "The page you're looking for doesn't exist or has been moved.",
          }),
        }}
      />

      {/* Sticky Header Navigation */}
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={handleNavClick}
      />

      {/* Main Content Layout Container */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* 1. HERO 404 SECTION */}
        <HeroBanner
          className="lg:min-h-[380px] xl:min-h-[400px]"
          leftSpanCols="lg:col-span-6"
          rightSpanCols="lg:col-span-6"
          badge={
            <div className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight text-emerald-600 dark:text-emerald-500 leading-none">
              404
            </div>
          }
          title={
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Oops! Page not found
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold leading-relaxed max-w-md">
                The page you're looking for doesn't exist or has been moved.
              </p>
              <div className="w-16 h-1 bg-emerald-500 rounded-full" />
            </div>
          }
          extraContent={
            <div className="space-y-3 pt-1">
              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => router.push('/')}
                  className="px-6 py-3 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs sm:text-sm shadow-md transition-all duration-200 inline-flex items-center gap-2 cursor-pointer hover:scale-105"
                >
                  <Home className="w-4 h-4" />
                  <span>Go to Home</span>
                </button>

                <button
                  onClick={() => router.push('/healthy-foods')}
                  className="px-6 py-3 rounded-xl bg-white dark:bg-slate-800 border-2 border-emerald-600/80 text-emerald-700 dark:text-emerald-400 font-extrabold text-xs sm:text-sm shadow-2xs hover:bg-emerald-50 dark:hover:bg-slate-700 transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>Browse Categories</span>
                </button>
              </div>

              {/* Secondary Need Help link */}
              <div>
                <a
                  href="/contact-us"
                  className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Need help? Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          }
          heroImage="/images/banners/404.webp"
          heroAlt="Puzzled avocado character beside a wooden signpost reading This way to healthy living"
        />

        {/* 2. YOU MIGHT BE LOOKING FOR SECTION */}
        <section className="space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              You might be looking for
            </h2>
            <div className="w-12 h-1 bg-emerald-500 rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickLinks.map((item, idx) => (
              <div
                key={idx}
                role="link"
                tabIndex={0}
                aria-label={`Go to ${item.title}`}
                onClick={() => router.push(item.path)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    router.push(item.path);
                  }
                }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/70 dark:border-slate-800 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col items-center text-center space-y-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  {item.icon}
                </div>
                <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </section>

        {/* 3. OTHER ESSENTIAL PAGES YOUR WEBSITE MAY NEED */}
        <section className="space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Other essential pages your website may need
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {essentialPages.map((page, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/70 dark:border-slate-800 shadow-2xs space-y-3 flex flex-col items-center text-center justify-between hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-2.5 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center shrink-0">
                    {page.icon}
                  </div>
                  <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white tracking-tight">
                    {page.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                    {page.description}
                  </p>
                </div>

                <div className="pt-2 flex justify-center">
                  <a
                    href={page.path}
                    className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
