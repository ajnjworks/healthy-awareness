import didYouKnowHiRaw from './locales/hi/didYouKnowHi.json';
import didYouKnowTaRaw from './locales/ta/didYouKnowTa.json';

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
      foodName: 'Moringa Leaves',
      badge: 'Botanical Multivitamin',
      nutrientTag: 'Bioactive Iron & Calcium',
      fact: 'Fresh moringa leaves contain 7 times more Vitamin C than oranges, 4 times more calcium than cow milk, and are brimming with essential amino acids and plant quercetin.',
      image: '/greens/images/moringa-leaves.webp',
      foodUrl: '/healthy-foods/greens/moringa-leaves',
    },
    {
      id: 'greens-fenugreek-glucose',
      category: 'greens',
      foodName: 'Fenugreek Leaves',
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
      foodName: 'Ice Apple (Palmyra Fruit)',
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
      foodName: 'Spiny Loach Fish',
      badge: 'Whole Fish Calcium',
      nutrientTag: 'Phosphorus & Iron',
      fact: 'Cooked whole with its delicate soft bones, freshwater spiny loach provides over 280mg of bioavailable calcium per serving along with marine phospholipids that nourish joint resilience.',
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
      foodName: 'Fresh Palm Nectar',
      badge: 'Living Plant Sap',
      nutrientTag: 'Electrolytes & Vitamin C',
      fact: 'Pure unfermented morning palm nectar tapped from the palmyra tree is an alkaline tonic bursting with bio-active potassium, iron, and prebiotic sugars that calm metabolic heat.',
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
      foodName: 'Palmyra Sprout',
      badge: 'High Satiety Prebiotic',
      nutrientTag: 'Fiber & Iron',
      fact: 'Palmyra sprout is a slow-digesting subterranean palm sprout packing over 5g of dietary prebiotic fiber per 100g, supporting sustained insulin sensitivity and digestive regularity.',
      image: '/sprouts/images/palmyra-sprout.webp',
      foodUrl: '/healthy-foods/sprouts/palmyra-sprout',
    },
  ],

  sweeteners: [
    {
      id: 'sweeteners-palm-jaggery-iron',
      category: 'sweeteners',
      foodName: 'Palmyra Palm Jaggery',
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

export const CATEGORY_DID_YOU_KNOW_ES: Record<string, DidYouKnowFact[]> = {
  vegetables: [
    {
      id: 'veg-carrot-beta-carotene',
      category: 'vegetables',
      foodName: 'Zanahoria',
      badge: 'Sinergia Betacaroteno',
      nutrientTag: 'Provitamina A',
      fact: 'Las zanahorias son ricas en betacaroteno, que el cuerpo transforma en vitamina A. Cocinarlas ligeramente con un toque de aceite de oliva virgen extra aumenta su absorción hasta en un 300 %.',
      image: '/vegetables/images/carrot.webp',
      foodUrl: '/healthy-foods/vegetables/carrot',
    },
    {
      id: 'veg-spinach-lutein',
      category: 'vegetables',
      foodName: 'Espinaca',
      badge: 'Protección Ocular',
      nutrientTag: 'Luteína y Zeaxantina',
      fact: 'La espinaca aporta abundante luteína y zeaxantina, carotenoides protectores que se concentran en la retina para filtrar la luz azul de alta energía y combatir el estrés oxidativo.',
      image: '/vegetables/images/spinach.webp',
      foodUrl: '/healthy-foods/vegetables/spinach',
    },
    {
      id: 'veg-broccoli-sulforaphane',
      category: 'vegetables',
      foodName: 'Brócoli',
      badge: 'Detox Celular',
      nutrientTag: 'Sulforafano',
      fact: 'Masticar brócoli crudo o cocido suavemente al vapor activa la enzima mirosinasa y libera sulforafano, uno de los activadores naturales más potentes de la vía de defensa celular Nrf2.',
      image: '/vegetables/images/broccoli.webp',
      foodUrl: '/healthy-foods/vegetables/broccoli',
    },
    {
      id: 'veg-garlic-allicin',
      category: 'vegetables',
      foodName: 'Ajo',
      badge: 'Regla de 10 Minutos',
      nutrientTag: 'Alicina y Bioflavonoides',
      fact: 'La alicina, el principal compuesto cardioprotector del ajo, se forma tras triturar sus células. Deja reposar el ajo picado 10 minutos antes de cocinarlo para activar toda su enzima alinasa.',
      image: '/vegetables/images/garlic.webp',
      foodUrl: '/healthy-foods/vegetables/garlic',
    },
    {
      id: 'veg-beetroot-nitric-oxide',
      category: 'vegetables',
      foodName: 'Remolacha',
      badge: 'Circulación y Vigor',
      nutrientTag: 'Nitratos Naturales',
      fact: 'La remolacha es muy rica en nitratos naturales que el cuerpo convierte en óxido nítrico, ayudando a dilatar los vasos sanguíneos, favorecer la presión arterial y mejorar la resistencia física.',
      image: '/vegetables/images/beetroot.webp',
      foodUrl: '/healthy-foods/vegetables/beetroot',
    },
    {
      id: 'veg-yellow-cooking-cucumber',
      category: 'vegetables',
      foodName: 'Pepino Amarillo',
      badge: 'Hidratación y Fibra',
      nutrientTag: 'Pectina Bioactiva',
      fact: 'El pepino amarillo tradicional es 95 % agua con pectina soluble y electrolitos orgánicos, ofreciendo un efecto refrescante y digestivo suave ideal para días calurosos.',
      image: '/vegetables/images/dosakaya.webp',
      foodUrl: '/healthy-foods/vegetables/dosakaya',
    },
  ],
  greens: [
    {
      id: 'greens-moringa-multivitamin',
      category: 'greens',
      foodName: 'Hojas de Moringa',
      badge: 'Multivitamínico Vegetal',
      nutrientTag: 'Hierro y Calcio',
      fact: 'Las hojas frescas de moringa aportan 7 veces más vitamina C que las naranjas y 4 veces más calcio que la leche, además de aminoácidos esenciales y quercetina antioxidante.',
      image: '/greens/images/moringa-leaves.webp',
      foodUrl: '/healthy-foods/greens/moringa-leaves',
    },
    {
      id: 'greens-fenugreek-glucose',
      category: 'greens',
      foodName: 'Hojas de Fenogreco',
      badge: 'Equilibrio Glucémico',
      nutrientTag: 'Fibra Galactomanano',
      fact: 'Las hojas de fenogreco contienen fibras solubles de galactomanano que ralentizan la digestión y la absorción de glucosa, favoreciendo la sensibilidad natural a la insulina.',
      image: '/greens/images/fenugreek-leaves.webp',
      foodUrl: '/healthy-foods/greens/fenugreek-leaves',
    },
  ],
  fruits: [
    {
      id: 'fruit-blueberry-neuroprotection',
      category: 'fruits',
      foodName: 'Arándanos',
      badge: 'Sinergia Cerebral',
      nutrientTag: 'Antocianinas',
      fact: 'Las antocianinas de los arándanos pueden cruzar la barrera hematoencefálica y concentrarse en regiones cerebrales ligadas a la memoria y la función ejecutiva.',
      image: '/fruits/images/blueberry.webp',
      foodUrl: '/healthy-foods/fruits/blueberry',
    },
    {
      id: 'fruit-avocado-nutrient-booster',
      category: 'fruits',
      foodName: 'Aguacate',
      badge: 'Multiplicador Nutritivo',
      nutrientTag: 'Grasas Monoinsaturadas',
      fact: 'Añadir medio aguacate a una ensalada verde multiplica hasta por 15 veces la absorción de carotenoides liposolubles como el betacaroteno y la luteína de otras verduras.',
      image: '/fruits/images/avocado.webp',
      foodUrl: '/healthy-foods/fruits/avocado',
    },
    {
      id: 'fruit-amla-vitamin-c',
      category: 'fruits',
      foodName: 'Grosella Espinosa India',
      badge: '20x Vitamina C',
      nutrientTag: 'Ácido Ascórbico y Taninos',
      fact: 'Una sola grosella espinosa india concentra tanta vitamina C como 20 naranjas enteras, y su complejo natural de taninos protege esta vitamina frente al calor.',
      image: '/fruits/images/amla.webp',
      foodUrl: '/healthy-foods/fruits/amla',
    },
    {
      id: 'fruit-ice-apple-hydration',
      category: 'fruits',
      foodName: 'Fruta de Palma de Hielo',
      badge: 'Hidratación Natural',
      nutrientTag: 'Bioelectrolitos',
      fact: 'Las semillas gelatinosas translúcidas de la palma de palmira están cargadas de agua pura y electrolitos minerales que refrescan el organismo y calman la acidez estomacal.',
      image: '/fruits/images/ice-apple.webp',
      foodUrl: '/healthy-foods/fruits/ice-apple',
    },
  ],
  'nuts-seeds': [
    {
      id: 'nut-walnut-ala-omega3',
      category: 'nuts-seeds',
      foodName: 'Nuez',
      badge: 'Salud Cerebral',
      nutrientTag: 'Omega-3 Vegetal ALA',
      fact: 'Las nueces destacan entre los frutos secos por aportar cantidades significativas de ácido alfa-linolénico Omega-3 (2.5 g por porción), clave para la vitalidad cognitiva.',
      image: '/nuts-seeds/images/walnuts.webp',
      foodUrl: '/healthy-foods/nuts-seeds/walnuts',
    },
    {
      id: 'nut-almond-soaking-benefit',
      category: 'nuts-seeds',
      foodName: 'Almendras',
      badge: 'Remojo Nocturno',
      nutrientTag: 'Vitamina E y Magnesio',
      fact: 'Remojar almendras crudas en agua durante la noche reduce el ácido fítico e inhibidores enzimáticos, facilitando la absorción intestinal de vitamina E, zinc y magnesio.',
      image: '/nuts-seeds/images/almonds.webp',
      foodUrl: '/healthy-foods/nuts-seeds/almonds',
    },
  ],
  seeds: [
    {
      id: 'seed-chia-hydrophilic',
      category: 'seeds',
      foodName: 'Semillas de Chía',
      badge: 'Gel Prebiótico',
      nutrientTag: 'Mucílago Soluble',
      fact: 'Las semillas de chía pueden absorber hasta 12 veces su peso en líquido, creando un gel de fibra soluble que modera la digestión de carbohidratos y prolonga la saciedad.',
      image: '/seeds/images/chia-seeds.webp',
      foodUrl: '/healthy-foods/seeds/chia-seeds',
    },
    {
      id: 'seed-flax-grind-rule',
      category: 'seeds',
      foodName: 'Semillas de Lino',
      badge: 'Molido en Fresco',
      nutrientTag: 'Lignanos y ALA',
      fact: 'Las semillas de lino enteras atraviesan el tracto digestivo sin aprovecharse por su cubierta dura. Muélelas al momento de consumirlas para liberar lignanos y ácidos grasos Omega-3.',
      image: '/seeds/images/flax-seeds.webp',
      foodUrl: '/healthy-foods/seeds/flax-seeds',
    },
  ],
  eggs: [
    {
      id: 'egg-yolk-choline-brain',
      category: 'eggs',
      foodName: 'Huevo Entero (Yema)',
      badge: 'Fuente de Colina',
      nutrientTag: 'Colina y Luteína',
      fact: 'La yema concentra casi todas las vitaminas liposolubles del huevo y es una de las mejores fuentes naturales de colina, esencial para sintetizar acetilcolina en el cerebro.',
      image: '/eggs/images/pasture-raised-egg.webp',
      foodUrl: '/healthy-foods/eggs',
    },
  ],
  fishes: [
    {
      id: 'fish-salmon-astaxanthin',
      category: 'fishes',
      foodName: 'Salmón Silvestre',
      badge: 'Escudo Astaxantina',
      nutrientTag: 'Astaxantina y Omega-3',
      fact: 'El color rosado natural del salmón silvestre proviene de la astaxantina, un antioxidante marino miles de veces más activo que la vitamina C contra el oxígeno singlete celular.',
      image: '/fishes/images/salmon.webp',
      foodUrl: '/healthy-foods/fishes/salmon',
    },
    {
      id: 'fish-spiny-loach-calcium',
      category: 'fishes',
      foodName: 'Locha Espinosa',
      badge: 'Calcio Natural',
      nutrientTag: 'Fósforo y Hierro',
      fact: 'Preparado entero con sus finas espinas blandas, este pescado de agua dulce aporta más de 280 mg de calcio biodisponible por ración junto con fosfolípidos marinos.',
      image: '/fishes/images/spiny-loach.webp',
      foodUrl: '/healthy-foods/fishes/spiny-loach',
    },
  ],
  millets: [
    {
      id: 'millet-ragi-calcium-giant',
      category: 'millets',
      foodName: 'Mijo Rojo',
      badge: 'Gigante de Calcio',
      nutrientTag: '344 mg Calcio / 100 g',
      fact: 'El mijo rojo contiene 344 mg de calcio por cada 100 g, más del triple que un volumen equivalente de leche entera, siendo un excelente aliado para la densidad ósea.',
      image: '/millets/images/finger-millet.webp',
      foodUrl: '/healthy-foods/millets/finger-millet',
    },
  ],
  pulses: [
    {
      id: 'pulse-lentil-soaking',
      category: 'pulses',
      foodName: 'Lentejas y Legumbres',
      badge: 'Activación Enzimática',
      nutrientTag: 'Regla de Remojo',
      fact: 'Remojar las lentejas secas de 4 a 8 horas activa la enzima fitasa natural, reduciendo el ácido fítico y los oligosacáridos para mejorar la digestión y triplicar la absorción de hierro.',
      image: '/pulses/images/masoor-dal.webp',
      foodUrl: '/healthy-foods/pulses',
    },
  ],
  spices: [
    {
      id: 'spice-turmeric-piperine',
      category: 'spices',
      foodName: 'Cúrcuma + Pimienta Negra',
      badge: '2000 % Biodisponibilidad',
      nutrientTag: 'Curcumina y Piperina',
      fact: 'La curcumina se absorbe poco por sí sola; añadir una pizca de pimienta negra (piperina) multiplica hasta en un 2,000 % su biodisponibilidad en el organismo.',
      image: '/spices/images/turmeric.webp',
      foodUrl: '/healthy-foods/spices',
    },
  ],
  'grains-cereals': [
    {
      id: 'grains-barley-beta-glucan',
      category: 'grains-cereals',
      foodName: 'Cebada Integral',
      badge: 'Limpieza de Colesterol',
      nutrientTag: 'Fibra Betaglucano',
      fact: 'La cebada integral aporta abundante betaglucano, una fibra soluble viscosa que se une al colesterol dietético en el intestino para facilitar su eliminación natural.',
      image: '/grains-cereals/images/barley.webp',
      foodUrl: '/healthy-foods/grains-cereals/barley',
    },
    {
      id: 'grain-oats-beta-glucan',
      category: 'grains-cereals',
      foodName: 'Avena Integral',
      badge: 'Escudo Cardiovascular',
      nutrientTag: 'Betaglucano Soluble',
      fact: 'La avena forma un gel suave de betaglucanos en el intestino delgado que atrapa ácidos biliares ricos en colesterol y ayuda al hígado a reducir el colesterol LDL circulante.',
      image: '/grains-cereals/images/oats.webp',
      foodUrl: '/healthy-foods/grains-cereals/oats',
    },
  ],
  dairy: [
    {
      id: 'dairy-curd-probiotic',
      category: 'dairy',
      foodName: 'Yogur Natural Fermentado',
      badge: 'Probióticos Vivos',
      nutrientTag: 'Cultivos Lactobacillus',
      fact: 'El yogur tradicional aporta miles de millones de bacterias lácticas vivas que fortalecen la barrera intestinal, producen vitaminas del grupo B y facilitan la digestión de la lactosa.',
      image: '/dairy/images/plain-curd.webp',
      foodUrl: '/healthy-foods/dairy',
    },
    {
      id: 'dairy-colostrum-immunoglobulins',
      category: 'dairy',
      foodName: 'Leche de Calostro',
      badge: 'Anticuerpos Naturales',
      nutrientTag: 'Inmunoglobulinas y Lactoferrina',
      fact: 'La leche de calostro concentra inmunoglobulinas y lactoferrina, proteínas bioactivas que nutren la mucosa intestinal y respaldan las defensas celulares.',
      image: '/dairy/images/colostrum-milk.webp',
      foodUrl: '/healthy-foods/dairy/colostrum-milk',
    },
  ],
  'cooking-oils': [
    {
      id: 'oil-cold-pressed-polyphenols',
      category: 'cooking-oils',
      foodName: 'Aceites Prensados en Frío',
      badge: 'Pureza Sin Refinar',
      nutrientTag: 'Tocoferoles Naturales',
      fact: 'La extracción en frío trabaja por debajo de 45 °C sin solventes químicos agresivos, conservando íntegros la vitamina E natural y los polifenoles antiinflamatorios de cada semilla.',
      image: '/cooking-oils/images/groundnut-oil.webp',
      foodUrl: '/healthy-foods/cooking-oils',
    },
  ],
  beverages: [
    {
      id: 'bev-palm-nectar-sap',
      category: 'beverages',
      foodName: 'Néctar Fresco de Palma',
      badge: 'Savia Vegetal Viva',
      nutrientTag: 'Electrolitos y Vitamina C',
      fact: 'El néctar fresco matutino extraído de la palma de palmira sin fermentar es una bebida alcalina rica en potasio bioactivo, hierro y azúcares prebióticos naturales.',
      image: '/beverages/images/palm-nectar.webp',
      foodUrl: '/healthy-foods/beverages/palm-nectar',
    },
  ],
  meats: [
    {
      id: 'meats-chicken-breast-lean-protein',
      category: 'meats',
      foodName: 'Pechuga de Pollo',
      badge: 'Proteína Magra y Niacina',
      nutrientTag: 'Proteína Completa y B3',
      fact: 'La pechuga de pollo sin piel aporta 31 g de proteína de alto valor biológico por cada 100 g con aporte prácticamente nulo de carbohidratos y abundante vitamina B3 energética.',
      image: '/meats/images/chicken-breast.webp',
      foodUrl: '/healthy-foods/meats/chicken-breast',
    },
  ],
  sprouts: [
    {
      id: 'sprouts-broccoli-sulforaphane',
      category: 'sprouts',
      foodName: 'Brotes de Brócoli',
      badge: 'Fuente de Sulforafano',
      nutrientTag: 'Glucorafanina',
      fact: 'Los brotes tiernos de brócoli concentran entre 20 y 50 veces más glucorafanina que las flores maduras, activando con intensidad las enzimas celulares antioxidantes.',
      image: '/sprouts/images/broccoli-sprouts.webp',
      foodUrl: '/healthy-foods/sprouts/broccoli-sprouts',
    },
    {
      id: 'sprouts-palmyra-panangkilangu',
      category: 'sprouts',
      foodName: 'Brote de Palma',
      badge: 'Fibra Prebiótica',
      nutrientTag: 'Fibra y Hierro',
      fact: 'El brote subterráneo de palma aporta más de 5 g de fibra dietética prebiótica de liberación lenta por cada 100 g, ideal para la saciedad y el tránsito digestivo.',
      image: '/sprouts/images/palmyra-sprout.webp',
      foodUrl: '/healthy-foods/sprouts/palmyra-sprout',
    },
  ],
  sweeteners: [
    {
      id: 'sweeteners-palm-jaggery-iron',
      category: 'sweeteners',
      foodName: 'Azúcar de Palma Sin Refinar',
      badge: 'Rico en Minerales',
      nutrientTag: 'Hierro Orgánico y Potasio',
      fact: 'El azúcar integral de palma tradicional no se blanquea ni refina químicamente, conservando minerales traza como hierro y potasio con menor impacto glucémico que el azúcar blanco.',
      image: '/sweeteners/images/palm-jaggery.webp',
      foodUrl: '/healthy-foods/sweeteners/palm-jaggery',
    },
  ],
  groceries: [
    {
      id: 'groceries-brown-rice-bran',
      category: 'groceries',
      foodName: 'Arroz Integral',
      badge: 'Fibra de Grano Entero',
      nutrientTag: 'Complejo B y Minerales',
      fact: 'A diferencia del arroz blanco pulido, el arroz integral conserva su germen y capa de salvado, aportando un 300 % más de magnesio y una liberación de energía mucho más estable.',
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

  if (clean.includes('green') || clean.includes('spinach') || clean.includes('keerai') || clean.includes('leaf') || clean.includes('hoja') || clean.includes('espinaca')) return 'greens';
  if ((clean.includes('fruit') || clean.includes('fruta')) && !clean.includes('dry') && !clean.includes('seco')) return 'fruits';
  if (clean.includes('sprout') || clean.includes('microgreen') || clean.includes('brote') || clean.includes('microvegetal')) return 'sprouts';
  if ((clean.includes('dry') && clean.includes('fruit')) || clean.includes('fruto') || clean.includes('nuez')) return 'nuts-seeds';
  if ((clean.includes('seed') || clean.includes('semilla')) && !clean.includes('nut') && !clean.includes('fruto')) return 'seeds';
  if (clean.includes('nut') || clean.includes('seed') || clean.includes('semilla')) return 'nuts-seeds';
  if (clean.includes('oil') || clean.includes('fat') || clean.includes('aceite') || clean.includes('grasa')) return 'cooking-oils';
  if (clean.includes('cereal') || clean.includes('grain') || clean.includes('grano')) return 'grains-cereals';
  if (clean.includes('millet') || clean.includes('mijo')) return 'millets';
  if (clean.includes('pulse') || clean.includes('dal') || clean.includes('legume') || clean.includes('legumbre') || clean.includes('lenteja')) return 'pulses';
  if (clean.includes('spice') || clean.includes('herb') || clean.includes('especia') || clean.includes('hierba')) return 'spices';
  if (clean.includes('sweet') || clean.includes('honey') || clean.includes('jaggery') || clean.includes('endulzante') || clean.includes('azúcar')) return 'sweeteners';
  if (clean.includes('grocery') || clean.includes('groceries') || clean.includes('pantry') || clean.includes('despensa') || clean.includes('básico')) return 'groceries';
  if (clean.includes('meat') || clean.includes('poultry') || clean.includes('chicken') || clean.includes('mutton') || clean.includes('carne') || clean.includes('ave')) return 'meats';
  if (clean.includes('egg') || clean.includes('huevo')) return 'eggs';
  if (clean.includes('fish') || clean.includes('seafood') || clean.includes('pescado') || clean.includes('marisco')) return 'fishes';
  if (clean.includes('dairy') || clean.includes('milk') || clean.includes('curd') || clean.includes('lácteo') || clean.includes('lacteo') || clean.includes('leche')) return 'dairy';
  if (clean.includes('bev') || clean.includes('tea') || clean.includes('drink') || clean.includes('bebida') || clean.includes('té')) return 'beverages';
  if (clean.includes('veg') || clean.includes('verdura')) return 'vegetables';

  return 'all';
}

export const CATEGORY_DID_YOU_KNOW_HI = didYouKnowHiRaw as Record<string, DidYouKnowFact[]>;
export const CATEGORY_DID_YOU_KNOW_TA = didYouKnowTaRaw as Record<string, DidYouKnowFact[]>;

/**
 * Returns all facts across all categories.
 */
export function getAllFacts(locale?: string): DidYouKnowFact[] {
  const dataset =
    locale === 'ta'
      ? CATEGORY_DID_YOU_KNOW_TA
      : locale === 'hi'
      ? CATEGORY_DID_YOU_KNOW_HI
      : locale === 'es'
      ? CATEGORY_DID_YOU_KNOW_ES
      : CATEGORY_DID_YOU_KNOW_DATA;
  return Object.values(dataset).flat();
}

/**
 * Retrieves all facts for a category (or all facts if 'all' or unknown).
 */
export function getFactsForCategory(category?: string, locale?: string): DidYouKnowFact[] {
  const dataset =
    locale === 'ta'
      ? CATEGORY_DID_YOU_KNOW_TA
      : locale === 'hi'
      ? CATEGORY_DID_YOU_KNOW_HI
      : locale === 'es'
      ? CATEGORY_DID_YOU_KNOW_ES
      : CATEGORY_DID_YOU_KNOW_DATA;
  const key = normalizeCategoryKey(category);
  if (key === 'all') {
    return getAllFacts(locale);
  }
  return dataset[key] || getAllFacts(locale);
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
