'use client';

import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Download, Lightbulb, Sparkles } from 'lucide-react';
import { getCategorySlug } from '../../utils/foodUrl';
import type { SupportedLocale } from '../../i18n/config';
import { ShareFoodModal } from '../modals/ShareFoodModal';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
const withBasePath = (src: string) =>
  BASE_PATH && src && src.startsWith('/') && !src.startsWith(`${BASE_PATH}/`)
    ? `${BASE_PATH}${src}`
    : src;

interface HowToEatSectionProps {
  howToEat?: {
    bullets?: string[];
    tips?: string[];
    recommendedDose?: string;
    title?: string;
    image?: string;
  };
  didYouKnow?: {
    fact?: string;
    image?: string;
  };
  category?: string;
  foodName?: string;
  foodImage?: string;
  isWarning?: boolean;
  locale?: SupportedLocale;
}

const CATEGORY_BANNER_IMAGES: Record<string, string> = {
  greens: '/images/banners/greens.webp',
  groceries: '/images/banners/groceries.webp',
  vegetables: '/images/banners/vegetables.webp',
  fruits: '/images/banners/fruits.webp',
  'grains-cereals': '/images/banners/grains-cereals.webp',
  'cooking-oils': '/images/banners/cooking-oils.webp',
  'nuts-seeds': '/images/banners/nuts-seeds.webp',
  seeds: '/images/banners/seeds.webp',
  spices: '/images/banners/spices.webp',
  fishes: '/images/banners/fishes.webp',
  meats: '/images/banners/meats.webp',
  dairy: '/images/banners/dairy.webp',
  eggs: '/images/banners/eggs.webp',
  pulses: '/images/banners/pulses.webp',
  millets: '/images/banners/millets.webp',
  beverages: '/images/banners/beverages.webp',
  sweeteners: '/images/banners/sweeteners.webp',
};

const DEFAULT_BULLET_TEMPLATES: Record<SupportedLocale, Record<string, (item: string) => string[]>> = {
  en: {
    greens: (item) => [
      `Wash ${item} thoroughly under cold running water to remove any fine soil residue.`,
      'Steam, sauté lightly, or simmer with dal to retain essential folate and bioavailable iron.',
      'Pair with a splash of fresh lemon juice or vitamin C to dramatically boost non-heme iron absorption.',
      'Store wrapped loosely in a breathable cloth bag in the refrigerator crisper to keep crisp.',
    ],
    'cooking-oils': (item) => [
      `Use measured portions of ${item} for sautéing, dressing, and culinary preparations.`,
      'Avoid overheating past the smoke point to preserve beneficial fatty acids.',
      'Drizzle raw over salads and warm vegetables to boost fat-soluble vitamin uptake.',
      'Store tightly capped in a cool, dark pantry away from heat and light.',
    ],
    grains: (item) => [
      `Cook ${item} thoroughly by boiling, steaming, or traditional recipes.`,
      'Pair with fresh vegetables, lentils, or lean proteins for balanced blood sugar.',
      'Incorporate into wholesome grain bowls, curries, or daily family meals.',
      'Store in a clean, airtight container in a cool, dry pantry.',
    ],
    vegetables: (item) => [
      `Wash ${item} thoroughly under cold running water before culinary preparation.`,
      'Steam, sauté lightly, or stir-fry to retain heat-sensitive vitamins and minerals.',
      'Pair with a splash of healthy oil to maximize carotenoid and antioxidant absorption.',
      'Add generously to daily curries, soups, salads, and vegetable medleys.',
    ],
    fishes: (item) => [
      `Prepare ${item} by steaming, grilling, baking, or light pan-searing.`,
      'Avoid deep frying to preserve delicate marine omega-3 fatty acids (EPA & DHA).',
      'Pair with fresh leafy greens and citrus to aid mineral absorption.',
      'Keep strictly refrigerated until cooking and consume while fresh.',
    ],
    meats: (item) => [
      `Cook ${item} thoroughly to recommended internal temperatures.`,
      'Bake, braise, or grill with aromatic herbs and antioxidant-rich marinades.',
      'Pair with fiber-rich greens and whole grains to support balanced digestion.',
      'Store chilled below 4°C (40°F) and use within safe freshness windows.',
    ],
    spices: (item) => [
      `Add ${item} in measured culinary pinches to curries, teas, and dressings.`,
      'Pair with healthy fats or warm water to activate essential phytonutrients.',
      'Incorporate into daily cooking to boost flavor and antioxidant intake.',
      'Store in airtight spice jars protected from moisture and sunlight.',
    ],
    dairy: (item) => [
      `Enjoy ${item} as part of balanced breakfast bowls, smoothies, or wholesome meals.`,
      'Prepare with gentle heat to preserve sensitive proteins and enzymes.',
      'Pair with whole grains and fruits for balanced macronutrient delivery.',
      'Store refrigerated below 4°C (40°F) to ensure maximum freshness.',
    ],
    nuts: (item) => [
      `Enjoy a handful of ${item} raw, lightly roasted, or soaked overnight.`,
      'Sprinkle over morning oatmeal, yogurt, salads, or smoothies.',
      'Chew thoroughly to optimize digestion and absorption of healthy lipids.',
      'Store sealed in a cool, dry spot or refrigerator to preserve freshness.',
    ],
    default: (item) => [
      `Incorporate ${item} as part of a mindful, balanced daily diet.`,
      'Enjoy whole or gently prepared to preserve vital micronutrients.',
      'Combine with colorful vegetables and whole foods for optimal synergy.',
      'Stay well-hydrated and practice mindful eating throughout the day.',
    ],
  },
  ta: {
    greens: (item) => [
      `${item}-ஐ குளிர்ந்த நீரில் நன்கு அலசி மண் மற்றும் தூசிகளை நீக்கவும்.`,
      'ஃபோலேட் மற்றும் இரும்புச்சத்து குறையாமல் இருக்க ஆவியில் வேகவைக்கவும் அல்லது லேசாக வதக்கவும்.',
      'இரும்புச்சத்து சிறப்பாக உறிஞ்சப்பட எலுமிச்சை சாறு அல்லது வைட்டமின் C உள்ள உணவுகளுடன் சேர்க்கவும்.',
      'காற்றோட்டமான துணிப் பையில் சுற்றி குளிர்சாதனப் பெட்டியில் புதியதாகப் பாதுகாக்கவும்.',
    ],
    'cooking-oils': (item) => [
      `வதக்குதல் மற்றும் சமையலுக்கு ${item}-ஐ அளவான முறையில் பயன்படுத்தவும்.`,
      'ஆரோக்கியமான கொழுப்பு அமிலங்கள் வீணாகாமல் இருக்க அதிகப் புகை வரும் வரை சூடாக்க வேண்டாம்.',
      'சாலடுகள் அல்லது வெந்த காய்கறிகளின் மேல் சிறிதளவு சேர்த்துச் சத்து உறிஞ்சுதலை உயர்த்தவும்.',
      'சூரிய ஒளி மற்றும் வெப்பம் படாத குளிர்ந்த இடத்தில் இறுக்கமாக மூடி வைக்கவும்.',
    ],
    grains: (item) => [
      `${item}-ஐ நன்கு ஊறவைத்து, ஆவியில் அல்லது பாரம்பரிய முறையில் வேகவைத்துச் சமைக்கவும்.`,
      'சமச்சீரான சர்க்கரை அளவிற்குக் காய்கறிகள், பருப்பு அல்லது புரத உணவுகளுடன் சேர்த்து உண்ணவும்.',
      'தினசரி உணவுகளில் கஞ்சி, கிச்சடி அல்லது கூட்டு உணவுகளாகச் சேர்த்துக் கொள்ளலாம்.',
      'ஈரப்பதம் இல்லாத காற்றுப் புகாத டப்பாவில் சேமித்து வைக்கவும்.',
    ],
    vegetables: (item) => [
      `சமைப்பதற்கு முன் ${item}-ஐ சுத்தமான நீரில் நன்கு கழுவவும்.`,
      'வைட்டமின்கள் மற்றும் தாதுக்கள் குறையாமல் இருக்க லேசாக வதக்கவும் அல்லது ஆவியில் வேகவைக்கவும்.',
      'கரோட்டினாய்டு சத்துக்கள் உறிஞ்சப்பட சிறிதளவு ஆரோக்கிய எண்ணெயுடன் சமைக்கவும்.',
      'தினசரி கூட்டு, பொரியல், சூப் மற்றும் சாலடுகளில் தாராளமாகச் சேர்க்கவும்.',
    ],
    fishes: (item) => [
      `${item}-ஐ ஆவியில் வேகவைத்து, கிரில் செய்து அல்லது குறைந்த எண்ணெயில் வாட்டிச் சமைக்கவும்.`,
      'ஒமேகா-3 கொழுப்பு அமிலங்கள் அழியாமல் இருக்க அதிக எண்ணெயில் பொரிப்பதைத் தவிர்க்கவும்.',
      'சத்து உறிஞ்சுதலை அதிகரிக்கப் பச்சைக் கீரைகள் மற்றும் எலுமிச்சையுடன் சேர்த்துப் பரிமாறவும்.',
      'சமைக்கும் வரை குளிர்சாதனப் பெட்டியில் வைத்துப் புதியதாக இருக்கும்போதே சமைக்கவும்.',
    ],
    meats: (item) => [
      `${item}-ஐ உட்புறம் நன்கு வேகும் வரை பாதுகாப்பான வெப்பநிலையில் சமைக்கவும்.`,
      'மஞ்சள், மிளகு, பூண்டு போன்ற இயற்கை மசாலாக்களுடன் சேர்த்துப் பொரிக்காமல் சமைக்கவும்.',
      'எளிதான செரிமானத்திற்கு நார்ச்சத்து மிக்க காய்கறிகள் மற்றும் முழுத் தானியங்களுடன் உண்ணவும்.',
      '4°C-க்குக் கீழ் குளிர்சாதனப் பெட்டியில் வைத்து விரைவில் பயன்படுத்தவும்.',
    ],
    spices: (item) => [
      `குழம்பு, சூப் மற்றும் தேநீரில் ${item}-ஐ அளவான சமையல் சிட்டிகையாகச் சேர்க்கவும்.`,
      'சூடான நீர் அல்லது ஆரோக்கியக் கொழுப்புடன் சேர்த்து உண்ணும்போது இயற்கை சத்துக்கள் நன்கு செயல்படும்.',
      'தினசரி சமையலில் சுவையையும் நோய் எதிர்ப்பு சக்தியையும் அதிகரிக்கச் சேர்க்கவும்.',
      'ஈரப்பதம் மற்றும் சூரிய ஒளி படாத காற்றுப் புகாத ஜாடிகளில் சேமிக்கவும்.',
    ],
    dairy: (item) => [
      `காலை உணவு, ஸ்மூத்தி அல்லது சமச்சீர் உணவுகளுடன் ${item}-ஐ மகிழ்ந்து உண்ணவும்.`,
      'புரதங்கள் மற்றும் நன்மை தரும் நொதிகளைப் பாதுகாக்க மிதமான சூட்டில் தயாரிக்கவும்.',
      'முழுப் பலனுக்கு முழுத் தானியங்கள் மற்றும் புதிய பழங்களுடன் சேர்த்துக் கொள்ளவும்.',
      'புத்துணர்ச்சியைப் பாதுகாக்க 4°C-க்குக் கீழ் குளிர்சாதனப் பெட்டியில் வைக்கவும்.',
    ],
    nuts: (item) => [
      `ஒரு கையளவு ${item}-ஐ பச்சையாகவோ, லேசாக வறுத்தோ அல்லது இரவு ஊறவைத்தோ உண்ணவும்.`,
      'ஓட்ஸ், தயிர், சாலட் அல்லது ஸ்மூத்திகளின் மேல் தூவிப் பரிமாறலாம்.',
      'ஆரோக்கியமான கொழுப்புகள் எளிதில் செரிக்க நன்கு மென்று உண்ணவும்.',
      'குளிர்ந்த உலர்ந்த இடத்தில் அல்லது குளிர்சாதனப் பெட்டியில் இறுக்கமாக மூடி வைக்கவும்.',
    ],
    default: (item) => [
      `சமச்சீரான தினசரி உணவின் ஒரு பகுதியாக ${item}-ஐ அளவோடு சேர்த்துக் கொள்ளுங்கள்.`,
      'முக்கிய நுண்ஊட்டச்சத்துக்களைப் பாதுகாக்க முழுமையாகவோ அல்லது மென்மையாகச் சமைத்தோ உண்ணுங்கள்.',
      'சிறந்த ஊட்டச்சத்துச் சமநிலைக்குப் பலவண்ணக் காய்கறிகள் மற்றும் முழு உணவுகளுடன் இணைத்து உண்ணுங்கள்.',
      'நாள் முழுவதும் போதுமான நீர் அருந்தி மனநிறைவுடன் உணவருந்துங்கள்.',
    ],
  },
  hi: {
    greens: (item) => [
      `${item} को ठंडे बहते पानी से अच्छी तरह धोएँ ताकि मिट्टी या धूल निकल जाए।`,
      'फोलेट और आयरन सुरक्षित रखने के लिए भाप में पकाएँ, हल्का भूनें या दाल के साथ पकाएँ।',
      'पादप आयरन के बेहतर अवशोषण के लिए ताज़े नींबू या विटामिन C के साथ परोसें।',
      'ताज़गी बनाए रखने के लिए सूती कपड़े या सांस लेने योग्य बैग में लपेटकर फ्रिज में रखें।',
    ],
    'cooking-oils': (item) => [
      `हल्का भूनने, तड़के या सलाद ड्रेसिंग में ${item} का सीमित और संतुलित उपयोग करें।`,
      'लाभकारी फैटी एसिड बचाने के लिए इसे धुआँ उठने तक अधिक गर्म न करें।',
      'वसा में घुलनशील विटामिन के अवशोषण के लिए सलाद या पकी सब्ज़ियों पर ऊपर से डालें।',
      'गर्मी और रोशनी से दूर ठंडी व अंधेरी जगह पर कसकर बंद बोतल में रखें।',
    ],
    grains: (item) => [
      `${item} को अच्छी तरह उबालकर, भाप में पकाकर या पारंपरिक व्यंजन के रूप में पकाएँ।`,
      'संतुलित ब्लड शुगर के लिए ताज़ी सब्ज़ियों, दालों या प्रोटीन के साथ परोसें।',
      'दैनिक थाली, खिचड़ी या पौष्टिक बाउल में नियमित रूप से शामिल करें।',
      'साफ़ और हवाबंद डिब्बे में ठंडी व सूखी जगह पर स्टोर करें।',
    ],
    vegetables: (item) => [
      `पकाने से पहले ${item} को साफ ठंडे पानी से अच्छी तरह धो लें।`,
      'विटामिन और खनिज बचाने के लिए हल्का पकाएँ या भाप में पकाना चुनें।',
      'एंटीऑक्सीडेंट के बेहतर अवशोषण के लिए थोड़े स्वस्थ तेल के साथ पकाएँ।',
      'दैनिक सब्ज़ी, सूप और सलाद में भरपूर मात्रा में शामिल करें।',
    ],
    fishes: (item) => [
      `${item} को भाप में पकाकर, ग्रिल करके या हल्का सेंककर तैयार करें।`,
      'नाजुक ओमेगा-3 फैटी एसिड बचाने के लिए गहरे तेल में तलने से बचें।',
      'बेहतर खनिज अवशोषण के लिए हरी पत्तेदार सब्ज़ियों और नींबू के साथ खाएँ।',
      'पकाने तक फ्रिज में सुरक्षित रखें और ताज़ा रहते ही उपयोग करें।',
    ],
    meats: (item) => [
      `${item} को सुरक्षित आंतरिक तापमान तक अच्छी तरह पकाएँ।`,
      'हल्दी, लहसुन और जड़ी-बूटियों के साथ बेक या हल्का ग्रिल करें।',
      'संतुलित पाचन के लिए फाइबर युक्त सब्ज़ियों और साबुत अनाज के साथ खाएँ।',
      '4°C से कम तापमान पर ठंडा रखें और ताज़गी की अवधि में उपयोग करें।',
    ],
    spices: (item) => [
      `सब्ज़ी, दाल, काढ़े या ड्रेसिंग में ${item} का सीमित पाक मात्रा में उपयोग करें।`,
      'गुनगुने पानी या स्वस्थ वसा के साथ लेने से इसके सक्रिय तत्व बेहतर काम करते हैं।',
      'स्वाद और एंटीऑक्सीडेंट लाभ बढ़ाने के लिए रोज़ के भोजन में शामिल करें।',
      'नमी और धूप से दूर हवाबंद मसाले के जार में रखें।',
    ],
    dairy: (item) => [
      `संतुलित नाश्ते, स्मूदी या मुख्य भोजन के साथ ${item} का आनंद लें।`,
      'संवेदनशील प्रोटीन और एंजाइम बचाने के लिए धीमी आँच का उपयोग करें।',
      'संपूर्ण पोषण के लिए साबुत अनाज और ताज़े फलों के साथ मिलाएँ।',
      'ताज़गी के लिए 4°C से नीचे रेफ्रिजरेटर में रखें।',
    ],
    nuts: (item) => [
      `मुट्ठी भर ${item} कच्चे, हल्के भुने या रात भर भिगोकर खाएँ।`,
      'सुबह के ओट्स, दही, सलाद या स्मूदी के ऊपर डालकर खाएँ।',
      'स्वस्थ वसा के बेहतर पाचन के लिए अच्छी तरह चबाकर खाएँ।',
      'ताज़गी बनाए रखने के लिए ठंडी सूखी जगह या फ्रिज में बंद डिब्बे में रखें।',
    ],
    default: (item) => [
      `संतुलित और जागरूक दैनिक आहार के हिस्से के रूप में ${item} को शामिल करें।`,
      'जरूरी सूक्ष्म पोषक तत्व बचाने के लिए इसे साबुत या हल्का पकाकर खाएँ।',
      'बेहतर पोषण तालमेल के लिए रंगीन सब्ज़ियों और साबुत खाद्य पदार्थों संग खाएँ।',
      'दिन भर पर्याप्त पानी पिएँ और आराम से भोजन करें।',
    ],
  },
  es: {
    greens: (item) => [
      `Lava muy bien ${item} bajo agua fría corriente para eliminar restos de tierra.`,
      'Cocina al vapor o saltea brevemente para conservar el folato y el hierro biodisponible.',
      'Combina con jugo de limón o vitamina C para potenciar la absorción del hierro vegetal.',
      'Guarda en una bolsa transpirable dentro del cajón de verduras del refrigerador.',
    ],
    'cooking-oils': (item) => [
      `Usa porciones medidas de ${item} para saltear, aderezar y cocinar.`,
      'Evita sobrecalentar por encima de su punto de humo para proteger sus ácidos grasos.',
      'Rocía en crudo sobre ensaladas y verduras tibias para mejorar la absorción vitamínica.',
      'Almacena bien cerrado en una despensa fresca y oscura lejos del calor.',
    ],
    grains: (item) => [
      `Cocina ${item} completamente hirviendo, al vapor o en recetas tradicionales.`,
      'Acompaña con verduras frescas, legumbres o proteínas magras para estabilizar la glucosa.',
      'Incorpora en bowls integrales, guisos saludables o comidas diarias.',
      'Conserva en un recipiente hermético limpio en un lugar fresco y seco.',
    ],
    vegetables: (item) => [
      `Lava cuidadosamente ${item} con agua fría antes de prepararlo.`,
      'Prepara al vapor o salteado ligero para conservar vitaminas y minerales sensibles al calor.',
      'Combina con un toque de aceite saludable para aprovechar mejor los carotenoides.',
      'Añade con generosidad a sopas, ensaladas, salteados y guisos diarios.',
    ],
    fishes: (item) => [
      `Prepara ${item} al vapor, a la plancha, al horno o sellado suavemente.`,
      'Evita freír en abundante aceite para proteger sus ácidos grasos omega-3 (EPA y DHA).',
      'Acompaña con hojas verdes frescas y cítricos para facilitar la absorción mineral.',
      'Mantén refrigerado hasta el momento de cocinar y consume bien fresco.',
    ],
    meats: (item) => [
      `Cocina ${item} completamente hasta alcanzar temperaturas internas seguras.`,
      'Hornea, estofa o asa con hierbas aromáticas y marinados ricos en antioxidantes.',
      'Combina con verduras ricas en fibra y granos integrales para favorecer la digestión.',
      'Conserva refrigerado por debajo de 4°C y consume dentro de su plazo óptimo.',
    ],
    spices: (item) => [
      `Añade ${item} en porciones culinarias medidas a guisos, infusiones y aderezos.`,
      'Combina con grasas saludables o agua tibia para activar sus fitonutrientes.',
      'Integra en la cocina diaria para realzar el sabor y aportar antioxidantes.',
      'Guarda en frascos herméticos protegidos de la humedad y la luz solar.',
    ],
    dairy: (item) => [
      `Disfruta ${item} como parte de desayunos equilibrados, batidos o comidas completas.`,
      'Prepara con calor suave para cuidar sus proteínas y enzimas naturales.',
      'Combina con granos integrales y fruta fresca para un aporte nutricional balanceado.',
      'Mantén refrigerado por debajo de 4°C para conservar su máxima frescura.',
    ],
    nuts: (item) => [
      `Disfruta un puñado de ${item} crudo, ligeramente tostado o remojado toda la noche.`,
      'Espolvorea sobre avena matinal, yogur, ensaladas o batidos.',
      'Mastica bien para optimizar la digestión y el aprovechamiento de sus lípidos saludables.',
      'Guarda en un envase cerrado en lugar fresco y seco o en el refrigerador.',
    ],
    default: (item) => [
      `Incorpora ${item} dentro de una alimentación diaria equilibrada y consciente.`,
      'Consúmelo entero o suavemente preparado para preservar sus micronutrientes.',
      'Combina con verduras variadas y alimentos integrales para mayor sinergia nutricional.',
      'Mantén buena hidratación y disfruta cada comida sin prisas.',
    ],
  },
};

const SLUG_TEMPLATE_ALIAS: Record<string, string> = {
  'grains-cereals': 'grains',
  groceries: 'grains',
  millets: 'grains',
  pulses: 'grains',
  eggs: 'dairy',
  'nuts-seeds': 'nuts',
  seeds: 'nuts',
};

const getCategoryDefaultBullets = (
  slug: string,
  name?: string,
  locale: SupportedLocale = 'en'
) => {
  const item = name || (locale === 'ta' ? 'இந்த உணவு' : locale === 'hi' ? 'यह खाद्य पदार्थ' : locale === 'es' ? 'este alimento' : 'this food');
  const map = DEFAULT_BULLET_TEMPLATES[locale] || DEFAULT_BULLET_TEMPLATES.en;
  const key = SLUG_TEMPLATE_ALIAS[slug] || slug;
  const fn = map[key] || map.default;
  return fn(item);
};

export const HowToEatSection: React.FC<HowToEatSectionProps> = ({
  howToEat,
  didYouKnow,
  category,
  foodName,
  foodImage,
  isWarning = false,
  locale = 'en',
}) => {
  const isEs = locale === 'es';
  const isHi = locale === 'hi';
  const isTa = locale === 'ta';
  const [isStatusCardOpen, setIsStatusCardOpen] = useState(false);
  const catSlug = getCategorySlug(category);
  const defaultCategoryBanner = CATEGORY_BANNER_IMAGES[catSlug] || CATEGORY_BANNER_IMAGES.groceries;

  const rawBullets =
    howToEat?.bullets && howToEat.bullets.length > 0
      ? howToEat.bullets
      : howToEat?.tips && howToEat.tips.length > 0
      ? howToEat.tips
      : [];

  const bullets =
    rawBullets.length > 0
      ? rawBullets
      : getCategoryDefaultBullets(catSlug, foodName, locale);

  const howToEatImage = howToEat?.image || foodImage || defaultCategoryBanner;

  const recommendedDose =
    howToEat?.recommendedDose ||
    howToEat?.title ||
    (catSlug === 'cooking-oils'
      ? isTa
        ? 'ஆரோக்கியமான பெரியவர்களுக்குத் தினமும் 1–2 தேக்கரண்டி பரிந்துரைக்கப்படுகிறது.'
        : isHi
          ? 'स्वस्थ वयस्कों के लिए प्रतिदिन 1–2 बड़े चम्मच अनुशंसित हैं।'
          : isEs
            ? 'Se recomienda de 1 a 2 cucharadas diarias para adultos sanos.'
            : '1–2 tablespoons daily is recommended for healthy adults.'
      : catSlug === 'nuts-seeds' || catSlug === 'seeds'
      ? isTa
        ? 'தினமும் ஒரு கையளவு (சுமார் 25–30 கிராம்) போதுமானது.'
        : isHi
          ? 'प्रतिदिन मुट्ठी भर (लगभग 25–30 ग्राम) आदर्श मात्रा है।'
          : isEs
            ? 'Un puñado (aprox. 25–30 g) al día es la porción ideal.'
            : 'A handful (approx. 25–30g) daily is ideal.'
      : catSlug === 'spices'
      ? isTa
        ? 'தினசரி சமையலில் 1/2 முதல் 1 தேக்கரண்டி வரை சேர்க்கலாம்.'
        : isHi
          ? 'दैनिक भोजन में 1/2 से 1 छोटा चम्मच उपयोग करें।'
          : isEs
            ? 'De 1/2 a 1 cucharadita repartida en las comidas diarias.'
            : '1/2 to 1 teaspoon across daily culinary meals.'
      : isTa
        ? 'சமச்சீரான தினசரி உணவில் அளவோடு சேர்த்துக் கொள்ளுங்கள்.'
        : isHi
          ? 'अपने संतुलित दैनिक आहार में समझदारी से शामिल करें।'
          : isEs
            ? 'Incorpóralo con moderación en tu alimentación diaria equilibrada.'
            : 'Incorporate mindfully into your balanced daily diet.');

  const didYouKnowFact =
    didYouKnow?.fact ||
    (isTa
      ? `${foodName || 'இந்த உணவு'} இயற்கையான ஆற்றல், குடல் நலம் மற்றும் செல் ஆரோக்கியத்தை ஆதரிக்கும் வைட்டமின்கள், அத்தியாவசியத் தாதுக்கள் மற்றும் தாவர ஊட்டச்சத்துக்களை வழங்குகிறது.`
      : isHi
        ? `${foodName || 'यह खाद्य पदार्थ'} आवश्यक विटामिन, खनिज और सक्रिय फाइटोन्यूट्रिएंट्स प्रदान करता है जो दैनिक ऊर्जा, पाचन और कोशिकीय स्वास्थ्य को सहारा देते हैं।`
        : isEs
          ? `${foodName || 'Este alimento'} aporta vitaminas sinérgicas, minerales esenciales y fitonutrientes bioactivos que favorecen la energía diaria, la salud intestinal y el bienestar celular.`
          : `${foodName || 'This food'} provides synergistic vitamins, essential minerals, and bioactive phytonutrients that naturally support daily energy, gut health, and cellular well-being.`);

  const didYouKnowImage = didYouKnow?.image || foodImage || defaultCategoryBanner;

  return (
    <div id="how-to-eat" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left Column: How to Eat or Safe Swaps Card (7 cols) */}
      <div
        className={`lg:col-span-7 rounded-3xl p-5 sm:p-6 border shadow-sm space-y-5 flex flex-col justify-between ${
          isWarning
            ? 'bg-rose-50/70 dark:bg-slate-900 border-rose-200/80 dark:border-rose-900/50'
            : 'bg-emerald-50/70 dark:bg-slate-900 border-emerald-200/80 dark:border-slate-800'
        }`}
      >
        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            {isWarning
              ? isTa
                ? 'கவனிக்க வேண்டியவை & சிறந்த மாற்றுகள்'
                : isHi
                ? 'सावधानियाँ और बेहतर विकल्प'
                : isEs
                  ? 'Precauciones y Mejores Alternativas'
                  : 'What to Watch Out For & Better Swaps'
              : isTa
                ? 'எவ்வாறு உண்பது'
                : isHi
                ? 'कैसे सेवन करें'
                : isEs
                  ? 'Cómo Comerlo'
                  : 'How to Eat'}
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-5">
            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 flex-1">
              {bullets.map((bullet: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2.5">
                  {isWarning ? (
                    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Graphic Image - Displays product photograph */}
            <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-xs border-2 border-white dark:border-slate-800 shrink-0 bg-white dark:bg-slate-800">
              <img
                src={howToEatImage}
                alt={foodName ? `${foodName} illustration` : 'Food illustration'}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = defaultCategoryBanner;
                }}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Recommended Daily Intake or Limit Banner Box */}
        <div
          className={`rounded-2xl p-3.5 border flex items-center gap-3 ${
            isWarning
              ? 'bg-rose-100/70 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/80'
              : 'bg-emerald-100/70 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80'
          }`}
        >
          <div
            className={`p-2 rounded-xl bg-white dark:bg-slate-900 shrink-0 shadow-xs ${
              isWarning ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {isWarning ? <AlertTriangle className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          </div>
          <div className="space-y-0.5 text-xs">
            <h4
              className={`font-extrabold ${
                isWarning ? 'text-rose-950 dark:text-rose-200' : 'text-emerald-950 dark:text-emerald-200'
              }`}
            >
              {isWarning
                ? isTa
                  ? 'உட்கொள்ளும் முன் கவனிக்க வேண்டியது'
                  : isHi
                  ? 'सेवन संबंधी सावधानी'
                  : isEs
                    ? 'Precaución de Consumo'
                    : 'Consumption Caution'
                : isTa
                  ? 'பரிந்துரைக்கப்படும் தினசரி அளவு'
                  : isHi
                  ? 'दैनिक अनुशंसित मात्रा'
                  : isEs
                    ? 'Porción Diaria Recomendada'
                    : 'Recommended Daily Intake'}
            </h4>
            <p className="text-slate-700 dark:text-slate-300 font-medium">
              {recommendedDose}
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Did You Know? Callout Box (5 cols) */}
      <div className="lg:col-span-5 relative overflow-hidden bg-amber-50/90 dark:bg-amber-950/30 rounded-3xl p-5 sm:p-6 border border-amber-200/80 dark:border-amber-900/40 shadow-sm flex flex-col justify-between space-y-4">
        {/* Full-Card Low-Opacity Botanical Bulb Watermark Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden flex items-center justify-center"
        >
          <img
            src={withBasePath('/images/did-you-know-bulb.webp')}
            alt=""
            className="w-full h-full object-cover object-center opacity-20 dark:opacity-10 mix-blend-multiply"
          />
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-100/90 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300">
                <Lightbulb className="w-5 h-5 fill-amber-400" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                {isTa ? 'உங்களுக்குத் தெரியுமா?' : isHi ? 'क्या आप जानते हैं?' : isEs ? '¿Sabías Que?' : 'Did You Know?'}
              </h3>
            </div>

            <div className="relative group/dykstatus shrink-0">
              <button
                type="button"
                onClick={() => setIsStatusCardOpen(true)}
                className="status-card-glow-amber inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-amber-400/85 dark:border-amber-500/80 bg-white dark:bg-slate-900 text-[11px] font-extrabold text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/70 transition-all cursor-pointer"
                aria-label={
                  isTa
                    ? `${foodName || 'இந்த உணவிற்கான'} தகவல் அட்டையைப் பதிவிறக்கவும்`
                    : isHi
                    ? `${foodName || 'इस आहार'} के लिए रोचक तथ्य कार्ड डाउनलोड करें`
                    : isEs
                      ? `Descargar Tarjeta de Dato Curioso para ${foodName || 'este alimento'}`
                      : `Download WhatsApp, Instagram & Facebook Fact Status Card for ${foodName || 'this food'}`
                }
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isTa ? 'தகவல் அட்டை' : isHi ? 'तथ्य स्टेटस कार्ड' : isEs ? 'Tarjeta de Dato' : 'Fact Status Card'}</span>
              </button>

              <div
                role="tooltip"
                className="pointer-events-none absolute top-full right-0 mt-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold whitespace-nowrap shadow-lg border border-slate-700/70 opacity-0 -translate-y-1 group-hover/dykstatus:opacity-100 group-hover/dykstatus:translate-y-0 group-focus-within/dykstatus:opacity-100 group-focus-within/dykstatus:translate-y-0 transition-all duration-150 z-30"
              >
                {isTa
                  ? 'WhatsApp / Instagram / Facebook தகவல் அட்டை'
                  : isHi
                  ? 'WhatsApp / Instagram / Facebook के लिए रोचक तथ्य कार्ड'
                  : isEs
                    ? 'Tarjeta de Dato para WhatsApp / Instagram / Facebook'
                    : 'WhatsApp / Instagram / Facebook Fact Status Card'}
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
            {didYouKnowFact}
          </p>
        </div>

        {/* Right Product Image */}
        <div className="relative z-10 flex justify-end items-end pt-1">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center dark:bg-slate-800/70 dark:p-1.5 dark:border dark:border-slate-700/70">
            <img
              src={withBasePath(didYouKnowImage)}
              alt={foodName ? `${foodName} fact illustration` : 'Did You Know food graphic'}
              onError={(e) => {
                (e.target as HTMLImageElement).src = defaultCategoryBanner;
              }}
              className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
            />
          </div>
        </div>
      </div>

      <ShareFoodModal
        isOpen={isStatusCardOpen}
        onClose={() => setIsStatusCardOpen(false)}
        title={
          foodName
            ? `${foodName} — ${isTa ? 'உங்களுக்குத் தெரியுமா?' : isHi ? 'क्या आप जानते हैं?' : isEs ? '¿Sabías Que?' : 'Did You Know?'}`
            : isTa
              ? 'உங்களுக்குத் தெரியுமா?'
              : isHi
              ? 'क्या आप जानते हैं?'
              : isEs
                ? '¿Sabías Que?'
                : 'Did You Know?'
        }
        description={didYouKnowFact}
        imageSrc={didYouKnowImage}
        category={category || (isTa ? 'ஊட்டச்சத்து தகவல்' : isHi ? 'रोचक तथ्य' : isEs ? 'Dato Curioso' : 'Food Fact')}
        tags={
          isTa
            ? [category || 'ஊட்டச்சத்து தகவல்', 'உண்மை ஊட்டச்சத்து', 'இயற்கை ஆரோக்கியம்']
            : isHi
            ? [category || 'रोचक तथ्य', 'सच्चा पोषण', 'प्राकृतिक स्वास्थ्य']
            : isEs
              ? [category || 'Dato Curioso', 'Nutrición Real', 'Salud Natural']
              : [category || 'Food Fact', 'Nutrition Trivia', 'Natural Health']
        }
        useStatusCard
        modalTitle={
          isTa
            ? 'WhatsApp / Instagram / Facebook தகவல் அட்டை'
            : isHi
            ? 'WhatsApp / Instagram / Facebook के लिए रोचक तथ्य कार्ड'
            : isEs
              ? 'Tarjeta de Dato para WhatsApp / Instagram / Facebook'
              : 'WhatsApp / Instagram / Facebook Fact Status Card'
        }
        cardLabel={isTa ? 'உங்களுக்குத் தெரியுமா?' : isHi ? 'क्या आप जानते हैं?' : isEs ? '¿SABÍAS QUE?' : 'DID YOU KNOW?'}
        downloadLabel={isTa ? 'தகவல் அட்டை' : isHi ? 'तथ्य स्टेटस कार्ड' : isEs ? 'Tarjeta de Dato' : 'Fact Status Card'}
        locale={locale}
      />
    </div>
  );
};
