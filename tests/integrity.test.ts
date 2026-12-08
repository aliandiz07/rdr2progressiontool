import { describe, expect, it } from 'vitest';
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
  ITEM_BY_ID,
  LEGENDARY_ANIMALS,
  LEGENDARY_FISH,
  MATERIALS,
  MISSABLE_DOCUMENTS,
  MISSIONS,
  OFFICIAL_100_PLAYER_CHECKS,
  PEARSON_COSMETICS,
  PEARSON_SATCHELS,
  PLANTS,
  POIS,
  RANDOM_ENCOUNTERS,
  ROBBERIES,
  ROCK_CARVINGS,
  SHACKS_BONUS,
  SHACKS_OFFICIAL,
  STRANGER_MISSIONS,
  TRAPPER_ITEMS,
  TREASURE_MAPS,
  WEAPONS,
  WORLD_LOOT,
} from '../src/data';
import {
  getBlockingWarningsForMission,
  getMissionStatus,
  getUnlockedChapterOrder,
  isAnimalCompleted,
  isItemSatisfied,
  validateMissionDAG,
} from '../src/utils/dag';
import { computeHuntingRequirements } from '../src/utils/huntingCalculator';
import { computeProgress } from '../src/utils/progress';
import { matchesBilingualSearch, searchAllItems } from '../src/utils/search';
import {
  createDefaultState,
  createEmptyProfile,
  exportStateAsJson,
  importStateFromJson,
  validateAndNormalizeState,
} from '../src/utils/storage';
import {
  applySyncedAnimalAction,
  applySyncedAnimalAll,
  applySyncedStrangerPartToggle,
  applySyncedToggleChecked,
  applySyncedTreasureStepToggle,
  CHECKED_SYNC_MAP,
  isStrangerPartChecked,
  isTreasureStepChecked,
  ONE_WAY_SYNC_MAP,
  WORLD_TO_COMP_LEG_ANIMAL,
} from '../src/utils/sync';

describe('RDR2 True 100% Veri Bütünlüğü Testleri', () => {
  it('Compendium toplamı tam 560/560 olmalıdır', () => {
    expect(ANIMALS.length).toBe(178);
    expect(EQUIPMENT.length).toBe(77);
    expect(FISH.length).toBe(30);
    expect(GANGS.length).toBe(6);
    expect(HORSES.length).toBe(19);
    expect(PLANTS.length).toBe(43);
    expect(WEAPONS.length).toBe(63);
    expect(CIGARETTE_CARDS.length).toBe(144);
    expect(CIGARETTE_SETS.length).toBe(12);
    const total =
      ANIMALS.length +
      EQUIPMENT.length +
      FISH.length +
      GANGS.length +
      HORSES.length +
      PLANTS.length +
      WEAPONS.length +
      CIGARETTE_CARDS.length;
    expect(total).toBe(560);
  });

  it('Silah listesi Patch 1.21+ kurallarına uymalıdır (LeMat var; Navy, Incendiary, Stone Hatchet yok)', () => {
    const names = WEAPONS.map((w) => w.nameEn);
    expect(names).toContain('LeMat Revolver');
    expect(names).not.toContain('Navy Revolver');
    expect(names).not.toContain('Incendiary');
    expect(names).not.toContain('Stone Hatchet');
  });

  it('Herbalist 9 için tam 5 kısıtlı bitki işaretli olmalıdır', () => {
    const restricted = PLANTS.filter((p) => p.herbalist9Restricted).map((p) => p.nameEn).sort();
    expect(restricted).toEqual([
      'Blackcurrant',
      'Desert Sage',
      'Prairie Poppy',
      'Red Sage',
      'Wild Feverfew',
    ]);
  });

  it('104 Altın Madalyalı görev ve geçerli döngüsüz DAG yapısı doğrulanmalıdır', () => {
    const goldMissions = MISSIONS.filter((m) => m.hasGoldMedal);
    expect(goldMissions.length).toBe(104);
    for (const m of goldMissions) {
      expect(m.goldObjectives.length).toBeGreaterThan(0);
    }
    const dag = validateMissionDAG(MISSIONS);
    expect(dag.valid).toBe(true);
    expect(dag.missingPrereqs).toEqual([]);
    expect(dag.hasCycle).toBe(false);
  });

  it('Görev uyarılarındaki tüm linkedItemIds gerçek kayıtlı ID\'lere işaret etmelidir', () => {
    const missing: string[] = [];
    for (const m of MISSIONS) {
      for (const w of [...m.beforeWarnings, ...m.duringWarnings, ...m.tipWarnings]) {
        for (const lid of w.linkedItemIds ?? []) {
          if (!ITEM_BY_ID[lid]) {
            missing.push(`${m.id} (${w.id}) -> ${lid}`);
          }
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it('Tuzakçı (159), Pearson, Egzotikler, Avcılık ve tüm dünya koleksiyon sayıları eksiksiz olmalıdır', () => {
    expect(TRAPPER_ITEMS.length).toBe(159);
    expect(TRAPPER_ITEMS.filter((t) => t.source === 'trapper-set').length).toBe(75);
    expect(TRAPPER_ITEMS.filter((t) => t.source === 'trapper-single').length).toBe(29);
    expect(TRAPPER_ITEMS.filter((t) => t.source === 'trapper-accessory').length).toBe(12);
    expect(TRAPPER_ITEMS.filter((t) => t.source === 'trapper-saddle').length).toBe(7);
    expect(TRAPPER_ITEMS.filter((t) => t.source === 'trapper-reinforced').length).toBe(36);
    expect(PEARSON_SATCHELS.length).toBe(7);
    expect(PEARSON_COSMETICS.length).toBe(17);
    expect(CAMP_LEDGER.length).toBe(16);
    expect(EXOTICS_STAGES.length).toBe(5);
    expect(HUNTING_REQUESTS.length).toBe(5);

    // RankedBoost typos cleaned & all recipe materials exist
    for (const item of ALL_CRAFTABLES) {
      for (const ing of item.ingredients) {
        expect(MATERIALS[ing.materialId], `Missing material ${ing.materialId}`).toBeDefined();
        expect(ing.count).toBeGreaterThan(0);
      }
    }

    // World & Side counts
    expect(STRANGER_MISSIONS.length).toBe(27);
    expect(CAMP_REQUESTS.length).toBe(22);
    expect(HATS_AND_MASKS.filter((h) => h.hatType === 'stolen').length).toBe(42);
    expect(HATS_AND_MASKS.filter((h) => h.hatType === 'found').length).toBe(11);
    expect(HATS_AND_MASKS.filter((h) => h.hatType === 'mask').length).toBe(8);
    expect(MISSABLE_DOCUMENTS.length).toBeGreaterThanOrEqual(34);
    expect(CHALLENGES.length).toBe(90);
    expect(DINOSAUR_BONES.length).toBe(30);
    expect(DREAMCATCHERS.length).toBe(20);
    expect(ROCK_CARVINGS.length).toBe(10);
    expect(GRAVES.length).toBe(9);
    expect(TREASURE_MAPS.length).toBe(9);
    expect(BOUNTIES.length).toBe(14);
    expect(POIS.length).toBe(50);
    expect(SHACKS_OFFICIAL.length).toBe(19);
    expect(SHACKS_BONUS.length).toBe(20);
    expect(ROBBERIES.length).toBe(11);
    expect(LEGENDARY_ANIMALS.length).toBe(16);
    expect(LEGENDARY_FISH.length).toBe(15);
  });

  it('Tüm öğe ID\'leri (tüm koleksiyonlar, at kürkleri ve altın hedefleri dahil) benzersiz olmalıdır', () => {
    const ids = new Set<string>();
    const allIds = [
      ...MISSIONS.map((x) => x.id),
      ...MISSIONS.flatMap((m) => m.goldObjectives.map((g) => g.id)),
      ...ANIMALS.map((x) => x.id),
      ...EQUIPMENT.map((x) => x.id),
      ...FISH.map((x) => x.id),
      ...GANGS.map((x) => x.id),
      ...HORSES.map((x) => x.id),
      ...HORSES.flatMap((h) => h.coats.map((c) => c.id)),
      ...PLANTS.map((x) => x.id),
      ...WEAPONS.map((x) => x.id),
      ...CIGARETTE_CARDS.map((x) => x.id),
      ...ALL_CRAFTABLES.map((x) => x.id),
      ...CAMP_LEDGER.map((x) => x.id),
      ...CHALLENGES.map((x) => x.id),
      ...STRANGER_MISSIONS.map((x) => x.id),
      ...CAMP_REQUESTS.map((x) => x.id),
      ...COMPANION_ACTIVITIES.map((x) => x.id),
      ...HATS_AND_MASKS.map((x) => x.id),
      ...MISSABLE_DOCUMENTS.map((x) => x.id),
      ...DINOSAUR_BONES.map((x) => x.id),
      ...DREAMCATCHERS.map((x) => x.id),
      ...ROCK_CARVINGS.map((x) => x.id),
      ...GRAVES.map((x) => x.id),
      ...TREASURE_MAPS.map((x) => x.id),
      ...POIS.map((x) => x.id),
      ...BOUNTIES.map((x) => x.id),
      ...SHACKS_OFFICIAL.map((x) => x.id),
      ...SHACKS_BONUS.map((x) => x.id),
      ...ROBBERIES.map((x) => x.id),
      ...LEGENDARY_ANIMALS.map((x) => x.id),
      ...LEGENDARY_FISH.map((x) => x.id),
      ...RANDOM_ENCOUNTERS.map((x) => x.id),
      ...OFFICIAL_100_PLAYER_CHECKS.map((x) => x.id),
    ];
    for (const id of allIds) {
      expect(ids.has(id), `Duplicate ID: ${id}`).toBe(false);
      ids.add(id);
    }
  });

  it('Tüm 306 Altın Madalya hedefi bozuk İngilizce-Türkçe kırma ifade içermemelidir', () => {
    const allGold = MISSIONS.flatMap((m) => m.goldObjectives);
    expect(allGold.length).toBe(306);
    const garbled = allGold.filter(
      (g) =>
        /\b(saniye deer|within \d|without taking|do not spook|headshot \d|kill \d|all the wolves|each deer)\b/i.test(
          g.textTr
        ) || g.textTr.includes(': ')
    );
    expect(garbled).toEqual([]);
  });

  it('Tüm 144 Sigara Kartının konum açıklaması eksiksiz Türkçe olmalı ve İngilizce yön tarifi içermemelidir', () => {
    expect(CIGARETTE_CARDS.length).toBe(144);
    const englishPhrasePattern =
      /\b(search the|check the|find this|you will|you can|located|sitting on|on top of|next to|inside the|behind the|underneath|only available|once you|walk up|walk across|walk to|head directly|head just|head down|make your way|climb to|climb up|look for|look on|found on|found within|found beneath|found northwest|smoking and other hobbies|in order to|you'll find|it's pretty|this card|there's another|when you're|please note)\b/i;

    const untranslated = CIGARETTE_CARDS.filter(
      (c) =>
        !c.locationTr ||
        !c.locationTr.startsWith('Konum:') ||
        c.locationTr.length < 40 ||
        englishPhrasePattern.test(c.locationTr)
    ).map((c) => `${c.id}: ${c.locationTr}`);

    expect(untranslated).toEqual([]);

    // Fixed region & landmark sanity checks
    expect(CIGARETTE_CARDS.find((c) => c.id === 'card-prominent-americans-04')?.region).toBe('new-hanover');
    expect(CIGARETTE_CARDS.find((c) => c.id === 'card-artists-writers-poets-03')?.region).toBe('new-hanover');
    expect(CIGARETTE_CARDS.find((c) => c.id === 'card-breeds-of-horses-08')?.region).toBe('ambarino');
    expect(CIGARETTE_CARDS.find((c) => c.id === 'card-stars-of-the-stage-02')?.locationTr).toContain('Van Horn');
    expect(CIGARETTE_CARDS.find((c) => c.id === 'card-famous-gunslingers-10')?.locationTr).not.toContain(
      'görevleri sırasında'
    );
  });

  it('Efsanevi Hayvanlar, Efsanevi Balıklar ve Şapkalarda İngilizce konum tarifi kalmamalı ve bölgeler doğru olmalıdır', () => {
    const englishLocPattern =
      /\b(east of|west of|north of|south of|northeast of|northwest of|southeast of|southwest of|near the|at night|stagecoach drivers|coach drivers|after it becomes available|swamp water|coastline|stagecoach passengers|post office|worn by|random spawn|jail method|or armadillo)\b/i;

    const leaks = [...LEGENDARY_ANIMALS, ...LEGENDARY_FISH, ...HATS_AND_MASKS]
      .filter((item) => item.locationTr && englishLocPattern.test(item.locationTr))
      .map((item) => `${item.id}: ${item.locationTr}`);

    expect(leaks).toEqual([]);
    expect(HATS_AND_MASKS.some((h) => h.nameTr.includes('ķ'))).toBe(false);
    expect(LEGENDARY_ANIMALS.find((a) => a.id === 'leg-animal-07-legendary-elk')?.region).toBe('new-hanover');
    expect(LEGENDARY_FISH.find((f) => f.id === 'leg-fish-09-legendary-redfin-pickerel')?.region).toBe('new-austin');
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-stolen-straw-hat')?.region).toBe('new-hanover');
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-stolen-panama-fedora-hat')?.region).toBe('lemoyne');
    expect(['new-hanover', 'various']).toContain(
      HATS_AND_MASKS.find((h) => h.id === 'hat-stolen-farmers-hat')?.region
    );
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-stolen-cattleman-hat')?.region).toBe('various');
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-stolen-slouch-bucket-hat')?.region).toBe('various');
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-stolen-the-mountaineer-hat')?.region).toBe('various');
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-stolen-gamblers-hat')?.region).toBe('various');
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-stolen-worn-stovepipe-top-hat')?.region).toBe('various');
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-stolen-gaucho-hat')?.region).toBe('various');
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-stolen-wide-slouch-hat')?.region).toBe('various');
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-found-nevada-hat')?.region).toBe('various');
    expect(HATS_AND_MASKS.find((h) => h.id === 'hat-found-scarecrow-top-hat')?.notesTr).toContain(
      'Stars of the Stage #8'
    );
  });

  it('Tüm 90 Mücadele için eksiksiz, doğru ve açıklayıcı Türkçe strateji ipucu (tipTr) tanımlı olmalıdır', () => {
    expect(CHALLENGES.length).toBe(90);
    const missingTips = CHALLENGES.filter((c) => !c.tipTr || c.tipTr.trim().length < 25).map(
      (c) => c.id
    );
    expect(missingTips).toEqual([]);

    // Critical community tip accuracy guards
    const gambler8 = CHALLENGES.find((c) => c.id === 'chal-gambler-08')!;
    expect(gambler8.tipTr).toContain('SOLUNDAKİ');
    expect(gambler8.tipTr).not.toContain('SAĞINDAKİ ilk koltuğa');

    const herbalist10 = CHALLENGES.find((c) => c.id === 'chal-herbalist-10')!;
    expect(herbalist10.tipTr).toContain('Succulent Fish');
    expect(herbalist10.tipTr).toContain('Flaky Fish');
  });
});

describe('İş Mantığı Testleri (DAG, DUR! Kalkanı, Akıllı Avcılık, Arama, Kayıt)', () => {
  it('DAG açılma mantığı görev tamamlandıkça yeni paralel görevleri açmalıdır', () => {
    const checked: Record<string, boolean> = {};
    const m1 = MISSIONS.find((m) => m.id === 'ch1-01')!;
    const m2 = MISSIONS.find((m) => m.id === 'ch1-02')!;
    const m3 = MISSIONS.find((m) => m.id === 'ch1-03')!;
    const m4 = MISSIONS.find((m) => m.id === 'ch1-04')!;

    expect(getMissionStatus(m1, checked)).toBe('available');
    expect(getMissionStatus(m2, checked)).toBe('locked');
    expect(getUnlockedChapterOrder(checked)).toBe(1);

    checked['ch1-01'] = true;
    expect(getMissionStatus(m1, checked)).toBe('completed');
    expect(getMissionStatus(m2, checked)).toBe('available');

    checked['ch1-02'] = true;
    // Both ch1-03 and ch1-04 unlock in parallel!
    expect(getMissionStatus(m3, checked)).toBe('available');
    expect(getMissionStatus(m4, checked)).toBe('available');
  });

  it('DUR! onay kalkanı kritik eksikler varken uyarı dönmeli, eksikler tamamlanınca serbest bırakmalıdır', () => {
    const profile = createEmptyProfile('Test');
    const cornwall = MISSIONS.find((m) => m.id === 'ch1-05')!;
    const blockers1 = getBlockingWarningsForMission(cornwall, profile);
    expect(blockers1.length).toBe(1);
    expect(blockers1[0].missingLinkedIds.length).toBe(2);

    // Tick both missable documents
    profile.checked['doc-01-mining-company-letter-to-cor'] = true;
    profile.checked['doc-02-oil-company-letter-to-cornwa'] = true;
    const blockers2 = getBlockingWarningsForMission(cornwall, profile);
    expect(blockers2.length).toBe(0);
    expect(ANIMALS.filter((a) => a.isGuarma).length).toBe(8);
  });

  it('Akıllı Avcılık & Post Sayacı parça işaretlendikçe kalan post sayısını canlı düşürmelidir', () => {
    const initial = computeHuntingRequirements({}, {}, 'pearson-satchel');
    const deerRowBefore = initial.find((r) => r.material.id === 'perfect-deer-pelt')!;
    expect(deerRowBefore.remainingNeeded).toBe(7); // All 7 satchels require 1 Perfect Deer Pelt

    // Craft Materials Satchel -> deer pelt requirement should drop to 6!
    const afterCraft = computeHuntingRequirements(
      { 'satchel-materials-satchel': true },
      { 'perfect-deer-pelt': 2 },
      'pearson-satchel'
    );
    const deerRowAfter = afterCraft.find((r) => r.material.id === 'perfect-deer-pelt')!;
    expect(deerRowAfter.remainingNeeded).toBe(6);
    expect(deerRowAfter.inInventory).toBe(2);
    expect(deerRowAfter.netToHunt).toBe(4);
  });

  it('Türkçe ve İngilizce arama (aksansız/aksanlı) eksiksiz çalışmalıdır', () => {
    expect(matchesBilingualSearch('kizil makav', 'Kızıl Makav Papağanı', 'Scarlet Macaw')).toBe(true);
    expect(matchesBilingualSearch('scarlet macaw', 'Kızıl Makav Papağanı', 'Scarlet Macaw')).toBe(true);
    expect(matchesBilingualSearch('owl feather', 'Baykuş Tüyü Muskası', 'Owl Feather Trinket')).toBe(true);

    // Spoiler shield hides Guarma animals when unlocked chapter is 1
    const hiddenRes = searchAllItems('Scarlet Macaw', true, 1);
    expect(hiddenRes.length).toBe(0);
    const visibleRes = searchAllItems('Scarlet Macaw', false, 1);
    expect(visibleRes.length).toBeGreaterThan(0);
  });

  it('JSON dışa/içe aktarma ve True %100 + Resmi %100 hesaplaması tutarlı olmalıdır', () => {
    const state = createDefaultState();
    state.profiles[0].checked['ch1-01'] = true;
    state.profiles[0].herbalist9Plants['plant-yarrow'] = true;
    const json = exportStateAsJson(state);
    const restored = importStateFromJson(json);
    expect(restored.profiles[0].checked['ch1-01']).toBe(true);
    expect(restored.profiles[0].herbalist9Plants['plant-yarrow']).toBe(true);

    const progress = computeProgress(restored.profiles[0]);
    expect(progress.compendiumCount.total).toBe(560);
    expect(progress.true100.done).toBeGreaterThan(0);
    expect(progress.official100.total).toBeGreaterThan(25);
  });

  it('Tuzakçı reçetelerinde RankedBoost yazım hatası kalmamalı ve 5 kritik reçete doğrulanmış olmalıdır', () => {
    const serialized = JSON.stringify(TRAPPER_ITEMS);
    for (const typo of ['Prefect', 'Plet', 'Proghorn', 'Mosse', 'Javeline', 'Poccary', 'Rat tlesnake']) {
      expect(serialized).not.toContain(typo);
    }

    const byName = (en: string) => TRAPPER_ITEMS.find((t) => t.nameEn === en)!;
    expect(byName('Billy Vest').ingredients).toEqual([
      { materialId: 'perfect-armadillo-pelt', count: 2 },
      { materialId: 'perfect-goat-hide', count: 1 },
    ]);
    expect(byName('Iguana Range Gloves').ingredients).toEqual([
      { materialId: 'perfect-collared-peccary-pig-pelt', count: 1 },
      { materialId: 'perfect-iguana-skin', count: 2 },
    ]);
    expect(byName('Legendary Beaver Flop Hat').ingredients).toEqual([
      { materialId: 'legendary-beaver-pelt', count: 1 },
      { materialId: 'legendary-boar-pelt', count: 1 },
      { materialId: 'cardinal-feather', count: 1 },
    ]);
    expect(byName('Bear Grenadier Hat').ingredients).toEqual([
      { materialId: 'perfect-black-bear-pelt', count: 1 },
    ]);
    expect(byName('Huntsman Accessory').ingredients).toEqual([
      { materialId: 'perfect-boar-pelt', count: 1 },
      { materialId: 'hawk-feather', count: 1 },
      { materialId: 'quail-feather', count: 2 },
    ]);
  });

  it('POI, Ödül Avı, Spoiler Kalkanı, Guarma DUR! kalkanı ve bozuk JSON kenar durumları doğru çalışmalıdır', () => {
    // Verified POI corrections & R1 Günlük Çizimleri / loot alt bilgileri
    const paintingPoi = POIS.find((p) => p.nameEn.includes('Painting in Cabin'))!;
    expect(paintingPoi.locationTr).toContain('Bayall Edge');
    const barrelPoi = POIS.find((p) => p.nameEn === 'Barrel Rider')!;
    expect(barrelPoi.region).toBe('new-hanover');
    expect(barrelPoi.locationTr).toContain('Donner Falls');
    const airshipPoi = POIS.find((p) => p.nameEn === 'Crashed Airship')!;
    expect(airshipPoi.region).toBe('west-elizabeth');
    const braithwaitePoi = POIS.find((p) => p.nameEn === "Braithwaites' Secret")!;
    expect(braithwaitePoi.missable).toBe(true);

    const defacedGravePoi = POIS.find((p) => p.id === 'poi-34-defaced-grave')!;
    expect(defacedGravePoi.region).toBe('ambarino');
    expect(defacedGravePoi.locationTr).toContain('Grizzlies West');
    expect(defacedGravePoi.locationTr).toContain('Barrow Lagoon');
    expect(defacedGravePoi.locationTr).toContain('NO ICE IN HELL');
    expect(defacedGravePoi.locationTr).not.toContain('Grizzlies East');
    expect(defacedGravePoi.notesTr).toContain('Felix Hawley');
    expect(defacedGravePoi.notesTr).toContain('World Champions #10');
    expect(defacedGravePoi.notesTr).not.toContain('#9');

    const phonographPoi = POIS.find((p) => p.id === 'poi-27-phonograph')!;
    expect(phonographPoi.locationTr).toContain('Bluewater Marsh');
    expect(phonographPoi.locationTr).toContain('Houseboat');
    expect(phonographPoi.notesTr).toContain('Miss Maud Delancy');
    expect(phonographPoi.notesTr).toContain('Artists, Writers, & Poets #9');

    const abandonedChurchPoi = POIS.find((p) => p.id === 'poi-19-abandoned-church')!;
    expect(abandonedChurchPoi.locationTr).toContain('Scarlett Meadows');
    expect(abandonedChurchPoi.locationTr).toContain('Bolger Glade');
    expect(abandonedChurchPoi.locationTr).not.toContain('Saint Denis kuzeybatısındaki');
    expect(abandonedChurchPoi.notesTr).toContain('George Stephenson');

    const witheredArmPoi = POIS.find((p) => p.id === 'poi-24-withered-arm')!;
    expect(witheredArmPoi.locationTr).toContain('Bayou Nwa');

    const graysSecretPoi = POIS.find((p) => p.id === 'poi-23-grays-secret')!;
    expect(graysSecretPoi.locationTr).toContain('Caliga Hall');
    expect(graysSecretPoi.locationTr).toContain('veranda');

    const flyingMachinePoi = POIS.find((p) => p.id === 'poi-47-flying-machine')!;
    expect(flyingMachinePoi.locationTr).toContain('Cholla Springs');
    expect(flyingMachinePoi.locationTr).toContain("Oddfellow's Rest");

    const brushFirePoi = POIS.find((p) => p.id === 'poi-05-brush-fire')!;
    expect(brushFirePoi.locationTr).toContain('kuzeybatı');
    expect(brushFirePoi.notesTr).toContain('Volatile Fire Bottle');

    // Günlük Çizimleri başlık ve progress doğrulaması
    expect(ITEM_BY_ID['poi-01-warped-tree'].categoryLabelTr).toBe('Günlük Çizimleri (POI)');
    const poiCrit = computeProgress(createEmptyProfile('TitleCheck')).official100.criteria.find(
      (c) => c.id === 'o-poi'
    )!;
    expect(poiCrit.labelTr).toContain('Günlük Çizim');
    expect(poiCrit.labelTr).not.toContain('Nokta-i Nazar');

    // Weapons, Equipment & Shacks/Robberies R1 fixes
    const volatileFireBottle = WEAPONS.find((w) => w.id === 'weapon-volatile-fire-bottle')!;
    expect(volatileFireBottle.unlockTr).toContain('Brush Fire');
    expect(volatileFireBottle.unlockTr).not.toContain('Cumberland Falls');
    expect(volatileFireBottle.notesTr).toContain('Gold Nugget');

    const rustedHunterHatchet = WEAPONS.find((w) => w.id === 'weapon-rusted-hunter-hatchet')!;
    expect(rustedHunterHatchet.region).toBe('ambarino');

    const semiAutoPistol = WEAPONS.find((w) => w.id === 'weapon-semi-automatic-pistol')!;
    expect(semiAutoPistol.region).toBe('various');
    expect(WEAPONS.every((w) => w.locationTr === w.unlockTr)).toBe(true);

    const crowBeakTrinket = EQUIPMENT.find((e) => e.id === 'eq-trinket-crow-beak-trinket')!;
    expect(crowBeakTrinket.locationTr).toContain("Coot's Chapel");
    expect(crowBeakTrinket.locationTr).not.toContain('Gaptooth Breach');

    expect(SHACKS_OFFICIAL.find((s) => s.id === 'shack-off-01-canebreak-manor')?.notesTr).toContain(
      'Emmet Granger'
    );
    expect(SHACKS_OFFICIAL.find((s) => s.id === 'shack-off-01-canebreak-manor')?.notesTr).toContain(
      'H.T. Slocum'
    );
    expect(SHACKS_OFFICIAL.find((s) => s.id === 'shack-off-02-clawsons-rest')?.region).toBe('ambarino');
    expect(SHACKS_OFFICIAL.find((s) => s.id === 'shack-off-05-dodds-bluff-cabin')?.region).toBe('ambarino');
    expect(SHACKS_OFFICIAL.find((s) => s.id === 'shack-off-15-marthas-swain-cabin')?.region).toBe('ambarino');
    expect(SHACKS_OFFICIAL.find((s) => s.id === 'shack-off-17-old-trail-rise-shack')?.region).toBe('lemoyne');
    expect(SHACKS_OFFICIAL.find((s) => s.id === 'shack-off-17-old-trail-rise-shack')?.notesTr).toContain(
      'World Champions #6'
    );
    expect(SHACKS_BONUS.find((s) => s.id === 'shack-bonus-02-aberdeen-pig-farm')?.region).toBe('lemoyne');
    expect(SHACKS_BONUS.find((s) => s.id === 'shack-bonus-03-catfish-jacksons')?.notesTr).toContain(
      'Breeds of Horses #4'
    );
    expect(SHACKS_BONUS.find((s) => s.id === 'shack-bonus-10-compsons-stead')?.notesTr).toContain(
      "Compson's Pistol"
    );
    expect(SHACKS_BONUS.find((s) => s.id === 'shack-bonus-10-compsons-stead')?.notesTr).not.toContain(
      "Compson's Revolver"
    );
    expect(ROBBERIES.find((r) => r.id === 'robbery-09-aberdeen-pig-farm-home')?.region).toBe('lemoyne');

    // Anthony Foreman missable bounty
    const foreman = BOUNTIES.find((b) => b.nameEn === 'Anthony Foreman')!;
    expect(foreman.missable).toBe(true);

    // Spoiler shield unlocks Chapter 2 once Chapter 1 finishes
    expect(getUnlockedChapterOrder({})).toBe(1);
    expect(getUnlockedChapterOrder({ 'ch1-06': true })).toBe(2);

    // Guarma PONR blocks if Guarma animals aren't studied/killed/skinned
    const profile = createEmptyProfile('GuarmaTest');
    const guarmaPonr = MISSIONS.find((m) => m.id === 'ch5-05')!;
    const blockers = getBlockingWarningsForMission(guarmaPonr, profile);
    expect(blockers.length).toBe(1);
    expect(blockers[0].missingLinkedIds.length).toBe(9); // 8 animals + Sun Hat

    // Malformed or invalid JSON throws clean Turkish errors and never silently wipes user data
    expect(() => importStateFromJson('{bad json')).toThrow(/Geçersiz JSON dosyası/);
    expect(() => importStateFromJson('   ')).toThrow(/boş/);
    expect(() => importStateFromJson('{}')).toThrow();
    expect(() => importStateFromJson('[]')).toThrow();
    expect(() => importStateFromJson(JSON.stringify({ version: 1, profiles: [] }))).toThrow();
    expect(() => importStateFromJson(JSON.stringify({ version: 1, profiles: [{}] }))).toThrow();
    expect(() =>
      importStateFromJson(JSON.stringify({ version: 1, profiles: [{ randomKey: 123 }] }))
    ).toThrow();

    // Invalid dates normalized to valid ISO & __proto__ keys stripped safely
    const sanitized = importStateFromJson(
      '{"version":1,"activeProfileId":"p1","profiles":[{"id":"p1","name":"Güvenli","createdAt":"not-a-date","updatedAt":"invalid","checked":{"__proto__":true,"ch1-01":true},"animalProgress":{"__proto__":{"study":true,"track":true,"kill":true,"skin":true}}}]}'
    );
    expect(Number.isFinite(Date.parse(sanitized.profiles[0].updatedAt))).toBe(true);
    expect(Object.getPrototypeOf(sanitized.profiles[0].animalProgress)).toBe(Object.prototype);
    expect(sanitized.profiles[0].checked['ch1-01']).toBe(true);

    // Non-strict localStorage fallback still recovers gracefully
    const fallback = validateAndNormalizeState({ version: 1, profiles: [] }, { strict: false });
    expect(fallback.profiles.length).toBe(1);

    // Ch 4 'No, No and Thrice, No' triggers critical decision warning WITHOUT linking Epilogue bounty
    const foremanMission = MISSIONS.find((m) => m.id === 'ch4-08')!;
    const foremanBlockers = getBlockingWarningsForMission(foremanMission, profile);
    expect(foremanBlockers.length).toBe(1);
    expect(foremanBlockers[0].missingLinkedIds).toEqual([]);

    // Ch 6 'Our Best Selves' blocks if optional Ch 6 missions are missing
    const ch6Ponr = MISSIONS.find((m) => m.id === 'ch6-20')!;
    const ch6Blockers = getBlockingWarningsForMission(ch6Ponr, profile);
    expect(ch6Blockers.length).toBe(2);
    expect(ch6Blockers[1].missingLinkedIds).toContain('ch6-13');
  });

  it('isItemSatisfied iz sürülebilir hayvanlarda canTrack kontrolünü atlamamalıdır', () => {
    const profile = createEmptyProfile('TrackTest');
    const ferDeLance = ANIMALS.find((a) => a.id === 'animal-136-fer-de-lance-snake')!;
    expect(ferDeLance.canTrack).toBe(true);

    // Study + Kill + Skin checked, but Track NOT checked -> must NOT be satisfied!
    profile.animalProgress[ferDeLance.id] = {
      study: true,
      track: false,
      kill: true,
      skin: true,
    };
    expect(isAnimalCompleted(ferDeLance.id, profile)).toBe(false);
    expect(isItemSatisfied(ferDeLance.id, profile)).toBe(false);

    // Once Track is also checked -> satisfied!
    profile.animalProgress[ferDeLance.id].track = true;
    expect(isAnimalCompleted(ferDeLance.id, profile)).toBe(true);
    expect(isItemSatisfied(ferDeLance.id, profile)).toBe(true);
  });

  it('Çift yönlü senkronizasyon Çantalar, Takviyeli Ekipman, Efsanevi Balık ve Hayvanları eşlemelidir', () => {
    // 7 satchels + 36 reinforced + 15 leg fish = 58 pairs (116 map entries)
    expect(CHECKED_SYNC_MAP.size).toBe((7 + 36 + 15) * 2);
    expect(WORLD_TO_COMP_LEG_ANIMAL.size).toBe(16);

    let p = createEmptyProfile('SyncTest');
    // 1. Check satchel in Pearson -> Compendium Equipment satchel auto-checks!
    p = applySyncedToggleChecked(p, 'satchel-materials-satchel');
    expect(p.checked['satchel-materials-satchel']).toBe(true);
    expect(p.checked['eq-satchel-materials-satchel']).toBe(true);

    // 2. Check reinforced in Compendium -> Trapper reinforced auto-checks!
    p = applySyncedToggleChecked(p, 'eq-reinf-bandit-bandolier');
    expect(p.checked['trapper-reinf-bandit-bandolier']).toBe(true);

    // 3. Check legendary fish in Compendium -> World legendary fish auto-checks!
    p = applySyncedToggleChecked(p, 'fish-legendary-bluegill');
    expect(p.checked['leg-fish-01-legendary-bluegill']).toBe(true);

    // 4. Check World Legendary Bullgator -> Compendium animal 4-way actions auto-fill!
    p = applySyncedToggleChecked(p, 'leg-animal-16-legendary-bullgator');
    expect(isAnimalCompleted('animal-163-legendary-bull-gator', p)).toBe(true);

    // Uncheck one sub-action in Compendium -> World checkbox auto-unchecks!
    p = applySyncedAnimalAction(p, 'animal-163-legendary-bull-gator', 'skin');
    expect(p.checked['leg-animal-16-legendary-bullgator']).toBe(false);

    // Complete all actions via applySyncedAnimalAll -> World checkbox auto-checks!
    p = applySyncedAnimalAll(p, 'animal-163-legendary-bull-gator');
    expect(p.checked['leg-animal-16-legendary-bullgator']).toBe(true);
  });

  it('27 Yabancı Görevinin tamamı benzersiz partlara, bekleme sürelerine ve iki yönlü senkronizasyona sahip olmalıdır', () => {
    expect(STRANGER_MISSIONS.length).toBe(27);
    const partIds = new Set<string>();
    for (const s of STRANGER_MISSIONS) {
      expect(s.parts.length).toBeGreaterThan(0);
      for (const part of s.parts) {
        expect(partIds.has(part.id)).toBe(false);
        partIds.add(part.id);
        expect(part.waitTimeTr.trim().length).toBeGreaterThan(5);
        expect(part.locationTr.trim().length).toBeGreaterThan(5);
        expect(part.whatToDoTr.trim().length).toBeGreaterThan(10);
      }
    }

    // Two-way sync between individual Stranger parts and parent Stranger checkbox
    const william = STRANGER_MISSIONS.find((s) => s.id === 'stranger-to-the-ends-of-the-earth')!;
    expect(william).toBeDefined();
    expect(william.parts.length).toBe(5);

    const arcadia = STRANGER_MISSIONS.find((s) => s.id === 'stranger-arcadia-for-amateurs')!;
    expect(arcadia.parts.length).toBe(5);

    let p = createEmptyProfile('StrangerPartSync');
    for (let i = 0; i < arcadia.parts.length - 1; i++) {
      p = applySyncedStrangerPartToggle(p, arcadia.id, arcadia.parts[i].id);
      expect(p.checked[arcadia.id]).toBe(false);
    }
    // Checking the final part automatically completes the parent Stranger Mission
    p = applySyncedStrangerPartToggle(p, arcadia.id, arcadia.parts[4].id);
    expect(p.checked[arcadia.id]).toBe(true);

    // Unchecking one part automatically unchecks the parent Stranger Mission
    p = applySyncedStrangerPartToggle(p, arcadia.id, arcadia.parts[2].id);
    expect(p.checked[arcadia.id]).toBe(false);
    expect(isStrangerPartChecked(p, arcadia, arcadia.parts[2].id)).toBe(false);
    expect(isStrangerPartChecked(p, arcadia, arcadia.parts[0].id)).toBe(true);

    // Toggling parent ON marks all parts ON, toggling OFF clears all parts
    p = applySyncedToggleChecked(p, arcadia.id);
    expect(p.checked[arcadia.id]).toBe(true);
    expect(arcadia.parts.every((part) => isStrangerPartChecked(p, arcadia, part.id))).toBe(true);
    p = applySyncedToggleChecked(p, arcadia.id);
    expect(p.checked[arcadia.id]).toBe(false);
    expect(arcadia.parts.every((part) => !isStrangerPartChecked(p, arcadia, part.id))).toBe(true);

    // Legacy save backwards compatibility: parent checked without strangerParts
    const legacy = createEmptyProfile('LegacyStranger');
    legacy.checked[arcadia.id] = true;
    expect(arcadia.parts.every((part) => isStrangerPartChecked(legacy, arcadia, part.id))).toBe(
      true
    );
    const afterUncheckOne = applySyncedStrangerPartToggle(legacy, arcadia.id, arcadia.parts[0].id);
    expect(afterUncheckOne.checked[arcadia.id]).toBe(false);
    expect(isStrangerPartChecked(afterUncheckOne, arcadia, arcadia.parts[0].id)).toBe(false);
    expect(isStrangerPartChecked(afterUncheckOne, arcadia, arcadia.parts[1].id)).toBe(true);
  });

  it('R4 hazine düzeltmeleri, gizli haritalar, treasureSteps depolaması ve tek yönlü senkronizasyon doğrulanmalıdır', () => {
    const sketched = TREASURE_MAPS.find((t) => t.id === 'treasure-08-sketched-map')!;
    expect(sketched.rewardTr).toMatch(/300/);
    expect(sketched.rewardTr).toMatch(/Gold Ingot/i);
    expect(`${sketched.locationTr} ${sketched.notesTr ?? ''}`).not.toMatch(/\$500|\b500\b/);
    expect(sketched.notesTr).toMatch(/Fence|bug|envanter/i);

    const tresor = TREASURE_MAPS.find((t) => t.id === 'treasure-09-le-tresor-des-morts-spec')!;
    expect(tresor.rewardTr).toMatch(/6 Altın Külçesi/);
    expect(tresor.rewardTr).toMatch(/3\.000/);

    const elemental = TREASURE_MAPS.find((t) => t.id === 'treasure-05-the-elemental-trail-trea')!;
    expect(elemental.locationTr).toMatch(/Coot's Chapel/i);
    expect(elemental.locationTr).toMatch(/Cholla Springs/i);
    expect(elemental.locationTr).not.toMatch(/Gaptooth Breach şapeli/i);

    const highStakes = TREASURE_MAPS.find((t) => t.id === 'treasure-02-high-stakes-treasure')!;
    expect(highStakes.steps?.length).toBe(3);
    expect(highStakes.steps?.[1].locationTr).toMatch(/Cumberland Falls/i);
    expect(highStakes.steps?.[2].locationTr).toMatch(/Barrow Lagoon/i);

    const panoramic = HIDDEN_MAPS.find((h) => h.id === 'hmap-panoramic');
    expect(panoramic).toBeDefined();
    expect(ITEM_BY_ID['hmap-panoramic']).toBeDefined();
    expect(ITEM_BY_ID['wloot-gold-limpany-bar']).toBeDefined();
    expect(ITEM_BY_ID['docarc-map-panoramic']).toBeDefined();

    // Tek yönlü senkronizasyon testleri
    expect(ONE_WAY_SYNC_MAP.get('hmap-panoramic')).toEqual(['docarc-map-panoramic']);
    expect(ONE_WAY_SYNC_MAP.get('sp-dreams-1')).toEqual(['docarc-map-serial-killer-1']);

    let p = createEmptyProfile('OneWayTreasureTest');
    const jack = TREASURE_MAPS.find((t) => t.id === 'treasure-01-jack-hall-gang-treasure')!;
    // Adım 1 işaretlenince yalnızca Map 1 işaretlenir
    p = applySyncedTreasureStepToggle(p, jack.id, 'tstep-jack-1');
    expect(isTreasureStepChecked(p, jack, 'tstep-jack-1')).toBe(true);
    expect(p.checked['docarc-map-jack-hall-1']).toBe(true);
    expect(p.checked['docarc-map-jack-hall-2']).toBeFalsy();
    expect(p.checked[jack.id]).toBe(false);

    // Kalan adımlar işaretlenince ana hazine + diğer haritalar açılır
    p = applySyncedTreasureStepToggle(p, jack.id, 'tstep-jack-2');
    p = applySyncedTreasureStepToggle(p, jack.id, 'tstep-jack-3');
    expect(p.checked[jack.id]).toBe(true);
    expect(p.checked['docarc-map-jack-hall-2']).toBe(true);
    expect(p.checked['docarc-map-jack-hall-3']).toBe(true);

    // Tek yönlü koruma: Belgeler Arşivi belgesini kapatmak ana hazineyi KAPATMAZ
    p = applySyncedToggleChecked(p, 'docarc-map-jack-hall-1');
    expect(p.checked['docarc-map-jack-hall-1']).toBe(false);
    expect(p.checked[jack.id]).toBe(true);

    // Belgeler Arşivi belgesini doğrudan açmak diğer hazineyi AÇMAZ
    p = applySyncedToggleChecked(p, 'docarc-map-poisonous-trail-1');
    expect(p.checked['docarc-map-poisonous-trail-1']).toBe(true);
    expect(p.checked['treasure-03-poisonous-trail-treasure']).toBeFalsy();

    // Depolama (storage) treasureSteps normalizasyonu
    const normalized = validateAndNormalizeState({
      version: 1,
      activeProfileId: 'slot-test',
      profiles: [
        {
          id: 'slot-test',
          name: 'Test',
          checked: { 'treasure-01-jack-hall-gang-treasure': true },
          treasureSteps: { 'tstep-jack-1': true, __proto__: true, invalid: 'yes' },
        },
      ],
    });
    expect(normalized.profiles[0].treasureSteps).toEqual({
      'tstep-jack-1': true,
    });

    // İlerleme kategorileri WORLD_LOOT ve DOCUMENT_ARCHIVE sayılarını doğru taşır
    const prog = computeProgress(createEmptyProfile('EmptyProgress'));
    const lootCat = prog.true100.categories.find((c) => c.id === 'world-loot');
    const docCat = prog.true100.categories.find((c) => c.id === 'document-archive');
    expect(lootCat?.total).toBe(WORLD_LOOT.length);
    expect(docCat?.total).toBe(DOCUMENT_ARCHIVE.length);
  });
});
