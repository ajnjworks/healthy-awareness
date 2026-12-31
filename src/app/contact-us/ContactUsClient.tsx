'use client';

import { useTheme } from '@/utils/useTheme';
import { buildAbsoluteSiteUrl } from '@/utils/seoBase';
import { localizePath, type SupportedLocale } from '@/i18n/config';
import { trackAnalyticsEvent } from '@/utils/analytics';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import {
  Headphones,
  Clock,
  Heart,
  Mail,
  Globe,
  Send,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  Lightbulb,
  ChevronDown,
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';

import enContactData from '../../data/contactUsData.json';

export type ContactUsDataset = typeof enContactData;

function ContactTopicSync({
  onTopicChange,
}: {
  onTopicChange: (topic: string, food: string) => void;
}) {
  const searchParams = useSearchParams();
  const topic = (
    searchParams?.get('topic') ||
    searchParams?.get('subject') ||
    ''
  )
    .toLowerCase()
    .trim();
  const food = (searchParams?.get('food') || '').trim();

  useEffect(() => {
    onTopicChange(topic, food);
  }, [topic, food, onTopicChange]);

  return null;
}

interface ContactUsClientProps {
  contactData?: ContactUsDataset;
  locale?: SupportedLocale;
}

export default function ContactUsClient({
  contactData = enContactData,
  locale = 'en',
}: ContactUsClientProps) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Contact Us');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyContactEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.info.email.address);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const homePath = localizePath('/', locale);
  const foodsPath = localizePath('/healthy-foods', locale);
  const aboutPath = localizePath('/about-us', locale);
  const contactPath = localizePath('/contact-us', locale);
  const faqsPath = localizePath('/faqs', locale);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: contactData.form.subjects[0] || (isTa ? 'பொதுவான விசாரணை' : isHi ? 'सामान्य पूछताछ' : isEs ? 'Consulta general' : 'General Inquiry'),
    message: '',
    agree: true,
  });

  const handleTopicChange = useCallback(
    (topic: string, food: string) => {
      const defaultSubject =
        contactData.form.subjects[0] ||
        (isTa
          ? 'பொதுவான விசாரணை'
          : isHi
            ? 'सामान्य पूछताछ'
            : isEs
              ? 'Consulta general'
              : 'General Inquiry');

      const isAutoSeeded = (msg: string) =>
        !msg ||
        /^(Recipe with |Receta con |Article topic:|Tema del artículo:|Language request:|Solicitud de idioma:|लेख का विषय:|கட்டுரைத் தலைப்பு:|नई भाषा का सुझाव:|புதிய மொழிப் பரிந்துரை:|.*(रेसिपी:|சமையல் குறிப்பு:))/i.test(
          msg.trim()
        );

      if (topic === 'article' || topic.includes('article')) {
        const articleSubject =
          contactData.form.subjects.find((s) =>
            /article|artículo|लेख|கட்டுரை/i.test(s)
          ) || contactData.form.subjects[6];
        if (articleSubject) {
          setFormData((prev) => ({
            ...prev,
            subject: articleSubject,
            message: isAutoSeeded(prev.message)
              ? isTa
                ? 'கட்டுரைத் தலைப்பு:\n'
                : isHi
                  ? 'लेख का विषय:\n'
                  : isEs
                    ? 'Tema del artículo:\n'
                    : 'Article topic:\n'
              : prev.message,
          }));
        }
        return;
      }

      if (topic === 'recipe' || topic.includes('recipe')) {
        const recipeSubject =
          contactData.form.subjects.find((s) =>
            /recipe|receta|रेसिपी|சமையல்/i.test(s)
          ) || contactData.form.subjects[5];
        if (recipeSubject) {
          setFormData((prev) => ({
            ...prev,
            subject: recipeSubject,
            message:
              isAutoSeeded(prev.message) && food
                ? isTa
                  ? `${food} சமையல் குறிப்பு:\n`
                  : isHi
                    ? `${food} से जुड़ी रेसिपी:\n`
                    : isEs
                      ? `Receta con ${food}:\n`
                      : `Recipe with ${food}:\n`
                : prev.message,
          }));
        }
        return;
      }

      if (topic === 'language' || topic.includes('lang')) {
        const suggestionSubject =
          contactData.form.subjects.find((s) =>
            /content|sugerencia|सुझाव|பரிந்துரை/i.test(s)
          ) || contactData.form.subjects[1];
        if (suggestionSubject) {
          setFormData((prev) => ({
            ...prev,
            subject: suggestionSubject,
            message: isAutoSeeded(prev.message)
              ? isTa
                ? 'புதிய மொழிப் பரிந்துரை:\n'
                : isHi
                  ? 'नई भाषा का सुझाव:\n'
                  : isEs
                    ? 'Solicitud de idioma:\n'
                    : 'Language request:\n'
              : prev.message,
          }));
        }
        return;
      }

      setFormData((prev) => ({
        ...prev,
        subject: defaultSubject,
        message: isAutoSeeded(prev.message) ? '' : prev.message,
      }));
    },
    [contactData.form.subjects, isEs, isHi, isTa]
  );

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      router.push(homePath);
    } else if (navItem === 'Foods') {
      router.push(foodsPath);
    } else if (navItem === 'AboutUs' || navItem === 'About Us') {
      router.push(aboutPath);
    } else if (navItem === 'ContactUs' || navItem === 'Contact Us') {
      router.push(contactPath);
    } else {
      router.push(homePath);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!formData.agree) {
      setSubmitError(
        isTa
          ? 'தொடர தயவுசெய்து தனியுரிமைக் கொள்கை மற்றும் விதிமுறைகள் & நிபந்தனைகளை ஏற்கவும்.'
          : isHi
          ? 'आगे बढ़ने के लिए कृपया गोपनीयता नीति तथा नियम एवं शर्तें स्वीकार करें।'
          : isEs
            ? 'Acepta la Política de Privacidad y los Términos y Condiciones para continuar.'
            : 'Please accept the Privacy Policy and Terms & Conditions to continue.'
      );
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

      const resData = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      if (!response.ok || resData?.success === false || resData?.success === 'false') {
        const serverMsg = String(resData?.message || '').trim();
        throw new Error(serverMsg || `Submission failed with status ${response.status}`);
      }

      setIsSubmitted(true);
      trackAnalyticsEvent('contact_form_submit', {
        subject: formData.subject,
        locale,
      });
      setFormData({
        fullName: '',
        email: '',
        subject: contactData.form.subjects[0] || 'General Inquiry',
        message: '',
        agree: true,
      });
      router.push(localizePath('/thank-you', locale));
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : '';
      const needsActivation = /activat/i.test(errMsg);
      setSubmitError(
        needsActivation
          ? isTa
            ? 'இந்த தளத்திற்கான படிவத்தை செயல்படுத்த ajnjworks@gmail.com மின்னஞ்சலுக்கு அனுப்பப்பட்ட FormSubmit உறுதிப்படுத்தல் இணைப்பை முதலில் கிளிக் செய்யவும்.'
            : isHi
            ? 'इस डोमेन पर फ़ॉर्म सक्रिय करने के लिए कृपया ajnjworks@gmail.com पर भेजे गए FormSubmit सत्यापन लिंक पर क्लिक करें।'
            : isEs
              ? 'Activa el formulario haciendo clic en el enlace de confirmación de FormSubmit enviado al correo receptor, o escribe a contact@healthyfoodawareness.com.'
              : 'Form activation required for this domain — please check the recipient inbox (including Spam) and click the FormSubmit "Activate Form" link, or email contact@healthyfoodawareness.com directly.'
          : isTa
          ? 'தற்போது செய்தியை அனுப்ப முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும் அல்லது contact@healthyfoodawareness.com முகவரிக்கு நேரடியாக மின்னஞ்சல் அனுப்பவும்.'
          : isHi
          ? 'इस समय संदेश नहीं भेजा जा सका। कृपया पुनः प्रयास करें या सीधे contact@healthyfoodawareness.com पर ईमेल करें।'
          : isEs
            ? 'No pudimos enviar tu mensaje ahora. Inténtalo de nuevo o escribe a contact@healthyfoodawareness.com.'
            : 'Could not send message right now. Please try again or email contact@healthyfoodawareness.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* Schema.org JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: isTa
              ? 'தொடர்பு கொள்ள - Healthy Awareness'
              : isHi
              ? 'संपर्क करें - Healthy Awareness'
              : isEs
                ? 'Contáctanos - Healthy Awareness'
                : 'Contact Us - Healthy Awareness',
            url: buildAbsoluteSiteUrl(contactPath),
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
        locale={locale}
      />

      <Suspense fallback={null}>
        <ContactTopicSync onTopicChange={handleTopicChange} />
      </Suspense>

      {/* Main Content Layout Container */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb
          homeLabel={contactData.hero.breadcrumbHome || (isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home')}
          homeHref={homePath}
          items={[{ label: contactData.hero.breadcrumbCurrent || (isTa ? 'தொடர்பு கொள்ள' : isHi ? 'संपर्क करें' : isEs ? 'Contáctanos' : 'Contact Us') }]}
        />

        {/* 1. HERO HEADER BANNER */}
        <HeroBanner
          title={contactData.hero.title}
          subtitle={contactData.hero.subtitle}
          extraContent={
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-4 sm:gap-8 pt-2">
              <div className="flex items-center gap-3.5 sm:pr-8 sm:border-r border-slate-200/80 dark:border-slate-800">
                <div className="w-11 h-11 rounded-full bg-white dark:bg-slate-800 shadow-2xs border border-slate-200/90 dark:border-slate-700/80 flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5 text-emerald-700 dark:text-emerald-400 stroke-[1.8]" />
                </div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug max-w-[140px]">
                  {contactData.hero.badges[0]?.label || "We're here to help"}
                </div>
              </div>

              <div className="flex items-center gap-3.5 sm:pr-8 sm:border-r border-slate-200/80 dark:border-slate-800">
                <div className="w-11 h-11 rounded-full bg-white dark:bg-slate-800 shadow-2xs border border-slate-200/90 dark:border-slate-700/80 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-emerald-700 dark:text-emerald-400 stroke-[1.8]" />
                </div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug max-w-[140px]">
                  {contactData.hero.badges[1]?.label || 'Quick responses'}
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-white dark:bg-slate-800 shadow-2xs border border-slate-200/90 dark:border-slate-700/80 flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-emerald-700 dark:text-emerald-400 stroke-[1.8]" />
                </div>
                <div className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug max-w-[160px]">
                  {contactData.hero.badges[2]?.label || 'Your health matters to us'}
                </div>
              </div>
            </div>
          }
          heroImage="/images/banners/contact-us.webp"
          heroAlt={
            isTa
              ? 'இலை முத்திரையிடப்பட்ட பச்சைக் கடித உறை, செய்தி அட்டை, மூலிகை தேநீர், புதினா மற்றும் பழங்கள்'
              : isHi
              ? 'पत्ते की मुहर वाला लिफाफा, संदेश कार्ड, हर्बल चाय, पुदीना और ताज़े जामुन'
              : isEs
                ? 'Sobre verde con sello de hoja, tarjeta de mensaje, té de hierbas, menta y frutos rojos'
                : 'Sage green correspondence envelope with leaf seal, message card, pen, smartphone, mint leaves, berries, and herbal tea banner'
          }
        />

        {/* 2. DUAL COLUMN CONTAINER (Send Us a Message 50% | Contact Information 50%) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Send Us a Message Interactive Form (6 cols) */}
          <div id="contact-form" className="scroll-mt-28 lg:scroll-mt-24 lg:col-span-6 bg-white dark:bg-slate-900 rounded-[28px] p-6 sm:p-8 border border-slate-200/70 dark:border-slate-800 shadow-xs space-y-6 flex flex-col">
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
                  {isTa ? 'செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!' : isHi ? 'संदेश सफलतापूर्वक भेजा गया!' : isEs ? '¡Mensaje Enviado!' : 'Message Sent Successfully!'}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 font-medium leading-relaxed">
                  {isTa
                    ? 'Healthy Awareness தளத்தைத் தொடர்பு கொண்டமைக்கு நன்றி. எங்கள் குழு உங்கள் செய்தியை விரைவில் பரிசீலித்து பதிலளிக்கும்.'
                    : isHi
                    ? 'Healthy Awareness से संपर्क करने के लिए धन्यवाद। हमारी टीम जल्द ही आपके संदेश की समीक्षा कर उत्तर देगी।'
                    : isEs
                      ? 'Gracias por escribir a Healthy Awareness. Nuestro equipo revisará tu mensaje muy pronto.'
                      : 'Thank you for reaching out to Healthy Awareness. Our team will review your message and get back to you shortly.'}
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
                        aria-label={isTa ? 'முழுப் பெயர்' : isHi ? 'पूरा नाम' : isEs ? 'Nombre completo' : 'Full Name'}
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
                        aria-label={isTa ? 'மின்னஞ்சல் முகவரி' : isHi ? 'ईमेल पता' : isEs ? 'Correo electrónico' : 'Email Address'}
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
                      aria-label={isTa ? 'செய்தியின் பொருள்' : isHi ? 'संदेश का विषय' : isEs ? 'Asunto del mensaje' : 'Message Subject'}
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
                      aria-label={isTa ? 'உங்கள் செய்தி' : isHi ? 'आपका संदेश' : isEs ? 'Tu mensaje' : 'Your Message'}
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
                      {isTa ? 'நான் ' : isHi ? 'मैं ' : isEs ? 'Acepto la ' : 'I agree to the '}
                      <strong className="text-emerald-700 dark:text-emerald-400 hover:underline">
                        {isTa ? 'தனியுரிமைக் கொள்கை' : isHi ? 'गोपनीयता नीति' : isEs ? 'Política de Privacidad' : 'Privacy Policy'}
                      </strong>
                      {isTa ? ' மற்றும் ' : isHi ? ' और ' : isEs ? ' y los ' : ' and '}
                      <strong className="text-emerald-700 dark:text-emerald-400 hover:underline">
                        {isTa ? 'விதிமுறைகள் & நிபந்தனைகளை' : isHi ? 'नियम एवं शर्तों' : isEs ? 'Términos y Condiciones' : 'Terms & Conditions'}
                      </strong>
                      {isTa ? ' ஏற்கிறேன்.' : isHi ? ' से सहमत हूँ।' : '.'}
                    </span>
                  </label>

                  {/* Error Feedback */}
                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/80 text-xs font-semibold text-rose-700 dark:text-rose-300 space-y-2"
                    >
                      <p>{submitError}</p>
                      <div className="flex flex-wrap items-center gap-3 pt-0.5">
                        <a
                          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactData.info.email.address)}&su=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline font-bold hover:text-rose-900 dark:hover:text-rose-100"
                        >
                          <span>{isTa ? 'Gmail வழியாக அனுப்பு' : isHi ? 'Gmail से भेजें' : isEs ? 'Abrir en Gmail' : 'Open in Gmail'}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                        <a
                          href={`mailto:${contactData.info.email.address}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message)}`}
                          className="underline font-bold hover:text-rose-900 dark:hover:text-rose-100"
                        >
                          {isTa ? 'மின்னஞ்சல் செயலி வழியாக அனுப்பு →' : isHi ? 'ऐप से ईमेल भेजें →' : isEs ? 'Enviar por Correo →' : 'Email via App →'}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 sm:py-4 rounded-2xl bg-[#1c6628] hover:bg-[#15501f] disabled:opacity-60 disabled:cursor-not-allowed text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
                  >
                    <span>
                      {isSubmitting
                        ? isTa
                          ? 'அனுப்பப்படுகிறது...'
                          : isHi
                          ? 'भेजा जा रहा है...'
                          : isEs
                            ? 'Enviando...'
                            : 'Sending...'
                        : contactData.form.buttonText}
                    </span>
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
                <div className="space-y-1 min-w-0 flex-1">
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {contactData.info.email.title}
                  </h3>
                  <a
                    href={`mailto:${contactData.info.email.address}`}
                    className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline block break-all"
                  >
                    {contactData.info.email.address}
                  </a>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactData.info.email.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-700 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <span>{isTa ? 'Gmail-இல் எழுத' : isHi ? 'Gmail में लिखें' : isEs ? 'Abrir en Gmail' : 'Open in Gmail'}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyContactEmail}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                          <span>{isTa ? 'நகலெடுக்கப்பட்டது' : isHi ? 'कॉपी हो गया' : isEs ? 'Copiado' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>{isTa ? 'மின்னஞ்சலை நகலெடு' : isHi ? 'ईमेल कॉपी करें' : isEs ? 'Copiar correo' : 'Copy Email'}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium pt-0.5">
                    {contactData.info.email.subtext}
                  </p>
                </div>
              </div>

              {/* Card 2: Editorial & Community Desk */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/40 dark:bg-slate-800/60 border border-emerald-100/80 dark:border-slate-700">
                <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 shrink-0">
                  <Globe className="w-5 h-5" aria-hidden="true" />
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

              {/* Card 3: Response Time & Review Window */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/40 dark:bg-slate-800/60 border border-emerald-100/80 dark:border-slate-700">
                <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-300 shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {isTa
                      ? 'மதிப்பாய்வு & பதில் நேரம்'
                      : isHi
                      ? 'समीक्षा और उत्तर समय'
                      : isEs
                      ? 'Tiempo de Respuesta y Revisión'
                      : 'Review & Response Window'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    {isTa
                      ? 'அனுப்பப்படும் சமையல் குறிப்புகள், கட்டுரைகள் மற்றும் கேள்விகள் அனைத்தும் 24–48 மணி நேரத்திற்குள் பரிசீலிக்கப்படுகின்றன.'
                      : isHi
                      ? 'आपकी सभी रेसिपी, लेख सुझाव और प्रश्न 24–48 कार्य घंटों के भीतर हमारी संपादकीय टीम द्वारा देखे जाते हैं।'
                      : isEs
                      ? 'Revisamos recetas enviadas, propuestas de artículos y consultas generales en un plazo de 24 a 48 horas hábiles.'
                      : 'Submitted recipes, article ideas, and general inquiries are reviewed by our editorial desk within 24–48 business hours.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. TRIPLE COLUMN SECTION */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Column 1: We're Here to Help */}
          <div className="bg-white dark:bg-slate-900 rounded-[28px] p-6 sm:p-7 border border-slate-200/70 dark:border-slate-800 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3.5">
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight text-center">
                {contactData.helpSection.title}
              </h3>

              <div className="w-full h-36 rounded-2xl bg-[#eef6ee] dark:bg-slate-800/60 flex items-center justify-center p-3">
                <svg viewBox="0 0 200 100" className="w-full h-full max-h-32">
                  <ellipse cx="25" cy="70" rx="15" ry="20" fill="#a7f3d0" />
                  <ellipse cx="38" cy="73" rx="12" ry="17" fill="#6ee7b7" />
                  <ellipse cx="20" cy="78" rx="10" ry="12" fill="#34d399" />
                  <ellipse cx="175" cy="70" rx="15" ry="20" fill="#a7f3d0" />
                  <ellipse cx="162" cy="73" rx="12" ry="17" fill="#6ee7b7" />
                  <ellipse cx="180" cy="78" rx="10" ry="12" fill="#34d399" />

                  <path d="M35 30 L55 20 L48 38 L44 32 Z" fill="#059669" opacity="0.8" />
                  <path d="M48 38 L44 32 L55 20 Z" fill="#047857" opacity="0.6" />
                  <path d="M145 25 L168 15 L160 33 L155 28 Z" fill="#10b981" opacity="0.9" />

                  <rect x="55" y="38" width="90" height="52" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
                  <path d="M55 38 L100 68 L145 38" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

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
                      onClick={() => router.push(faqsPath)}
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
                        setFormData((prev) => ({
                          ...prev,
                          subject: contactData.form.subjects[2] || 'Feedback & Support',
                        }));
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
                        setFormData((prev) => ({
                          ...prev,
                          subject: contactData.form.subjects[1] || 'Content Suggestion',
                        }));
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
                          className={`w-3.5 h-3.5 shrink-0 ml-1 transition-transform duration-300 ease-in-out ${
                            isOpen ? 'rotate-180 text-emerald-600' : 'text-slate-400'
                          }`}
                        />
                      </button>

                      <div className={`accordion-collapse ${isOpen ? 'expanded' : ''}`}>
                        <div>
                          <div
                            className={`px-3 pb-3 text-[11px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed border-t border-slate-100 dark:border-slate-700/60 pt-2 transition-opacity duration-300 ease-in-out ${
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
            </div>

            <div className="pt-2 text-center">
              <button
                onClick={() => router.push(faqsPath)}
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
      <Footer locale={locale} />
    </div>
  );
}
