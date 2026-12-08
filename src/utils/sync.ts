import {
  ANIMALS,
  EQUIPMENT,
  FISH,
  HIDDEN_MAPS,
  LEGENDARY_ANIMALS,
  LEGENDARY_FISH,
  PEARSON_SATCHELS,
  STRANGER_MISSIONS,
  TRAPPER_ITEMS,
  TREASURE_MAPS,
} from '../data';
import {
  AnimalSubProgress,
  CollectibleEntry,
  SaveProfile,
  StrangerMissionEntry,
} from '../types/checklist';
import { isAnimalCompleted } from './dag';

const STRANGER_BY_ID = new Map<string, StrangerMissionEntry>(
  STRANGER_MISSIONS.map((s) => [s.id, s])
);

const ALL_TREASURE_ENTRIES: CollectibleEntry[] = [...TREASURE_MAPS, ...HIDDEN_MAPS];

const TREASURE_BY_ID = new Map<string, CollectibleEntry>(
  ALL_TREASURE_ENTRIES.map((t) => [t.id, t])
);

function buildOneWaySyncMap(): Map<string, string[]> {
  const map = new Map<string, string[]>();
  const addTargets = (sourceId: string, targets: string[]) => {
    if (targets.length === 0) return;
    const prev = map.get(sourceId) ?? [];
    const merged = Array.from(new Set([...prev, ...targets]));
    map.set(sourceId, merged);
  };

  for (const treasure of ALL_TREASURE_ENTRIES) {
    const allDocs: string[] = [...(treasure.linkedDocumentIds ?? [])];
    for (const step of treasure.steps ?? []) {
      const stepDocs = step.linkedDocumentIds ?? [];
      addTargets(step.id, stepDocs);
      allDocs.push(...stepDocs);
    }
    addTargets(treasure.id, allDocs);
  }

  // American Dreams (Seri Katil) -> Belgeler Arşivi Harita Parçaları (Tek Yönlü)
  addTargets('sp-dreams-1', ['docarc-map-serial-killer-1']);
  addTargets('sp-dreams-2', ['docarc-map-serial-killer-2']);
  addTargets('sp-dreams-3', ['docarc-map-serial-killer-3']);
  addTargets('sp-dreams-4', ['docarc-map-serial-killer-complete']);
  addTargets('stranger-american-dreams', [
    'docarc-map-serial-killer-1',
    'docarc-map-serial-killer-2',
    'docarc-map-serial-killer-3',
    'docarc-map-serial-killer-complete',
  ]);

  return map;
}

export const ONE_WAY_SYNC_MAP: Map<string, string[]> = buildOneWaySyncMap();

export function isTreasureStepChecked(
  profile: SaveProfile,
  treasure: CollectibleEntry,
  stepId: string
): boolean {
  const stepsMap = profile.treasureSteps ?? {};
  if (stepsMap[stepId]) return true;
  if (profile.checked[treasure.id]) {
    const steps = treasure.steps ?? [];
    const hasAnyStepMarked = steps.some((s) => Boolean(stepsMap[s.id]));
    if (!hasAnyStepMarked) return true;
  }
  return false;
}

/**
 * Checks whether an individual Stranger Mission part is completed,
 * preserving backwards compatibility with profiles saved before part tracking existed.
 */
export function isStrangerPartChecked(
  profile: SaveProfile,
  stranger: StrangerMissionEntry,
  partId: string
): boolean {
  const partsMap = profile.strangerParts ?? {};
  if (partsMap[partId]) return true;
  if (profile.checked[stranger.id]) {
    const hasAnyPartMarked = stranger.parts.some((p) => Boolean(partsMap[p.id]));
    if (!hasAnyPartMarked) return true;
  }
  return false;
}

/**
 * Bidirectional sync pairs for RDR2 items that appear in BOTH Compendium (560)
 * and Crafting/World checklists, so checking an item once updates both views
 * and both True 100% / Official 100% counters automatically.
 */
function buildCheckedPairs(): Map<string, string[]> {
  const map = new Map<string, string[]>();
  const link = (a: string, b: string) => {
    map.set(a, [...(map.get(a) ?? []), b]);
    map.set(b, [...(map.get(b) ?? []), a]);
  };

  // 1. 7 Pearson Satchels <-> Compendium Equipment Satchels
  const eqSatchels = EQUIPMENT.filter((e) => e.group === 'satchels');
  for (const s of PEARSON_SATCHELS) {
    const match = eqSatchels.find((e) => e.nameEn === s.nameEn);
    if (match) link(s.id, match.id);
  }

  // 2. 36 Trapper Reinforced Equipment <-> Compendium Equipment Reinforced
  const eqReinf = EQUIPMENT.filter((e) => e.group === 'reinforced');
  for (const t of TRAPPER_ITEMS.filter((x) => x.source === 'trapper-reinforced')) {
    const match = eqReinf.find((e) => e.nameEn === t.nameEn);
    if (match) link(t.id, match.id);
  }

  // 3. 15 World Legendary Fish <-> Compendium Legendary Fish
  const compLegFish = FISH.filter((f) => f.isLegendary);
  for (const wf of LEGENDARY_FISH) {
    const match = compLegFish.find((f) => f.nameEn === wf.nameEn);
    if (match) link(wf.id, match.id);
  }

  return map;
}

const LEG_ANIMAL_MANUAL_MAP: Record<string, string> = {
  'leg-animal-12-legendary-bighorn-ram': 'animal-177-legendary-big-horn-ram',
  'leg-animal-16-legendary-bullgator': 'animal-163-legendary-bull-gator',
};

function buildLegendaryAnimalPairs(): {
  worldToComp: Map<string, string>;
  compToWorld: Map<string, string>;
} {
  const worldToComp = new Map<string, string>();
  const compToWorld = new Map<string, string>();
  const compLegAnimals = ANIMALS.filter((a) => a.isLegendary);

  for (const wa of LEGENDARY_ANIMALS) {
    const manualId = LEG_ANIMAL_MANUAL_MAP[wa.id];
    const match = manualId
      ? compLegAnimals.find((a) => a.id === manualId)
      : compLegAnimals.find((a) => a.nameEn.toLowerCase() === wa.nameEn.toLowerCase());
    if (match) {
      worldToComp.set(wa.id, match.id);
      compToWorld.set(match.id, wa.id);
    }
  }
  return { worldToComp, compToWorld };
}

export const CHECKED_SYNC_MAP = buildCheckedPairs();
export const {
  worldToComp: WORLD_TO_COMP_LEG_ANIMAL,
  compToWorld: COMP_TO_WORLD_LEG_ANIMAL,
} = buildLegendaryAnimalPairs();

export function applySyncedToggleChecked(profile: SaveProfile, id: string): SaveProfile {
  const nextVal = !profile.checked[id];
  const nextChecked = { ...profile.checked, [id]: nextVal };

  // Sync checked-to-checked mirrors (satchels, reinforced equipment, legendary fish)
  const mirrors = CHECKED_SYNC_MAP.get(id);
  if (mirrors) {
    for (const mId of mirrors) {
      nextChecked[mId] = nextVal;
    }
  }

  // One-way sync (Treasures, Hidden Maps, American Dreams -> Belgeler Arşivi)
  if (nextVal) {
    const oneWayTargets = ONE_WAY_SYNC_MAP.get(id);
    if (oneWayTargets) {
      for (const targetId of oneWayTargets) {
        nextChecked[targetId] = true;
      }
    }
  }

  // Sync World Legendary Animal -> Compendium Animal 4-way progress
  const compAnimalId = WORLD_TO_COMP_LEG_ANIMAL.get(id);
  if (compAnimalId) {
    const animal = ANIMALS.find((a) => a.id === compAnimalId);
    if (animal) {
      return {
        ...profile,
        checked: nextChecked,
        animalProgress: {
          ...profile.animalProgress,
          [compAnimalId]: nextVal
            ? {
                study: true,
                track: animal.canTrack,
                kill: animal.canKill,
                skin: animal.canSkin,
              }
            : { study: false, track: false, kill: false, skin: false },
        },
      };
    }
  }

  // Sync Stranger Mission parent checkbox -> all its individual parts
  const stranger = STRANGER_BY_ID.get(id);
  if (stranger && stranger.parts.length > 0) {
    const nextStrangerParts = { ...(profile.strangerParts ?? {}) };
    for (const part of stranger.parts) {
      if (nextVal) {
        nextStrangerParts[part.id] = true;
      } else {
        delete nextStrangerParts[part.id];
      }
    }
    return {
      ...profile,
      checked: nextChecked,
      strangerParts: nextStrangerParts,
    };
  }

  // Sync Treasure Map parent checkbox -> all its individual steps
  const treasure = TREASURE_BY_ID.get(id);
  if (treasure && treasure.steps && treasure.steps.length > 0) {
    const nextTreasureSteps = { ...(profile.treasureSteps ?? {}) };
    for (const step of treasure.steps) {
      if (nextVal) {
        nextTreasureSteps[step.id] = true;
      } else {
        delete nextTreasureSteps[step.id];
      }
    }
    return {
      ...profile,
      checked: nextChecked,
      treasureSteps: nextTreasureSteps,
    };
  }

  return {
    ...profile,
    checked: nextChecked,
  };
}

/**
 * Toggles a single part of a Stranger Mission and automatically updates
 * the parent Stranger Mission checked state when all parts are completed.
 * Also applies one-way sync targets (e.g. American Dreams clues -> Document Archive maps).
 */
export function applySyncedStrangerPartToggle(
  profile: SaveProfile,
  strangerId: string,
  partId: string
): SaveProfile {
  const stranger = STRANGER_BY_ID.get(strangerId);
  if (!stranger || stranger.parts.length === 0) return profile;

  const nextStrangerParts = { ...(profile.strangerParts ?? {}) };
  let toggledPartDone = false;
  for (const part of stranger.parts) {
    const currentlyDone = isStrangerPartChecked(profile, stranger, part.id);
    const nextPartDone = part.id === partId ? !currentlyDone : currentlyDone;
    if (part.id === partId) {
      toggledPartDone = nextPartDone;
    }
    if (nextPartDone) {
      nextStrangerParts[part.id] = true;
    } else {
      delete nextStrangerParts[part.id];
    }
  }

  const allPartsDone = stranger.parts.every((p) => Boolean(nextStrangerParts[p.id]));
  const nextChecked = { ...profile.checked, [strangerId]: allPartsDone };

  if (toggledPartDone) {
    const partTargets = ONE_WAY_SYNC_MAP.get(partId);
    if (partTargets) {
      for (const targetId of partTargets) {
        nextChecked[targetId] = true;
      }
    }
  }
  if (allPartsDone) {
    const parentTargets = ONE_WAY_SYNC_MAP.get(strangerId);
    if (parentTargets) {
      for (const targetId of parentTargets) {
        nextChecked[targetId] = true;
      }
    }
  }

  return {
    ...profile,
    checked: nextChecked,
    strangerParts: nextStrangerParts,
  };
}

/**
 * Toggles a single step of a Treasure Map and automatically updates
 * the parent Treasure Map checked state plus one-way Document Archive maps.
 */
export function applySyncedTreasureStepToggle(
  profile: SaveProfile,
  treasureId: string,
  stepId: string
): SaveProfile {
  const treasure = TREASURE_BY_ID.get(treasureId);
  const steps = treasure?.steps ?? [];
  if (!treasure || steps.length === 0) return profile;

  const nextTreasureSteps = { ...(profile.treasureSteps ?? {}) };
  let toggledStepDone = false;
  for (const step of steps) {
    const currentlyDone = isTreasureStepChecked(profile, treasure, step.id);
    const nextStepDone = step.id === stepId ? !currentlyDone : currentlyDone;
    if (step.id === stepId) {
      toggledStepDone = nextStepDone;
    }
    if (nextStepDone) {
      nextTreasureSteps[step.id] = true;
    } else {
      delete nextTreasureSteps[step.id];
    }
  }

  const allStepsDone = steps.every((s) => Boolean(nextTreasureSteps[s.id]));
  const nextChecked = { ...profile.checked, [treasureId]: allStepsDone };

  if (toggledStepDone) {
    const stepTargets = ONE_WAY_SYNC_MAP.get(stepId);
    if (stepTargets) {
      for (const targetId of stepTargets) {
        nextChecked[targetId] = true;
      }
    }
  }
  if (allStepsDone) {
    const parentTargets = ONE_WAY_SYNC_MAP.get(treasureId);
    if (parentTargets) {
      for (const targetId of parentTargets) {
        nextChecked[targetId] = true;
      }
    }
  }

  return {
    ...profile,
    checked: nextChecked,
    treasureSteps: nextTreasureSteps,
  };
}

export function applySyncedAnimalAction(
  profile: SaveProfile,
  animalId: string,
  action: keyof AnimalSubProgress
): SaveProfile {
  const cur = profile.animalProgress[animalId] ?? {};
  const nextAnimalProgress = {
    ...profile.animalProgress,
    [animalId]: { ...cur, [action]: !cur[action] },
  };
  const draft: SaveProfile = { ...profile, animalProgress: nextAnimalProgress };

  // Sync Compendium Legendary Animal -> World Legendary Animal checkbox
  const worldLegId = COMP_TO_WORLD_LEG_ANIMAL.get(animalId);
  if (worldLegId) {
    const isNowComplete = isAnimalCompleted(animalId, draft);
    return {
      ...draft,
      checked: { ...profile.checked, [worldLegId]: isNowComplete },
    };
  }

  return draft;
}

export function applySyncedAnimalAll(profile: SaveProfile, animalId: string): SaveProfile {
  const animal = ANIMALS.find((a) => a.id === animalId);
  if (!animal) return profile;
  const done = isAnimalCompleted(animalId, profile);
  const nextDone = !done;
  const nextAnimalProgress = {
    ...profile.animalProgress,
    [animalId]: nextDone
      ? {
          study: true,
          track: animal.canTrack,
          kill: animal.canKill,
          skin: animal.canSkin,
        }
      : { study: false, track: false, kill: false, skin: false },
  };

  const worldLegId = COMP_TO_WORLD_LEG_ANIMAL.get(animalId);
  const nextChecked = worldLegId
    ? { ...profile.checked, [worldLegId]: nextDone }
    : profile.checked;

  return {
    ...profile,
    checked: nextChecked,
    animalProgress: nextAnimalProgress,
  };
}
