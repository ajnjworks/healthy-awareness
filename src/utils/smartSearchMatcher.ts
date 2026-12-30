/**
 * Lightweight client-side fuzzy & typo-tolerant food search matcher.
 * Supports accent folding, multi-word token matching, adjacent-key transpositions
 * (Damerau-Levenshtein), doubled-letter normalization, and Dice bigram similarity.
 */

export function foldSearchText(raw: string): string {
  return (raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_/(),.'’]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function collapseRepeats(word: string): string {
  return word.replace(/([a-z])\1+/g, '$1');
}

function damerauLevenshtein(a: string, b: string): number {
  const la = a.length;
  const lb = b.length;
  if (la === 0) return lb;
  if (lb === 0) return la;

  const dp: number[][] = Array.from({ length: la + 1 }, () => new Array<number>(lb + 1).fill(0));
  for (let i = 0; i <= la; i++) dp[i][0] = i;
  for (let j = 0; j <= lb; j++) dp[0][j] = j;

  for (let i = 1; i <= la; i++) {
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + cost);
      }
      dp[i][j] = val;
    }
  }
  return dp[la][lb];
}

function bigramSimilarity(a: string, b: string): number {
  if (a.length < 2 || b.length < 2) return a === b ? 1 : 0;
  const mapA = new Map<string, number>();
  for (let i = 0; i < a.length - 1; i++) {
    const bg = a.slice(i, i + 2);
    mapA.set(bg, (mapA.get(bg) || 0) + 1);
  }
  let hits = 0;
  for (let i = 0; i < b.length - 1; i++) {
    const bg = b.slice(i, i + 2);
    const count = mapA.get(bg) || 0;
    if (count > 0) {
      hits++;
      mapA.set(bg, count - 1);
    }
  }
  return (2 * hits) / (a.length - 1 + (b.length - 1));
}

function getQueryVariants(q: string): string[] {
  const folded = foldSearchText(q);
  if (!folded) return [];
  const variants = new Set<string>([folded]);
  if (folded.length > 3 && folded.endsWith('ies')) {
    variants.add(folded.slice(0, -3) + 'y');
  } else if (folded.length > 3 && folded.endsWith('es')) {
    variants.add(folded.slice(0, -2));
  } else if (folded.length > 2 && folded.endsWith('s')) {
    variants.add(folded.slice(0, -1));
  } else if (folded.length > 2) {
    variants.add(folded + 's');
  }
  return Array.from(variants);
}

function exactStringScore(textFolded: string, variants: string[]): number {
  if (!textFolded) return 0;
  let best = 0;
  for (const v of variants) {
    if (textFolded === v) return 100;
    if (textFolded.startsWith(v)) best = Math.max(best, 85);
    else if (` ${textFolded} `.includes(` ${v} `)) best = Math.max(best, 76);
    else if (textFolded.includes(` ${v}`)) best = Math.max(best, 66);
    else if (textFolded.includes(v)) best = Math.max(best, 52);
  }
  return best;
}

function fuzzyTokenScore(qToken: string, targetWords: string[], fullTarget: string): number {
  if (qToken.length < 3) return 0;
  const qCollapsed = collapseRepeats(qToken);
  const maxDist = qToken.length <= 4 ? 1 : qToken.length <= 8 ? 2 : 3;

  let bestWordScore = 0;
  const candidates = fullTarget && !fullTarget.includes(' ') ? targetWords : [...targetWords, fullTarget];

  for (const w of candidates) {
    if (!w) continue;
    if (w === qToken || w.startsWith(qToken)) {
      return 38;
    }
    const wCollapsed = collapseRepeats(w);
    if (wCollapsed === qCollapsed || wCollapsed.startsWith(qCollapsed)) {
      bestWordScore = Math.max(bestWordScore, 34);
      continue;
    }
    if (Math.abs(w.length - qToken.length) <= maxDist) {
      const dist = damerauLevenshtein(qToken, w);
      const collapsedDist = damerauLevenshtein(qCollapsed, wCollapsed);
      const effDist = Math.min(dist, collapsedDist);
      if (effDist <= maxDist) {
        const prefixBonus = w[0] === qToken[0] ? 4 : 0;
        const sc = Math.max(18, 34 - effDist * 6 + prefixBonus);
        bestWordScore = Math.max(bestWordScore, sc);
        continue;
      }
    }
    if (qToken.length >= 4 && w.length >= 4) {
      const dice = Math.max(bigramSimilarity(qToken, w), bigramSimilarity(qCollapsed, wCollapsed));
      if (dice >= 0.56) {
        bestWordScore = Math.max(bestWordScore, Math.round(dice * 30));
      }
    }
  }
  return bestWordScore;
}

export interface SmartMatchResult {
  score: number;
  isFuzzy: boolean;
}

/**
 * Score how well a food entry matches a user query, handling exact matches,
 * word-order differences, accents, and spelling typos.
 */
export function scoreSmartMatch(
  rawQuery: string,
  fields: {
    name: string;
    secondary?: string[];
    body?: string[];
  }
): SmartMatchResult {
  const variants = getQueryVariants(rawQuery);
  if (variants.length === 0) return { score: 0, isFuzzy: false };

  const primary = foldSearchText(fields.name);
  const secondaryList = (fields.secondary || []).map(foldSearchText).filter(Boolean);
  const bodyList = (fields.body || []).map(foldSearchText).filter(Boolean);

  // 1. Exact / substring pass
  let exactBest = exactStringScore(primary, variants);
  for (const s of secondaryList) {
    exactBest = Math.max(exactBest, exactStringScore(s, variants) * 0.85);
  }
  for (const b of bodyList) {
    exactBest = Math.max(exactBest, exactStringScore(b, variants) * 0.55);
  }
  if (exactBest > 0) {
    return { score: Math.round(exactBest), isFuzzy: false };
  }

  // 2. Multi-token exact + typo-tolerant fuzzy pass
  const qTokens = foldSearchText(rawQuery).split(' ').filter((t) => t.length >= 2);
  if (qTokens.length === 0) return { score: 0, isFuzzy: false };

  const evaluateField = (fieldText: string, weight: number): number => {
    if (!fieldText) return 0;
    const words = fieldText.split(' ').filter(Boolean);
    let total = 0;
    let matchedTokens = 0;
    for (const qt of qTokens) {
      if (fieldText.includes(qt)) {
        total += 40;
        matchedTokens++;
      } else {
        const fs = fuzzyTokenScore(qt, words, fieldText);
        if (fs > 0) {
          total += fs;
          matchedTokens++;
        }
      }
    }
    if (matchedTokens === 0) return 0;
    // Require all tokens to match closely when query has 2+ tokens (or allow strong single hit)
    const coverage = matchedTokens / qTokens.length;
    if (qTokens.length > 1 && coverage < 0.5) return 0;
    const avg = total / qTokens.length;
    return Math.round(avg * coverage * weight);
  };

  let fuzzyBest = evaluateField(primary, 1.0);
  for (const s of secondaryList) {
    fuzzyBest = Math.max(fuzzyBest, evaluateField(s, 0.9));
  }
  for (const b of bodyList) {
    fuzzyBest = Math.max(fuzzyBest, evaluateField(b, 0.55));
  }

  return fuzzyBest >= 14 ? { score: fuzzyBest, isFuzzy: true } : { score: 0, isFuzzy: false };
}
