import { ALL_CRAFTABLES, MATERIALS } from '../data';
import { CraftableItem, MaterialDef, RegionId } from '../types/checklist';

export type HuntingSourceFilter =
  | 'all'
  | 'pearson-satchel'
  | 'pearson-cosmetic'
  | 'trapper'
  | 'exotic'
  | 'hunting-request';

export interface MaterialRequirementRow {
  material: MaterialDef;
  totalNeeded: number;
  remainingNeeded: number;
  inInventory: number;
  netToHunt: number;
  usedBy: {
    item: CraftableItem;
    count: number;
    completed: boolean;
  }[];
}

function matchesSourceFilter(item: CraftableItem, filter: HuntingSourceFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'trapper') {
    return (
      item.source === 'trapper-set' ||
      item.source === 'trapper-single' ||
      item.source === 'trapper-accessory' ||
      item.source === 'trapper-saddle'
    );
  }
  return item.source === filter;
}

/**
 * Dynamically aggregates all pelt/carcass/feather/orchid/legendary requirements
 * across Pearson Satchels, Pearson Cosmetics, Trapper 123 craftables, Exotics,
 * and Hunting Requests. Automatically decrements as items are crafted/checked!
 */
export function computeHuntingRequirements(
  checked: Record<string, boolean>,
  materialInventory: Record<string, number>,
  sourceFilter: HuntingSourceFilter = 'all',
  regionFilter: RegionId | 'all' = 'all'
): MaterialRequirementRow[] {
  const map = new Map<string, MaterialRequirementRow>();

  for (const item of ALL_CRAFTABLES) {
    if (!item.ingredients || item.ingredients.length === 0) continue;
    if (!matchesSourceFilter(item, sourceFilter)) continue;

    const isDone = Boolean(checked[item.id]);

    for (const ing of item.ingredients) {
      const mat = MATERIALS[ing.materialId];
      if (!mat) continue;
      if (regionFilter !== 'all' && mat.region !== regionFilter) continue;

      let row = map.get(mat.id);
      if (!row) {
        row = {
          material: mat,
          totalNeeded: 0,
          remainingNeeded: 0,
          inInventory: Math.max(0, materialInventory[mat.id] ?? 0),
          netToHunt: 0,
          usedBy: [],
        };
        map.set(mat.id, row);
      }

      row.totalNeeded += ing.count;
      if (!isDone) {
        row.remainingNeeded += ing.count;
      }
      row.usedBy.push({
        item,
        count: ing.count,
        completed: isDone,
      });
    }
  }

  const rows = Array.from(map.values()).map((r) => ({
    ...r,
    netToHunt: Math.max(0, r.remainingNeeded - r.inInventory),
  }));

  rows.sort((a, b) => {
    if (a.netToHunt === 0 && b.netToHunt > 0) return 1;
    if (b.netToHunt === 0 && a.netToHunt > 0) return -1;
    if (b.netToHunt !== a.netToHunt) return b.netToHunt - a.netToHunt;
    return a.material.nameTr.localeCompare(b.material.nameTr, 'tr');
  });

  return rows;
}
