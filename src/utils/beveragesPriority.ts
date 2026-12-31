/**
 * Canonical priority order for ABC-style functional juices in Beverages listings.
 */
export const ABC_BEVERAGE_PRIORITY_IDS = [
  'abc-juice',
  'abcd-juice',
  'abcg-juice',
  'abcl-juice',
  'abcp-juice',
  'abc-amla-juice',
  'green-abc-juice',
] as const;

const ABC_PRIORITY_MAP = new Map<string, number>(
  ABC_BEVERAGE_PRIORITY_IDS.map((id, idx) => [id, idx])
);

/**
 * Comparator placing ABC-type juices before other beverages in featured order.
 */
export function compareAbcBeveragePriority(idA: string, idB: string): number {
  const rankA = ABC_PRIORITY_MAP.get(idA) ?? Number.MAX_SAFE_INTEGER;
  const rankB = ABC_PRIORITY_MAP.get(idB) ?? Number.MAX_SAFE_INTEGER;
  return rankA - rankB;
}
