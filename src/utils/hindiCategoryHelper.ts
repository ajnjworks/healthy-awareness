import foodGuidesHiRaw from '../data/locales/hi/foodGuidesHi.json';
import productDetailsRaw from '../data/productDetailsData.json';
import type { HindiFoodGuideOverride } from './hindiFoodResolver';

export interface HindiCategoryMeta {
  slug: string;
  name: string;
  description: string;
  bannerImage: string;
  keywords: string[];
}

export interface HindiCategoryFoodCard {
  id: string;
  categorySlug: string;
  name: string;
  enName?: string;
  badge: string;
  type: string;
  bestFor: string;
  enBestFor?: string;
  description: string;
  image: string;
  calories: string;
  score: number;
}

export const HI_CATEGORIES_META: Record<string, HindiCategoryMeta> = {
  fruits: {
    slug: 'fruits',
    name: 'फल',
    description:
      'विटामिन, एंटीऑक्सीडेंट, प्रीबायोटिक फाइबर और आवश्यक खनिजों से भरपूर ताज़े व मौसमी फल।',
    bannerImage: '/images/banners/fruits.webp',
    keywords: ['ताज़े फल', 'विटामिन', 'फाइबर', 'एंटीऑक्सीडेंट'],
  },
  vegetables: {
    slug: 'vegetables',
    name: 'सब्ज़ियाँ',
    description:
      'दैनिक पोषण के लिए कम कैलोरी वाली ताज़ी सब्ज़ियाँ, जड़ कंद व क्रूसिफेरस आहार।',
    bannerImage: '/images/banners/vegetables.webp',
    keywords: ['पौष्टिक सब्ज़ियाँ', 'फाइबर', 'पोटैशियम', 'दैनिक आहार'],
  },
  greens: {
    slug: 'greens',
    name: 'हरी पत्तेदार सब्ज़ियाँ',
    description:
      'क्लोरोफिल, विटामिन K, वनस्पति आयरन, फोलेट और ल्यूटिन से समृद्ध हरी साग-सब्ज़ियाँ।',
    bannerImage: '/images/banners/greens.webp',
    keywords: ['हरी पत्तेदार सब्ज़ियाँ', 'पालक', 'विटामिन K', 'आयरन'],
  },
  millets: {
    slug: 'millets',
    name: 'मोटे अनाज (मिलेट्स)',
    description:
      'प्राकृतिक ग्लूटेन-मुक्त पारंपरिक अनाज जो धीमी ऊर्जा, कैल्शियम, आयरन और प्रीबायोटिक फाइबर देते हैं।',
    bannerImage: '/images/banners/millets.webp',
    keywords: ['मोटे अनाज', 'मिलेट्स', 'बाजरा', 'रागी', 'कंगनी'],
  },
  pulses: {
    slug: 'pulses',
    name: 'दालें और फलियां',
    description:
      'वनस्पति प्रोटीन, आयरन, फोलेट और हृदय-हितैषी फाइबर से भरपूर चना, दालें और फलियां।',
    bannerImage: '/images/banners/pulses.webp',
    keywords: ['दालें', 'चना', 'वनस्पति प्रोटीन', 'फाइबर'],
  },
  dairy: {
    slug: 'dairy',
    name: 'दूध और डेयरी',
    description:
      'प्रोबायोटिक दही, ग्रीक योगर्ट, पनीर व शुद्ध दुग्ध उत्पाद जो कैल्शियम व पूर्ण प्रोटीन देते हैं।',
    bannerImage: '/images/banners/dairy.webp',
    keywords: ['डेयरी', 'दही', 'प्रोबायोटिक्स', 'कैल्शियम'],
  },
  seeds: {
    slug: 'seeds',
    name: 'बीज',
    description:
      'ओमेगा-3, मैग्नीशियम, जिंक और लिग्नान्स से भरपूर चिया, अलसी, कद्दू, सूरजमुखी और तिल के बीज।',
    bannerImage: '/images/banners/seeds.webp',
    keywords: ['बीज', 'चिया', 'अलसी', 'कद्दू के बीज', 'तिल'],
  },
  sprouts: {
    slug: 'sprouts',
    name: 'अंकुरित अनाज',
    description:
      'जीवित पाचन एंजाइम, विटामिन C और आसानी से पचने वाले सूक्ष्म पोषक तत्वों से युक्त अंकुरण।',
    bannerImage: '/images/banners/sprouts.webp',
    keywords: ['अंकुरित अनाज', 'मूँग स्प्राउट्स', 'एंजाइम'],
  },
  'grains-cereals': {
    slug: 'grains-cereals',
    name: 'अनाज और धान्य',
    description:
      'ओट्स, क्विनोआ और ब्राउन राइस जैसे साबुत अनाज जो बीटा-ग्लूकन, फाइबर और स्थिर ऊर्जा देते हैं।',
    bannerImage: '/images/banners/grains-cereals.webp',
    keywords: ['साबुत अनाज', 'ओट्स', 'क्विनोआ', 'ब्राउन राइस'],
  },
  groceries: {
    slug: 'groceries',
    name: 'रसोई सामग्री',
    description:
      'साबुत गेहूँ, बासमती चावल और घर के रोज़मर्रा के पौष्टिक भोजन के लिए प्राकृतिक रसोई आधार।',
    bannerImage: '/images/banners/groceries.webp',
    keywords: ['रसोई सामग्री', 'साबुत गेहूँ', 'बासमती चावल'],
  },
  'nuts-seeds': {
    slug: 'nuts-seeds',
    name: 'सूखे मेवे',
    description:
      'बादाम, अखरोट, पिस्ता और काजू जो स्वस्थ असंतृप्त वसा, विटामिन E और मस्तिष्क पोषण देते हैं।',
    bannerImage: '/images/banners/nuts-seeds.webp',
    keywords: ['सूखे मेवे', 'बादाम', 'अखरोट', 'पिस्ता', 'काजू'],
  },
  fishes: {
    slug: 'fishes',
    name: 'मछली और समुद्री भोजन',
    description:
      'ओमेगा-3 फैटी एसिड EPA/DHA, पूर्ण प्रोटीन, सेलेनियम और विटामिन D से भरपूर मछलियाँ।',
    bannerImage: '/images/banners/fishes.webp',
    keywords: ['मछली', 'सैल्मन', 'ओमेगा 3', 'प्रोटीन'],
  },
  meats: {
    slug: 'meats',
    name: 'मांस और पोल्ट्री',
    description:
      'लीन चिकन और प्रोटीन स्रोत जो पूर्ण अमीनो एसिड, हीम आयरन, जिंक और विटामिन B12 देते हैं।',
    bannerImage: '/images/banners/meats.webp',
    keywords: ['चिकन', 'लीन प्रोटीन', 'मांस और पोल्ट्री'],
  },
  eggs: {
    slug: 'eggs',
    name: 'अंडे',
    description:
      'उच्च जैविक प्रोटीन, मस्तिष्क-पोषक कोलीन और आँखों के लिए ल्यूटिन का संपूर्ण स्रोत।',
    bannerImage: '/images/banners/eggs.webp',
    keywords: ['अंडे', 'संपूर्ण प्रोटीन', 'कोलीन'],
  },
  'cooking-oils': {
    slug: 'cooking-oils',
    name: 'खाद्य तेल',
    description:
      'एक्स्ट्रा वर्जिन ऑलिव ऑयल और न्यूनतम प्रसंस्कृत तेल जो पॉलीफेनॉल व स्वस्थ वसा देते हैं।',
    bannerImage: '/images/banners/cooking-oils.webp',
    keywords: ['खाद्य तेल', 'जैतून का तेल', 'स्वस्थ वसा'],
  },
  beverages: {
    slug: 'beverages',
    name: 'स्वास्थ्यवर्धक पेय',
    description:
      'ग्रीन टी, हर्बल अर्क और शून्य-चीनी वाले प्राकृतिक हाइड्रेटिंग पेय।',
    bannerImage: '/images/banners/beverages.webp',
    keywords: ['स्वास्थ्यवर्धक पेय', 'ग्रीन टी', 'जलयोजन'],
  },
  sweeteners: {
    slug: 'sweeteners',
    name: 'मीठे विकल्प',
    description:
      'कच्चा शुद्ध शहद और अपरिष्कृत प्राकृतिक मिठास के संतुलित व सीमित विकल्प।',
    bannerImage: '/images/banners/sweeteners.webp',
    keywords: ['प्राकृतिक मिठास', 'शहद', 'मीठे विकल्प'],
  },
  spices: {
    slug: 'spices',
    name: 'मसाले और जड़ी-बूटियाँ',
    description:
      'हल्दी, अदरक, लहसुन, दालचीनी और काली मिर्च जो एंटीऑक्सीडेंट और पाचन शक्ति बढ़ाते हैं।',
    bannerImage: '/images/banners/spices.webp',
    keywords: ['मसाले', 'हल्दी', 'अदरक', 'लहसुन', 'काली मिर्च'],
  },
};

const HI_FOOD_GUIDES = foodGuidesHiRaw as Record<string, HindiFoodGuideOverride>;
const EN_DETAILS = productDetailsRaw as Record<string, Record<string, unknown>>;

export function getAllHindiCategorySlugs(): string[] {
  return Object.keys(HI_CATEGORIES_META);
}

export function getHindiCategoryMeta(slug: string): HindiCategoryMeta | undefined {
  return HI_CATEGORIES_META[String(slug || '').toLowerCase().trim()];
}

export function getHindiCategoryFoods(categorySlug: string): HindiCategoryFoodCard[] {
  const cleanSlug = String(categorySlug || '').toLowerCase().trim();
  const cards: HindiCategoryFoodCard[] = [];

  for (const [id, guide] of Object.entries(HI_FOOD_GUIDES)) {
    if (guide.categorySlug !== cleanSlug) continue;
    const base = EN_DETAILS[id] || {};
    const healthScoreObj = base.healthScore as { overall?: number } | undefined;
    const score = Number(healthScoreObj?.overall ?? base.rating ?? 8.8);
    const rawCal = String(base.calories || '').replace(/\s*\(per 100g[^)]*\)/i, '').trim();
    const calories = rawCal ? (/kcal/i.test(rawCal) ? rawCal : `${rawCal} kcal`) : '—';

    cards.push({
      id,
      categorySlug: guide.categorySlug,
      name: guide.name,
      enName: typeof base.name === 'string' ? base.name : undefined,
      badge: guide.badge,
      type: guide.type,
      bestFor: guide.bestFor,
      enBestFor: typeof base.bestFor === 'string' ? base.bestFor : undefined,
      description: guide.description,
      image: String(base.image || '/fruits/images/apple.webp'),
      calories,
      score: Number.isFinite(score) ? score : 8.8,
    });
  }

  return cards.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'hi'));
}

export function getHindiCategoryLinks(): Array<{ slug: string; name: string; count: number }> {
  const counts: Record<string, number> = {};
  for (const guide of Object.values(HI_FOOD_GUIDES)) {
    counts[guide.categorySlug] = (counts[guide.categorySlug] || 0) + 1;
  }
  return Object.values(HI_CATEGORIES_META).map((meta) => ({
    slug: meta.slug,
    name: meta.name,
    count: counts[meta.slug] || 0,
  }));
}
