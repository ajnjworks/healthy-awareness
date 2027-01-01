'use client';

import { useTheme } from '@/utils/useTheme';
import { SHOW_NEWSLETTER } from '@/utils/featureFlags';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '../../../components/layout/Navbar';
import { Footer } from '../../../components/layout/Footer';
import { Breadcrumb } from '../../../components/common/Breadcrumb';
import { HeroBanner } from '../../../components/common/HeroBanner';
import { ContributionBar } from '../../../components/common/ContributionBar';
import {
  Clock,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Mail,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Utensils,
  Leaf,
  MessageCircle,
  Copy,
  Check,
  Share2,
  Sparkles,
  HelpCircle,
  BookOpen,
} from 'lucide-react';


import articlesRaw from '../../../data/articlesData.json';
import { getArticleById, ArticleDetailData } from '../../../data/articleGuidesData';
import { localizePath, type SupportedLocale } from '@/i18n/config';
import { withBasePath } from '@/utils/shareUtils';
import { buildAbsoluteSiteUrl, buildBreadcrumbJsonLd, SITE_NAME } from '@/utils/seoBase';
import { ShareFoodModal } from '../../../components/modals/ShareFoodModal';

interface PopularSidebarItem {
  number: number;
  id: string;
  title: string;
  readTime: string;
  image: string;
}

interface ArticleDetailClientProps {
  locale?: SupportedLocale;
  initialArticle?: ArticleDetailData;
  popularSidebarOverride?: PopularSidebarItem[];
}

export default function ArticleDetailClient({
  locale = 'en',
  initialArticle,
  popularSidebarOverride,
}: ArticleDetailClientProps = {}) {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const params = useParams();
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const [activeNav, setActiveNav] = useState('Articles');
  const [copied, setCopied] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const rawId = (params?.id as string) || 'how-to-eat-fruits';
  const articleKey = decodeURIComponent(rawId).toLowerCase().trim();

  // Retrieve rich guide article or fallback
  const guideData = initialArticle || getArticleById(articleKey);

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Home') {
      router.push(localizePath('/', locale));
    } else if (navItem === 'Foods') {
      router.push(localizePath('/healthy-foods', locale));
    } else if (navItem === 'Articles') {
      router.push(localizePath('/articles', locale));
    } else if (navItem === 'Seasonal Foods') {
      router.push(localizePath('/seasonal-foods', locale));
    } else {
      router.push(localizePath('/', locale));
    }
  };

  const handleCopyLink = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  // Look up matching card/popular entry if no rich guide exists yet
  const matchedListItem = (articlesRaw.articleList || []).find(
    (a) => a.id === articleKey || a.slug === articleKey
  );
  const matchedPopularItem = (articlesRaw.popularSidebar || []).find((p) => p.id === articleKey);
  const isSuperfoodsGuide =
    !guideData &&
    (!matchedListItem && !matchedPopularItem
      ? true
      : articleKey === '10-superfoods' || articleKey === 'superfoods-for-immune-system');

  // Active article data
  const article: ArticleDetailData = guideData || {
    id: matchedListItem?.id || matchedPopularItem?.id || '10-superfoods',
    category: matchedListItem?.category || articlesRaw.articleDetail.category,
    categorySlug: matchedListItem?.categorySlug || 'nutrition',
    categoryColor: matchedListItem?.categoryColor || 'text-emerald-700 dark:text-emerald-400',
    title: matchedListItem?.title || matchedPopularItem?.title || articlesRaw.articleDetail.title,
    subtitle:
      matchedListItem?.description ||
      (matchedPopularItem
        ? isTa
          ? `${matchedPopularItem.title} குறித்த நடைமுறை மற்றும் ஆதார அடிப்படையிலான ஊட்டச்சத்து வழிகாட்டி.`
          : isHi
            ? `${matchedPopularItem.title} पर व्यावहारिक और प्रमाण-आधारित पोषण मार्गदर्शन।`
            : isEs
              ? `Guía práctica y basada en evidencia nutricional sobre ${matchedPopularItem.title.toLowerCase()}.`
              : `Practical, evidence-informed nutrition guidance on ${matchedPopularItem.title.toLowerCase()}.`
        : articlesRaw.articleDetail.subtitle),
    readTime: matchedListItem?.readTime || matchedPopularItem?.readTime || articlesRaw.articleDetail.readTime,
    date: matchedListItem?.date || articlesRaw.articleDetail.date,
    author: articlesRaw.articleDetail.author,
    heroImage: matchedListItem?.image || matchedPopularItem?.image || articlesRaw.articleDetail.heroImage,
    intro: isSuperfoodsGuide
      ? articlesRaw.articleDetail.intro
      : `${matchedListItem?.description || matchedPopularItem?.title || ''} ${
          isTa
            ? 'இயற்கை உணவுச் சமநிலையை அடிப்படையாகக் கொண்ட முழு உணவுப் பழக்கங்கள், முக்கிய நுண்ஊட்டச்சத்துக்கள் மற்றும் நிலையான தினசரி நடைமுறைகளை அறிந்து கொள்ளுங்கள்.'
            : isHi
              ? 'प्राकृतिक आहार संतुलन पर आधारित संपूर्ण खाद्य आदतों, प्रमुख सूक्ष्म पोषक तत्वों और स्थायी दैनिक दिनचर्या को जानें।'
              : isEs
                ? 'Explora hábitos de alimentos integrales, micronutrientes clave y rutinas diarias sostenibles basadas en el equilibrio nutricional natural.'
                : 'Explore whole-food habits, key micronutrients, and sustainable daily routines grounded in natural dietary balance.'
        }`.trim(),
    sections: isSuperfoodsGuide
      ? []
      : isTa
        ? [
            {
              number: 1,
              title: 'முழு உணவின் அடிப்படைக் கோட்பாடுகள்',
              subtitle: 'தினமும் ஊட்டச்சத்துச் செறிவை நிலையாக வளர்ப்பது',
              content:
                'குறைந்த அளவே பதப்படுத்தப்பட்ட இயற்கை உணவுகளுக்கு முன்னுரிமை அளியுங்கள் — புதிய பருவகாலக் காய்கறி-பழங்கள், முழு நார்ச்சத்து, ஆரோக்கியமான கொழுப்புகள் மற்றும் நொதிக்கவைக்கப்பட்ட உணவுகள். குறுகிய காலக் கடுமையான உணவுக் கட்டுப்பாடுகளை விட நிலையான தினசரிப் பழக்கங்கள் சிறந்த நலனைத் தரும்.',
              bestPractice: 'நுண்ஊட்டச்சத்துக்களின் ஒருங்கிணைந்த பலன்களைப் பெற ஒவ்வொரு வேளை உணவிலும் பலவண்ண முழு உணவுகளைச் சேர்க்கவும்.',
            },
            {
              number: 2,
              title: 'நடைமுறை தயாரிப்பு & உண்ணும் நேரம்',
              subtitle: 'இயற்கைச் சத்துக்களைப் பாதுகாத்து உறிஞ்சுதலை மேம்படுத்துதல்',
              content:
                'ஆவியில் வேகவைத்தல், லேசாக வதக்குதல் மற்றும் விதைகள் அல்லது பருப்புகளை ஊறவைத்தல் போன்ற மென்மையான சமையல் முறைகள் வைட்டமின் C மற்றும் ஃபோலேட் போன்ற சத்துக்களைப் பாதுகாத்து தாதுக்களின் உறிஞ்சுதலை மேம்படுத்துகின்றன.',
              bestPractice: 'கொழுப்பில் கரையும் சத்துக்களைக் குளிர்-அழுத்த எண்ணெய்கள், கொட்டைகள் அல்லது விதைகளுடன் சேர்த்து உண்ணவும்.',
            },
          ]
        : isHi
          ? [
              {
                number: 1,
                title: 'संपूर्ण आहार के मुख्य सिद्धांत',
                subtitle: 'हर दिन पोषक तत्वों का स्तर निरंतर बढ़ाना',
                content:
                  'कम से कम प्रसंस्कृत प्राकृतिक सामग्री को प्राथमिकता दें — ताज़े मौसमी फल-सब्ज़ियाँ, प्राकृतिक फाइबर, स्वस्थ वसा और पारंपरिक खनिज-समृद्ध आहार। छोटे लेकिन नियमित दैनिक बदलाव शरीर को दीर्घकालिक ऊर्जा और संतुलन देते हैं।',
                bestPractice: 'सूक्ष्म पोषक तत्वों के बेहतर अवशोषण के लिए हर भोजन में रंगीन प्राकृतिक खाद्य पदार्थ शामिल करें।',
              },
              {
                number: 2,
                title: 'तैयारी और खाने का सही तरीका',
                subtitle: 'प्राकृतिक पोषक तत्वों की रक्षा और बेहतर पाचन',
                content:
                  'भाप में पकाना, हल्का भूनना और बीजों या दालों को भिगोना विटामिन C व फोलेट जैसे संवेदनशील पोषक तत्वों को सुरक्षित रखते हुए खनिजों के अवशोषण को बढ़ाता है।',
                bestPractice: 'वसा में घुलनशील फाइटोन्यूट्रिएंट्स को कोल्ड-प्रेस्ड तेल, मेवों या बीजों के साथ लें।',
              },
            ]
          : isEs
            ? [
                {
                  number: 1,
                  title: 'Principios Básicos de Alimentos Integrales',
                  subtitle: 'Construyendo densidad nutricional cada día',
                  content:
                    'Prioriza ingredientes integrales mínimamente procesados: productos frescos de temporada, fibra natural intacta, grasas saludables y alimentos fermentados o ricos en minerales. Los hábitos diarios constantes ofrecen mejores beneficios metabólicos que las dietas extremas.',
                  bestPractice: 'Incluye una variedad de alimentos coloridos en cada comida para potenciar los micronutrientes.',
                },
                {
                  number: 2,
                  title: 'Preparación Práctica y Horarios',
                  subtitle: 'Maximizando la absorción sin perder compuestos naturales',
                  content:
                    'Métodos suaves como cocinar al vapor, saltear ligeramente y remojar semillas o legumbres liberan minerales mientras protegen vitaminas sensibles al calor como la vitamina C y el folato.',
                  bestPractice: 'Combina fitonutrientes liposolubles con aceites prensados en frío, frutos secos o semillas.',
                },
              ]
            : [
                {
                  number: 1,
                  title: 'Core Whole-Food Principles',
                  subtitle: 'Building nutrient density consistently every day',
                  content:
                    'Prioritize minimally processed whole ingredients—fresh seasonal produce, intact dietary fiber, natural healthy fats, and fermented or mineral-rich pantry staples. Small, consistent daily habits deliver stronger metabolic and cellular benefits than extreme short-term diets.',
                  bestPractice: 'Include a variety of colorful whole foods across every meal for synergistic micronutrient uptake.',
                },
                {
                  number: 2,
                  title: 'Practical Preparation & Timing',
                  subtitle: 'Maximizing absorption while preserving natural compounds',
                  content:
                    'Gentle cooking methods such as steaming, light sautéing, and soaking seeds or legumes unlock minerals while safeguarding heat-sensitive vitamins like Vitamin C and folate.',
                  bestPractice: 'Pair fat-soluble phytonutrients with cold-pressed oils, nuts, or seeds for optimal digestion.',
                },
              ],
    keyTakeaways: isTa
      ? [
          'இயற்கை நார்ச்சத்து, தாவர ஊட்டச்சத்துக்கள் மற்றும் அத்தியாவசிய நுண்ஊட்டச்சத்துக்கள் நிறைந்த முழு உணவுகளுக்கு முன்னுரிமை அளியுங்கள்.',
          'இணைந்து செயல்படும் உணவுகளைச் சேர்த்து உண்ணுங்கள் (உதா: தாவர இரும்புடன் வைட்டமின் C, அல்லது ஆரோக்கியக் கொழுப்புகள்).',
          'சீரான உணவு நேரம், போதிய நீரேற்றம் மற்றும் மென்மையான சமையல் முறைகளைத் தொடர்ந்து பின்பற்றுங்கள்.',
        ]
      : isHi
        ? [
            'प्राकृतिक फाइबर, फाइटोन्यूट्रिएंट्स और आवश्यक सूक्ष्म पोषक तत्वों से भरपूर संपूर्ण खाद्य पदार्थों को प्राथमिकता दें।',
            'सहायक पोषक संयोजन अपनाएँ (जैसे पादप आयरन के साथ विटामिन C या स्वस्थ वसा)।',
            'संतुलित भोजन समय, पर्याप्त हाइड्रेशन और हल्की पकाने की विधियों में निरंतरता बनाए रखें।',
          ]
        : isEs
          ? [
              'Prioriza alimentos integrales ricos en fibra natural, fitonutrientes y micronutrientes esenciales.',
              'Combina ingredientes complementarios (como vitamina C con hierro vegetal o grasas saludables con carotenoides).',
              'Mantén constancia con horarios equilibrados, buena hidratación y preparaciones suaves.',
            ]
          : [
              'Prioritize intact whole foods rich in natural fiber, phytonutrients, and essential micronutrients.',
              'Pair complementary ingredients (such as Vitamin C with plant iron, or healthy fats with fat-soluble carotenoids).',
              'Stay consistent with balanced meal timing, hydration, and mindful preparation methods.',
            ],
    faqs: [],
    relatedFoods: [
      {
        name: isTa ? 'ஆப்பிள்' : isHi ? 'सेब' : isEs ? 'Manzana' : 'Apple',
        url: localizePath('/healthy-foods/fruits/apple', locale),
        image: '/fruits/images/apple.webp',
        tag: isTa ? 'நார்ச்சத்து & குர்செடின்' : isHi ? 'फाइबर और क्वेरसेटिन' : isEs ? 'Fibra y Quercetina' : 'Fiber & Quercetin',
      },
      {
        name: isTa ? 'ஆரஞ்சு' : isHi ? 'संतरा' : isEs ? 'Naranja' : 'Orange',
        url: localizePath('/healthy-foods/fruits/orange', locale),
        image: '/fruits/images/orange.webp',
        tag: isTa ? 'வைட்டமின் C' : isHi ? 'विटामिन C' : isEs ? 'Vitamina C' : 'Vitamin C & Bioflavonoids',
      },
      {
        name: isTa ? 'வாழைப்பழம்' : isHi ? 'केला' : isEs ? 'Plátano' : 'Banana',
        url: localizePath('/healthy-foods/fruits/banana', locale),
        image: '/fruits/images/banana.webp',
        tag: isTa ? 'பொட்டாசியம் & ஆற்றல்' : isHi ? 'पोटैशियम और ऊर्जा' : isEs ? 'Potasio y Energía' : 'Potassium & Energy',
      },
    ],
  };

  const legacySuperfoods = isSuperfoodsGuide ? articlesRaw.superfoodsDetail : [];

  const formatHighlightTag = (raw: string, maxLen = 36): string => {
    const cleaned = (raw || '')
      .replace(/\s*\([^)]*\)?/g, '')
      .split('—')[0]
      .split(':')[0]
      .split(',')[0]
      .replace(/[.!?;:\-(\s]+$/, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return '';
    if (cleaned.length <= maxLen) return cleaned;
    const cut = cleaned.slice(0, maxLen - 3).replace(/\s+\S*$/, '').replace(/[,;:\-(\s]+$/, '');
    return `${cut || cleaned.slice(0, maxLen - 3)}...`;
  };

  const modalHighlightTags = [
    article.readTime,
    ...article.keyTakeaways.slice(0, 2).map((t) => formatHighlightTag(t)).filter(Boolean),
  ];

  const articlePath = isTa
    ? `/ta/articles/${article.id}`
    : isHi
      ? `/hi/articles/${article.id}`
      : isEs
        ? `/es/articles/${article.id}`
        : `/articles/${article.id}`;
  const homePath = localizePath('/', locale);
  const articlesIndexPath = localizePath('/articles', locale);
  const foodsIndexPath = localizePath('/healthy-foods', locale);
  const sidebarPopularList = popularSidebarOverride || articlesRaw.popularSidebar;

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* Schema.org Article + Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Article',
                headline: article.title,
                description: article.subtitle,
                image: buildAbsoluteSiteUrl(article.heroImage),
                articleSection: article.category,
                url: buildAbsoluteSiteUrl(articlePath),
                author: {
                  '@type': 'Organization',
                  name: SITE_NAME,
                },
                publisher: {
                  '@type': 'Organization',
                  name: SITE_NAME,
                  url: buildAbsoluteSiteUrl('/'),
                },
              },
              buildBreadcrumbJsonLd([
                { name: isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home', path: homePath },
                { name: isTa ? 'கட்டுரைகள்' : isHi ? 'लेख' : isEs ? 'Artículos' : 'Articles', path: articlesIndexPath },
                { name: article.title, path: articlePath },
              ]),
            ],
          }),
        }}
      />

      {/* Top Navbar */}
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        activeNav={activeNav}
        onNavClick={handleNavClick}
        locale={locale}
      />

      {/* Main Container */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 w-full min-w-0 overflow-hidden">
        {/* Breadcrumb */}
        <Breadcrumb
          homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}
          homeHref={homePath}
          items={[
            { label: isTa ? 'ஆரோக்கிய உணவுகள்' : isHi ? 'स्वस्थ आहार' : isEs ? 'Alimentos Saludables' : 'Healthy Foods', path: foodsIndexPath },
            { label: isTa ? 'கட்டுரைகள்' : isHi ? 'लेख' : isEs ? 'Artículos' : 'Articles', path: articlesIndexPath },
            { label: article.category },
          ]}
        />

        {/* HERO BANNER SECTION */}
        <HeroBanner
          badge={
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold tracking-wider uppercase">
              {article.category}
            </span>
          }
          title={article.title}
          subtitle={article.subtitle}
          extraContent={
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>{article.readTime}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>{article.date}</span>
              </div>

              <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
                <img
                  src={withBasePath(article.author.avatar)}
                  alt={article.author.name}
                  className="w-6 h-6 rounded-full object-contain bg-emerald-50 dark:bg-emerald-950/60 p-0.5"
                />
                <span className="text-slate-900 dark:text-white font-bold">
                  {isTa ? `ஆசிரியர்: ${article.author.name}` : isHi ? `लेखक: ${article.author.name}` : isEs ? `Por ${article.author.name}` : `By ${article.author.name}`}
                </span>
              </div>
            </div>
          }
          rightContent={
            <div className="relative w-48 h-48 sm:w-72 sm:h-72 rounded-3xl overflow-hidden shadow-xl ring-4 sm:ring-8 ring-emerald-50 dark:ring-emerald-950/40 shrink-0 max-w-full bg-slate-100 dark:bg-slate-800">
              <img
                src={withBasePath(article.heroImage)}
                alt={article.title}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = withBasePath('/images/articles/eat-fruits.webp');
                }}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
          }
        />

        {/* SOCIAL SHARE & ACTION BAR */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {isTa ? 'இந்த வழிகாட்டியைப் பகிர்க' : isHi ? 'इस गाइड को साझा करें' : isEs ? 'Compartir esta guía' : 'Share this guide'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
                  window.open(
                    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
                    '_blank',
                    'noopener,noreferrer'
                  );
                }}
                aria-label="Share on Facebook"
                title="Share on Facebook"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-sky-600 hover:text-white transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => {
                  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
                  const tweetText = `${article.title} — ${article.subtitle}`;
                  window.open(
                    `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(currentUrl)}`,
                    '_blank',
                    'noopener,noreferrer'
                  );
                }}
                aria-label="Share on X"
                title="Share on X"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => {
                  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
                  const waText = `*${article.title}*\n${article.subtitle}\n${currentUrl}`;
                  window.open(
                    `https://wa.me/?text=${encodeURIComponent(waText)}`,
                    '_blank',
                    'noopener,noreferrer'
                  );
                }}
                aria-label="Share on WhatsApp"
                title="Share on WhatsApp"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
                  const subject = `${article.title} — Healthy Awareness`;
                  const body = `${article.title}\r\n\r\n${article.subtitle}\r\n\r\n${currentUrl}`;
                  window.open(
                    `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
                    '_blank',
                    'noopener,noreferrer'
                  );
                }}
                aria-label="Share via Gmail"
                title="Share via Gmail"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Copy Link"
                title="Copy guide link"
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600 hover:text-white" /> : <Copy className="w-4 h-4" />}
              </button>
              {copied && (
                <span className="text-[11px] font-bold text-emerald-600 animate-fade-in">
                  {isTa ? 'இணைப்பு நகலெடுக்கப்பட்டது!' : isHi ? 'लिंक कॉपी हो गया!' : isEs ? '¡Enlace copiado!' : 'Copied to clipboard!'}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsShareModalOpen(true)}
            className="status-card-glow inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border-2 border-emerald-400/80 dark:border-emerald-500/80 bg-emerald-50 dark:bg-emerald-950/80 text-xs font-extrabold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all cursor-pointer shrink-0"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isTa ? 'கார்டைப் பகிர்க' : isHi ? 'कार्ड साझा करें' : isEs ? 'Compartir Tarjeta' : 'Share Card Template'}</span>
          </button>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Article Body (8 Columns) */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-8">
            {/* Intro Lead Paragraph */}
            <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50">
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                {article.intro}
              </p>
            </div>

            {/* Guide Sections */}
            {article.sections.length > 0 && !isSuperfoodsGuide ? (
              <div className="space-y-10">
                {article.sections.map((sec, idx) => (
                  <article key={idx} className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800 first:border-t-0 first:pt-0">
                    <div className="flex items-start gap-3.5">
                      {sec.number && (
                        <div className="w-8 h-8 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                          {sec.number}
                        </div>
                      )}
                      <div className="space-y-1 min-w-0 flex-1">
                        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                          {sec.title}
                        </h2>
                        {sec.subtitle && (
                          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            {sec.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                      {sec.content}
                    </p>

                    {/* Section Image if present */}
                    {sec.image && (
                      <div className="relative aspect-16/9 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-xs">
                        <img
                          src={withBasePath(sec.image)}
                          alt={sec.title}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = withBasePath('/images/articles/eat-fruits.webp');
                          }}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}

                    {/* Bullet Points */}
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="space-y-2 pt-1 pl-1">
                        {sec.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Best Practice Callout */}
                    {sec.bestPractice && (
                      <div className="bg-emerald-50/80 dark:bg-emerald-950/60 p-3.5 rounded-2xl border border-emerald-100 dark:border-emerald-900/60 flex items-start gap-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                        <Utensils className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-extrabold text-emerald-800 dark:text-emerald-300 mr-1.5">
                            {isTa ? 'முக்கியப் பரிந்துரை:' : isHi ? 'मुख्य सुझाव:' : isEs ? 'Recomendación Clave:' : 'Best Practice:'}
                          </span>
                          <span>{sec.bestPractice}</span>
                        </div>
                      </div>
                    )}

                    {/* Highlight Box if present */}
                    {sec.highlightBox && (
                      <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 space-y-1">
                        <div className="text-xs font-extrabold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          <span>{sec.highlightBox.title}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                          {sec.highlightBox.text}
                        </p>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              /* Fallback for legacy superfoods */
              <div className="space-y-6 pt-2">
                {legacySuperfoods.map((item) => (
                  <div key={item.id} className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 first:border-t-0 first:pt-0">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 shadow-xs">
                        {item.number}
                      </div>
                      <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                        {item.name}
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start pt-1">
                      <div className="sm:col-span-5 relative aspect-16/10 rounded-2xl overflow-hidden bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 p-2 flex items-center justify-center shrink-0">
                        <img
                          src={withBasePath(item.image)}
                          alt={item.name}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = withBasePath('/images/articles/immunity-superfoods.webp');
                          }}
                          className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div className="sm:col-span-7 space-y-3">
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                          {item.description}
                        </p>

                        <div className="bg-emerald-50/80 dark:bg-emerald-950/60 p-3 rounded-2xl border border-emerald-100 dark:border-emerald-900/60 flex items-start gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                          <Utensils className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-extrabold text-emerald-800 dark:text-emerald-300 mr-1">How to eat:</span>
                            <span>{item.howToEat}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Interactive FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    {isTa ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : isHi ? 'सामान्य प्रश्न (FAQ)' : isEs ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
                  </h3>
                </div>

                <div className="space-y-3">
                  {article.faqs.map((faq, fIdx) => {
                    const isOpen = openFaqIndex === fIdx;
                    return (
                      <div
                        key={fIdx}
                        className="rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden transition-colors"
                      >
                        <button
                          onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                          className="w-full p-4 text-left flex items-center justify-between gap-3 bg-slate-50/60 dark:bg-slate-850 hover:bg-slate-100/60 transition-colors cursor-pointer"
                        >
                          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            {faq.question}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="p-4 pt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed bg-white dark:bg-slate-900">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar (4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Key Takeaways Card */}
            <div className="bg-emerald-50/70 dark:bg-emerald-950/40 rounded-3xl p-6 border border-emerald-100 dark:border-emerald-900/60 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-5 h-5 fill-emerald-600 text-white" />
                <h3 className="text-sm font-extrabold uppercase tracking-wider">
                  {isTa ? 'முக்கியக் குறிப்புகள்' : isHi ? 'मुख्य बातें' : isEs ? 'Puntos Clave' : 'Key Takeaways'}
                </h3>
              </div>
              <ul className="space-y-3">
                {article.keyTakeaways.map((takeaway, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0 mt-1.5" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Whole Foods Card */}
            {article.relatedFoods && article.relatedFoods.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                    {isTa ? 'சிறப்பு முழு உணவுகள்' : isHi ? 'प्रमुख संपूर्ण आहार' : isEs ? 'Alimentos Destacados' : 'Featured Whole Foods'}
                  </h3>
                  <Link
                    href={localizePath('/healthy-foods/fruits', locale)}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    {isTa ? 'அனைத்தும் காண்க' : isHi ? 'सभी देखें' : isEs ? 'Ver Todos' : 'View All'}
                  </Link>
                </div>

                <div className="space-y-3">
                  {article.relatedFoods.map((food, fIdx) => (
                    <Link
                      key={fIdx}
                      href={food.url}
                      className="group flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-800"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl overflow-hidden bg-slate-100/70 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/60 p-1 flex items-center justify-center shrink-0">
                          <img
                            src={withBasePath(food.image)}
                            alt={food.name}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = withBasePath('/fruits/images/apple.webp');
                            }}
                            className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div>
                          <div className="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                            {food.name}
                          </div>
                          <div className="text-[10px] font-bold text-slate-400">
                            {food.tag}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Articles Sidebar */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                {isTa ? 'பிரபலமான கட்டுரைகள்' : isHi ? 'लोकप्रिय लेख' : isEs ? 'Artículos Populares' : 'Popular Articles'}
              </h3>
              <div className="space-y-3">
                {sidebarPopularList.map((pop) => (
                  <Link
                    key={pop.id}
                    href={
                      isTa
                        ? `/ta/articles/${pop.id}/`
                        : isHi
                          ? `/hi/articles/${pop.id}/`
                          : isEs
                            ? `/es/articles/${pop.id}/`
                            : `/articles/${pop.id}`
                    }
                    className="group flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-black flex items-center justify-center shrink-0">
                      {pop.number}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 transition-colors line-clamp-2 leading-snug">
                        {pop.title}
                      </div>
                      <div className="text-[10px] text-slate-400 font-semibold pt-0.5">
                        {pop.readTime}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter Card */}
            {SHOW_NEWSLETTER && (
            <div className="bg-emerald-600 text-white rounded-3xl p-6 space-y-3 shadow-md">
              <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-sm font-extrabold">
                {isTa
                  ? 'வாராந்திர ஆரோக்கியக் குறிப்புகள்'
                  : isHi
                    ? 'साप्ताहिक स्वास्थ्य जानकारी'
                    : isEs
                      ? 'Consejos Semanales de Salud'
                      : 'Weekly Health Insights'}
              </h3>
              <p className="text-xs text-emerald-100 font-medium leading-relaxed">
                {isTa
                  ? 'ஒவ்வொரு வாரமும் ஆதார அடிப்படையிலான ஊட்டச்சத்து வழிகாட்டிகளைப் பெறுங்கள்.'
                  : isHi
                    ? 'हर सप्ताह प्रमाण-आधारित पोषण सुझाव सीधे प्राप्त करें।'
                    : isEs
                      ? 'Recibe consejos nutricionales verificados y basados en evidencia cada semana.'
                      : 'Join 45,000+ readers getting verified evidence-based nutrition tips every Tuesday morning.'}
              </p>
              {subscribed ? (
                <div className="p-3 rounded-xl bg-white/20 text-xs font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {isTa
                      ? 'இணைந்தீர்கள்! உங்கள் இன்பாக்ஸைப் பார்க்கவும்.'
                      : isHi
                        ? 'सदस्यता सफल! अपना इनबॉक्स जाँचें।'
                        : isEs
                          ? '¡Suscripción completada! Revisa tu correo.'
                          : 'Subscribed! Check your inbox.'}
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <input
                    type="email"
                    aria-label={
                      isTa
                        ? 'ஊட்டச்சத்து தகவல்களுக்கான மின்னஞ்சல்'
                        : isHi
                          ? 'पोषण अपडेट के लिए ईमेल पता'
                          : isEs
                            ? 'Correo electrónico para novedades nutricionales'
                            : 'Email address for nutrition updates'
                    }
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                      isTa
                        ? 'உங்கள் மின்னஞ்சலை உள்ளிடவும்...'
                        : isHi
                          ? 'अपना ईमेल दर्ज करें...'
                          : isEs
                            ? 'Ingresa tu correo...'
                            : 'Enter your email...'
                    }
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 placeholder-white/70 text-white text-xs border border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus:bg-white/20"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-white text-emerald-800 text-xs font-extrabold hover:bg-emerald-50 transition-colors shadow-xs cursor-pointer"
                  >
                    {isTa ? 'இலவசமாக இணையுங்கள்' : isHi ? 'मुफ़्त जुड़ें' : isEs ? 'Suscribirse Gratis' : 'Subscribe Free'}
                  </button>
                </form>
              )}
            </div>
            )}
          </div>
        </div>

        <ContributionBar type="article" locale={locale} />
      </main>

      <Footer locale={locale} />

      <ShareFoodModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title={article.title}
        description={article.subtitle || article.intro}
        imageSrc={article.heroImage}
        category={article.category}
        tags={modalHighlightTags}
        sharePath={articlePath}
        modalTitle={isTa ? 'வழிகாட்டியைப் பகிர்க' : isHi ? 'गाइड साझा करें' : isEs ? 'Compartir Guía' : 'Share Guide'}
        cardLabel={isTa ? 'ஆரோக்கிய வழிகாட்டி' : isHi ? 'स्वास्थ्य मार्गदर्शिका' : isEs ? 'GUÍA DE SALUD' : 'HEALTH GUIDE'}
      />
    </div>
  );
}
