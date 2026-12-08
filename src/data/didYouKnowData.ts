export interface DidYouKnowFact {
  id: string;
  category: string;
  foodName: string;
  badge: string;
  fact: string;
  image: string;
  foodUrl?: string;
  nutrientTag?: string;
}

export const CATEGORY_DID_YOU_KNOW_DATA: Record<string, DidYouKnowFact[]> = {
  vegetables: [
    {
      id: 'veg-carrot-beta-carotene',
      category: 'vegetables',
      foodName: 'Carrot',
      badge: 'Beta-Carotene Synergy',
      nutrientTag: 'Provitamin A',
      fact: 'Carrots are packed with beta-carotene, which your body turns into Vitamin A. Cooking carrots lightly with a splash of healthy olive oil or ghee enhances beta-carotene absorption by up to 300%!',
      image: '/vegetables/images/carrot.webp',
      foodUrl: '/healthy-foods/vegetables/carrot',
    },
    {
      id: 'veg-spinach-lutein',
      category: 'vegetables',
      foodName: 'Spinach (Palak)',
      badge: 'Macular Protection',
      nutrientTag: 'Lutein & Zeaxanthin',
      fact: 'Popeye was onto something—spinach is loaded with lutein and zeaxanthin, protective carotenoids that accumulate in your retina to shield against high-energy blue light and oxidative stress.',
      image: '/vegetables/images/spinach.webp',
      foodUrl: '/healthy-foods/vegetables/spinach',
    },
    {
      id: 'veg-broccoli-sulforaphane',
      category: 'vegetables',
      foodName: 'Broccoli',
      badge: 'Cellular Detox',
      nutrientTag: 'Sulforaphane',
      fact: 'Chewing raw or lightly steamed broccoli activates myrosinase enzymes to release sulforaphane, one of nature’s most potent activators of the Nrf2 cellular detoxification pathway.',
      image: '/vegetables/images/broccoli.webp',
      foodUrl: '/healthy-foods/vegetables/broccoli',
    },
    {
      id: 'veg-garlic-allicin',
      category: 'vegetables',
      foodName: 'Garlic',
      badge: '10-Minute Activation Rule',
      nutrientTag: 'Allicin & Bioflavonoids',
      fact: 'Allicin, garlic’s primary heart-protective compound, forms only after cell walls are crushed. Let chopped or minced garlic sit for 10 minutes before heating so heat-sensitive alliinase enzymes work completely.',
      image: '/vegetables/images/garlic.webp',
      foodUrl: '/healthy-foods/vegetables/garlic',
    },
    {
      id: 'veg-beetroot-nitric-oxide',
      category: 'vegetables',
      foodName: 'Beetroot',
      badge: 'Circulation & Stamina',
      nutrientTag: 'Dietary Nitrates',
      fact: 'Beetroots are exceptionally high in dietary nitrates, which your body converts to nitric oxide. This naturally dilates blood vessels, lowers systolic blood pressure, and improves athletic stamina.',
      image: '/vegetables/images/beetroot.webp',
      foodUrl: '/healthy-foods/vegetables/beetroot',
    },
    {
      id: 'veg-yellow-cooking-cucumber',
      category: 'vegetables',
      foodName: 'Dosakaya (Yellow Cucumber)',
      badge: 'Hydration & Fiber',
      nutrientTag: 'Bioactive Pectin',
      fact: 'Traditional Indian yellow cucumber (Dosakaya) is 95% water with soluble pectin and organic electrolytes, making it a natural cooling stomach cleanser in warm climates.',
      image: '/vegetables/images/dosakaya.webp',
      foodUrl: '/healthy-foods/vegetables/dosakaya',
    },
  ],

  greens: [
    {
      id: 'greens-moringa-multivitamin',
      category: 'greens',
      foodName: 'Moringa Leaves (Murungai Keerai)',
      badge: 'Botanical Multivitamin',
      nutrientTag: 'Bioactive Iron & Calcium',
      fact: 'Fresh moringa leaves contain 7 times more Vitamin C than oranges, 4 times more calcium than cow milk, and are brimming with essential amino acids and plant quercetin.',
      image: '/greens/images/moringa-leaves.webp',
      foodUrl: '/healthy-foods/greens/moringa-leaves',
    },
    {
      id: 'greens-fenugreek-glucose',
      category: 'greens',
      foodName: 'Fenugreek Leaves (Methi / Vendhaya Keerai)',
      badge: 'Metabolic & Blood Sugar',
      nutrientTag: 'Galactomannan Fiber',
      fact: 'Fenugreek leaves contain unique soluble galactomannan fibers that slow down digestion and glucose absorption, aiding natural insulin sensitivity after meals.',
      image: '/greens/images/fenugreek-leaves.webp',
      foodUrl: '/healthy-foods/greens/fenugreek-leaves',
    },
  ],

  fruits: [
    {
      id: 'fruit-blueberry-neuroprotection',
      category: 'fruits',
      foodName: 'Blueberries',
      badge: 'Brain Synergy',
      nutrientTag: 'Anthocyanins',
      fact: 'Anthocyanins in blueberries can cross the blood-brain barrier to localize in brain regions responsible for memory and executive function, enhancing neural communication.',
      image: '/fruits/images/blueberry.webp',
      foodUrl: '/healthy-foods/fruits/blueberry',
    },
    {
      id: 'fruit-avocado-nutrient-booster',
      category: 'fruits',
      foodName: 'Avocado',
      badge: 'Nutrient Multiplier',
      nutrientTag: 'Monounsaturated Fats',
      fact: 'Adding half an avocado to a green salad increases the absorption of fat-soluble carotenoids (beta-carotene and lutein) from other vegetables by up to 15 times!',
      image: '/fruits/images/avocado.webp',
      foodUrl: '/healthy-foods/fruits/avocado',
    },
    {
      id: 'fruit-amla-vitamin-c',
      category: 'fruits',
      foodName: 'Indian Gooseberry (Amla)',
      badge: '20x Vitamin C',
      nutrientTag: 'Ascorbic Acid & Tannins',
      fact: 'A single small Indian gooseberry contains as much Vitamin C as 20 whole oranges, and its dense tannin complex prevents heat degradation during traditional cooking.',
      image: '/fruits/images/amla.webp',
      foodUrl: '/healthy-foods/fruits/amla',
    },
    {
      id: 'fruit-ice-apple-hydration',
      category: 'fruits',
      foodName: 'Ice Apple (Nungu)',
      badge: 'Summer Cooling Jelly',
      nutrientTag: 'Bio-Electrolytes',
      fact: 'Translucent ice apple seeds from the palmyra palm are packed with mineral-dense natural electrolytes and water that gently calm summer prickly heat and digestive acidity.',
      image: '/fruits/images/ice-apple.webp',
      foodUrl: '/healthy-foods/fruits/ice-apple',
    },
  ],

  'nuts-seeds': [
    {
      id: 'nut-walnut-ala-omega3',
      category: 'nuts-seeds',
      foodName: 'Walnut',
      badge: 'Brain Architecture',
      nutrientTag: 'Plant Omega-3 ALA',
      fact: 'Walnuts look like miniature brains and happen to be the only tree nut with significant amounts of plant-based ALA Omega-3 fatty acids (2.5g per serving), supporting cognitive vitality.',
      image: '/nuts-seeds/images/walnuts.webp',
      foodUrl: '/healthy-foods/nuts-seeds/walnut',
    },
    {
      id: 'nut-almond-soaking-benefit',
      category: 'nuts-seeds',
      foodName: 'Almonds',
      badge: 'Overnight Soaking',
      nutrientTag: 'Vitamin E & Magnesium',
      fact: 'Soaking raw almonds in water overnight neutralizes enzyme inhibitors and phytic acid, making rich Vitamin E, zinc, and magnesium significantly easier for your gut to absorb.',
      image: '/nuts-seeds/images/almonds.webp',
      foodUrl: '/healthy-foods/nuts-seeds/almond',
    },
  ],

  seeds: [
    {
      id: 'seed-chia-hydrophilic',
      category: 'seeds',
      foodName: 'Chia Seeds',
      badge: 'Soluble Gel Matrix',
      nutrientTag: 'Prebiotic Mucilage',
      fact: 'Chia seeds can absorb up to 12 times their weight in liquid, forming a soluble mucilage gel that slows carbohydrate digestion and promotes lasting satiety and hydration.',
      image: '/seeds/images/chia-seeds.webp',
      foodUrl: '/healthy-foods/seeds/chia-seeds',
    },
    {
      id: 'seed-flax-grind-rule',
      category: 'seeds',
      foodName: 'Flaxseeds',
      badge: 'Freshly Ground Advantage',
      nutrientTag: 'Lignans & ALA',
      fact: 'Whole flaxseeds pass through your digestive tract undigested due to their tough seed coat. Always grind flaxseeds fresh before consumption to release their heart-healthy lignans and omega-3s.',
      image: '/seeds/images/flax-seeds.webp',
      foodUrl: '/healthy-foods/seeds/flax-seeds',
    },
  ],

  eggs: [
    {
      id: 'egg-yolk-choline-brain',
      category: 'eggs',
      foodName: 'Whole Egg (Yolk)',
      badge: 'Choline Master',
      nutrientTag: 'Choline & Lutein',
      fact: 'Don’t skip the yolk! Egg yolks contain almost all of the egg’s fat-soluble vitamins and are nature’s richest dietary source of choline, essential for acetylcholine neurotransmitter synthesis.',
      image: '/eggs/images/pasture-raised-egg.webp',
      foodUrl: '/healthy-foods/eggs',
    },
  ],

  fishes: [
    {
      id: 'fish-salmon-astaxanthin',
      category: 'fishes',
      foodName: 'Wild Salmon',
      badge: 'Astaxanthin Shield',
      nutrientTag: 'Astaxanthin & Omega-3',
      fact: 'The vibrant pink hue of wild salmon comes from astaxanthin, a marine carotenoid antioxidant 6,000 times more potent than Vitamin C at quenching cellular singlet oxygen molecules.',
      image: '/fishes/images/salmon.webp',
      foodUrl: '/healthy-foods/fishes/salmon',
    },
    {
      id: 'fish-spiny-loach-calcium',
      category: 'fishes',
      foodName: 'Spiny Loach (Ayirai Meen)',
      badge: 'Whole Fish Calcium',
      nutrientTag: 'Phosphorus & Iron',
      fact: 'Cooked whole with its delicate soft bones, freshwater Ayirai meen provides over 280mg of bioavailable calcium per serving along with marine phospholipids that nourish joint resilience.',
      image: '/fishes/images/spiny-loach.webp',
      foodUrl: '/healthy-foods/fishes/spiny-loach',
    },
  ],

  millets: [
    {
      id: 'millet-ragi-calcium-giant',
      category: 'millets',
      foodName: 'Finger Millet (Ragi)',
      badge: 'Plant Calcium Giant',
      nutrientTag: '344mg Calcium / 100g',
      fact: 'Finger millet (Ragi) contains 344mg of calcium per 100g—over three times more calcium than an equivalent volume of whole cow milk, making it exceptional for skeletal density.',
      image: '/millets/images/finger-millet.webp',
      foodUrl: '/healthy-foods/millets/finger-millet',
    },
  ],

  pulses: [
    {
      id: 'pulse-lentil-soaking',
      category: 'pulses',
      foodName: 'Lentils & Dals',
      badge: 'Phytase Activation',
      nutrientTag: 'Pre-Soaking Rule',
      fact: 'Soaking dry lentils for 4 to 8 hours activates dormant phytase enzymes, breaking down phytic acid and oligosaccharides. This prevents digestive gas and triples non-heme iron absorption.',
      image: '/pulses/images/masoor-dal.webp',
      foodUrl: '/healthy-foods/pulses',
    },
  ],

  spices: [
    {
      id: 'spice-turmeric-piperine',
      category: 'spices',
      foodName: 'Turmeric + Black Pepper',
      badge: '2000% Bioavailability',
      nutrientTag: 'Curcumin & Piperine',
      fact: 'Curcumin in turmeric has naturally poor intestinal absorption. Adding even a pinch of black pepper (piperine) inhibits hepatic glucuronidation, increasing curcumin bioavailability by up to 2,000%!',
      image: '/spices/images/turmeric.webp',
      foodUrl: '/healthy-foods/spices',
    },
  ],

  'grains-cereals': [
    {
      id: 'grains-barley-beta-glucan',
      category: 'grains-cereals',
      foodName: 'Barley (Jau)',
      badge: 'Cholesterol Clearing',
      nutrientTag: 'Beta-Glucan Fiber',
      fact: 'Whole barley is loaded with beta-glucan, a viscous soluble fiber scientifically shown to bind dietary cholesterol in the digestive tract and flush it naturally before absorption.',
      image: '/grains-cereals/images/barley.webp',
      foodUrl: '/healthy-foods/grains-cereals/barley',
    },
    {
      id: 'grain-oats-beta-glucan',
      category: 'grains-cereals',
      foodName: 'Whole Oats',
      badge: 'Avenanthramides Shield',
      nutrientTag: 'Soluble Beta-Glucan',
      fact: 'Oats contain a gel-forming soluble fiber known as beta-glucan, which binds cholesterol-rich bile acids in the small intestine, prompting your liver to clear LDL from the bloodstream.',
      image: '/grains-cereals/images/oats.webp',
      foodUrl: '/healthy-foods/grains-cereals/oats',
    },
  ],

  dairy: [
    {
      id: 'dairy-curd-probiotic',
      category: 'dairy',
      foodName: 'Cultured Curd / Yogurt',
      badge: 'Live Probiotics',
      nutrientTag: 'Lactobacillus Cultures',
      fact: 'Traditional fermented curd provides billions of live lactic acid bacteria that fortify the gut barrier, synthesize Vitamin B12, and naturally pre-digest lactose for effortless digestion.',
      image: '/dairy/images/plain-curd.webp',
      foodUrl: '/healthy-foods/dairy',
    },
    {
      id: 'dairy-colostrum-immunoglobulins',
      category: 'dairy',
      foodName: 'Colostrum Milk (Seem Paal)',
      badge: 'Passive Immune Antibodies',
      nutrientTag: 'Immunoglobulins & Lactoferrin',
      fact: 'Colostrum milk supplies concentrated immunoglobulins (IgG) and lactoferrin, bio-identical proteins that gently seal and heal the intestinal epithelial lining and bolster cellular immunity.',
      image: '/dairy/images/colostrum-milk.webp',
      foodUrl: '/healthy-foods/dairy/colostrum-milk',
    },
  ],

  'cooking-oils': [
    {
      id: 'oil-cold-pressed-polyphenols',
      category: 'cooking-oils',
      foodName: 'Cold-Pressed Oils',
      badge: 'Unrefined Purity',
      nutrientTag: 'Natural Tocopherols',
      fact: 'Cold-pressed extraction operates below 45°C without harsh chemical solvents, preserving 100% of the seed’s natural Vitamin E and anti-inflammatory polyphenols.',
      image: '/cooking-oils/images/groundnut-oil.webp',
      foodUrl: '/healthy-foods/cooking-oils',
    },
  ],

  beverages: [
    {
      id: 'bev-palm-nectar-sap',
      category: 'beverages',
      foodName: 'Fresh Palm Nectar (Pathaneer)',
      badge: 'Living Plant Sap',
      nutrientTag: 'Electrolytes & Vitamin C',
      fact: 'Pure unfermented morning palm nectar (Pathaneer) tapped from the palmyra tree is an alkaline tonic bursting with bio-active potassium, iron, and prebiotic sugars that calm metabolic heat.',
      image: '/beverages/images/palm-nectar.webp',
      foodUrl: '/healthy-foods/beverages/palm-nectar',
    },
  ],

  meats: [
    {
      id: 'meats-chicken-breast-lean-protein',
      category: 'meats',
      foodName: 'Chicken Breast',
      badge: 'Lean Muscle Protein & Niacin',
      nutrientTag: 'Complete Protein & Vitamin B3',
      fact: 'Skinless chicken breast delivers 31g of high-biological-value protein per 100g with virtually zero carbohydrates, providing essential niacin (B3) to convert dietary food into active cellular energy.',
      image: '/meats/images/chicken-breast.webp',
      foodUrl: '/healthy-foods/meats/chicken-breast',
    },
  ],

  sprouts: [
    {
      id: 'sprouts-broccoli-sulforaphane',
      category: 'sprouts',
      foodName: 'Broccoli Sprouts',
      badge: 'Sulforaphane Powerhouse',
      nutrientTag: 'Glucoraphanin & Sulforaphane',
      fact: 'Broccoli sprouts contain 20 to 50 times the concentration of glucoraphanin found in mature broccoli heads, which activates your body’s Nrf2 cellular detoxification pathway.',
      image: '/sprouts/images/broccoli-sprouts.webp',
      foodUrl: '/healthy-foods/sprouts/broccoli-sprouts',
    },
    {
      id: 'sprouts-palmyra-panangkilangu',
      category: 'sprouts',
      foodName: 'Palmyra Sprout (Panangkilangu)',
      badge: 'High Satiety Prebiotic',
      nutrientTag: 'Fiber & Iron',
      fact: 'Panangkilangu is a slow-digesting subterranean palm sprout packing over 5g of dietary prebiotic fiber per 100g, supporting sustained insulin sensitivity and digestive regularity.',
      image: '/sprouts/images/palmyra-sprout.webp',
      foodUrl: '/healthy-foods/sprouts/palmyra-sprout',
    },
  ],

  sweeteners: [
    {
      id: 'sweeteners-palm-jaggery-iron',
      category: 'sweeteners',
      foodName: 'Palm Jaggery (Karupatti)',
      badge: 'Low Glycemic & Mineral-Rich',
      nutrientTag: 'Organic Iron & Potassium',
      fact: 'Traditional palm jaggery is unrefined and alkaline, with a much lower glycemic index than refined white sugar, plus natural iron and potassium that nourish respiratory health.',
      image: '/sweeteners/images/palm-jaggery.webp',
      foodUrl: '/healthy-foods/sweeteners/palm-jaggery',
    },
  ],

  groceries: [
    {
      id: 'groceries-brown-rice-bran',
      category: 'groceries',
      foodName: 'Brown Rice',
      badge: 'Whole Grain Fiber',
      nutrientTag: 'B-Complex & Minerals',
      fact: 'Unlike polished white rice, brown rice retains both its nutrient-dense germ and fiber-rich aleurone bran layer, providing 300% more magnesium and sustained glycemic release.',
      image: '/groceries/images/brown-rice.webp',
      foodUrl: '/healthy-foods/groceries/brown-rice',
    },
  ],
};

/**
 * Normalizes a category identifier from path, title, or slug.
 */
export function normalizeCategoryKey(rawCategory?: string): string {
  if (!rawCategory || rawCategory === 'all') return 'all';
  const clean = rawCategory.toLowerCase().trim();

  if (clean.includes('green') || clean.includes('spinach') || clean.includes('keerai') || clean.includes('leaf')) return 'greens';
  if (clean.includes('fruit') && !clean.includes('dry')) return 'fruits';
  if (clean.includes('sprout') || clean.includes('microgreen')) return 'sprouts';
  if (clean.includes('dry') && clean.includes('fruit')) return 'nuts-seeds';
  if (clean.includes('seed') && !clean.includes('nut')) return 'seeds';
  if (clean.includes('nut') || clean.includes('seed')) return 'nuts-seeds';
  if (clean.includes('oil') || clean.includes('fat')) return 'cooking-oils';
  if (clean.includes('cereal') || clean.includes('grain')) return 'grains-cereals';
  if (clean.includes('millet')) return 'millets';
  if (clean.includes('pulse') || clean.includes('dal') || clean.includes('legume')) return 'pulses';
  if (clean.includes('spice') || clean.includes('herb')) return 'spices';
  if (clean.includes('sweet') || clean.includes('honey') || clean.includes('jaggery')) return 'sweeteners';
  if (clean.includes('grocery') || clean.includes('groceries') || clean.includes('pantry')) return 'groceries';
  if (clean.includes('meat') || clean.includes('poultry') || clean.includes('chicken') || clean.includes('mutton')) return 'meats';
  if (clean.includes('egg')) return 'eggs';
  if (clean.includes('fish') || clean.includes('seafood')) return 'fishes';
  if (clean.includes('dairy') || clean.includes('milk') || clean.includes('curd')) return 'dairy';
  if (clean.includes('bev') || clean.includes('tea') || clean.includes('drink')) return 'beverages';
  if (clean.includes('veg')) return 'vegetables';

  return 'all';
}

/**
 * Returns all facts across all categories.
 */
export function getAllFacts(): DidYouKnowFact[] {
  return Object.values(CATEGORY_DID_YOU_KNOW_DATA).flat();
}

/**
 * Retrieves all facts for a category (or all facts if 'all' or unknown).
 */
export function getFactsForCategory(category?: string): DidYouKnowFact[] {
  const key = normalizeCategoryKey(category);
  if (key === 'all') {
    return getAllFacts();
  }
  return CATEGORY_DID_YOU_KNOW_DATA[key] || getAllFacts();
}

/**
 * Calculates deterministic daily index based on day-of-year.
 */
export function getDailyFactIndex(totalCount: number, date = new Date()): number {
  if (totalCount <= 0) return 0;
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  return dayOfYear % totalCount;
}
