import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const showcase = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/homeShowcaseData.json'), 'utf8'));

// Mirror SPOTLIGHT_FOOD_IDS & TRENDING_CATEGORY_POOLS from dynamicHomeData.ts
const dynSrc = fs.readFileSync(path.join(ROOT, 'src/utils/dynamicHomeData.ts'), 'utf8');
const idMatches = [...dynSrc.matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]);
const TARGET_IDS = new Set([
  'almonds',
  'avocado',
  'walnuts',
  'spinach',
  'salmon',
  'oats',
  ...idMatches.filter((id) => showcase[id]),
]);

// Also include competitor IDs referenced by target foods
for (const id of [...TARGET_IDS]) {
  const rec = showcase[id];
  const compId = rec?.comparison?.competitor?.id;
  if (compId && typeof compId === 'string') {
    TARGET_IDS.add(compId.toLowerCase().trim());
  }
}

const NUTRIENT_TRANSLATIONS = {
  es: {
    'Energy / Cal': 'Energía / Cal',
    Calories: 'Calorías',
    Carbs: 'Carbohidratos',
    Carbohydrates: 'Carbohidratos',
    Protein: 'Proteína',
    Fiber: 'Fibra',
    Fibre: 'Fibra',
    Sugars: 'Azúcares',
    Sugar: 'Azúcares',
    Fat: 'Grasas',
    'Total Fat': 'Grasas Totales',
    'Healthy Fat': 'Grasa Saludable',
    Potassium: 'Potasio',
    Sodium: 'Sodio',
    'Vit C': 'Vitamina C',
    'Vitamin C': 'Vitamina C',
    'Vitamin E': 'Vitamina E',
    'Vit K': 'Vitamina K',
    'Vitamin K': 'Vitamina K',
    'Vit A': 'Vitamina A',
    'Vitamin A': 'Vitamina A',
    'Vitamin D': 'Vitamina D',
    'Vitamin B6': 'Vitamina B6',
    Water: 'Agua',
    Hydration: 'Hidratación',
    Calcium: 'Calcio',
    Iron: 'Hierro',
    Magnesium: 'Magnesio',
    Zinc: 'Zinc',
    Copper: 'Cobre',
    Selenium: 'Selenio',
    Folate: 'Folato',
    'Omega-3': 'Omega-3',
    'Omega-3 ALA': 'Omega-3 ALA',
    Choline: 'Colina',
    'Beta-Carotene': 'Betacaroteno',
    Antioxidants: 'Antioxidantes',
  },
  hi: {
    'Energy / Cal': 'ऊर्जा / कैलोरी',
    Calories: 'कैलोरी',
    Carbs: 'कार्बोहाइड्रेट',
    Carbohydrates: 'कार्बोहाइड्रेट',
    Protein: 'प्रोटीन',
    Fiber: 'फाइबर',
    Fibre: 'फाइबर',
    Sugars: 'प्राकृतिक शर्करा',
    Sugar: 'प्राकृतिक शर्करा',
    Fat: 'वसा',
    'Total Fat': 'कुल वसा',
    'Healthy Fat': 'स्वस्थ वसा',
    Potassium: 'पोटैशियम',
    Sodium: 'सोडियम',
    'Vit C': 'विटामिन C',
    'Vitamin C': 'विटामिन C',
    'Vitamin E': 'विटामिन E',
    'Vit K': 'विटामिन K',
    'Vitamin K': 'विटामिन K',
    'Vit A': 'विटामिन A',
    'Vitamin A': 'विटामिन A',
    'Vitamin D': 'विटामिन D',
    'Vitamin B6': 'विटामिन B6',
    Water: 'पानी',
    Hydration: 'जलयोजन',
    Calcium: 'कैल्शियम',
    Iron: 'आयरन',
    Magnesium: 'मैग्नीशियम',
    Zinc: 'जिंक',
    Copper: 'कॉपर',
    Selenium: 'सेलेनियम',
    Folate: 'फोलेट',
    'Omega-3': 'ओमेगा-3',
    'Omega-3 ALA': 'ओमेगा-3 ALA',
    Choline: 'कोलीन',
    'Beta-Carotene': 'बीटा-कैरोटीन',
    Antioxidants: 'एंटीऑक्सीडेंट्स',
  },
  ta: {
    'Energy / Cal': 'ஆற்றல் / கலோரி',
    Calories: 'கலோரிகள்',
    Carbs: 'கார்போஹைட்ரேட்',
    Carbohydrates: 'கார்போஹைட்ரேட்',
    Protein: 'புரதம்',
    Fiber: 'நார்ச்சத்து',
    Fibre: 'நார்ச்சத்து',
    Sugars: 'இயற்கை சர்க்கரை',
    Sugar: 'இயற்கை சர்க்கரை',
    Fat: 'கொழுப்பு',
    'Total Fat': 'மொத்தக் கொழுப்பு',
    'Healthy Fat': 'ஆரோக்கியக் கொழுப்பு',
    Potassium: 'பொட்டாசியம்',
    Sodium: 'சோடியம்',
    'Vit C': 'வைட்டமின் C',
    'Vitamin C': 'வைட்டமின் C',
    'Vitamin E': 'வைட்டமின் E',
    'Vit K': 'வைட்டமின் K',
    'Vitamin K': 'வைட்டமின் K',
    'Vit A': 'வைட்டமின் A',
    'Vitamin A': 'வைட்டமின் A',
    'Vitamin D': 'வைட்டமின் D',
    'Vitamin B6': 'வைட்டமின் B6',
    Water: 'நீர்ச்சத்து',
    Hydration: 'நீரேற்றம்',
    Calcium: 'கால்சியம்',
    Iron: 'இரும்புச்சத்து',
    Magnesium: 'மெக்னீசியம்',
    Zinc: 'துத்தநாகம்',
    Copper: 'தாமிரம்',
    Selenium: 'செலினியம்',
    Folate: 'ஃபோலேட்',
    'Omega-3': 'ஒமேகா-3',
    'Omega-3 ALA': 'ஒமேகா-3 ALA',
    Choline: 'கோலின்',
    'Beta-Carotene': 'பீட்டா-கரோட்டின்',
    Antioxidants: 'ஆன்டிஆக்ஸிடன்ட்கள்',
  },
};

for (const loc of ['es', 'hi', 'ta']) {
  const cap = loc[0].toUpperCase() + loc.slice(1);
  const guides = JSON.parse(
    fs.readFileSync(path.join(ROOT, `src/data/locales/${loc}/foodGuides${cap}.json`), 'utf8')
  );
  const recipeIdx = JSON.parse(
    fs.readFileSync(path.join(ROOT, `src/data/locales/${loc}/allRecipesIndex${cap}.json`), 'utf8')
  );
  const recipeMap = new Map(recipeIdx.map((r) => [String(r.id).toLowerCase(), r]));
  const nutMap = NUTRIENT_TRANSLATIONS[loc];
  const out = {};

  for (const id of [...TARGET_IDS].sort()) {
    const g = guides[id];
    if (!g) continue;
    const base = showcase[id] || {};
    const baseRecipes = Array.isArray(base.recipes) ? base.recipes : [];
    const mappedRecipes = baseRecipes
      .map((rec) => {
        if (!rec || !rec.id) return null;
        const lr = recipeMap.get(String(rec.id).toLowerCase());
        if (!lr) return null;
        return {
          ...rec,
          title: lr.title,
          category: lr.subCategory || lr.category,
          prepTime: lr.prepTime,
          difficulty: lr.difficulty || rec.difficulty,
          description: lr.description,
        };
      })
      .filter(Boolean);

    const ringLabels = Array.isArray(base.nutritionRings)
      ? base.nutritionRings.map((r) => nutMap[r.label] || r.label)
      : undefined;
    const quickLabels = Array.isArray(base.quickNutrients)
      ? base.quickNutrients.map((q) => nutMap[q.label] || q.label)
      : undefined;

    out[id] = {
      name: g.name,
      badge: g.badge,
      type: g.type,
      origin: g.origin,
      bestFor: g.bestFor,
      description: g.description,
      benefits: Array.isArray(g.benefits) ? g.benefits : [],
      bestTime: g.bestTime || {},
      ...(g.comparisonBestFor ? { comparisonBestFor: g.comparisonBestFor } : {}),
      ...(ringLabels ? { ringLabels } : {}),
      ...(quickLabels ? { quickLabels } : {}),
      ...(mappedRecipes.length > 0 ? { recipes: mappedRecipes } : {}),
    };
  }

  const outPath = path.join(ROOT, `src/data/locales/${loc}/homeSpotlightData.json`);
  fs.writeFileSync(outPath, JSON.stringify(out) + '\n', 'utf8');
  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`${loc}: ${Object.keys(out).length} spotlight items -> ${kb} KB`);
}
