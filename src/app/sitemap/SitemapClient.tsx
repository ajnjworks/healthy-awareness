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
  Home,
  ShieldCheck,
  Sprout,
  FileText,
  Lightbulb,
  Utensils,
  Scale,
  HelpCircle,
  Info,
  Cookie,
  GitFork,
  Search,
  Compass,
  Heart,
} from 'lucide-react';

interface SitemapClientProps {
  locale?: SupportedLocale;
}

export default function SitemapClient({ locale = 'en' }: SitemapClientProps) {
  const router = useRouter();
  const { darkMode, toggleDarkMode: handleToggleDarkMode } = useTheme();
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const [activeNav, setActiveNav] = useState('Sitemap');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNavClick = (navItem: string) => {
    setActiveNav(navItem);
    if (navItem === 'Foods') {
      router.push(localizePath('/healthy-foods', locale));
    } else {
      router.push(locale === 'en' ? '/' : `/${locale}`);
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

  const mainStructure = isTa
    ? [
        {
          title: 'உணவுகள் & வகைகள்',
          icon: <Sprout className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'அனைத்து வகைகளும்', path: localizePath('/healthy-foods', locale) },
            { label: 'பழங்கள்', path: localizePath('/healthy-foods/fruits', locale) },
            { label: 'காய்கறிகள்', path: localizePath('/healthy-foods/vegetables', locale) },
            { label: 'கீரைகள் & பச்சை இலைகள்', path: localizePath('/healthy-foods/greens', locale) },
            { label: 'பாரம்பரிய சிறுதானியங்கள்', path: localizePath('/healthy-foods/millets', locale) },
            { label: 'பருப்பு வகைகள்', path: localizePath('/healthy-foods/pulses', locale) },
            { label: 'பால் & பால் பொருட்கள்', path: localizePath('/healthy-foods/dairy', locale) },
            { label: 'சத்து விதைகள்', path: localizePath('/healthy-foods/seeds', locale) },
            { label: 'மசாலா & மூலிகைகள்', path: localizePath('/healthy-foods/spices', locale) },
            { label: 'தானியங்கள்', path: localizePath('/healthy-foods/grains-cereals', locale) },
            { label: 'சமையல் எண்ணெய்கள்', path: localizePath('/healthy-foods/cooking-oils', locale) },
            { label: 'ஆரோக்கிய பானங்கள்', path: localizePath('/healthy-foods/beverages', locale) },
            { label: 'இயற்கை இனிப்புகள்', path: localizePath('/healthy-foods/sweeteners', locale) },
            { label: 'மளிகைப் பொருட்கள்', path: localizePath('/healthy-foods/groceries', locale) },
            { label: 'உலர் பழங்கள் & கொட்டைகள்', path: localizePath('/healthy-foods/nuts-seeds', locale) },
            { label: 'மீன் & கடல் உணவுகள்', path: localizePath('/healthy-foods/fishes', locale) },
            { label: 'இறைச்சி வகைகள்', path: localizePath('/healthy-foods/meats', locale) },
            { label: 'முட்டை', path: localizePath('/healthy-foods/eggs', locale) },
            { label: 'பசலைக்கீரை விவரம்', path: localizePath('/healthy-foods/greens/spinach', locale) },
            { label: 'சால்மன் மீன் விவரம்', path: localizePath('/healthy-foods/fishes/salmon', locale) },
            { label: 'சிக்கன் மார்பு இறைச்சி விவரம்', path: localizePath('/healthy-foods/meats/chicken-breast', locale) },
            { label: 'ஆப்பிள் விவரம்', path: localizePath('/healthy-foods/fruits/apple', locale) },
            { label: 'பாதாம் விவரம்', path: localizePath('/healthy-foods/nuts-seeds/almonds', locale) },
            { label: 'உணவுகளை ஒப்பிடுக', path: localizePath('/compare-foods', locale) },
            { label: 'பருவகால உணவுகள்', path: localizePath('/seasonal-foods', locale) },
          ],
        },
        {
          title: 'கட்டுரைகள்',
          icon: <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'அனைத்து கட்டுரைகள்', path: localizePath('/articles', locale) },
            { label: 'பழங்களை சாப்பிடும் சரியான முறை', path: localizePath('/articles/how-to-eat-fruits', locale) },
            { label: 'ஊட்டச்சத்து தேடல்', path: localizePath('/search', locale) },
          ],
        },
        {
          title: 'ஆரோக்கிய குறிப்புகள்',
          icon: <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'அனைத்து தினசரி குறிப்புகள்', path: localizePath('/healthy-tips', locale) },
            { label: 'தினசரி ஆரோக்கிய அட்டைகள்', path: localizePath('/healthy-tips', locale) },
          ],
        },
        {
          title: 'சமையல் குறிப்புகள்',
          icon: <Utensils className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'அனைத்து சமையல் குறிப்புகள்', path: localizePath('/recipes', locale) },
            { label: 'பச்சை ஆன்டிஆக்ஸிடன்ட் ஸ்மூத்தி', path: localizePath('/recipes/green-detox-smoothie', locale) },
          ],
        },
        {
          title: 'ஒப்பீடு',
          icon: <Scale className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [{ label: 'உணவுகளை ஒப்பிடுக', path: localizePath('/compare-foods', locale) }],
        },
        {
          title: 'உதவி & தகவல்',
          icon: <HelpCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'அடிக்கடி கேட்கப்படும் கேள்விகள்', path: localizePath('/faqs', locale) },
            { label: 'எங்களைப் பற்றி', path: localizePath('/about-us', locale) },
            { label: 'தொடர்பு கொள்ள', path: localizePath('/contact-us', locale) },
          ],
        },
      ]
    : isHi
    ? [
        {
          title: 'खाद्य पदार्थ व श्रेणियाँ',
          icon: <Sprout className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'सभी श्रेणियाँ', path: localizePath('/healthy-foods', locale) },
            { label: 'फल', path: localizePath('/healthy-foods/fruits', locale) },
            { label: 'सब्ज़ियाँ', path: localizePath('/healthy-foods/vegetables', locale) },
            { label: 'पालक और हरी पत्तेदार सब्ज़ियाँ', path: localizePath('/healthy-foods/greens', locale) },
            { label: 'पारंपरिक मोटे अनाज (मिलेट्स)', path: localizePath('/healthy-foods/millets', locale) },
            { label: 'दालें और फलियां', path: localizePath('/healthy-foods/pulses', locale) },
            { label: 'दूध व डेयरी उत्पाद', path: localizePath('/healthy-foods/dairy', locale) },
            { label: 'पोषक बीज', path: localizePath('/healthy-foods/seeds', locale) },
            { label: 'मसाले और जड़ी-बूटियाँ', path: localizePath('/healthy-foods/spices', locale) },
            { label: 'अनाज और धान्य', path: localizePath('/healthy-foods/grains-cereals', locale) },
            { label: 'खाना पकाने के तेल', path: localizePath('/healthy-foods/cooking-oils', locale) },
            { label: 'स्वास्थ्यवर्धक पेय', path: localizePath('/healthy-foods/beverages', locale) },
            { label: 'प्राकृतिक मिठास', path: localizePath('/healthy-foods/sweeteners', locale) },
            { label: 'किराना व दैनिक सामग्री', path: localizePath('/healthy-foods/groceries', locale) },
            { label: 'मेवे और सूखे फल', path: localizePath('/healthy-foods/nuts-seeds', locale) },
            { label: 'मछली व समुद्री आहार', path: localizePath('/healthy-foods/fishes', locale) },
            { label: 'मांस व मुर्गी', path: localizePath('/healthy-foods/meats', locale) },
            { label: 'अंडे', path: localizePath('/healthy-foods/eggs', locale) },
            { label: 'पालक विवरण', path: localizePath('/healthy-foods/greens/spinach', locale) },
            { label: 'सैल्मन मछली विवरण', path: localizePath('/healthy-foods/fishes/salmon', locale) },
            { label: 'चिकन ब्रेस्ट विवरण', path: localizePath('/healthy-foods/meats/chicken-breast', locale) },
            { label: 'सेब विवरण', path: localizePath('/healthy-foods/fruits/apple', locale) },
            { label: 'बादाम विवरण', path: localizePath('/healthy-foods/nuts-seeds/almonds', locale) },
            { label: 'आहार तुलना करें', path: localizePath('/compare-foods', locale) },
            { label: 'मौसमी आहार', path: localizePath('/seasonal-foods', locale) },
          ],
        },
        {
          title: 'पोषण लेख',
          icon: <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'सभी लेख व मार्गदर्शिकाएँ', path: localizePath('/articles', locale) },
            { label: 'फल खाने का सही तरीका', path: localizePath('/articles/how-to-eat-fruits', locale) },
            { label: 'पोषण खोज इंजन', path: localizePath('/search', locale) },
          ],
        },
        {
          title: 'स्वास्थ्य सुझाव',
          icon: <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'सभी दैनिक सुझाव', path: localizePath('/healthy-tips', locale) },
            { label: 'दैनिक स्वास्थ्य कार्ड', path: localizePath('/healthy-tips', locale) },
          ],
        },
        {
          title: 'पौष्टिक व्यंजन',
          icon: <Utensils className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'सभी पौष्टिक व्यंजन (828)', path: localizePath('/recipes', locale) },
            { label: 'ताज़ा ग्रीन एंटीऑक्सीडेंट स्मूदी', path: localizePath('/recipes/green-detox-smoothie', locale) },
          ],
        },
        {
          title: 'आहार तुलना',
          icon: <Scale className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [{ label: 'दो खाद्य पदार्थों की तुलना', path: localizePath('/compare-foods', locale) }],
        },
        {
          title: 'सहायता व जानकारी',
          icon: <HelpCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'सामान्य प्रश्न (FAQs)', path: localizePath('/faqs', locale) },
            { label: 'हमारे बारे में', path: localizePath('/about-us', locale) },
            { label: 'संपर्क करें', path: localizePath('/contact-us', locale) },
          ],
        },
      ]
    : isEs
    ? [
        {
          title: 'Alimentos y Categorías',
          icon: <Sprout className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'Todas las Categorías', path: localizePath('/healthy-foods', locale) },
            { label: 'Frutas', path: localizePath('/healthy-foods/fruits', locale) },
            { label: 'Verduras', path: localizePath('/healthy-foods/vegetables', locale) },
            { label: 'Espinacas y Hojas Verdes', path: localizePath('/healthy-foods/greens', locale) },
            { label: 'Mijos Ancestrales', path: localizePath('/healthy-foods/millets', locale) },
            { label: 'Legumbres y Lentejas', path: localizePath('/healthy-foods/pulses', locale) },
            { label: 'Leche y Lácteos', path: localizePath('/healthy-foods/dairy', locale) },
            { label: 'Semillas Nutritivas', path: localizePath('/healthy-foods/seeds', locale) },
            { label: 'Especias y Hierbas', path: localizePath('/healthy-foods/spices', locale) },
            { label: 'Granos y Cereales', path: localizePath('/healthy-foods/grains-cereals', locale) },
            { label: 'Aceites de Cocina', path: localizePath('/healthy-foods/cooking-oils', locale) },
            { label: 'Bebidas Saludables', path: localizePath('/healthy-foods/beverages', locale) },
            { label: 'Endulzantes Naturales', path: localizePath('/healthy-foods/sweeteners', locale) },
            { label: 'Despensa y Abarrotes', path: localizePath('/healthy-foods/groceries', locale) },
            { label: 'Frutos Secos y Semillas', path: localizePath('/healthy-foods/nuts-seeds', locale) },
            { label: 'Pescados y Mariscos', path: localizePath('/healthy-foods/fishes', locale) },
            { label: 'Carnes y Aves', path: localizePath('/healthy-foods/meats', locale) },
            { label: 'Huevos', path: localizePath('/healthy-foods/eggs', locale) },
            { label: 'Ficha de Espinaca', path: localizePath('/healthy-foods/greens/spinach', locale) },
            { label: 'Ficha de Salmón', path: localizePath('/healthy-foods/fishes/salmon', locale) },
            { label: 'Ficha de Pechuga de Pollo', path: localizePath('/healthy-foods/meats/chicken-breast', locale) },
            { label: 'Ficha de Manzana', path: localizePath('/healthy-foods/fruits/apple', locale) },
            { label: 'Ficha de Almendras', path: localizePath('/healthy-foods/nuts-seeds/almonds', locale) },
            { label: 'Comparar Alimentos', path: localizePath('/compare-foods', locale) },
            { label: 'Alimentos de Temporada', path: localizePath('/seasonal-foods', locale) },
          ],
        },
        {
          title: 'Artículos',
          icon: <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'Todos los Artículos', path: localizePath('/articles', locale) },
            { label: 'Cómo Comer Frutas', path: localizePath('/articles/how-to-eat-fruits', locale) },
            { label: 'Buscador Nutricional', path: localizePath('/search', locale) },
          ],
        },
        {
          title: 'Consejos Saludables',
          icon: <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'Todos los Consejos', path: localizePath('/healthy-tips', locale) },
            { label: 'Tarjetas de Estado Diarias', path: localizePath('/healthy-tips', locale) },
          ],
        },
        {
          title: 'Recetas Saludables',
          icon: <Utensils className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'Todas las Recetas (826)', path: localizePath('/recipes', locale) },
            { label: 'Batido Verde Antioxidante', path: localizePath('/recipes/green-detox-smoothie', locale) },
          ],
        },
        {
          title: 'Comparar',
          icon: <Scale className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [{ label: 'Comparar Alimentos', path: localizePath('/compare-foods', locale) }],
        },
        {
          title: 'Soporte',
          icon: <HelpCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'Preguntas Frecuentes', path: localizePath('/faqs', locale) },
            { label: 'Sobre Nosotros', path: localizePath('/about-us', locale) },
            { label: 'Contáctanos', path: localizePath('/contact-us', locale) },
          ],
        },
      ]
    : [
        {
          title: 'Foods & Categories',
          icon: <Sprout className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'All Categories', path: '/healthy-foods' },
            { label: 'Fruits', path: '/healthy-foods/fruits' },
            { label: 'Vegetables', path: '/healthy-foods/vegetables' },
            { label: 'Spinach & Greens', path: '/healthy-foods/greens' },
            { label: 'Ancient Millets', path: '/healthy-foods/millets' },
            { label: 'Pulses, Dals & Legumes', path: '/healthy-foods/pulses' },
            { label: 'Milk & Dairy', path: '/healthy-foods/dairy' },
            { label: 'Nutrient Seeds', path: '/healthy-foods/seeds' },
            { label: 'Spices & Herbs', path: '/healthy-foods/spices' },
            { label: 'Grains & Cereals', path: '/healthy-foods/grains-cereals' },
            { label: 'Cooking Oils & Fats', path: '/healthy-foods/cooking-oils' },
            { label: 'Beverages & Drinks', path: '/healthy-foods/beverages' },
            { label: 'Sweeteners & Sugars', path: '/healthy-foods/sweeteners' },
            { label: 'Groceries & Pantry', path: '/healthy-foods/groceries' },
            { label: 'Dry Fruits, Nuts & Seeds', path: '/healthy-foods/nuts-seeds' },
            { label: 'Fishes & Seafood', path: '/healthy-foods/fishes' },
            { label: 'Meats & Poultry', path: '/healthy-foods/meats' },
            { label: 'Eggs', path: '/healthy-foods/eggs' },
            { label: 'Spinach Details', path: '/healthy-foods/vegetables/spinach' },
            { label: 'Salmon Details', path: '/healthy-foods/fishes/salmon' },
            { label: 'Chicken Breast Details', path: '/healthy-foods/meats/chicken-breast' },
            { label: 'Apple Details', path: '/healthy-foods/fruits/apple' },
            { label: 'Almonds Details', path: '/healthy-foods/nuts-seeds/almonds' },
            { label: 'Compare Foods', path: '/compare-foods' },
            { label: 'Seasonal Foods', path: '/seasonal-foods' },
          ],
        },
        {
          title: 'Articles',
          icon: <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'Articles', path: '/articles' },
            { label: 'Article Details', path: '/articles/how-to-eat-fruits' },
            { label: 'Search Results', path: '/search' },
          ],
        },
        {
          title: 'Healthy Tips',
          icon: <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'All Tips', path: '/healthy-tips' },
            { label: 'Tip Details', path: '/healthy-tips' },
          ],
        },
        {
          title: 'Recipes',
          icon: <Utensils className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'All Recipes', path: '/recipes' },
            { label: 'Recipe Details', path: '/recipes' },
          ],
        },
        {
          title: 'Compare',
          icon: <Scale className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [{ label: 'Compare Foods', path: '/compare-foods' }],
        },
        {
          title: 'Support',
          icon: <HelpCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          items: [
            { label: 'FAQs', path: '/faqs' },
            { label: 'About Us', path: '/about-us' },
            { label: 'Contact Us', path: '/contact-us' },
          ],
        },
      ];

  const legalStructure = isTa
    ? [
        {
          title: 'தனியுரிமைக் கொள்கை',
          icon: <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'உங்கள் தரவு மற்றும் தனியுரிமையை நாங்கள் எவ்வாறு பாதுகாக்கிறோம் என்பதை அறிக.',
          path: localizePath('/privacy-policy', locale),
        },
        {
          title: 'விதிமுறைகள் மற்றும் நிபந்தனைகள்',
          icon: <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'எங்கள் இணையதளத்தைப் பயன்படுத்துவதற்கான விதிமுறைகள் மற்றும் நிபந்தனைகளைப் படியுங்கள்.',
          path: localizePath('/terms-and-conditions', locale),
        },
        {
          title: 'பொறுப்புத் துறப்பு',
          icon: <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'எங்கள் கல்வி உள்ளடக்கத்தைப் பயன்படுத்துவது தொடர்பான முக்கியத் தகவல்.',
          path: localizePath('/disclaimer', locale),
        },
        {
          title: 'குக்கீ கொள்கை',
          icon: <Cookie className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'குக்கீகள் மற்றும் அவற்றின் பயன்பாடு குறித்த முழுமையான விவரங்கள்.',
          path: `${localizePath('/privacy-policy', locale)}#cookies`,
        },
        {
          title: 'தள வரைபடம்',
          icon: <GitFork className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'நீங்கள் இப்போது இங்கே இருக்கிறீர்கள்!',
          isCurrent: true,
          path: localizePath('/sitemap', locale),
        },
      ]
    : isHi
    ? [
        {
          title: 'गोपनीयता नीति',
          icon: <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'जानें कि हम आपके डेटा और गोपनीयता की सुरक्षा कैसे करते हैं।',
          path: localizePath('/privacy-policy', locale),
        },
        {
          title: 'नियम एवं शर्तें',
          icon: <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'हमारी वेबसाइट के उपयोग से संबंधित नियम और शर्तें पढ़ें।',
          path: localizePath('/terms-and-conditions', locale),
        },
        {
          title: 'अस्वीकरण',
          icon: <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'हमारी शैक्षिक सामग्री के उपयोग संबंधी आवश्यक जानकारी।',
          path: localizePath('/disclaimer', locale),
        },
        {
          title: 'कुकी नीति',
          icon: <Cookie className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'कुकीज़ और उनके उपयोग का विस्तृत विवरण।',
          path: `${localizePath('/privacy-policy', locale)}#cookies`,
        },
        {
          title: 'साइटमैप',
          icon: <GitFork className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'आप अभी यहाँ हैं!',
          isCurrent: true,
          path: localizePath('/sitemap', locale),
        },
      ]
    : isEs
    ? [
        {
          title: 'Política de Privacidad',
          icon: <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'Conoce cómo protegemos tus datos y preferencias.',
          path: localizePath('/privacy-policy', locale),
        },
        {
          title: 'Términos y Condiciones',
          icon: <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'Consulta las condiciones de uso de nuestro sitio.',
          path: localizePath('/terms-and-conditions', locale),
        },
        {
          title: 'Aviso Legal',
          icon: <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'Información importante sobre el alcance educativo del contenido.',
          path: localizePath('/disclaimer', locale),
        },
        {
          title: 'Política de Cookies',
          icon: <Cookie className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'Detalles sobre las cookies y su funcionamiento.',
          path: `${localizePath('/privacy-policy', locale)}#cookies`,
        },
        {
          title: 'Mapa del Sitio',
          icon: <GitFork className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: '¡Estás aquí!',
          isCurrent: true,
          path: localizePath('/sitemap', locale),
        },
      ]
    : [
        {
          title: 'Privacy Policy',
          icon: <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'Learn how we protect your data and privacy.',
          path: '/privacy-policy',
        },
        {
          title: 'Terms & Conditions',
          icon: <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'Read the terms and conditions of using our website.',
          path: '/terms-and-conditions',
        },
        {
          title: 'Disclaimer',
          icon: <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'Important information about the use of our content.',
          path: '/disclaimer',
        },
        {
          title: 'Cookie Policy',
          icon: <Cookie className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'Details about cookies and how we use them.',
          path: '/privacy-policy#cookies',
        },
        {
          title: 'Sitemap',
          icon: <GitFork className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          description: 'You are here!',
          isCurrent: true,
          path: '/sitemap',
        },
      ];

  const pageTitle = isTa ? 'தள வரைபடம்' : isHi ? 'साइटमैप व निर्देशिका' : isEs ? 'Mapa del Sitio' : 'Sitemap';
  const pageSubtitle = isTa
    ? 'Healthy Awareness தளத்தின் அனைத்துப் பக்கங்கள், வகைகள் மற்றும் ஊட்டச்சத்து வழிகாட்டிகளை ஒரே இடத்தில் கண்டறியுங்கள்.'
    : isHi
    ? 'Healthy Awareness के सभी पृष्ठों, श्रेणियों और पोषण मार्गदर्शिकाओं को एक स्थान पर देखें।'
    : isEs
    ? 'Explora todas las secciones y guías de Healthy Awareness. Encuentra fácilmente alimentos, recetas y herramientas para una vida más saludable.'
    : 'Explore all the pages of Healthy Awareness. Find the information you need to live a healthier, happier life.';

  return (
    <div lang={locale} className="min-h-screen bg-[#eef2f6] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: `${pageTitle} - Healthy Awareness`,
            url: buildAbsoluteSiteUrl(localizePath('/sitemap', locale)),
            description: pageSubtitle,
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
        <Breadcrumb
          homeLabel={isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}
          homeHref={locale === 'en' ? '/' : `/${locale}/`}
          items={[{ label: pageTitle }]}
        />

        <HeroBanner
          leftSpanCols="lg:col-span-6"
          rightSpanCols="lg:col-span-6"
          title={pageTitle}
          subtitle={pageSubtitle}
          heroImage="/images/banners/sitemap.webp"
          heroAlt={
            isTa
              ? 'பச்சை இலை சின்னத்துடன் கூடிய தாவரவியல் தள வரைபடம்'
              : isHi
              ? 'हरे पत्ते वाले लोकेशन आइकन के साथ फोल्डेड बॉटैनिकल साइटमैप'
              : isEs
              ? 'Mapa botánico desplegable con icono verde en forma de hoja'
              : 'Folded botanical site map with green heart-leaf location pin banner'
          }
        />

        <section className="space-y-0">
          <div className="flex flex-col items-center">
            <Link
              href={locale === 'en' ? '/' : `/${locale}/`}
              className="px-6 py-2.5 rounded-full bg-[#1c6628] hover:bg-[#15501f] text-white font-extrabold text-xs sm:text-sm shadow-md transition-transform hover:scale-105 inline-flex items-center gap-2 cursor-pointer z-10"
            >
              <Home className="w-4 h-4" />
              <span>{isTa ? 'முகப்பு' : isHi ? 'होम' : isEs ? 'Inicio' : 'Home'}</span>
            </Link>
          </div>

          <div className="hidden lg:block w-full h-12 relative my-1">
            <svg viewBox="0 0 1200 48" className="w-full h-full preserve-3d" preserveAspectRatio="none">
              <line x1="600" y1="0" x2="600" y2="24" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="100" y1="24" x2="1100" y2="24" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="100" y1="24" x2="100" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="100" cy="44" r="3.5" fill="#16a34a" />
              <line x1="300" y1="24" x2="300" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="300" cy="44" r="3.5" fill="#16a34a" />
              <line x1="500" y1="24" x2="500" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="500" cy="44" r="3.5" fill="#16a34a" />
              <line x1="700" y1="24" x2="700" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="700" cy="44" r="3.5" fill="#16a34a" />
              <line x1="900" y1="24" x2="900" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="900" cy="44" r="3.5" fill="#16a34a" />
              <line x1="1100" y1="24" x2="1100" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="1100" cy="44" r="3.5" fill="#16a34a" />
            </svg>
          </div>

          <div className="block lg:hidden flex justify-center py-2">
            <div className="w-0.5 h-6 bg-emerald-500" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative pt-1">
            {mainStructure.map((col, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/70 dark:border-slate-800 shadow-2xs space-y-4 flex flex-col items-center text-center relative hover:border-emerald-400 transition-colors"
              >
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center shrink-0">
                    {col.icon}
                  </div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">
                    {col.title}
                  </h3>
                </div>

                <ul className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300 w-full text-left pl-2">
                  {col.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-center gap-1.5 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <Link href={item.path} className="truncate">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-0">
          <div className="flex flex-col items-center">
            <div className="px-6 py-2.5 rounded-full bg-[#1c6628] text-white font-extrabold text-xs sm:text-sm shadow-md inline-flex items-center gap-2 z-10">
              <ShieldCheck className="w-4 h-4" />
              <span>{isTa ? 'சட்டம் & கொள்கைகள்' : isHi ? 'कानूनी व नीतियाँ' : isEs ? 'Legal y Políticas' : 'Legal & Policies'}</span>
            </div>
          </div>

          <div className="hidden lg:block w-full h-12 relative my-1">
            <svg viewBox="0 0 1000 48" className="w-full h-full preserve-3d" preserveAspectRatio="none">
              <line x1="500" y1="0" x2="500" y2="24" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="100" y1="24" x2="900" y2="24" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="100" y1="24" x2="100" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="100" cy="44" r="3.5" fill="#16a34a" />
              <line x1="300" y1="24" x2="300" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="300" cy="44" r="3.5" fill="#16a34a" />
              <line x1="500" y1="24" x2="500" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="500" cy="44" r="3.5" fill="#16a34a" />
              <line x1="700" y1="24" x2="700" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="700" cy="44" r="3.5" fill="#16a34a" />
              <line x1="900" y1="24" x2="900" y2="48" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="900" cy="44" r="3.5" fill="#16a34a" />
            </svg>
          </div>

          <div className="block lg:hidden flex justify-center py-2">
            <div className="w-0.5 h-6 bg-emerald-500" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 relative pt-1">
            {legalStructure.map((card, idx) => (
              <div
                key={idx}
                className={`bg-white dark:bg-slate-900 rounded-2xl p-5 border relative ${
                  card.isCurrent
                    ? 'border-emerald-500 dark:border-emerald-500 shadow-xs'
                    : 'border-slate-200/70 dark:border-slate-800 shadow-2xs hover:border-emerald-400'
                } space-y-3 flex flex-col justify-between hover:shadow-md transition-all duration-200`}
              >
                <div className="space-y-2.5">
                  <div className="w-9 h-9 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center shrink-0">
                    {card.icon}
                  </div>
                  <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white tracking-tight">
                    {card.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-2">
                  {card.isCurrent ? (
                    <span className="text-[11px] font-black text-emerald-700 dark:text-emerald-400">
                      {isTa ? 'நீங்கள் இப்போது இங்கே இருக்கிறீர்கள்!' : isHi ? 'आप अभी यहाँ हैं!' : isEs ? '¡Estás aquí!' : 'You are here!'}
                    </span>
                  ) : (
                    <Link
                      href={card.path}
                      className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      {isTa ? 'விவரங்களைக் காண்க →' : isHi ? 'विवरण देखें →' : isEs ? 'Ver detalles →' : 'View details →'}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/70 dark:border-slate-800 shadow-xs relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 flex justify-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#e6f2e6] dark:bg-slate-800 flex items-center justify-center p-3">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path d="M30 60 L35 90 H65 L70 60 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                  <ellipse cx="50" cy="60" rx="20" ry="5" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                  <path d="M50 60 C40 40, 20 40, 25 25 C40 30, 48 45, 50 60 Z" fill="#15803d" />
                  <path d="M50 60 C60 40, 80 40, 75 25 C60 30, 52 45, 50 60 Z" fill="#22c55e" />
                  <path d="M50 60 C50 35, 45 20, 50 10 C55 20, 50 35, 50 60 Z" fill="#4ade80" />
                </svg>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-2 text-center lg:text-left">
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                {isTa ? 'இந்தத் தள வரைபடத்தை எவ்வாறு பயன்படுத்துவது' : isHi ? 'इस साइटमैप का उपयोग कैसे करें' : isEs ? 'Cómo Usar Este Mapa del Sitio' : 'How to Use This Sitemap'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {isTa
                  ? 'நேரடியாக எந்தப் பகுதிக்கும் செல்ல மேலே உள்ள இணைப்புகளில் ஒன்றைக் கிளிக் செய்யுங்கள். உங்களுக்குத் தேவையான தகவல்களை எளிதில் கண்டறிய இந்தத் தள வரைபடம் தொடர்ந்து புதுப்பிக்கப்படுகிறது.'
                  : isHi
                  ? 'सीधे किसी भी अनुभाग पर जाने के लिए ऊपर दिए गए लिंक पर क्लिक करें। सामग्री आसानी से खोजने के लिए यह साइटमैप नियमित रूप से अपडेट किया जाता है।'
                  : isEs
                  ? 'Haz clic en cualquier enlace superior para navegar directamente a esa sección. Actualizamos este directorio con frecuencia para facilitar tu recorrido.'
                  : 'Click on any page link above to navigate directly to that page. This sitemap is updated regularly to help you find content easily.'}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#f0f3eb] dark:bg-slate-800/80 rounded-2xl p-3.5 text-center space-y-1.5 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                  <Search className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-black text-slate-900 dark:text-white">
                  {isTa ? 'விரைவான அணுகல்' : isHi ? 'त्वरित पहुँच' : isEs ? 'Acceso Rápido' : 'Quick Access'}
                </h4>
                <p className="text-[10px] text-slate-600 dark:text-slate-400 font-medium leading-snug">
                  {isTa ? 'ஒரே கிளிக்கில் எந்தப் பகுதிக்கும் உடனே செல்லுங்கள்.' : isHi ? 'केवल एक क्लिक में किसी भी अनुभाग पर पहुँचें।' : isEs ? 'Llega a cualquier sección en un solo clic.' : 'Find and navigate to any section in just one click.'}
                </p>
              </div>

              <div className="bg-[#f0f3eb] dark:bg-slate-800/80 rounded-2xl p-3.5 text-center space-y-1.5 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                  <Compass className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-black text-slate-900 dark:text-white">
                  {isTa ? 'எளிதான வழிசெலுத்தல்' : isHi ? 'सुगम नेविगेशन' : isEs ? 'Navegación Clara' : 'Better Navigation'}
                </h4>
                <p className="text-[10px] text-slate-600 dark:text-slate-400 font-medium leading-snug">
                  {isTa ? 'தலைப்புகளை ஆராய்ந்து தேவையான தகவல்களை விரைவாகக் கண்டறியுங்கள்.' : isHi ? 'विषय देखें और अपनी ज़रूरत की जानकारी तेज़ी से पाएँ।' : isEs ? 'Explora categorías y encuentra lo que buscas más rápido.' : 'Explore topics and find what you need faster.'}
                </p>
              </div>

              <div className="bg-[#f0f3eb] dark:bg-slate-800/80 rounded-2xl p-3.5 text-center space-y-1.5 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                  <Heart className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-black text-slate-900 dark:text-white">
                  {isTa ? 'உங்கள் நலமே முதன்மை' : isHi ? 'आपका स्वास्थ्य सर्वोपरि' : isEs ? 'Tu Salud Importa' : 'Your Health Matters'}
                </h4>
                <p className="text-[10px] text-slate-600 dark:text-slate-400 font-medium leading-snug">
                  {isTa ? 'ஆரோக்கியமான அன்றாடப் பழக்கங்களுக்கு நாங்கள் வழிகாட்டுகிறோம்.' : isHi ? 'हम आपको स्वस्थ दैनिक आदतों की ओर मार्गदर्शन करने के लिए हैं।' : isEs ? 'Te acompañamos hacia hábitos diarios más saludables.' : "We're here to guide you towards a healthier life."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {SHOW_NEWSLETTER && (
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/70 dark:border-slate-800 shadow-xs relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-emerald-50 dark:bg-slate-800 border border-emerald-100 dark:border-slate-700 flex items-center justify-center p-4 shadow-2xs">
                <svg viewBox="0 0 100 80" className="w-full h-full">
                  <rect x="5" y="15" width="90" height="55" rx="8" fill="#86efac" />
                  <path d="M5 20 L50 48 L95 20" fill="none" stroke="#15803d" strokeWidth="4" strokeLinejoin="round" />
                  <circle cx="80" cy="20" r="10" fill="#f59e0b" />
                  <path d="M80 14 V26 M74 20 H86" stroke="#ffffff" strokeWidth="2" />
                </svg>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-1.5 text-center lg:text-left">
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                {isTa ? 'புதுப்பிப்புகளைப் பெறுங்கள், நலமுடன் வாழுங்கள்' : isHi ? 'अपडेट रहें, स्वस्थ रहें' : isEs ? 'Mantente al Día, Vive Mejor' : 'Stay Updated, Stay Healthy'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {isTa
                  ? 'தினசரி ஆரோக்கிய குறிப்புகள், ஊட்டச்சத்து கட்டுரைகள் மற்றும் சத்தான சமையல் குறிப்புகளை உங்கள் மின்னஞ்சலில் பெற சந்தா சேருங்கள்.'
                  : isHi
                  ? 'दैनिक स्वास्थ्य सुझाव, पोषण लेख और पौष्टिक व्यंजन अपने इनबॉक्स में पाने के लिए सदस्यता लें।'
                  : isEs
                  ? 'Suscríbete para recibir consejos diarios, artículos y recetas nutritivas.'
                  : 'Subscribe to our newsletter and get the latest health tips, articles and recipes delivered to your inbox.'}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-2">
              {subscribed ? (
                <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-xs font-bold text-center">
                  {isTa ? 'சந்தா வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!' : isHi ? 'सदस्यता सफल रही!' : isEs ? '¡Suscripción confirmada!' : 'Subscribed successfully!'}
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                  <input
                    type="email"
                    aria-label={isTa ? 'புதுப்பிப்புகளுக்கான மின்னஞ்சல் முகவரி' : isHi ? 'अपडेट के लिए ईमेल पता' : isEs ? 'Correo electrónico' : 'Email address for updates'}
                    required
                    placeholder={isTa ? 'உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடவும்' : isHi ? 'अपना ईमेल पता लिखें' : isEs ? 'Ingresa tu correo' : 'Enter your email address'}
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
                {isTa ? 'ஸ்பேம் இல்லை. எப்போது வேண்டுமானாலும் நிறுத்தலாம்.' : isHi ? 'कोई स्पैम नहीं। कभी भी सदस्यता रद्द करें।' : isEs ? 'Sin spam. Cancela cuando quieras.' : 'No spam. Unsubscribe anytime.'}
              </p>
            </div>
          </div>
        </section>
        )}
      </main>

      <Footer locale={locale} />
    </div>
  );
}
