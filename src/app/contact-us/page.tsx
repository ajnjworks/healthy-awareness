'use client';

import { useTheme } from '@/utils/useTheme';
import { buildAbsoluteSiteUrl } from '@/utils/seoBase';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import {
  Headphones,
  Clock,
  Heart,
  ChevronRight,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from 'lucide-react';

import contactData from '../../data/contactUsData.json';

export default function ContactUsPage() {
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('ContactUs');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
    agree: true,
  });

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      router.push('/');
    } else if (navItem === 'Foods') {
      router.push('/healthy-foods');
    } else if (navItem === 'AboutUs') {
      router.push('/about-us');
    } else if (navItem === 'ContactUs') {
      router.push('/contact-us');
    } else {
      router.push('/');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!formData.agree) {
      setSubmitError('Please accept the Privacy Policy and Terms & Conditions to continue.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://formsubmit.co/ajax/ajnjworks@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          _replyto: formData.email,
          _subject: `[Healthy Awareness] ${formData.subject}`,
          _template: 'table',
          message: formData.message,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setIsSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        subject: 'General Inquiry',
        message: '',
        agree: true,
      });
      router.push('/thank-you');
    } catch {
      setSubmitError(
        'Could not send message right now. Please try again or email ajnjworks@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* Schema.org JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact Us - Healthy Awareness',
            url: buildAbsoluteSiteUrl('/contact-us'),
            description: contactData.hero.subtitle,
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
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Contact Us' }]} />

        {/* 1. HERO HEADER BANNER (Pixel Perfect Match with Mockup) */}
        <HeroBanner
          title={contactData.hero.title}
          subtitle={contactData.hero.subtitle}
          extraContent={
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-2">
              {/* Item 1: We're here to help */}
              <div className="flex items-center gap-3.5 pr-6 sm:pr-8 border-r border-slate-200/80 dark:border-slate-800">
                <div className="w-11 h-11 rounded-full bg-white dark:bg-slate-800 shadow-2xs border border-slate-200/90 dark:border-slate-700/80 flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5 text-emerald-700 dark:text-emerald-400 stroke-[1.8]" />
                </div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                  <div>We're here</div>
                  <div>to help</div>
                </div>
              </div>

              {/* Item 2: Quick responses */}
              <div className="flex items-center gap-3.5 pr-6 sm:pr-8 border-r border-slate-200/80 dark:border-slate-800">
                <div className="w-11 h-11 rounded-full bg-white dark:bg-slate-800 shadow-2xs border border-slate-200/90 dark:border-slate-700/80 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-emerald-700 dark:text-emerald-400 stroke-[1.8]" />
                </div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                  <div>Quick</div>
                  <div>responses</div>
                </div>
              </div>

              {/* Item 3: Your health matters to us */}
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-white dark:bg-slate-800 shadow-2xs border border-slate-200/90 dark:border-slate-700/80 flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-emerald-700 dark:text-emerald-400 stroke-[1.8]" />
                </div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                  <div>Your health</div>
                  <div>matters to us</div>
                </div>
              </div>
            </div>
          }
          heroImage="/images/banners/contact-us.webp"
          heroAlt="Sage green correspondence envelope with leaf seal, message card, pen, smartphone, mint leaves, berries, and herbal tea banner"
        />

        {/* 2. DUAL COLUMN CONTAINER (Send Us a Message 50% | Contact Information 50%) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Send Us a Message Interactive Form (6 cols) */}
          <div id="contact-form" className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-[28px] p-6 sm:p-8 border border-slate-200/70 dark:border-slate-800 shadow-xs space-y-6 flex flex-col">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {contactData.form.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                {contactData.form.subtitle}
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 rounded-2xl p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-emerald-900 dark:text-emerald-200">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 font-medium leading-relaxed">
                  Thank you for reaching out to Healthy Awareness. Our team will review your message and get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Row 1: Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <input
                        type="text"
                        required
                        aria-label="Full Name"
                        placeholder={contactData.form.fullNamePlaceholder}
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                      />
                    </div>
                    <div className="space-y-1">
                      <input
                        type="email"
                        required
                        aria-label="Email Address"
                        placeholder={contactData.form.emailPlaceholder}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                      />
                    </div>
                  </div>

                  {/* Row 2: Subject Dropdown */}
                  <div className="space-y-1">
                    <select
                      aria-label="Message Subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/50 cursor-pointer"
                    >
                      {contactData.form.subjects.map((sub, idx) => (
                        <option key={idx} value={sub}>
                          {sub}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 3: Message Textarea */}
                  <div className="space-y-1">
                    <textarea
                      required
                      rows={5}
                      aria-label="Your Message"
                      placeholder={contactData.form.messagePlaceholder}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50/70 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none"
                    />
                  </div>

                  {/* Checkbox */}
                  <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={formData.agree}
                      onChange={(e) => setFormData({ ...formData, agree: e.target.checked })}
                      className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
                    />
                    <span>
                      I agree to the{' '}
                      <strong className="text-emerald-700 dark:text-emerald-400 hover:underline">
                        Privacy Policy
                      </strong>{' '}
                      and{' '}
                      <strong className="text-emerald-700 dark:text-emerald-400 hover:underline">
                        Terms & Conditions
                      </strong>
                      .
                    </span>
                  </label>
                  {/* Error Feedback */}
                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/80 text-xs font-semibold text-rose-700 dark:text-rose-300 flex flex-wrap items-center justify-between gap-2"
                    >
                      <span>{submitError}</span>
                      <a
                        href={`mailto:ajnjworks@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message)}`}
                        className="underline font-bold hover:text-rose-900 dark:hover:text-rose-100"
                      >
                        Email via App →
                      </a>
                    </div>
                  )}
                </div>

                {/* Submit Button (Full Width Dark Green Pill matching Mockup) */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 sm:py-4 rounded-2xl bg-[#1c6628] hover:bg-[#15501f] disabled:opacity-60 disabled:cursor-not-allowed text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Sending...' : contactData.form.buttonText}</span>
                    <Send aria-hidden="true" className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Contact Information Cards (6 cols) */}
          <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-[28px] p-6 sm:p-8 border border-slate-200/70 dark:border-slate-800 shadow-xs space-y-6 flex flex-col">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {contactData.info.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                {contactData.info.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              {/* Card 1: Email Us */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/40 dark:bg-slate-800/60 border border-emerald-100/80 dark:border-slate-700">
                <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {contactData.info.email.title}
                  </h3>
                  <a
                    href={`mailto:${contactData.info.email.address}`}
                    className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline block"
                  >
                    {contactData.info.email.address}
                  </a>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    {contactData.info.email.subtext}
                  </p>
                </div>
              </div>

              {/* Card 2: Our Address */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/40 dark:bg-slate-800/60 border border-emerald-100/80 dark:border-slate-700">
                <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {contactData.info.address.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    {contactData.info.address.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. TRIPLE COLUMN SECTION (We're Here to Help | Other Ways | FAQs) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Column 1: We're Here to Help (Exact Pixel Match with Mockup) */}
          <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 sm:p-7 border border-slate-200/70 dark:border-slate-800 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3.5">
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight text-center">
                {contactData.helpSection.title}
              </h3>

              {/* Mint Green Graphic Illustration (Soft rounded, no border) */}
              <div className="w-full h-36 rounded-2xl bg-[#eef6ee] dark:bg-slate-800/60 flex items-center justify-center p-3">
                <svg viewBox="0 0 200 100" className="w-full h-full max-h-32">
                  {/* Soft Trees / Bushes Left */}
                  <ellipse cx="25" cy="70" rx="15" ry="20" fill="#a7f3d0" />
                  <ellipse cx="38" cy="73" rx="12" ry="17" fill="#6ee7b7" />
                  <ellipse cx="20" cy="78" rx="10" ry="12" fill="#34d399" />
                  {/* Soft Trees / Bushes Right */}
                  <ellipse cx="175" cy="70" rx="15" ry="20" fill="#a7f3d0" />
                  <ellipse cx="162" cy="73" rx="12" ry="17" fill="#6ee7b7" />
                  <ellipse cx="180" cy="78" rx="10" ry="12" fill="#34d399" />

                  {/* Flying Paper Plane Top Left */}
                  <path d="M35 30 L55 20 L48 38 L44 32 Z" fill="#059669" opacity="0.8" />
                  <path d="M48 38 L44 32 L55 20 Z" fill="#047857" opacity="0.6" />

                  {/* Flying Paper Plane Top Right */}
                  <path d="M145 25 L168 15 L160 33 L155 28 Z" fill="#10b981" opacity="0.9" />

                  {/* Main Envelope Body */}
                  <rect x="55" y="38" width="90" height="52" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />

                  {/* Envelope Flap Lines */}
                  <path d="M55 38 L100 68 L145 38" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

                  {/* @ Badge Circle */}
                  <circle cx="100" cy="65" r="13" fill="#059669" />
                  <text x="100" y="70" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="system-ui, sans-serif">@</text>
                </svg>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed text-center">
                {contactData.helpSection.subtitle}
              </p>
            </div>

            <ul className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-300 pt-1">
              {contactData.helpSection.checkpoints.map((check, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Other Ways to Connect */}
          <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 border border-slate-200/70 dark:border-slate-800 shadow-xs space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                {contactData.otherWays.title}
              </h3>

              <div className="space-y-3">
                {/* Help Center Card */}
                <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                      {contactData.otherWays.cards[0].title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium pl-8">
                    {contactData.otherWays.cards[0].subtitle}
                  </p>
                  <div className="pl-8 pt-1">
                    <button
                      onClick={() => router.push('/faqs')}
                      className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>{contactData.otherWays.cards[0].linkText}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Feedback Card */}
                <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                      {contactData.otherWays.cards[1].title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium pl-8">
                    {contactData.otherWays.cards[1].subtitle}
                  </p>
                  <div className="pl-8 pt-1">
                    <button
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, subject: 'Feedback' }));
                        document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>{contactData.otherWays.cards[1].linkText}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Content Suggestions Card */}
                <div className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                      {contactData.otherWays.cards[2].title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium pl-8">
                    {contactData.otherWays.cards[2].subtitle}
                  </p>
                  <div className="pl-8 pt-1">
                    <button
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, subject: 'Content Suggestion' }));
                        document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>{contactData.otherWays.cards[2].linkText}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Frequently Asked Questions Accordions */}
          <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 border border-slate-200/70 dark:border-slate-800 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                {contactData.faqs.title}
              </h3>

              <div className="space-y-2">
                {contactData.faqs.items.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-slate-200/70 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-50/50 dark:bg-slate-800/40"
                    >
                      <button
                        onClick={() => toggleFaq(idx)}
                        className="w-full flex items-center justify-between p-3 text-left text-xs font-bold text-slate-900 dark:text-white cursor-pointer select-none"
                      >
                        <span className="line-clamp-1">{faq.question}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 shrink-0 ml-1 transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-180 text-emerald-600' : 'text-slate-400'
                            }`}
                        />
                      </button>

                      <div className={`accordion-collapse ${isOpen ? 'expanded' : ''}`}>
                        <div>
                          <div
                            className={`px-3 pb-3 text-[11px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed border-t border-slate-100 dark:border-slate-700/60 pt-2 transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-100' : 'opacity-0'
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
            </div>

            <div className="pt-2 text-center">
              <button
                onClick={() => router.push('/faqs')}
                className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{contactData.faqs.viewAllText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
