import type { SupportedLocale } from '@/i18n/config';

export interface LocalizedNavCategoryInfo {
  label: string;
  subtitle: string;
}

export interface LocalizedNavColumnInfo {
  title: string;
  badge: string;
}

export interface LocalizedFoodsMenuStrings {
  heading: string;
  categoriesSuffix: string;
  browseAll: string;
  explorePrefix: string;
  exploreSuffix: string;
}

const MENU_STRINGS: Record<SupportedLocale, LocalizedFoodsMenuStrings> = {
  en: {
    heading: 'Healthy Food Categories',
    categoriesSuffix: 'Categories',
    browseAll: 'Browse All Categories',
    explorePrefix: 'Explore',
    exploreSuffix: 'everyday foods curated from trusted nutrition references',
  },
  es: {
    heading: 'Categorías de Alimentos Saludables',
    categoriesSuffix: 'Categorías',
    browseAll: 'Ver Todas las Categorías',
    explorePrefix: 'Explora más de',
    exploreSuffix: 'alimentos diarios respaldados por referencias nutricionales confiables',
  },
  hi: {
    heading: 'पौष्टिक आहार श्रेणियाँ',
    categoriesSuffix: 'श्रेणियाँ',
    browseAll: 'सभी श्रेणियाँ देखें',
    explorePrefix: 'विश्वसनीय पोषण सन्दर्भों पर आधारित',
    exploreSuffix: 'से अधिक रोज़मर्रा के खाद्य पदार्थ जानें',
  },
  ta: {
    heading: 'ஆரோக்கிய உணவுப் பிரிவுகள்',
    categoriesSuffix: 'பிரிவுகள்',
    browseAll: 'அனைத்துப் பிரிவுகளையும் காண்க',
    explorePrefix: 'நம்பகமான ஊட்டச்சத்து ஆதாரங்களுடன் கூடிய',
    exploreSuffix: 'க்கும் மேற்பட்ட அன்றாட உணவுகளை அறியுங்கள்',
  },
};

const COLUMN_TRANSLATIONS: Record<Exclude<SupportedLocale, 'en'>, LocalizedNavColumnInfo[]> = {
  es: [
    { title: 'Frutas, Verduras y Bebidas', badge: 'Fresco y Natural' },
    { title: 'Granos y Legumbres', badge: 'Carbohidratos Complejos' },
    { title: 'Proteínas y Lácteos', badge: 'Alta Densidad' },
    { title: 'Frutos Secos, Semillas y Especias', badge: 'Grasas Saludables' },
  ],
  hi: [
    { title: 'ताज़ा उपज, साग और पेय', badge: 'ताज़ा और प्राकृतिक' },
    { title: 'अनाज और दालें', badge: 'जटिल कार्बोहाइड्रेट' },
    { title: 'प्रोटीन और डेयरी', badge: 'पोषक तत्वों से भरपूर' },
    { title: 'मेवे, बीज और मसाले', badge: 'स्वस्थ वसा और मसाले' },
  ],
  ta: [
    { title: 'பழங்கள், காய்கள் & பானங்கள்', badge: 'புதிய & இயற்கை' },
    { title: 'தானியங்கள் & பருப்புகள்', badge: 'நார்ச்சத்து ஆற்றல்' },
    { title: 'புரதம் & பால் பொருட்கள்', badge: 'சத்து மிகுந்தது' },
    { title: 'கொட்டைகள், விதைகள் & மசாலா', badge: 'நல்ல கொழுப்பு & சுவை' },
  ],
};

const CATEGORY_TRANSLATIONS: Record<
  Exclude<SupportedLocale, 'en'>,
  Record<string, LocalizedNavCategoryInfo>
> = {
  es: {
    fruits: { label: 'Frutas', subtitle: 'Frutas frescas ricas en antioxidantes y fibra' },
    vegetables: { label: 'Verduras', subtitle: 'Raíces, hortalizas, crucíferas y calabazas' },
    greens: { label: 'Hojas Verdes', subtitle: 'Espinaca, moringa, acelga y hojas frescas' },
    groceries: { label: 'Despensa Saludable', subtitle: 'Básicos integrales para la cocina diaria' },
    'nuts-seeds': { label: 'Frutos Secos', subtitle: 'Grasas saludables omega y proteína vegetal' },
    fishes: { label: 'Pescados y Mariscos', subtitle: 'Omega-3 marino EPA/DHA y proteína limpia' },
    meats: { label: 'Carnes y Aves', subtitle: 'Cortes magros de ave y proteínas completas' },
    eggs: { label: 'Huevos', subtitle: 'Proteína completa, colina y luteína ocular' },
    'grains-cereals': { label: 'Cereales y Granos', subtitle: 'Arroz integral, avena, trigo entero y quinoa' },
    'cooking-oils': { label: 'Aceites y Grasas', subtitle: 'Aceite de oliva virgen extra y prensados en frío' },
    beverages: { label: 'Bebidas Saludables', subtitle: 'Agua de coco, jugos naturales e infusiones' },
    sweeteners: { label: 'Endulzantes Naturales', subtitle: 'Miel pura, panela y alternativas equilibradas' },
    millets: { label: 'Mijos Antiguos', subtitle: 'Ragi, mijo perla y cereales ancestrales' },
    pulses: { label: 'Legumbres y Lentejas', subtitle: 'Lentejas, garbanzos, alubias y frijoles' },
    dairy: { label: 'Leche y Lácteos', subtitle: 'Yogur probiótico, queso fresco y kéfir' },
    seeds: { label: 'Semillas Nutritivas', subtitle: 'Chía, linaza, calabaza y ajonjolí' },
    spices: { label: 'Especias y Hierbas', subtitle: 'Cúrcuma, jengibre, ajo, comino y canela' },
    sprouts: { label: 'Brotes y Germinados', subtitle: 'Enzimas vivas, sulforafano y microbrotes' },
  },
  hi: {
    fruits: { label: 'फल', subtitle: 'विटामिन, फाइबर और एंटीऑक्सीडेंट युक्त ताज़े फल' },
    vegetables: { label: 'सब्ज़ियाँ', subtitle: 'जड़ वाली, मौसमी और हरी-ताज़ी सब्ज़ियाँ' },
    greens: { label: 'हरी पत्तेदार सब्ज़ियाँ', subtitle: 'पालक, मेथी, सहजन के पत्ते और साग' },
    groceries: { label: 'रसोई और किराना', subtitle: 'साबुत आटा, अनाज, दालें और शुद्ध मसाले' },
    'nuts-seeds': { label: 'सूखे मेवे', subtitle: 'बादाम, अखरोट और स्वस्थ फैटी एसिड' },
    fishes: { label: 'मछली और समुद्री आहार', subtitle: 'ओमेगा-3 EPA/DHA और स्वच्छ प्रोटीन' },
    meats: { label: 'मांस और पोल्ट्री', subtitle: 'लीन चिकन, मांस और पूर्ण अमीनो प्रोटीन' },
    eggs: { label: 'अंडे', subtitle: 'उच्च गुणवत्ता प्रोटीन, कोलीन और ल्यूटिन' },
    'grains-cereals': { label: 'अनाज और धान्य', subtitle: 'ब्राउन राइस, ओट्स, साबुत गेहूँ और दलिया' },
    'cooking-oils': { label: 'खाद्य तेल और घी', subtitle: 'कच्ची घानी व एक्स्ट्रा वर्जिन तेल' },
    beverages: { label: 'स्वास्थ्यवर्धक पेय', subtitle: 'ABC जूस, नारियल पानी और हर्बल चाय' },
    sweeteners: { label: 'प्राकृतिक मिठास', subtitle: 'शुद्ध शहद, गुड़ और प्राकृतिक विकल्प' },
    millets: { label: 'श्री अन्न (मिलेट्स)', subtitle: 'रागी, बाजरा, ज्वार और कंगनी' },
    pulses: { label: 'दालें और फलियां', subtitle: 'अरहर, मूंग, चना, राजमा और छोले' },
    dairy: { label: 'दूध और डेयरी', subtitle: 'दही, पनीर, छाछ और शुद्ध दूध' },
    seeds: { label: 'पौष्टिक बीज', subtitle: 'चिया, अलसी, कद्दू और तिल के बीज' },
    spices: { label: 'मसाले और जड़ी-बूटियाँ', subtitle: 'हल्दी, अदरक, लहसुन, जीरा और दालचीनी' },
    sprouts: { label: 'अंकुरित अनाज', subtitle: 'जीवित एंजाइम, सल्फोराफेन और माइक्रोग्रीन्स' },
  },
  ta: {
    fruits: { label: 'பழங்கள்', subtitle: 'ஆன்டிஆக்ஸிடன்ட் & நார்ச்சத்து நிறைந்த பழங்கள்' },
    vegetables: { label: 'காய்கறிகள்', subtitle: 'தினசரி சத்தான வேர், காய் & பூசணி வகைகள்' },
    greens: { label: 'கீரைகள் & பச்சை இலைகள்', subtitle: 'பசலை, முருங்கை & மூலிகைக் கீரைகள்' },
    groceries: { label: 'மளிகைப் பொருட்கள்', subtitle: 'முழு கோதுமை, அரிசி & அன்றாட சமையல்' },
    'nuts-seeds': { label: 'உலர் பழங்கள் & கொட்டைகள்', subtitle: 'பாதாம், வால்நட் & ஆரோக்கியக் கொழுப்புகள்' },
    fishes: { label: 'மீன் & கடல் உணவுகள்', subtitle: 'ஒமேகா-3 EPA/DHA & முழுப் புரதம்' },
    meats: { label: 'இறைச்சி & கோழி', subtitle: 'கொழுப்பு குறைந்த கோழி & புரத உணவுகள்' },
    eggs: { label: 'முட்டை', subtitle: 'முழுப் புரதம், கோலின் & கண் நல லூட்டின்' },
    'grains-cereals': { label: 'தானியங்கள்', subtitle: 'ஓட்ஸ், கினோவா, பழுப்பு அரிசி & கோதுமை' },
    'cooking-oils': { label: 'சமையல் எண்ணெய்கள்', subtitle: 'செக்கு எண்ணெய் & விர்ஜின் ஆலிவ் எண்ணெய்' },
    beverages: { label: 'ஆரோக்கிய பானங்கள்', subtitle: 'ABC சாறுகள், இளநீர் & மூலிகைத் தேநீர்' },
    sweeteners: { label: 'இயற்கை இனிப்புகள்', subtitle: 'தூய தேன், கருப்பட்டி & வெல்லம்' },
    millets: { label: 'பாரம்பரிய சிறுதானியங்கள்', subtitle: 'கேழ்வரகு, கம்பு, தினை & சாமை' },
    pulses: { label: 'பருப்பு & பயறு வகைகள்', subtitle: 'துவரை, பாசிப்பயறு, கொண்டைக்கடலை' },
    dairy: { label: 'பால் & பால் பொருட்கள்', subtitle: 'தயிர், பனீர், மோர் & தூய பால்' },
    seeds: { label: 'சத்து விதைகள்', subtitle: 'சியா, ஆளி, பூசணி & எள் விதைகள்' },
    spices: { label: 'மசாலா & மூலிகைகள்', subtitle: 'மஞ்சள், இஞ்சி, பூண்டு, சீரகம் & மிளகு' },
    sprouts: { label: 'முளைகட்டிய தானியங்கள்', subtitle: 'உயிருள்ள நொதிகள் & இளந்தளிர்கள்' },
  },
};

export function getLocalizedFoodsMenuStrings(locale: SupportedLocale): LocalizedFoodsMenuStrings {
  return MENU_STRINGS[locale] || MENU_STRINGS.en;
}

export function getLocalizedNavColumnInfo(
  locale: SupportedLocale,
  idx: number,
  fallback: LocalizedNavColumnInfo
): LocalizedNavColumnInfo {
  if (locale === 'en') return fallback;
  return COLUMN_TRANSLATIONS[locale]?.[idx] || fallback;
}

export function getLocalizedNavCategoryInfo(
  locale: SupportedLocale,
  id: string,
  fallback: LocalizedNavCategoryInfo
): LocalizedNavCategoryInfo {
  if (locale === 'en') return fallback;
  return CATEGORY_TRANSLATIONS[locale]?.[id] || fallback;
}
