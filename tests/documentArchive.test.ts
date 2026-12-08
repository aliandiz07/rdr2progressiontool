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
import { ArchiveDocCategory, CHAPTER_META, REGION_META } from '../src/types/checklist';

const ALL_CATEGORIES: ArchiveDocCategory[] = [
  'letter',
  'note',
  'book',
  'photograph',
  'handbill',
  'newspaper',
  'map',
];

function normalizeTitle(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

describe('Belgeler Arşivi (DOCUMENT_ARCHIVE) Bütünlük ve Sözleşme Testleri', () => {
  it('Toplam 240 belge içerir ve her kayıt doğru koleksiyon tipi ile ID biçimine sahiptir', () => {
    expect(DOCUMENT_ARCHIVE.length).toBe(240);

    const idPattern = /^docarc-[a-z0-9-]+$/;
    const seenIds = new Set<string>();

    for (const entry of DOCUMENT_ARCHIVE) {
      expect(entry.collectibleType).toBe('document-archive');
      expect(idPattern.test(entry.id), `Geçersiz ID formatı: ${entry.id}`).toBe(true);
      expect(seenIds.has(entry.id), `Tekrar eden ID: ${entry.id}`).toBe(false);
      seenIds.add(entry.id);
    }
  });

  it('Mevcut tüm koleksiyon ID\'leriyle (MISSABLE_DOCUMENTS, CIGARETTE_CARDS, vb.) sıfır ID çakışması vardır', () => {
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
    ]);

    const collisions = DOCUMENT_ARCHIVE.filter((d) => existingIds.has(d.id)).map((d) => d.id);
    expect(collisions).toEqual([]);
  });

  it('7 docCategory türünün her birinde beklenen sayıda kayıt vardır', () => {
    const counts = new Map<ArchiveDocCategory, number>();
    for (const cat of ALL_CATEGORIES) {
      counts.set(cat, 0);
    }

    for (const entry of DOCUMENT_ARCHIVE) {
      expect(ALL_CATEGORIES).toContain(entry.docCategory);
      counts.set(entry.docCategory, (counts.get(entry.docCategory) ?? 0) + 1);
    }

    for (const cat of ALL_CATEGORIES) {
      expect(counts.get(cat), `Kategori boş: ${cat}`).toBeGreaterThan(0);
    }

    expect(counts.get('letter')).toBe(68);
    expect(counts.get('note')).toBe(25);
    expect(counts.get('book')).toBe(21);
    expect(counts.get('photograph')).toBe(17);
    expect(counts.get('handbill')).toBe(28);
    expect(counts.get('newspaper')).toBe(50);
    expect(counts.get('map')).toBe(31);
  });

  it('Türkçe alanlar dolu, notesTr locationTr ile farklı, geçerli bölge/bölüm ve İngilizce sızıntı yok', () => {
    const validRegions = Object.keys(REGION_META);
    const validChapters = Object.keys(CHAPTER_META);
    const englishLeakPattern =
      /\b(east of|west of|north of|south of|northeast of|northwest of|southeast of|southwest of|search the|check the|find this|you will|you can|located|sitting on|on top of|next to|inside the|behind the|underneath|post office|near the|at night)\b/i;

    for (const entry of DOCUMENT_ARCHIVE) {
      expect(entry.nameTr.trim().length, `Boş nameTr: ${entry.id}`).toBeGreaterThanOrEqual(3);
      expect(entry.nameEn.trim().length, `Boş nameEn: ${entry.id}`).toBeGreaterThanOrEqual(3);
      expect(entry.locationTr?.trim().length ?? 0, `Boş locationTr: ${entry.id}`).toBeGreaterThanOrEqual(8);
      expect(entry.availabilityTr?.trim().length ?? 0, `Boş availabilityTr: ${entry.id}`).toBeGreaterThanOrEqual(5);
      expect(entry.notesTr?.trim().length ?? 0, `Boş notesTr: ${entry.id}`).toBeGreaterThanOrEqual(15);
      expect(entry.mapQuery?.trim().length ?? 0, `Boş mapQuery: ${entry.id}`).toBeGreaterThanOrEqual(3);

      expect(entry.notesTr).not.toBe(entry.locationTr);
      expect(validRegions).toContain(entry.region);
      if (entry.chapter) {
        expect(validChapters).toContain(entry.chapter);
      }

      // E2E-T2-F6-04: Belgeler Arşivi içinde "Sadece Kaçırılabilirler" filtresi 0 kart döndürmelidir
      expect(entry.missable).toBe(false);

      expect(englishLeakPattern.test(entry.locationTr ?? ''), `İngilizce sızıntı (locationTr): ${entry.id}`).toBe(false);
      expect(englishLeakPattern.test(entry.notesTr ?? ''), `İngilizce sızıntı (notesTr): ${entry.id}`).toBe(false);
      expect(entry.nameTr.includes('ķ')).toBe(false);
    }
  });

  it('MISSABLE_DOCUMENTS (36 öğe) ile isim çakışması yoktur', () => {
    const missableNames = new Set(MISSABLE_DOCUMENTS.map((d) => normalizeTitle(d.nameEn)));
    const archiveNames = DOCUMENT_ARCHIVE.map((d) => normalizeTitle(d.nameEn));

    const overlaps = archiveNames.filter((name) => missableNames.has(name));
    expect(overlaps).toEqual([]);

    // Özellikle doc-18 (KKK Letter to Pa) ile Bank Clerk ayrımı korunmalıdır
    const bankClerk = DOCUMENT_ARCHIVE.find((d) => d.id === 'docarc-letter-pa-bank-clerk');
    expect(bankClerk).toBeDefined();
    expect(bankClerk?.nameEn).toBe('Letter to Pa (Bank Clerk)');

    // Theatre Ticket (doc-29) yerine Show Ticket kullanılmalıdır
    expect(archiveNames).not.toContain('theatre ticket');
    expect(archiveNames).not.toContain('blackwater ledger scrap');
  });

  it('R2 ücretsiz/satılan üretim broşürleri (Pamphlets) ve CIGARETTE_CARDS içermez', () => {
    const excludedPamphlets = [
      'volatile fire bottle',
      'volatile dynamite',
      'poison arrow',
      'dynamite arrow',
      'incendiary buckshot',
      'explosive slug',
      'homing tomahawk',
      'poison throwing knife',
      'special miracle tonic',
      'special health cure',
      'special snake oil',
      'special bitters',
      'special horse medicine',
      'special horse stimulant',
      'special horse reviver',
      'split point cartridge',
      'horse meal',
      'horse ointment',
      'fire arrow',
      'improved arrow',
      'small game arrow',
      'express explosive',
    ];

    const cardNames = new Set(CIGARETTE_CARDS.map((c) => normalizeTitle(c.nameEn)));

    for (const entry of DOCUMENT_ARCHIVE) {
      const normEn = normalizeTitle(entry.nameEn);
      expect(normEn).not.toContain('pamphlet');
      expect(cardNames.has(normEn), `Sigara kartı sızıntısı: ${entry.nameEn}`).toBe(false);

      for (const p of excludedPamphlets) {
        expect(normEn.includes(p), `Broşür sızıntısı (${p}): ${entry.nameEn}`).toBe(false);
      }
    }
  });

  it('42 bölgesel gazete baskısı ve 8 kupür eksiksizdir', () => {
    const newspapers = DOCUMENT_ARCHIVE.filter((d) => d.docCategory === 'newspaper');
    expect(newspapers.length).toBe(50);

    for (let i = 62; i <= 75; i++) {
      expect(newspapers.some((n) => n.nameEn === `Blackwater Ledger No. ${i}`)).toBe(true);
    }
    for (let i = 27; i <= 40; i++) {
      expect(newspapers.some((n) => n.nameEn === `New Hanover Gazette No. ${i}`)).toBe(true);
    }
    for (let i = 43; i <= 56; i++) {
      expect(newspapers.some((n) => n.nameEn === `Saint Denis Times No. ${i}`)).toBe(true);
    }
  });

  it('linkedTreasureId tanımlı tüm haritalar geçerli bir TREASURE_MAPS ID\'sine işaret eder ve tüm beklenen harita ID\'leri mevcuttur', () => {
    const validTreasureIds = new Set(TREASURE_MAPS.map((t) => t.id));
    const mapEntries = DOCUMENT_ARCHIVE.filter((d) => d.docCategory === 'map');

    expect(mapEntries.length).toBe(31);

    const linkedMaps = mapEntries.filter((m) => m.linkedTreasureId !== undefined);
    expect(linkedMaps.length).toBe(23);

    for (const m of linkedMaps) {
      expect(
        validTreasureIds.has(m.linkedTreasureId!),
        `Geçersiz linkedTreasureId (${m.id}): ${m.linkedTreasureId}`
      ).toBe(true);
    }

    const expectedMapIds = [
      'docarc-map-jack-hall-1',
      'docarc-map-jack-hall-2',
      'docarc-map-jack-hall-3',
      'docarc-map-high-stakes-1',
      'docarc-map-high-stakes-2',
      'docarc-map-high-stakes-3',
      'docarc-map-poisonous-trail-1',
      'docarc-map-poisonous-trail-2',
      'docarc-map-poisonous-trail-3',
      'docarc-map-landmarks-riches-1',
      'docarc-map-landmarks-riches-2',
      'docarc-map-landmarks-riches-3',
      'docarc-map-landmarks-riches-4',
      'docarc-map-elemental-trail-1',
      'docarc-map-elemental-trail-2',
      'docarc-map-elemental-trail-3',
      'docarc-map-torn-1',
      'docarc-map-torn-2',
      'docarc-map-mended',
      'docarc-map-chicks',
      'docarc-map-sketched',
      'docarc-map-tresor-morts-1',
      'docarc-map-tresor-morts-2',
      'docarc-map-panoramic',
      'docarc-map-serial-killer-1',
      'docarc-map-serial-killer-2',
      'docarc-map-serial-killer-3',
      'docarc-map-serial-killer-complete',
      'docarc-map-legendary-animal',
      'docarc-map-legendary-fish',
      'docarc-map-arroyo',
    ];

    const actualMapIds = new Set(mapEntries.map((m) => m.id));
    for (const expectedId of expectedMapIds) {
      expect(actualMapIds.has(expectedId), `Eksik harita ID: ${expectedId}`).toBe(true);
    }
  });
});
