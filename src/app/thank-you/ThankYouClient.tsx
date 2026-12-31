'use client';

import { useTheme } from '@/utils/useTheme';
import { SHOW_NEWSLETTER } from '@/utils/featureFlags';
import { buildAbsoluteSiteUrl } from '@/utils/seoBase';
import { localizePath, type SupportedLocale } from '@/i18n/config';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { HeroBanner } from '../../components/common/HeroBanner';
import {
  Check,
  Heart,
  Mail,
  FileText,
  Utensils,
  Lightbulb,
  Scale,
  ArrowRight,
} from 'lucide-react';

interface ThankYouClientProps {
  locale?: SupportedLocale;
}

export default function ThankYouClient({ locale = 'en' }: ThankYouClientProps) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const homePath = localizePath('/', locale);
  const foodsPath = localizePath('/healthy-foods', locale);

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      router.push(homePath);
    } else if (navItem === 'Foods') {
      router.push(foodsPath);
    } else {
      router.push(homePath);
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

  const nextSteps = isTa
    ? [
        {
          title: 'ஆரோக்கிய கட்டுரைகளைப் படியுங்கள்',
          subtitle: 'ஊட்டச்சத்து, நோய் எதிர்ப்பு சக்தி மற்றும் அன்றாட நலவாழ்விற்கான ஆதாரப்பூர்வ வழிகாட்டிகளைக் கண்டறியுங்கள்.',
          buttonText: 'கட்டுரைகளைப் படிக்க',
          icon: <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/articles', locale),
        },
        {
          title: 'சத்தான சமையல் குறிப்புகளைக் காண்க',
          subtitle: 'இயற்கை உணவுப் பொருட்களால் ஆன சுவையான மற்றும் சத்தான உணவு வகைகளை முயற்சி செய்யுங்கள்.',
          buttonText: 'சமையல் குறிப்புகள்',
          icon: <Utensils className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/recipes', locale),
        },
        {
          title: 'தினசரி ஆரோக்கிய குறிப்புகள்',
          subtitle: 'சுறுசுறுப்பான மற்றும் நலமான வாழ்க்கைக்கு எளிய தினசரி பழக்கங்களைப் பின்பற்றுங்கள்.',
          buttonText: 'குறிப்புகளைக் காண்க',
          icon: <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/healthy-tips', locale),
        },
        {
          title: 'உணவுகளை ஒப்பிடுங்கள்',
          subtitle: 'கலோரிகள், நார்ச்சத்து, புரதம் மற்றும் நன்மைகளை நேருக்கு நேர் ஒப்பிட்டுப் பாருங்கள்.',
          buttonText: 'ஒப்பிட்டுப் பார்க்க',
          icon: <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/compare-foods', locale),
        },
      ]
    : isHi
    ? [
        {
          title: 'स्वास्थ्य लेख पढ़ें',
          subtitle: 'पोषण, रोग प्रतिरोध और दैनिक कल्याण पर प्रमाण-आधारित मार्गदर्शिकाएँ खोजें।',
          buttonText: 'लेख पढ़ें',
          icon: <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/articles', locale),
        },
        {
          title: 'स्वास्थ्यवर्धक व्यंजन खोजें',
          subtitle: 'प्राकृतिक सामग्री से बने स्वादिष्ट और पौष्टिक व्यंजन आज़माएँ।',
          buttonText: 'व्यंजन देखें',
          icon: <Utensils className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/recipes', locale),
        },
        {
          title: 'दैनिक स्वास्थ्य सुझाव',
          subtitle: 'अधिक ऊर्जावान और स्वस्थ जीवन के लिए सरल आदतें अपनाएँ।',
          buttonText: 'सुझाव देखें',
          icon: <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/healthy-tips', locale),
        },
        {
          title: 'खाद्य तुलना करें',
          subtitle: 'कैलोरी, फाइबर, प्रोटीन और लाभों की आमने-सामने तुलना करें।',
          buttonText: 'तुलना करें',
          icon: <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/compare-foods', locale),
        },
      ]
    : isEs
    ? [
        {
          title: 'Explorar Artículos de Salud',
          subtitle: 'Descubre guías prácticas sobre nutrición, bienestar y prevención.',
          buttonText: 'Leer Artículos',
          icon: <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/articles', locale),
        },
        {
          title: 'Buscar Recetas Saludables',
          subtitle: 'Prepara platos nutritivos y deliciosos con ingredientes naturales.',
          buttonText: 'Ver Recetas',
          icon: <Utensils className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/recipes', locale),
        },
        {
          title: 'Ver Consejos de Salud',
          subtitle: 'Hábitos sencillos y diarios para sentirte con más energía.',
          buttonText: 'Explorar Consejos',
          icon: <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/healthy-tips', locale),
        },
        {
          title: 'Comparar Alimentos',
          subtitle: 'Compara calorías, fibra, proteína y beneficios lado a lado.',
          buttonText: 'Comparar Ahora',
          icon: <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/compare-foods', locale),
        },
      ]
    : [
        {
          title: 'Explore Healthy Articles',
          subtitle: 'Discover expert insights on nutrition, wellness and more.',
          buttonText: 'Read Articles',
          icon: <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/articles', locale),
        },
        {
          title: 'Find Healthy Recipes',
          subtitle: 'Try delicious and nutritious recipes for a better you.',
          buttonText: 'View Recipes',
          icon: <Utensils className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/recipes', locale),
        },
        {
          title: 'Get Health Tips',
          subtitle: 'Simple tips and habits to improve your daily life.',
          buttonText: 'Explore Tips',
          icon: <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/healthy-tips', locale),
        },
        {
          title: 'Compare Foods',
          subtitle: 'Compare nutrition, benefits and choose wisely.',
          buttonText: 'Compare Now',
          icon: <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
          link: localizePath('/compare-foods', locale),
        },
      ];

  return (
    <div
      lang={locale}
      className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300"
    >
      {/* Schema.org JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: isTa ? 'நன்றி! - Healthy Awareness' : isHi ? 'धन्यवाद! - Healthy Awareness' : isEs ? '¡Gracias! - Healthy Awareness' : 'Thank You - Healthy Awareness',
            url: buildAbsoluteSiteUrl(localizePath('/thank-you', locale)),
            description: isTa
              ? 'தொடர்பு கொண்டமைக்கு நன்றி. உங்கள் செய்தி எங்களுக்குக் கிடைத்துள்ளது; விரைவில் பதிலளிப்போம்.'
              : isHi
              ? 'संपर्क करने के लिए धन्यवाद। हमें आपका संदेश प्राप्त हो गया है और हम शीघ्र उत्तर देंगे।'
              : isEs
                ? 'Gracias por tu mensaje. Apreciamos tu contacto y te responderemos lo antes posible.'
                : 'Thank you for your submission. We appreciate you and will get back to you as soon as possible.',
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

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb
          homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}
          homeHref={homePath}
          items={[{ label: isTa ? 'நன்றி!' : isHi ? 'धन्यवाद!' : isEs ? '¡Gracias!' : 'Thank You' }]}
        />

        {/* 1. HERO SECTION */}
        <HeroBanner
          className="lg:min-h-[360px]"
          leftSpanCols="lg:col-span-6"
          rightSpanCols="lg:col-span-6"
          badge={
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border-2 border-emerald-300 dark:border-emerald-700 flex items-center justify-center text-emerald-700 dark:text-emerald-300 shadow-xs">
              <Check className="w-9 h-9 stroke-[3]" />
            </div>
          }
          title={
            <div className="space-y-2">
              <h1
                className={`font-black tracking-tight text-slate-900 dark:text-white leading-tight ${
                  isTa || isHi
                    ? 'text-2xl sm:text-3xl'
                    : 'text-2xl sm:text-3xl lg:text-4xl'
                }`}
              >
                {isTa ? 'நன்றி!' : isHi ? 'धन्यवाद!' : isEs ? '¡Gracias!' : 'Thank You!'}
              </h1>
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-extrabold text-base sm:text-lg">
                <Heart className="w-4 h-4 fill-emerald-600 text-emerald-600" />
                <span>{isTa ? 'உங்கள் தொடர்பைப் பெரிதும் மதிக்கிறோம்' : isHi ? 'हम आपके संपर्क की सराहना करते हैं' : isEs ? 'Valoramos tu mensaje' : 'We Appreciate You'}</span>
              </div>
            </div>
          }
          subtitle={
            isTa
              ? 'உங்கள் செய்தி வெற்றிகரமாகப் பெறப்பட்டது. கூடிய விரைவில் உங்களைத் தொடர்பு கொள்வோம்.'
              : isHi
              ? 'आपका संदेश सफलतापूर्वक प्राप्त हो गया है। हम शीघ्र ही आपसे संपर्क करेंगे।'
              : isEs
                ? 'Tu mensaje se ha recibido correctamente. Te responderemos lo antes posible.'
                : 'Your submission has been received successfully. We will get back to you as soon as possible.'
          }
          extraContent={
            <div className="bg-[#f2f8f2] dark:bg-slate-800/90 rounded-2xl p-4 sm:p-5 border border-emerald-200/80 dark:border-slate-700 flex items-start gap-4 max-w-md shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/80 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="space-y-0.5">
                <h2 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                  {isTa ? 'உறுதிப்படுத்தல் அனுப்பப்பட்டது!' : isHi ? 'पुष्टिकरण भेजा गया!' : isEs ? '¡Confirmación enviada!' : 'Confirmation sent!'}
                </h2>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 font-medium">
                  {isTa
                    ? 'உங்கள் செய்தியைப் பதிவு செய்து உங்கள் மின்னஞ்சலுக்கு உறுதிப்படுத்தலை அனுப்பியுள்ளோம்.'
                    : isHi
                    ? 'हमने आपका संदेश दर्ज कर लिया है और आपके ईमेल पर पुष्टिकरण भेज दिया है।'
                    : isEs
                      ? 'Hemos registrado tu consulta y enviado una confirmación a tu correo electrónico.'
                      : "We've sent a confirmation email to your provided email address."}
                </p>
              </div>
            </div>
          }
          heroImage="/images/banners/thank-you.webp"
          heroAlt={
            isTa
              ? 'பச்சை இலைகள், கொண்டைக்கடலை, தக்காளி மற்றும் எலுமிச்சையுடன் கூடிய மரக் கிண்ணம்'
              : isHi
              ? 'हरी पत्तियाँ, छोले और टमाटर से भरा लकड़ी का कटोरा, नींबू और जैतून तेल के साथ'
              : isEs
                ? 'Tazón de madera con hojas verdes, garbanzos y tomates junto a limón y aceite de oliva'
                : 'Wooden bowl of greens, chickpeas, and tomatoes with lemon, olive oil, and healthier life message'
          }
        />

        {/* 2. WHAT'S NEXT SECTION */}
        <section className="space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {isTa ? 'அடுத்து என்ன?' : isHi ? 'आगे क्या देखें?' : isEs ? '¿Qué Sigue?' : "What's Next?"}
            </h2>
            <div className="w-12 h-1 bg-emerald-500 rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {nextSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/70 dark:border-slate-800 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col items-center text-center justify-between space-y-4 group"
              >
                <div className="space-y-3 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-200">
                    {step.icon}
                  </div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    {step.subtitle}
                  </p>
                </div>

                <div className="pt-2 flex justify-center">
                  <button
                    onClick={() => router.push(step.link)}
                    className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>{step.buttonText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. STAY UPDATED NEWSLETTER BANNER */}
        {SHOW_NEWSLETTER && (
          <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/70 dark:border-slate-800 shadow-xs relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Mail Envelope Graphic */}
              <div className="lg:col-span-3 flex justify-center lg:justify-start">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-emerald-50 dark:bg-slate-800 border border-emerald-100 dark:border-slate-700 flex items-center justify-center p-4 shadow-2xs relative">
                  <svg viewBox="0 0 100 80" className="w-full h-full">
                    <rect x="5" y="15" width="90" height="55" rx="8" fill="#86efac" />
                    <path d="M5 20 L50 48 L95 20" fill="none" stroke="#15803d" strokeWidth="4" strokeLinejoin="round" />
                    <circle cx="80" cy="20" r="10" fill="#f59e0b" />
                    <path d="M80 14 V26 M74 20 H86" stroke="#ffffff" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              {/* Middle Text */}
              <div className="lg:col-span-5 space-y-1.5 text-center lg:text-left">
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                  {isTa ? 'புதுப்பிப்புகளைப் பெறுங்கள், நலமுடன் வாழுங்கள்' : isHi ? 'अपडेट रहें, स्वस्थ रहें' : isEs ? 'Mantente Informado y Saludable' : 'Stay Updated, Stay Healthy'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {isTa
                    ? 'எங்கள் செய்திமடலில் இணைந்து புதிய ஆரோக்கிய குறிப்புகள், கட்டுரைகள் மற்றும் சமையல் குறிப்புகளைப் பெறுங்கள்.'
                    : isHi
                    ? 'हमारे न्यूज़लेटर की सदस्यता लें और स्वास्थ्य सुझाव, लेख व व्यंजन प्राप्त करें।'
                    : isEs
                      ? 'Suscríbete a nuestro boletín y recibe consejos de salud, artículos y recetas.'
                      : 'Subscribe to our newsletter and never miss the latest health tips, articles and recipes.'}
                </p>
              </div>

              {/* Right Form */}
              <div className="lg:col-span-4 space-y-2">
                {subscribed ? (
                  <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-xs font-bold text-center">
                    {isTa ? 'சந்தா வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!' : isHi ? 'सदस्यता सफलतापूर्वक जुड़ गई!' : isEs ? '¡Suscripción confirmada!' : 'Subscribed successfully!'}
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                    <input
                      type="email"
                      aria-label={isTa ? 'புதுப்பிப்புகளுக்கான மின்னஞ்சல் முகவரி' : isHi ? 'अपडेट के लिए ईमेल पता' : isEs ? 'Correo electrónico para novedades' : 'Email address for updates'}
                      required
                      placeholder={isTa ? 'உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடவும்' : isHi ? 'अपना ईमेल पता दर्ज करें' : isEs ? 'Ingresa tu correo electrónico' : 'Enter your email address'}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs shadow-xs transition-colors shrink-0 cursor-pointer"
                    >
                      {isTa ? 'சந்தா சேருங்கள்' : isHi ? 'सदस्यता लें' : isEs ? 'Suscribirse' : 'Subscribe'}
                    </button>
                  </form>
                )}
                <p className="text-[10px] text-slate-400 text-center lg:text-left font-medium">
                  {isTa ? 'ஸ்பேம் இல்லை. எப்போது வேண்டுமானாலும் நிறுத்தலாம்.' : isHi ? 'कोई स्पैम नहीं। कभी भी अनसब्सक्राइब करें।' : isEs ? 'Sin spam. Cancela cuando quieras.' : 'No spam. Unsubscribe anytime.'}
                </p>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <Footer locale={locale} />
    </div>
  );
}
