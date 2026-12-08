import { describe, expect, it } from 'vitest';
import {
  ALL_CRAFTABLES,
  ANIMALS,
  BOUNTIES,
  CAMP_LEDGER,
  CAMP_REQUESTS,
  CHALLENGES,
  CIGARETTE_CARDS,
  COMPANION_ACTIVITIES,
  DINOSAUR_BONES,
  DREAMCATCHERS,
  EQUIPMENT,
  FISH,
  GANGS,
  GRAVES,
  HATS_AND_MASKS,
  HORSES,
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
} from '../src/data';
import { DOCUMENT_ARCHIVE } from '../src/data/documentArchive';
import { WORLD_LOOT } from '../src/data/worldLoot';
import { CHAPTER_META, REGION_META, WorldLootCategory } from '../src/types/checklist';

const ALL_LOOT_CATEGORIES: WorldLootCategory[] = [
  'gold',
  'pamphlet',
  'unique',
  'elixir',
  'lockbox-stash',
  'special-spot',
];

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

describe('Dünya Ganimetleri (WORLD_LOOT) Bütünlük ve Doğrulama Testleri', () => {
  it('En az 95 (beklenen 100) kayıt içerir ve tüm 6 kategori doludur', () => {
    expect(WORLD_LOOT.length).toBeGreaterThanOrEqual(95);
    expect(WORLD_LOOT.length).toBe(100);

    const idPattern = /^wloot-[a-z0-9-]+$/;
    const seenIds = new Set<string>();
    const counts = new Map<WorldLootCategory, number>();
    for (const cat of ALL_LOOT_CATEGORIES) {
      counts.set(cat, 0);
    }

    for (const entry of WORLD_LOOT) {
      expect(entry.collectibleType).toBe('world-loot');
      expect(idPattern.test(entry.id), `Geçersiz ID biçimi: ${entry.id}`).toBe(true);
      expect(seenIds.has(entry.id), `Tekrar eden ID: ${entry.id}`).toBe(false);
      seenIds.add(entry.id);

      expect(ALL_LOOT_CATEGORIES).toContain(entry.lootCategory);
      counts.set(entry.lootCategory, (counts.get(entry.lootCategory) ?? 0) + 1);
    }

    for (const cat of ALL_LOOT_CATEGORIES) {
      expect(counts.get(cat), `Kategori boş: ${cat}`).toBeGreaterThan(0);
    }
  });

  it('Mevcut tüm koleksiyonlar ve DOCUMENT_ARCHIVE ile sıfır ID çakışması vardır', () => {
    const existingIds = new Set<string>([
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
      ...DOCUMENT_ARCHIVE.map((x) => x.id),
    ]);

    const collisions = WORLD_LOOT.filter((w) => existingIds.has(w.id)).map((w) => w.id);
    expect(collisions).toEqual([]);
  });

  it('Türkçe alanlar dolu, notesTr locationTr ile farklı, geçerli bölge/bölüm ve İngilizce yön sızıntısı yok', () => {
    const validRegions = Object.keys(REGION_META);
    const validChapters = Object.keys(CHAPTER_META);
    const englishLeakPattern =
      /\b(east of|west of|north of|south of|northeast of|northwest of|southeast of|southwest of|search the|check the|find this|you will|you can|located at|sitting on|on top of|next to the|inside the|behind the|underneath|near the)\b/i;

    for (const entry of WORLD_LOOT) {
      expect(entry.nameTr.trim().length, `Boş nameTr: ${entry.id}`).toBeGreaterThanOrEqual(3);
      expect(entry.nameEn.trim().length, `Boş nameEn: ${entry.id}`).toBeGreaterThanOrEqual(3);
      expect(entry.locationTr?.trim().length ?? 0, `Boş locationTr: ${entry.id}`).toBeGreaterThanOrEqual(10);
      expect(entry.notesTr?.trim().length ?? 0, `Boş notesTr: ${entry.id}`).toBeGreaterThanOrEqual(15);
      expect(entry.rewardTr?.trim().length ?? 0, `Boş rewardTr: ${entry.id}`).toBeGreaterThanOrEqual(3);
      expect(entry.mapQuery?.trim().length ?? 0, `Boş mapQuery: ${entry.id}`).toBeGreaterThanOrEqual(3);

      expect(entry.notesTr).not.toBe(entry.locationTr);
      expect(validRegions).toContain(entry.region);
      if (entry.chapter) {
        expect(validChapters).toContain(entry.chapter);
      }

      expect(englishLeakPattern.test(entry.locationTr ?? ''), `İngilizce sızıntı (locationTr): ${entry.id}`).toBe(false);
      expect(englishLeakPattern.test(entry.notesTr ?? ''), `İngilizce sızıntı (notesTr): ${entry.id}`).toBe(false);
    }
  });

  it('Her öğe en az 2 farklı domain üzerinden kaynakça (sources) taşır', () => {
    for (const entry of WORLD_LOOT) {
      const srcs = entry.sources ?? [];
      expect(srcs.length, `Yetersiz kaynak sayısı: ${entry.id}`).toBeGreaterThanOrEqual(2);
      const domains = new Set(srcs.map(extractDomain).filter(Boolean));
      expect(domains.size, `En az 2 farklı kaynak domaini gerekli: ${entry.id}`).toBeGreaterThanOrEqual(2);
    }
  });

  it('15 ücretsiz açık dünya broşürünü (pamphlet) Çantadan Oku uyarısıyla içerir; Fence-özel broşürleri hariç tutar', () => {
    const pamphlets = WORLD_LOOT.filter((w) => w.lootCategory === 'pamphlet');
    expect(pamphlets.length).toBe(15);

    const readWarningPattern = /oku|çanta|satchel/i;
    for (const p of pamphlets) {
      expect(readWarningPattern.test(p.notesTr ?? ''), `Okuma uyarısı eksik: ${p.id}`).toBe(true);
    }

    const joinedNames = pamphlets.map((p) => p.nameEn.toLowerCase()).join(' | ');
    expect(joinedNames).not.toContain('improved throwing knife');
    expect(joinedNames).not.toContain('improved tomahawk');
    expect(joinedNames).not.toContain('express explosive');
  });

  it('M1 kapsamındaki mevcut konumları non-pamphlet kategorisinde tekrar etmez ve jenerik malzeme içermez', () => {
    const nonPamphletText = WORLD_LOOT.filter((w) => w.lootCategory !== 'pamphlet')
      .map((w) => `${w.nameEn} ${w.nameTr} ${w.locationTr ?? ''}`)
      .join('\n')
      .toLowerCase();

    const forbiddenM1Locations = [
      'strange statues',
      'viking comb',
      'old brass compass',
      "watson's cabin",
      'valentine doctor',
      'cat skull trinket',
      'hawk talon trinket',
      'shark tooth trinket',
      'turtle shell trinket',
      'crow beak trinket',
    ];
    for (const forbidden of forbiddenM1Locations) {
      expect(nonPamphletText.includes(forbidden), `M1 tekrarı tespit edildi: ${forbidden}`).toBe(false);
    }

    const genericSupplyPattern = /\b(canned beans|canned strawberries|canned peas|ordinary drawer)\b/i;
    for (const entry of WORLD_LOOT) {
      expect(genericSupplyPattern.test(`${entry.nameEn} ${entry.rewardTr ?? ''}`), `Jenerik malzeme: ${entry.id}`).toBe(false);
    }

    const cigaretteNames = new Set(CIGARETTE_CARDS.map((c) => c.nameEn.toLowerCase()));
    for (const entry of WORLD_LOOT) {
      expect(cigaretteNames.has(entry.nameEn.toLowerCase())).toBe(false);
    }
  });

  it('Çekirdek sabit altın külçelerini (Limpany, Cotorra, Braithwaite, Ridgewood) eksiksiz içerir', () => {
    const ids = new Set(WORLD_LOOT.map((w) => w.id));
    expect(ids.has('wloot-gold-limpany-bar')).toBe(true);
    expect(ids.has('wloot-gold-cotorra-train-wreck')).toBe(true);
    expect(ids.has('wloot-gold-braithwaite-manor')).toBe(true);
    expect(ids.has('wloot-gold-ridgewood-farm-ingot')).toBe(true);
  });
});
