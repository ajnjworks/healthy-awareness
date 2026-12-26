export interface FoodMetric {
  raw: number;
  formatted: string;
}

export interface FoodComparisonMetrics {
  calories: FoodMetric;
  protein: FoodMetric;
  fiber: FoodMetric;
  carbs: FoodMetric;
  netCarbs: FoodMetric;
  fat: FoodMetric;
  potassium: FoodMetric;
  calcium: FoodMetric;
  iron: FoodMetric;
  healthScore: FoodMetric;
}

export interface ComparedFoodData {
  id: string;
  name: string;
  localName?: string;
  category: string;
  image: string;
  score: number;
  description: string;
  servingSizes: string[];
  metrics: FoodComparisonMetrics;
  benefits: Array<{ title: string; desc: string; icon: string }>;
  bestTime: { morning?: string; afternoon?: string; evening?: string; night?: string; avoid?: string };
  didYouKnow?: string;
}

export function parseFirstNumber(val: unknown): number {
  if (typeof val === 'number') return val;
  if (!val) return 0;
  const match = String(val).match(/(\d+(\.\d+)?)/);
  return match ? parseFloat(match[0]) : 0;
}

export function buildComparisonVerdict(
  foodA: ComparedFoodData,
  foodB: ComparedFoodData,
  locale: 'en' | 'es' | 'hi' = 'en'
): string {
  const higherProtein = foodA.metrics.protein.raw >= foodB.metrics.protein.raw ? foodA : foodB;
  const lowerCal = foodA.metrics.calories.raw <= foodB.metrics.calories.raw ? foodA : foodB;

  if (locale === 'es') {
    if (higherProtein.id === lowerCal.id) {
      const other = higherProtein.id === foodA.id ? foodB.name : foodA.name;
      return `Ambos alimentos ofrecen una densidad nutricional excepcional. ${higherProtein.name} aporta mayor proteína (${higherProtein.metrics.protein.formatted}) con menor densidad calórica, mientras que ${other} destaca por sus micronutrientes complementarios y lípidos vegetales bioactivos.`;
    }
    return `Elige ${higherProtein.name} si buscas favorecer la recuperación muscular y sumar más fibra dietética (${higherProtein.metrics.fiber.formatted}). Opta por ${lowerCal.name} si prefieres un aporte calórico más ligero (${lowerCal.metrics.calories.formatted}) o fitonutrientes distintos. Incluir ambos en tu alimentación semanal garantiza un buen equilibrio nutricional.`;
  }

  if (higherProtein.id === lowerCal.id) {
    return `Both foods offer exceptional nutritional density. ${higherProtein.name} provides superior protein (${higherProtein.metrics.protein.formatted}) with lower overall caloric density, while ${higherProtein.id === foodA.id ? foodB.name : foodA.name} shines in complementary micronutrients and bioavailable plant lipids.`;
  }

  return `Choose ${higherProtein.name} if your primary health goal is sustained muscle repair and higher dietary fiber (${higherProtein.metrics.fiber.formatted}). Opt for ${lowerCal.name} if you are seeking a lighter caloric profile (${lowerCal.metrics.calories.formatted}) or distinct phytonutrients. Incorporating both into your weekly diet ensures optimal nutritional balance.`;
}

export function buildComparedFoodFromSummary(summary: {
  id?: string;
  name?: string;
  category?: string;
  image?: string;
  calories?: number | string;
  protein?: string;
  fiber?: string;
  score?: number;
  bestFor?: string;
}): ComparedFoodData {
  const calRaw = parseFirstNumber(summary.calories) || 100;
  const proteinRaw = parseFirstNumber(summary.protein);
  const fiberRaw = parseFirstNumber(summary.fiber);
  const carbsRaw = Math.max(fiberRaw, Math.round((Math.max(0, calRaw - proteinRaw * 4) / 4) * 0.65 * 10) / 10);
  const netCarbsRaw = Math.max(0, Math.round((carbsRaw - fiberRaw) * 10) / 10);
  const fatRaw = Math.max(0, Math.round((Math.max(0, calRaw - proteinRaw * 4 - carbsRaw * 4) / 9) * 10) / 10);
  const score = typeof summary.score === 'number' && Number.isFinite(summary.score) ? summary.score : 8.5;

  return {
    id: summary.id || (summary.name || 'food').toLowerCase().replace(/\s+/g, '-'),
    name: summary.name || 'Selected Food',
    category: summary.category || 'Healthy Food',
    image: summary.image || '/fruits/images/apple.webp',
    score,
    description: summary.bestFor || '',
    servingSizes: ['100 g (Standard Reference)'],
    metrics: {
      calories: { raw: calRaw, formatted: `${calRaw} kcal` },
      protein: { raw: proteinRaw, formatted: summary.protein || `${proteinRaw} g` },
      fiber: { raw: fiberRaw, formatted: summary.fiber || `${fiberRaw} g` },
      carbs: { raw: carbsRaw, formatted: `${carbsRaw} g` },
      netCarbs: { raw: netCarbsRaw, formatted: `${netCarbsRaw} g` },
      fat: { raw: fatRaw, formatted: `${fatRaw} g` },
      potassium: { raw: 0, formatted: '0 mg' },
      calcium: { raw: 0, formatted: '0 mg' },
      iron: { raw: 0, formatted: '0 mg' },
      healthScore: { raw: score, formatted: `${score} / 10` },
    },
    benefits: [],
    bestTime: {},
  };
}
