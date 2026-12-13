export interface SuggestionCategory {
  slug: string;
  label: string;
  image: string;
}

export interface SuggestionFood {
  id: string;
  n: string; // name
  c: string; // category label
  cs: string; // category slug
  i: string; // image
  r: number; // health rating
  b?: string; // botanical name
}

export interface SearchSuggestionsData {
  categories: SuggestionCategory[];
  foods: SuggestionFood[];
}

export type SuggestionItem =
  | { kind: 'category'; item: SuggestionCategory; href: string }
  | { kind: 'food'; item: SuggestionFood; href: string };

let cachedData: SearchSuggestionsData | null = null;
let loadPromise: Promise<SearchSuggestionsData> | null = null;

/** Lazy-load the compact search suggestions index once on client interaction. */
export function loadSearchSuggestions(): Promise<SearchSuggestionsData> {
  if (cachedData) return Promise.resolve(cachedData);
  if (!loadPromise) {
    loadPromise = import('../data/searchSuggestions.json').then((mod) => {
      cachedData = (mod.default || mod) as SearchSuggestionsData;
      return cachedData;
    });
  }
  return loadPromise;
}

function getQueryVariants(raw: string): string[] {
  const q = raw.toLowerCase().trim();
  if (!q) return [];
  const variants = new Set<string>([q]);
  if (q.length > 3 && q.endsWith('ies')) {
    variants.add(q.slice(0, -3) + 'y');
  } else if (q.length > 3 && q.endsWith('es')) {
    variants.add(q.slice(0, -2));
  } else if (q.length > 2 && q.endsWith('s')) {
    variants.add(q.slice(0, -1));
  }
  return Array.from(variants);
}

function scoreMatch(text: string, variants: string[]): number {
  const lower = text.toLowerCase();
  let best = 0;
  for (const q of variants) {
    if (lower === q) return 100;
    if (lower.startsWith(q)) best = Math.max(best, 80);
    else if (lower.includes(` ${q}`) || lower.includes(`-${q}`) || lower.includes(`(${q}`)) {
      best = Math.max(best, 60);
    } else if (lower.includes(q)) {
      best = Math.max(best, 40);
    }
  }
  return best;
}

/** Return top matching categories and ranked food suggestions for a query. */
export function getRankedSuggestions(
  data: SearchSuggestionsData,
  rawQuery: string,
  maxCategories = 2,
  maxFoods = 7
): { categories: SuggestionCategory[]; foods: SuggestionFood[] } {
  const trimmed = rawQuery.trim();
  if (!trimmed) return { categories: [], foods: [] };

  const variants = getQueryVariants(trimmed);

  const scoredCategories = data.categories
    .map((cat) => ({
      cat,
      rank: scoreMatch(cat.label, variants),
    }))
    .filter((x) => x.rank > 0)
    .sort((a, b) => b.rank - a.rank || a.cat.label.localeCompare(b.cat.label))
    .slice(0, maxCategories)
    .map((x) => x.cat);

  const scoredFoods: Array<{ food: SuggestionFood; rank: number }> = [];
  for (const food of data.foods) {
    let rank = scoreMatch(food.n, variants);
    if (rank === 0 && food.b) {
      const botRank = scoreMatch(food.b, variants);
      if (botRank > 0) rank = botRank * 0.5;
    }
    if (rank === 0) {
      const catRank = scoreMatch(food.c, variants);
      if (catRank > 0) rank = catRank * 0.35;
    }
    if (rank > 0) {
      scoredFoods.push({ food, rank });
    }
  }

  scoredFoods.sort((a, b) => {
    if (b.rank !== a.rank) return b.rank - a.rank;
    if (b.food.r !== a.food.r) return b.food.r - a.food.r;
    if (a.food.n.length !== b.food.n.length) return a.food.n.length - b.food.n.length;
    return a.food.n.localeCompare(b.food.n);
  });

  return {
    categories: scoredCategories,
    foods: scoredFoods.slice(0, maxFoods).map((x) => x.food),
  };
}
