import { ALL_INDEXED_ITEMS, UnifiedIndexEntry } from '../data';
import { RegionId, SaveProfile } from '../types/checklist';
import { isChapterHiddenBySpoiler, isItemSatisfied } from './dag';

const TR_CHAR_MAP: Record<string, string> = {
  ç: 'c',
  Ç: 'c',
  ğ: 'g',
  Ğ: 'g',
  ı: 'i',
  İ: 'i',
  I: 'i',
  ö: 'o',
  Ö: 'o',
  ş: 's',
  Ş: 's',
  ü: 'u',
  Ü: 'u',
};

/**
 * Normalizes Turkish and English strings for diacritic-tolerant, case-insensitive search.
 * Matches e.g. "kizil" -> "Kızıl", "şapka" <-> "sapka", "macaw" -> "Blue and Yellow Macaw".
 */
export function normalizeQuery(input: string): string {
  return input
    .replace(/[çÇğĞıİIöÖşŞüÜ]/g, (ch) => TR_CHAR_MAP[ch] ?? ch)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function matchesBilingualSearch(
  query: string,
  ...fields: (string | undefined | null)[]
): boolean {
  const q = normalizeQuery(query);
  if (!q) return true;
  const tokens = q.split(/\s+/).filter(Boolean);
  const haystack = normalizeQuery(fields.filter(Boolean).join(' '));
  return tokens.every((tok) => haystack.includes(tok));
}

export function searchAllItems(
  query: string,
  spoilerShield: boolean,
  unlockedChapterOrder: number,
  limit = 60
): UnifiedIndexEntry[] {
  if (!query.trim()) return [];
  const results: UnifiedIndexEntry[] = [];
  for (const item of ALL_INDEXED_ITEMS) {
    if (isChapterHiddenBySpoiler(item.chapter, spoilerShield, unlockedChapterOrder)) continue;
    if (
      matchesBilingualSearch(
        query,
        item.nameTr,
        item.nameEn,
        item.categoryLabelTr,
        item.locationTr,
        item.notesTr
      )
    ) {
      results.push(item);
      if (results.length >= limit) break;
    }
  }
  return results;
}

export function getRegionActionableItems(
  region: RegionId,
  profile: SaveProfile,
  spoilerShield: boolean,
  unlockedChapterOrder: number,
  onlyUnchecked = true,
  onlyMissable = false
): UnifiedIndexEntry[] {
  return ALL_INDEXED_ITEMS.filter((item) => {
    if (item.region !== region) return false;
    if (isChapterHiddenBySpoiler(item.chapter, spoilerShield, unlockedChapterOrder)) return false;
    if (onlyMissable && !item.missable) return false;
    if (onlyUnchecked && isItemSatisfied(item.id, profile)) return false;
    return true;
  });
}

export function getRdr2MapUrl(searchTerm?: string): string {
  if (!searchTerm) return 'https://rdr2map.com/';
  return `https://rdr2map.com/?q=${encodeURIComponent(searchTerm)}`;
}
