import productDetailsRaw from '../data/productDetailsData.json';
import { getCategorySlug } from './foodUrl';
import { buildComparedFoodFromSummary, type ComparedFoodData, parseFirstNumber } from './comparisonVerdict';

const detailsMap = productDetailsRaw as Record<string, any>;

export interface SimilarFoodSummary {
  id: string;
  name: string;
  rating: number;
  image: string;
}

export interface ResolvedFoodPageProps {
  foodKey: string;
  detailRecord: Record<string, any>;
  similarFoods: SimilarFoodSummary[];
  comparedTarget?: ComparedFoodData;
  comparedCompetitor?: ComparedFoodData;
}

function findRecordById(rawKey: string): Record<string, any> | undefined {
  if (!rawKey) return undefined;
  const key = decodeURIComponent(rawKey).toLowerCase().trim();
  const singular = key.endsWith('s') && key.length > 2 ? key.slice(0, -1) : key;
  return (
    detailsMap[key] ||
    detailsMap[singular] ||
    Object.values(detailsMap).find((item: any) => {
      if (!item) return false;
      const itemId = String(item.id || '').toLowerCase();
      const itemName = String(item.name || '').toLowerCase();
      return (
        itemId === key ||
        itemId === singular ||
        itemName === key ||
        itemName === singular ||
        itemId.replace(/-/g, '') === key.replace(/-/g, '')
      );
    })
  );
}

function buildExactComparedFromSummary(summary: any): ComparedFoodData | undefined {
  if (!summary || !summary.name) return undefined;
  const lookupKey =
    summary.id && !['target', 'competitor'].includes(String(summary.id))
      ? String(summary.id)
      : String(summary.name);
  const full = findRecordById(lookupKey);
  const rawScore = Number(
    full?.healthScore?.overall ?? full?.score ?? full?.rating ?? 8.5
  );
  const normalizedScore = rawScore > 10 ? Number((rawScore / 10).toFixed(1)) : rawScore;

  return buildComparedFoodFromSummary({
    id: summary.id && !['target', 'competitor'].includes(String(summary.id)) ? summary.id : full?.id,
    name: summary.name || full?.name,
    category: full?.category,
    image: summary.image || full?.image,
    calories: summary.calories ?? parseFirstNumber(full?.calories),
    protein: summary.protein,
    fiber: summary.fiber,
    score: normalizedScore,
    bestFor: summary.bestFor,
  });
}

export function resolveFoodDetailProps(rawId: string): ResolvedFoodPageProps {
  const foodKey = decodeURIComponent(rawId || 'apple').toLowerCase().trim();
  const detailRecord = findRecordById(foodKey) || detailsMap['apple'];

  const targetCount = 6;
  const similarFoods: SimilarFoodSummary[] = [];
  const seenIds = new Set<string>([foodKey, String(detailRecord?.id || '').toLowerCase()]);
  const seenNames = new Set<string>([String(detailRecord?.name || '').toLowerCase().trim()]);

  const rawSimilar = Array.isArray(detailRecord?.similarFoods) ? detailRecord.similarFoods : [];
  for (const item of rawSimilar) {
    if (!item?.id || !item?.name) continue;
    const idKey = String(item.id).toLowerCase();
    const nameKey = String(item.name).toLowerCase().trim();
    if (seenIds.has(idKey) || seenNames.has(nameKey)) continue;
    seenIds.add(idKey);
    seenNames.add(nameKey);
    similarFoods.push({
      id: item.id,
      name: item.name,
      rating: Number(item.rating ?? item.score ?? 8.5),
      image: item.image || '/fruits/images/apple.webp',
    });
    if (similarFoods.length >= targetCount) break;
  }

  if (similarFoods.length < targetCount) {
    const currentCatSlug = getCategorySlug(detailRecord?.category);
    const sameCategoryCandidates = Object.entries(detailsMap)
      .map(([entryKey, rec]) => ({ entryKey, rec }))
      .filter(({ rec }) => rec && rec.id && rec.name && rec.image && getCategorySlug(rec.category) === currentCatSlug)
      .sort((a, b) => Number(b.rec.rating ?? b.rec.score ?? 0) - Number(a.rec.rating ?? a.rec.score ?? 0));

    for (const { entryKey, rec } of sameCategoryCandidates) {
      const idKey = String(rec.id || entryKey).toLowerCase();
      const keyLower = entryKey.toLowerCase();
      const nameKey = String(rec.name).toLowerCase().trim();
      if (seenIds.has(idKey) || seenIds.has(keyLower) || seenNames.has(nameKey)) continue;
      seenIds.add(idKey);
      seenIds.add(keyLower);
      seenNames.add(nameKey);
      similarFoods.push({
        id: entryKey,
        name: rec.name,
        rating: Number(rec.rating ?? rec.score ?? 8.5),
        image: rec.image || '/fruits/images/apple.webp',
      });
      if (similarFoods.length >= targetCount) break;
    }
  }

  const comparison = detailRecord?.comparison;
  const comparedTarget = buildExactComparedFromSummary(comparison?.target);
  const comparedCompetitor = buildExactComparedFromSummary(comparison?.competitor);

  return {
    foodKey,
    detailRecord,
    similarFoods,
    comparedTarget,
    comparedCompetitor,
  };
}
