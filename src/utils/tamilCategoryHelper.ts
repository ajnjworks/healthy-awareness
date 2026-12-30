import foodGuidesTaRaw from '../data/locales/ta/foodGuidesTa.json';
import productDetailsRaw from '../data/productDetailsData.json';
import type { TamilFoodGuideOverride } from './tamilFoodResolver';

export interface TamilCategoryMeta {
  slug: string;
  name: string;
  description: string;
  bannerImage: string;
  keywords: string[];
}

export interface TamilCategoryFoodCard {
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

export const TA_CATEGORIES_META: Record<string, TamilCategoryMeta> = {
  fruits: {
    slug: 'fruits',
    name: 'பழங்கள்',
    description:
      'வைட்டமின்கள், ஆன்டிஆக்ஸிடன்ட்கள், பிரீபயாடிக் நார்ச்சத்து மற்றும் அத்தியாவசிய தாதுக்கள் நிறைந்த புதிய மற்றும் பருவகாலப் பழங்கள்.',
    bannerImage: '/images/banners/fruits.webp',
    keywords: ['புதிய பழங்கள்', 'வைட்டமின்கள்', 'நார்ச்சத்து', 'ஆன்டிஆக்ஸிடன்ட்கள்'],
  },
  vegetables: {
    slug: 'vegetables',
    name: 'காய்கறிகள்',
    description:
      'தினசரி ஊட்டச்சத்திற்கான குறைந்த கலோரி கொண்ட புதிய காய்கறிகள், வேர்க்கிழங்குகள் மற்றும் பிராசிகா காய்கள்.',
    bannerImage: '/images/banners/vegetables.webp',
    keywords: ['சத்தான காய்கறிகள்', 'நார்ச்சத்து', 'பொட்டாசியம்', 'தினசரி உணவு'],
  },
  greens: {
    slug: 'greens',
    name: 'கீரைகள் & பச்சை இலைகள்',
    description:
      'பச்சையம், வைட்டமின் K, தாவர இரும்புச்சத்து, ஃபோலேட் மற்றும் லூட்டின் நிறைந்த பசுமையான கீரை வகைகள்.',
    bannerImage: '/images/banners/greens.webp',
    keywords: ['கீரைகள்', 'பசலைக்கீரை', 'வைட்டமின் K', 'இரும்புச்சத்து'],
  },
  millets: {
    slug: 'millets',
    name: 'பாரம்பரிய சிறுதானியங்கள்',
    description:
      'நீடித்த ஆற்றல், கால்சியம், இரும்புச்சத்து மற்றும் பிரீபயாடிக் நார்ச்சத்து தரும் குளூட்டன் இல்லாத பாரம்பரியச் சிறுதானியங்கள்.',
    bannerImage: '/images/banners/millets.webp',
    keywords: ['சிறுதானியங்கள்', 'கேழ்வரகு', 'கம்பு', 'தினை'],
  },
  pulses: {
    slug: 'pulses',
    name: 'பருப்பு வகைகள்',
    description:
      'தாவரப் புரதம், இரும்புச்சத்து, ஃபோலேட் மற்றும் இதயத்திற்கு நன்மை தரும் நார்ச்சத்து நிறைந்த கொண்டைக்கடலை, பயறு மற்றும் பருப்பு வகைகள்.',
    bannerImage: '/images/banners/pulses.webp',
    keywords: ['பருப்பு வகைகள்', 'கொண்டைக்கடலை', 'தாவரப் புரதம்', 'நார்ச்சத்து'],
  },
  dairy: {
    slug: 'dairy',
    name: 'பால் & பால் பொருட்கள்',
    description:
      'புரோபயாடிக் தயிர், கிரீக் யோகர்ட், மோர் மற்றும் தூய பால் பொருட்கள் கால்சியத்தையும் முழுப் புரதத்தையும் வழங்குகின்றன.',
    bannerImage: '/images/banners/dairy.webp',
    keywords: ['பால் பொருட்கள்', 'தயிர்', 'புரோபயாடிக்', 'கால்சியம்'],
  },
  seeds: {
    slug: 'seeds',
    name: 'சத்து விதைகள்',
    description:
      'ஒமேகா-3, மெக்னீசியம், துத்தநாகம் மற்றும் லிக்னன்கள் நிறைந்த சியா, ஆளி, பூசணி, சூரியகாந்தி மற்றும் எள் விதைகள்.',
    bannerImage: '/images/banners/seeds.webp',
    keywords: ['சத்து விதைகள்', 'சியா விதை', 'ஆளி விதை', 'பூசணி விதை', 'எள்'],
  },
  sprouts: {
    slug: 'sprouts',
    name: 'முளைகட்டிய தானியங்கள்',
    description:
      'உயிருள்ள செரிமான நொதிகள், வைட்டமின் C மற்றும் எளிதில் உறிஞ்சப்படும் நுண்ணூட்டச்சத்துக்கள் நிறைந்த முளைகள்.',
    bannerImage: '/images/banners/sprouts.webp',
    keywords: ['முளைகட்டிய தானியங்கள்', 'பாசிப்பயறு முளைகள்', 'நொதிகள்'],
  },
  'grains-cereals': {
    slug: 'grains-cereals',
    name: 'தானியங்கள்',
    description:
      'பீட்டா-குளுக்கன், நார்ச்சத்து மற்றும் சீரான ஆற்றல் தரும் ஓட்ஸ், குயினோவா மற்றும் பழுப்பு அரிசி போன்ற முழு தானியங்கள்.',
    bannerImage: '/images/banners/grains-cereals.webp',
    keywords: ['முழு தானியங்கள்', 'ஓட்ஸ்', 'குயினோவா', 'பழுப்பு அரிசி'],
  },
  groceries: {
    slug: 'groceries',
    name: 'மளிகைப் பொருட்கள்',
    description:
      'முழு கோதுமை, பாசுமதி அரிசி மற்றும் அன்றாட சத்தான வீட்டுச் சமையலுக்கான இயற்கை மளிகை அடிப்படைகள்.',
    bannerImage: '/images/banners/groceries.webp',
    keywords: ['மளிகைப் பொருட்கள்', 'முழு கோதுமை', 'பாசுமதி அரிசி'],
  },
  'nuts-seeds': {
    slug: 'nuts-seeds',
    name: 'உலர் பழங்கள் & கொட்டைகள்',
    description:
      'நல்ல நிறைவுறா கொழுப்பு, வைட்டமின் E மற்றும் மூளை ஊட்டச்சத்து தரும் பாதாம், வால்நட், பிஸ்தா மற்றும் முந்திரி.',
    bannerImage: '/images/banners/nuts-seeds.webp',
    keywords: ['உலர் பழங்கள்', 'பாதாம்', 'வால்நட்', 'பிஸ்தா', 'முந்திரி'],
  },
  fishes: {
    slug: 'fishes',
    name: 'மீன் & கடல் உணவுகள்',
    description:
      'ஒமேகா-3 கொழுப்பு அமிலங்கள் EPA/DHA, முழுப் புரதம், செலினியம் மற்றும் வைட்டமின் D நிறைந்த மீன்கள்.',
    bannerImage: '/images/banners/fishes.webp',
    keywords: ['மீன்கள்', 'சால்மன்', 'ஒமேகா 3', 'புரதம்'],
  },
  meats: {
    slug: 'meats',
    name: 'இறைச்சி & கோழி',
    description:
      'முழு அமினோ அமிலங்கள், ஹீம் இரும்பு, துத்தநாகம் மற்றும் வைட்டமின் B12 தரும் கொழுப்பு குறைந்த கோழி மற்றும் புரத உணவுகள்.',
    bannerImage: '/images/banners/meats.webp',
    keywords: ['கோழி இறைச்சி', 'சிக்கன் மார்பு இறைச்சி', 'கொழுப்பு குறைந்த புரதம்'],
  },
  eggs: {
    slug: 'eggs',
    name: 'முட்டை',
    description:
      'உயர் உயிரியல் புரதம், மூளைக்கு உதவும் கோலின் மற்றும் கண்களுக்கான லூட்டின் தரும் முழுமையான உணவு.',
    bannerImage: '/images/banners/eggs.webp',
    keywords: ['முட்டை', 'முழுப் புரதம்', 'கோலின்'],
  },
  'cooking-oils': {
    slug: 'cooking-oils',
    name: 'சமையல் எண்ணெய்கள்',
    description:
      'பாலிபீனால்கள் மற்றும் ஆரோக்கியக் கொழுப்புகள் தரும் எக்ஸ்ட்ரா விர்ஜின் ஆலிவ் எண்ணெய் மற்றும் செக்கு எண்ணெய்கள்.',
    bannerImage: '/images/banners/cooking-oils.webp',
    keywords: ['சமையல் எண்ணெய்', 'ஆலிவ் எண்ணெய்', 'ஆரோக்கியக் கொழுப்பு'],
  },
  beverages: {
    slug: 'beverages',
    name: 'ஆரோக்கிய பானங்கள்',
    description:
      'சர்க்கரை சேர்க்காத கிரீன் டீ, மூலிகை பானங்கள் மற்றும் இயற்கையான நீரேற்ற பானங்கள்.',
    bannerImage: '/images/banners/beverages.webp',
    keywords: ['ஆரோக்கிய பானங்கள்', 'கிரீன் டீ', 'நீரேற்றம்'],
  },
  sweeteners: {
    slug: 'sweeteners',
    name: 'இயற்கை இனிப்புகள்',
    description:
      'தூய தேன் மற்றும் சுத்திகரிக்கப்படாத பாரம்பரிய இனிப்புகளின் சமச்சீரான மற்றும் அளவான தேர்வுகள்.',
    bannerImage: '/images/banners/sweeteners.webp',
    keywords: ['இயற்கை இனிப்பு', 'தேன்', 'கருப்பட்டி'],
  },
  spices: {
    slug: 'spices',
    name: 'மசாலா & மூலிகைகள்',
    description:
      'ஆன்டிஆக்ஸிடன்ட் மற்றும் செரிமான சக்தியை அதிகரிக்கும் மஞ்சள், இஞ்சி, பூண்டு, இலவங்கப்பட்டை மற்றும் கருமிளகு.',
    bannerImage: '/images/banners/spices.webp',
    keywords: ['மசாலா', 'மஞ்சள்', 'இஞ்சி', 'பூண்டு', 'கருமிளகு'],
  },
};

const TA_FOOD_GUIDES = foodGuidesTaRaw as Record<string, TamilFoodGuideOverride>;
const EN_DETAILS = productDetailsRaw as Record<string, Record<string, unknown>>;

export function getAllTamilCategorySlugs(): string[] {
  return Object.keys(TA_CATEGORIES_META);
}

export function getTamilCategoryMeta(slug: string): TamilCategoryMeta | undefined {
  return TA_CATEGORIES_META[String(slug || '').toLowerCase().trim()];
}

export function getTamilCategoryFoods(categorySlug: string): TamilCategoryFoodCard[] {
  const cleanSlug = String(categorySlug || '').toLowerCase().trim();
  const cards: TamilCategoryFoodCard[] = [];

  for (const [id, guide] of Object.entries(TA_FOOD_GUIDES)) {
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

  return cards.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'ta'));
}

export function getTamilCategoryLinks(): Array<{ slug: string; name: string; count: number }> {
  const counts: Record<string, number> = {};
  for (const guide of Object.values(TA_FOOD_GUIDES)) {
    counts[guide.categorySlug] = (counts[guide.categorySlug] || 0) + 1;
  }
  return Object.values(TA_CATEGORIES_META).map((meta) => ({
    slug: meta.slug,
    name: meta.name,
    count: counts[meta.slug] || 0,
  }));
}
