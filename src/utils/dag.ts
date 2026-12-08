import { CHAPTER_META, ChapterId, Mission, MissionWarning, SaveProfile } from '../types/checklist';
import { ANIMALS, ITEM_BY_ID, MISSIONS } from '../data';

export type MissionStatus = 'completed' | 'available' | 'locked';

export function isAnimalCompleted(animalId: string, profile: SaveProfile): boolean {
  const animal = ANIMALS.find((a) => a.id === animalId);
  if (!animal) return Boolean(profile.checked[animalId]);
  const p = profile.animalProgress[animalId];
  if (!p) return false;
  if (!p.study) return false;
  if (animal.canTrack && !p.track) return false;
  if (animal.canKill && !p.kill) return false;
  if (animal.canSkin && !p.skin) return false;
  return true;
}

export function isItemSatisfied(itemId: string, profile: SaveProfile): boolean {
  const entry = ITEM_BY_ID[itemId];
  if (!entry) return Boolean(profile.checked[itemId]);
  if (entry.kind === 'animal') {
    return isAnimalCompleted(itemId, profile);
  }
  if (entry.kind === 'horse-coat') {
    return Boolean(profile.horseCoats[itemId]);
  }
  return Boolean(profile.checked[itemId]);
}

export function getMissionStatus(mission: Mission, checked: Record<string, boolean>): MissionStatus {
  if (checked[mission.id]) return 'completed';
  if (mission.prerequisites.length === 0) return 'available';
  const allMet = mission.prerequisites.every((pid) => Boolean(checked[pid]));
  return allMet ? 'available' : 'locked';
}

export function getUnlockedChapterOrder(checked: Record<string, boolean>): number {
  let maxOrder = 1; // Chapter 1 is always unlocked
  for (const m of MISSIONS) {
    const status = getMissionStatus(m, checked);
    if (status === 'available' || status === 'completed') {
      const ord = CHAPTER_META[m.chapter].order;
      if (ord > maxOrder) maxOrder = ord;
    }
  }
  return maxOrder;
}

export function isChapterHiddenBySpoiler(
  chapter: ChapterId | undefined,
  spoilerShield: boolean,
  unlockedOrder: number
): boolean {
  if (!spoilerShield || !chapter) return false;
  return CHAPTER_META[chapter].order > unlockedOrder;
}

export interface UnresolvedWarningItem {
  warning: MissionWarning;
  layer: 'before' | 'during';
  missingLinkedIds: string[];
}

/**
 * Evaluates whether completing a mission should trigger the STOP ("DUR!") modal.
 * Returns all critical ("before") or missable ("during") warnings that either:
 *  - have linkedItemIds with at least one unchecked item, OR
 *  - have no linkedItemIds and haven't been explicitly acknowledged yet.
 */
export function getBlockingWarningsForMission(
  mission: Mission,
  profile: SaveProfile
): UnresolvedWarningItem[] {
  const unresolved: UnresolvedWarningItem[] = [];

  const checkList: { list: MissionWarning[]; layer: 'before' | 'during' }[] = [
    { list: mission.beforeWarnings, layer: 'before' },
    { list: mission.duringWarnings, layer: 'during' },
  ];

  for (const { list, layer } of checkList) {
    for (const w of list) {
      if (w.severity === 'tip') continue;
      if (w.linkedItemIds && w.linkedItemIds.length > 0) {
        const missing = w.linkedItemIds.filter((id) => !isItemSatisfied(id, profile));
        if (missing.length > 0) {
          unresolved.push({ warning: w, layer, missingLinkedIds: missing });
        }
      } else if (!profile.acknowledgedWarnings[w.id]) {
        unresolved.push({ warning: w, layer, missingLinkedIds: [] });
      }
    }
  }

  return unresolved;
}

/**
 * Validates that the mission prerequisite graph is a valid DAG with zero cycles and zero missing IDs.
 */
export function validateMissionDAG(missions: Mission[]): {
  valid: boolean;
  missingPrereqs: string[];
  hasCycle: boolean;
} {
  const idSet = new Set(missions.map((m) => m.id));
  const missingPrereqs: string[] = [];
  const indeg = new Map<string, number>();
  const adj = new Map<string, string[]>();

  for (const m of missions) {
    indeg.set(m.id, 0);
    adj.set(m.id, []);
  }

  for (const m of missions) {
    for (const pid of m.prerequisites) {
      if (!idSet.has(pid)) {
        missingPrereqs.push(`${m.id} -> ${pid}`);
      } else {
        adj.get(pid)!.push(m.id);
        indeg.set(m.id, (indeg.get(m.id) ?? 0) + 1);
      }
    }
  }

  const queue: string[] = [];
  for (const [id, deg] of indeg.entries()) {
    if (deg === 0) queue.push(id);
  }

  let visited = 0;
  while (queue.length > 0) {
    const u = queue.pop()!;
    visited++;
    for (const v of adj.get(u) ?? []) {
      const next = (indeg.get(v) ?? 0) - 1;
      indeg.set(v, next);
      if (next === 0) queue.push(v);
    }
  }

  const hasCycle = visited !== missions.length;
  return {
    valid: missingPrereqs.length === 0 && !hasCycle,
    missingPrereqs,
    hasCycle,
  };
}
