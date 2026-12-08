import {
  ALL_CRAFTABLES,
  ANIMALS,
  BOUNTIES,
  CAMP_LEDGER,
  CAMP_REQUESTS,
  CHALLENGES,
  CIGARETTE_CARDS,
  CIGARETTE_SETS,
  COMPANION_ACTIVITIES,
  DINOSAUR_BONES,
  DOCUMENT_ARCHIVE,
  DREAMCATCHERS,
  EQUIPMENT,
  EXOTICS_STAGES,
  FISH,
  GANGS,
  GRAVES,
  HATS_AND_MASKS,
  HIDDEN_MAPS,
  HORSES,
  HUNTING_REQUESTS,
  LEGENDARY_ANIMALS,
  LEGENDARY_FISH,
  MISSABLE_DOCUMENTS,
  MISSIONS,
  OFFICIAL_100_PLAYER_CHECKS,
  PLANTS,
  POIS,
  RANDOM_ENCOUNTERS,
  ROBBERIES,
  ROCK_CARVINGS,
  SHACKS_BONUS,
  SHACKS_OFFICIAL,
  STRANGER_MISSIONS,
  TREASURE_MAPS,
  WEAPONS,
  WORLD_LOOT,
} from '../data';
import { SaveProfile } from '../types/checklist';
import { isAnimalCompleted } from './dag';

export interface CategoryProgress {
  id: string;
  labelTr: string;
  done: number;
  total: number;
  percent: number;
}

export interface Official100Criterion {
  id: string;
  groupTr: string;
  labelTr: string;
  current: number;
  target: number;
  completed: boolean;
}

export interface ProgressSummary {
  true100: {
    done: number;
    total: number;
    percent: number;
    categories: CategoryProgress[];
  };
  official100: {
    done: number;
    total: number;
    percent: number;
    criteria: Official100Criterion[];
  };
  compendiumCount: {
    done: number;
    total: number;
  };
}

function countChecked(ids: string[], checked: Record<string, boolean>): number {
  let c = 0;
  for (const id of ids) {
    if (checked[id]) c++;
  }
  return c;
}

export function computeProgress(profile: SaveProfile): ProgressSummary {
  const { checked, horseCoats, goldObjectives } = profile;

  // 1. Missions (exclude optional Special Edition from base count unless checked? Keep standard 111 non-special-ed + gold medals!)
  const mainMissions = MISSIONS.filter((m) => !m.isSpecialEdition);
  const missionsDone = countChecked(
    mainMissions.map((m) => m.id),
    checked
  );

  // Gold Medal full completion count (out of 104 gold medal missions)
  const goldMissions = MISSIONS.filter((m) => m.hasGoldMedal);
  const goldMissionsDone = goldMissions.filter(
    (m) => m.goldObjectives.length > 0 && m.goldObjectives.every((g) => Boolean(goldObjectives[g.id]))
  ).length;

  // 2. Compendium 560/560
  const animalsDone = ANIMALS.filter((a) => isAnimalCompleted(a.id, profile)).length;
  const equipmentDone = countChecked(
    EQUIPMENT.map((e) => e.id),
    checked
  );
  const fishDone = countChecked(
    FISH.map((f) => f.id),
    checked
  );
  const gangsDone = countChecked(
    GANGS.map((g) => g.id),
    checked
  );
  // A horse breed is counted in 560 Compendium if at least 1 coat is checked; True 100% also tracks all coats!
  const horseBreedsDone = HORSES.filter((h) => h.coats.some((c) => Boolean(horseCoats[c.id]))).length;
  const allCoats = HORSES.flatMap((h) => h.coats);
  const horseCoatsDone = allCoats.filter((c) => Boolean(horseCoats[c.id])).length;
  const plantsDone = countChecked(
    PLANTS.map((p) => p.id),
    checked
  );
  const weaponsDone = countChecked(
    WEAPONS.map((w) => w.id),
    checked
  );
  const cardsDone = countChecked(
    CIGARETTE_CARDS.map((c) => c.id),
    checked
  );

  const compendiumDone =
    animalsDone +
    equipmentDone +
    fishDone +
    gangsDone +
    horseBreedsDone +
    plantsDone +
    weaponsDone +
    cardsDone;
  const compendiumTotal =
    ANIMALS.length +
    EQUIPMENT.length +
    FISH.length +
    GANGS.length +
    HORSES.length +
    PLANTS.length +
    WEAPONS.length +
    CIGARETTE_CARDS.length; // Exactly 560!

  // 3. Crafting, Camp & Trapper
  const campLedgerDone = countChecked(
    CAMP_LEDGER.map((l) => l.id),
    checked
  );
  const craftablesDone = countChecked(
    ALL_CRAFTABLES.map((c) => c.id),
    checked
  );

  // 4. Challenges (90)
  const challengesDone = countChecked(
    CHALLENGES.map((c) => c.id),
    checked
  );

  // 5. World & Side Content
  const strangersDone = countChecked(
    STRANGER_MISSIONS.map((s) => s.id),
    checked
  );
  const campReqDone = countChecked(
    CAMP_REQUESTS.map((r) => r.id),
    checked
  );
  const compActBase = COMPANION_ACTIVITIES.filter((a) => !a.isSpecialEdition);
  const compActDone = countChecked(
    compActBase.map((a) => a.id),
    checked
  );
  const hatsMasksDone = countChecked(
    HATS_AND_MASKS.map((h) => h.id),
    checked
  );
  const docsDone = countChecked(
    MISSABLE_DOCUMENTS.map((d) => d.id),
    checked
  );

  const collectiblesList = [
    ...DINOSAUR_BONES,
    ...DREAMCATCHERS,
    ...ROCK_CARVINGS,
    ...GRAVES,
    ...TREASURE_MAPS,
  ];
  const collectiblesDone = countChecked(
    collectiblesList.map((c) => c.id),
    checked
  );

  const bountiesDone = countChecked(
    BOUNTIES.map((b) => b.id),
    checked
  );
  const poisDone = countChecked(
    POIS.map((p) => p.id),
    checked
  );
  const shacksAll = [...SHACKS_OFFICIAL, ...SHACKS_BONUS];
  const shacksDone = countChecked(
    shacksAll.map((s) => s.id),
    checked
  );
  const robberiesDone = countChecked(
    ROBBERIES.map((r) => r.id),
    checked
  );
  const legAnimalsDone = countChecked(
    LEGENDARY_ANIMALS.map((a) => a.id),
    checked
  );
  const legFishDone = countChecked(
    LEGENDARY_FISH.map((f) => f.id),
    checked
  );
  const randEncDone = countChecked(
    RANDOM_ENCOUNTERS.map((e) => e.id),
    checked
  );
  const playerMiscDone = countChecked(
    OFFICIAL_100_PLAYER_CHECKS.map((p) => p.id),
    checked
  );
  const hiddenMapsDone = countChecked(
    HIDDEN_MAPS.map((h) => h.id),
    checked
  );
  const worldLootDone = countChecked(
    WORLD_LOOT.map((w) => w.id),
    checked
  );
  const documentArchiveDone = countChecked(
    DOCUMENT_ARCHIVE.map((d) => d.id),
    checked
  );

  const makeCat = (id: string, labelTr: string, done: number, total: number): CategoryProgress => ({
    id,
    labelTr,
    done,
    total,
    percent: total === 0 ? 100 : Math.round((done / total) * 1000) / 10,
  });

  const categories: CategoryProgress[] = [
    makeCat('missions', 'Ana Görevler', missionsDone, mainMissions.length),
    makeCat('gold-medals', 'Altın Madalyalar (104)', goldMissionsDone, goldMissions.length),
    makeCat('compendium', 'Compendium (560)', compendiumDone, compendiumTotal),
    makeCat('horse-coats', 'At Kürk Varyantları', horseCoatsDone, allCoats.length),
    makeCat('camp-ledger', 'Kamp Defteri', campLedgerDone, CAMP_LEDGER.length),
    makeCat('crafting', 'Pearson, Tuzakçı, Egzotik & Avcılık', craftablesDone, ALL_CRAFTABLES.length),
    makeCat('challenges', 'Mücadeleler (90)', challengesDone, CHALLENGES.length),
    makeCat('strangers', 'Yabancı Görevleri (27)', strangersDone, STRANGER_MISSIONS.length),
    makeCat('camp-social', 'Kamp İstekleri & Yoldaş Aktiviteleri', campReqDone + compActDone, CAMP_REQUESTS.length + compActBase.length),
    makeCat('hats-docs', 'Şapkalar, Maskeler & Kaçırılabilir Belgeler', hatsMasksDone + docsDone, HATS_AND_MASKS.length + MISSABLE_DOCUMENTS.length),
    makeCat('collectibles', 'Kemik, Rüya Kapanı, Oyma, Mezar, Hazine', collectiblesDone, collectiblesList.length),
    makeCat('world', 'Ödül Avı, POI, Kulübe, Soygun, Efsaneler & Olaylar', bountiesDone + poisDone + shacksDone + robberiesDone + legAnimalsDone + legFishDone + randEncDone + playerMiscDone + hiddenMapsDone, BOUNTIES.length + POIS.length + shacksAll.length + ROBBERIES.length + LEGENDARY_ANIMALS.length + LEGENDARY_FISH.length + RANDOM_ENCOUNTERS.length + OFFICIAL_100_PLAYER_CHECKS.length + HIDDEN_MAPS.length),
    makeCat('world-loot', 'Dünya Ganimetleri', worldLootDone, WORLD_LOOT.length),
    makeCat('document-archive', 'Belgeler Arşivi', documentArchiveDone, DOCUMENT_ARCHIVE.length),
  ];

  const trueDone = categories.reduce((acc, c) => acc + c.done, 0);
  const trueTotal = categories.reduce((acc, c) => acc + c.total, 0);

  // ===========================================================================
  // OFFICIAL IN-GAME 100% ("Best in the West") CRITERIA
  // ===========================================================================
  const storyRequiredMissions = mainMissions.filter((m) => !m.isOptional);
  const storyRequiredDone = countChecked(
    storyRequiredMissions.map((m) => m.id),
    checked
  );
  const completeCardSets = CIGARETTE_SETS.filter((set) =>
    CIGARETTE_CARDS.filter((c) => c.setId === set.id).every((c) => Boolean(checked[c.id]))
  ).length;
  const bonesDone = countChecked(DINOSAUR_BONES.map((b) => b.id), checked);
  const carvingsDone = countChecked(ROCK_CARVINGS.map((r) => r.id), checked);
  const gravesDone = countChecked(GRAVES.map((g) => g.id), checked);
  const exoticsDone = countChecked(EXOTICS_STAGES.map((e) => e.id), checked);
  const huntingReqDone = countChecked(HUNTING_REQUESTS.map((h) => h.id), checked);
  const officialShacksDone = countChecked(SHACKS_OFFICIAL.map((s) => s.id), checked);
  const storeRobDone = countChecked(ROBBERIES.filter((r) => r.collectibleType === 'robbery-store').map((r) => r.id), checked);
  const homeRobDone = countChecked(ROBBERIES.filter((r) => r.collectibleType === 'robbery-home').map((r) => r.id), checked);
  const robTypesDone =
    (storeRobDone > 0 ? 1 : 0) +
    (homeRobDone > 0 ? 1 : 0) +
    (checked['off-rob-coach'] ? 1 : 0) +
    (checked['off-rob-train'] ? 1 : 0);
  const tableGamesDone = countChecked(
    ['off-camp-game-poker', 'off-camp-game-blackjack', 'off-camp-game-dominoes', 'off-camp-game-fillet'],
    checked
  );
  const officialAnimalsDiscovered = ANIMALS.filter((a) => {
    const p = profile.animalProgress[a.id];
    return Boolean(p?.study || p?.kill || p?.track || p?.skin);
  }).length;

  const makeCrit = (
    id: string,
    groupTr: string,
    labelTr: string,
    current: number,
    target: number
  ): Official100Criterion => ({
    id,
    groupTr,
    labelTr,
    current: Math.min(current, target),
    target,
    completed: current >= target,
  });

  const criteria: Official100Criterion[] = [
    // Missions & Events
    makeCrit('o-story', 'Görevler & Olaylar', 'Ana Hikaye Görevleri (Zorunlu)', storyRequiredDone, storyRequiredMissions.length),
    makeCrit('o-strangers', 'Görevler & Olaylar', '10 Yabancı Görevi Zinciri', strangersDone, 10),
    makeCrit('o-bounties', 'Görevler & Olaylar', '5 Ödül Avı', bountiesDone, 5),
    makeCrit('o-chance', 'Görevler & Olaylar', 'Rastgele Karşılaşmalar / Çete Pusuları (6+)', randEncDone, 6),
    makeCrit('o-ambush', 'Görevler & Olaylar', '1 Çete Pususu Savuştur', countChecked(RANDOM_ENCOUNTERS.filter((e) => e.subGroupTr === 'Çete Pusuları').map((e) => e.id), checked), 1),
    makeCrit('o-hideouts', 'Görevler & Olaylar', '6 Çete Üssü Temizle', gangsDone, 6),
    // Collectibles
    makeCrit('o-poi', 'Koleksiyonlar', '1 Günlük Çizimi (POI)', poisDone, 1),
    makeCrit('o-graves', 'Koleksiyonlar', '9 Mezarın Tamamı', gravesDone, 9),
    makeCrit('o-cards', 'Koleksiyonlar', '1 Tam Sigara Kartı Seti', completeCardSets, 1),
    makeCrit('o-bones', 'Koleksiyonlar', '30 Dinozor Kemiği', bonesDone, 30),
    makeCrit('o-legfish', 'Koleksiyonlar', '13 Efsanevi Balık', countChecked(LEGENDARY_FISH.slice(0, 13).map((f) => f.id), checked), 13),
    makeCrit('o-exotics', 'Koleksiyonlar', 'Algernon Wasp Egzotikleri (5 Aşama)', exoticsDone, 5),
    makeCrit('o-carvings', 'Koleksiyonlar', '10 Kaya Oyması', carvingsDone, 10),
    makeCrit('o-hunting', 'Koleksiyonlar', 'Avcılık İstekleri (5 Aşama)', huntingReqDone, 5),
    makeCrit('o-treasure', 'Koleksiyonlar', '1 Hazine Haritası Zinciri', countChecked(TREASURE_MAPS.map((t) => t.id), checked), 1),
    makeCrit('o-dream', 'Koleksiyonlar', '20 Rüya Kapanı', countChecked(DREAMCATCHERS.map((d) => d.id), checked), 20),
    // Compendium minimums
    makeCrit('o-c-animals', 'Compendium', '50 Hayvan Keşfet', officialAnimalsDiscovered, 50),
    makeCrit('o-c-equip', 'Compendium', '10 Ekipman', equipmentDone, 10),
    makeCrit('o-c-fish', 'Compendium', '10 Balık Türü', fishDone, 10),
    makeCrit('o-c-gangs', 'Compendium', '6 Çete', gangsDone, 6),
    makeCrit('o-c-horses', 'Compendium', '10 At Irkı', horseBreedsDone, 10),
    makeCrit('o-c-plants', 'Compendium', '20 Bitki Türü', plantsDone, 20),
    makeCrit('o-c-weapons', 'Compendium', '48 Silah', weaponsDone, 48),
    // Player
    makeCrit('o-max-stats', 'Oyuncu', 'Maksimum Sağlık, Stamina, Dead Eye (10/10)', checked['off-max-stats'] ? 1 : 0, 1),
    makeCrit('o-horse-bond', 'Oyuncu', 'At Bağı Seviye 4', checked['off-horse-bond'] ? 1 : 0, 1),
    makeCrit('o-challenges', 'Oyuncu', 'Tüm 90 Mücadele (9×10)', challengesDone, 90),
    // Misc
    makeCrit('o-shacks', 'Çeşitli (Misc)', '5 Kulübe Keşfet', officialShacksDone, 5),
    makeCrit('o-leg-anim', 'Çeşitli (Misc)', '5 Efsanevi Hayvan', legAnimalsDone, 5),
    makeCrit('o-games', 'Çeşitli (Misc)', '4 Masa Oyunu (Poker, Blackjack, Domino, Bıçak)', tableGamesDone, 4),
    makeCrit('o-bath', 'Çeşitli (Misc)', 'Banyo Yap', checked['off-bath'] ? 1 : 0, 1),
    makeCrit('o-show', 'Çeşitli (Misc)', 'Gösteri İzle', checked['off-show'] ? 1 : 0, 1),
    makeCrit('o-theater', 'Çeşitli (Misc)', 'Tiyatroya Git', checked['off-theater'] ? 1 : 0, 1),
    makeCrit('o-craft', 'Çeşitli (Misc)', '6 Kategoride Tarif Üret', checked['off-craft-6'] ? 1 : 0, 1),
    makeCrit('o-rob', 'Çeşitli (Misc)', '4 Soygun Türü (Araba, Ev, Dükkan, Tren)', robTypesDone, 4),
  ];

  const offDone = criteria.filter((c) => c.completed).length;

  return {
    true100: {
      done: trueDone,
      total: trueTotal,
      percent: trueTotal === 0 ? 100 : Math.round((trueDone / trueTotal) * 1000) / 10,
      categories,
    },
    official100: {
      done: offDone,
      total: criteria.length,
      percent: Math.round((offDone / criteria.length) * 1000) / 10,
      criteria,
    },
    compendiumCount: {
      done: compendiumDone,
      total: compendiumTotal,
    },
  };
}
