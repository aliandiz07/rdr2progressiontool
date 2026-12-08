import { describe, expect, it } from 'vitest';
import {
  clearGlobalSearch,
  closeProfileModal,
  createProfileSlot,
  disableSpoilerShield,
  expandRegionShowAll,
  exportBackupJson,
  findCard,
  findCardsByText,
  getCards,
  getCardTitleText,
  getGlobalSearchRows,
  getTopbarMetrics,
  getTreasureStepRows,
  importBackupFile,
  isCardDone,
  openProfileModal,
  openRegionTab,
  openTab,
  openWorldTab,
  readActiveProfile,
  renderApp,
  resetActiveProfileViaModal,
  selectOptionByPattern,
  selectProfileSlot,
  setGlobalSearch,
  setViewSearch,
  toggleCardMainCheckbox,
  toggleStrangerPart,
  toggleTreasureStep,
} from './helpers/harness';

describe('Tier 4 — Gerçek Dünya Uygulama Senaryoları (End-User Workflows, 6 Senaryo)', () => {
  it('E2E-T4-01: Bölüm 2 Erken Oyun Ganimet & Keşif Rotası (Limpany, Brush Fire POI + Broşürü, #34 Defaced Grave, #27 Phonograph)', async () => {
    const { container } = await renderApp();
    await disableSpoilerShield(container);

    // 1) New Hanover: Limpany altın külçesi & Brush Fire (POI + Volatile Fire Bottle broşürü)
    await openRegionTab(container, /New Hanover/i);
    await expandRegionShowAll(container);
    await setViewSearch(container, 'Limpany');
    const limpanyLoot = findCardsByText(container, /Limpany/i).find(
      (c) =>
        /Dünya Ganimet(?:i|leri)/i.test(c.textContent ?? '') &&
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    ) ?? findCardsByText(container, /Limpany/i).find((c) =>
      /Dünya Ganimet(?:i|leri)/i.test(c.textContent ?? '')
    );
    expect(limpanyLoot).toBeDefined();
    await toggleCardMainCheckbox(limpanyLoot!);

    await setViewSearch(container, 'Brush Fire');
    const brushPoi = findCardsByText(container, /Brush Fire/i).find((c) =>
      /Günlük Çizim(?:i|leri)/i.test(c.textContent ?? '')
    );
    expect(brushPoi).toBeDefined();
    await toggleCardMainCheckbox(brushPoi!);

    await setViewSearch(container, 'Volatile Fire Bottle');
    const brushPamphlet = findCardsByText(container, /Volatile Fire Bottle/i).find((c) =>
      /Dünya Ganimet(?:i|leri)/i.test(c.textContent ?? '')
    );
    expect(brushPamphlet).toBeDefined();
    await toggleCardMainCheckbox(brushPamphlet!);

    // 2) Ambarino: #34 Defaced Grave (Barrow Lagoon / NO ICE IN HELL)
    await openRegionTab(container, /Ambarino/i);
    await setViewSearch(container, 'Defaced Grave');
    const defacedCard = findCard(container, /Defaced Grave/i);
    expect(defacedCard.textContent).toMatch(/Barrow Lagoon/i);
    expect(defacedCard.textContent).toMatch(/NO ICE IN HELL|Grizzlies West/i);
    await toggleCardMainCheckbox(defacedCard);

    // 3) Lemoyne: #27 Phonograph (Houseboat / Bluewater Marsh)
    await openRegionTab(container, /Lemoyne/i);
    await setViewSearch(container, 'Phonograph');
    const phonoCard = findCard(container, /Phonograph/i);
    expect(phonoCard.textContent).toMatch(/Houseboat|Tekne Ev/i);
    await toggleCardMainCheckbox(phonoCard);

    // 4) Yan Görevler & Dünya sayaçları + Resmi %100 kontrolü
    const poiTab = await openWorldTab(container, /günlük çizimleri/i);
    expect(poiTab.textContent).toMatch(/(?:^|[^\d])3\s*\/\s*50/);

    const modal = await openProfileModal(container, /True %100 & Resmi %100/i);
    expect(modal.textContent).toMatch(/Günlük Çizim(?:i|leri)[^0-9]*(?:^|[^\d])1\s*\/\s*1/i);
    expect(Object.values(readActiveProfile().checked).filter(Boolean).length).toBeGreaterThanOrEqual(5);
  });

  it('E2E-T4-02: Tam Hazine Avcısı & Harita Koleksiyonu Akışı (#01 adımları, #08 $300, #09 6 Altın, tek yönlü izolasyon)', async () => {
    const { container } = await renderApp();
    await openWorldTab(container, /Hazine/i);

    // #01 Jack Hall adımlarını tek tek tamamla
    await setViewSearch(container, 'Jack Hall');
    const jackSteps = await getTreasureStepRows(findCard(container, /Jack Hall/i));
    expect(jackSteps.length).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < jackSteps.length; i += 1) {
      await toggleTreasureStep(findCard(container, /Jack Hall/i), i);
    }
    expect(isCardDone(findCard(container, /Jack Hall/i))).toBe(true);

    // #08 Sketched Map ($300 + envanter uyarısı) ve #09 Le Tresor des Morts (6 Altın / $3.000)
    await setViewSearch(container, 'Sketched Map');
    const sketched = findCard(container, /Sketched Map/i);
    expect(sketched.textContent).toMatch(/300/);
    expect(sketched.textContent).toMatch(
      /envanter|taşıma|çanta|dolu|alınamaz|bozdur|bug|sat|hata/i
    );
    await toggleCardMainCheckbox(sketched);

    await setViewSearch(container, 'Le Tresor des Morts');
    const tresor = findCard(container, /Le Tresor des Morts/i);
    expect(tresor.textContent).toMatch(/6\s*Altın|6\s*Gold/i);
    expect(tresor.textContent).toMatch(/3\.?000/);
    await toggleCardMainCheckbox(tresor);

    // Belgeler Arşivi kontrolü + elle #03 Poisonous Trail haritası işaretleme (ters yön kilidi)
    await openTab(container, /^Belgeler Arşivi/i);
    await setViewSearch(container, 'Jack Hall');
    expect(findCardsByText(container, /Jack Hall/i).every((c) => isCardDone(c))).toBe(true);

    await setViewSearch(container, 'Sketched Map');
    expect(isCardDone(findCard(container, /Sketched Map/i))).toBe(true);

    await setViewSearch(container, 'Le Tresor des Morts');
    expect(isCardDone(findCard(container, /Le Tresor des Morts/i))).toBe(true);

    await setViewSearch(container, 'Poisonous Trail');
    await toggleCardMainCheckbox(findCardsByText(container, /Poisonous Trail/i)[0]);

    // Hazine sekmesine dön -> #03 hâlâ tamamlanmamış olmalı
    await openTab(container, /Hazine/i);
    await setViewSearch(container, 'Poisonous Trail');
    expect(isCardDone(findCard(container, /Poisonous Trail/i))).toBe(false);
  });

  it('E2E-T4-03: Gizli Haritalar, Seri Katil & JSON Yedekleme/Sıfırlama/Geri Yükleme Akışı', async () => {
    const { container } = await renderApp();

    await openWorldTab(container, /Hazine/i);
    await setViewSearch(container, 'Panoramic Map');
    await toggleCardMainCheckbox(findCard(container, /Panoramic Map/i));

    await openTab(container, /Yabancı Görevleri/i);
    for (const part of [
      /İpucu 1\/3|Clue 1\/3/i,
      /İpucu 2\/3|Clue 2\/3/i,
      /İpucu 3\/3|Clue 3\/3/i,
      /Final \(Lucky'?s Cabin\)|Finale \(Lucky'?s Cabin\)/i,
    ]) {
      await toggleStrangerPart(findCard(container, /American Dreams/i), part);
    }

    const { rawText } = await exportBackupJson(container);
    await resetActiveProfileViaModal(container);
    await closeProfileModal(container);

    const resetMetrics = getTopbarMetrics(container);
    expect(resetMetrics.sidebarTrueDone).toBe(0);

    const importRes = await importBackupFile(container, rawText, 'gizli-haritalar-yedek.json');
    expect(importRes.type).toBe('ok');
    expect(importRes.text).toMatch(/Yedek başarıyla geri yüklendi/i);
    await closeProfileModal(container);

    await openWorldTab(container, /Yabancı Görevleri/i);
    const dreams = findCard(container, /American Dreams/i);
    expect(dreams.textContent).toMatch(/4\/4 Bölüm/);
    expect(isCardDone(dreams)).toBe(true);

    await openTab(container, /^Belgeler Arşivi/i);
    await setViewSearch(container, 'Panoramic Map');
    expect(isCardDone(findCard(container, /Panoramic Map/i))).toBe(true);

    await setViewSearch(container, '');
    expect(isCardDone(findCard(container, /Pieced|Birleştirilmiş/i))).toBe(true);
  });

  it('E2E-T4-04: Bölge Rehberi Lemoyne Karma Koleksiyon, Belge Temizliği & Türkçe Karaktersiz Global Arama', async () => {
    const { container } = await renderApp();
    await disableSpoilerShield(container);
    await openRegionTab(container, /Lemoyne/i);
    await expandRegionShowAll(container);

    const lemoyneTabBefore = container.querySelector('.main-content .tab-strip > button.tab-pill.active');
    const beforeCountMatch = /\((\d+)\)/.exec(lemoyneTabBefore?.textContent ?? '');
    expect(beforeCountMatch).not.toBeNull();
    const beforeCount = Number(beforeCountMatch![1]);

    await setViewSearch(container, 'Abandoned Church');
    const church = findCard(container, /Abandoned Church/i);
    expect(church.textContent).toMatch(/Bolger Glade/i);
    await toggleCardMainCheckbox(church);

    await setViewSearch(container, 'Withered Arm');
    const arm = findCard(container, /Withered Arm/i);
    expect(arm.textContent).toMatch(/Bayou Nwa/i);
    await toggleCardMainCheckbox(arm);

    await setViewSearch(container, '');
    const select = container.querySelector<HTMLSelectElement>('.main-content select.select-input');
    await selectOptionByPattern(select!, /Belgeler Arşivi|Arşiv Belge/i);
    const lemoyneDoc = getCards(container)[0];
    const docEnName =
      lemoyneDoc.querySelector('.en-sub')?.textContent?.replace(/[()]/g, '').trim() ?? '';
    const docAsciiName = getCardTitleText(lemoyneDoc)
      .split('(')[0]
      .trim()
      .replace(/ğ/gi, 'g')
      .replace(/ü/gi, 'u')
      .replace(/ş/gi, 's')
      .replace(/ı/gi, 'i')
      .replace(/İ/g, 'i')
      .replace(/ö/gi, 'o')
      .replace(/ç/gi, 'c');
    await toggleCardMainCheckbox(lemoyneDoc);

    const lemoyneTabAfter = container.querySelector('.main-content .tab-strip > button.tab-pill.active');
    const afterCountMatch = /\((\d+)\)/.exec(lemoyneTabAfter?.textContent ?? '');
    expect(Number(afterCountMatch![1])).toBe(beforeCount - 3);

    const flexibleQuery = docAsciiName.length >= 3 ? docAsciiName : docEnName || 'belge';
    await setGlobalSearch(container, flexibleQuery);
    expect(getGlobalSearchRows(container).length).toBeGreaterThan(0);

    await setGlobalSearch(container, 'belge');
    expect(getGlobalSearchRows(container).length).toBeGreaterThan(0);
    await clearGlobalSearch(container);
  });

  it('E2E-T4-05: Eski Kayıt Profili (Legacy Save) Göçü ve Çoklu Slot İzolasyonu', async () => {
    const { container } = await renderApp();
    const legacySave = JSON.stringify({
      version: 1,
      activeProfileId: 'legacy-slot',
      theme: 'outlaw',
      spoilerShield: true,
      profiles: [
        {
          id: 'legacy-slot',
          name: 'R1-R4 Öncesi Kayıt',
          checked: { 'ch1-01': true, 'poi-01-warped-tree': true },
          animalProgress: {},
          horseCoats: {},
          goldObjectives: {},
          strangerParts: {},
          herbalist9Plants: {},
          materialInventory: {},
          acknowledgedWarnings: {},
        },
      ],
    });

    const importRes = await importBackupFile(container, legacySave, 'legacy-save.json');
    expect(importRes.type).toBe('ok');
    await closeProfileModal(container);

    // Eski işaretler korunmuş olmalı
    await openWorldTab(container, /günlük çizimleri/i);
    await setViewSearch(container, 'Warped Tree');
    expect(isCardDone(findCard(container, /Warped Tree/i))).toBe(true);

    // Yeni R2 & R4 işlemleri çalışmalı
    await openTab(container, /Hazine/i);
    await setViewSearch(container, 'Jack Hall');
    await toggleTreasureStep(findCard(container, /Jack Hall/i), 0);

    await openTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(container, 'Limpany');
    const limpanyLegacy = findCardsByText(container, /Limpany/i).find((c) =>
      /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    );
    expect(limpanyLegacy).toBeDefined();
    await toggleCardMainCheckbox(limpanyLegacy!);

    // Yeni slot oluştur ve izole olduğunu doğrula
    await createProfileSlot(container, 'Slot 2 — Temiz Başlangıç');
    await selectProfileSlot(container, /Slot 2/i);
    await closeProfileModal(container);

    await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(container, 'Limpany');
    const limpanySlot2 = findCardsByText(container, /Limpany/i).find((c) =>
      /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    );
    expect(limpanySlot2).toBeDefined();
    expect(isCardDone(limpanySlot2!)).toBe(false);

    await selectProfileSlot(container, /R1-R4 Öncesi Kayıt/i);
    await closeProfileModal(container);

    await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(container, 'Limpany');
    const limpanyRestored = findCardsByText(container, /Limpany/i).find((c) =>
      /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    );
    expect(limpanyRestored).toBeDefined();
    expect(isCardDone(limpanyRestored!)).toBe(true);
  });

  it('E2E-T4-06: Epilogue Tamamlama ve Sayfa Yenileme (Remount) Çapraz Doğrulama Akışı', async () => {
    const session = await renderApp();
    const { container } = session;

    await disableSpoilerShield(container);
    await openRegionTab(container, /New Austin/i);
    await expandRegionShowAll(container);

    // #47 Flying Machine, Ridgewood Farm, Explosive Slug
    await setViewSearch(container, 'Flying Machine');
    await toggleCardMainCheckbox(findCard(container, /Flying Machine/i));

    await setViewSearch(container, 'Ridgewood');
    await toggleCardMainCheckbox(findCard(container, /Ridgewood/i));

    await setViewSearch(container, 'Explosive Slug');
    await toggleCardMainCheckbox(findCard(container, /Explosive Slug/i));

    // #05 Elemental Trail adımları
    await openWorldTab(container, /Hazine/i);
    await setViewSearch(container, 'Elemental Trail');
    const steps = await getTreasureStepRows(findCard(container, /Elemental Trail/i));
    expect(steps.length).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < steps.length; i += 1) {
      await toggleTreasureStep(findCard(container, /Elemental Trail/i), i);
    }

    await session.remount();

    await openWorldTab(session.container, /Hazine/i);
    await setViewSearch(session.container, 'Elemental Trail');
    expect(isCardDone(findCard(session.container, /Elemental Trail/i))).toBe(true);

    await openTab(session.container, /^Belgeler Arşivi/i);
    await setViewSearch(session.container, 'Elemental Trail');
    expect(findCardsByText(session.container, /Elemental Trail/i).every((c) => isCardDone(c))).toBe(
      true
    );

    await openTab(session.container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(session.container, 'Ridgewood');
    expect(isCardDone(findCard(session.container, /Ridgewood/i))).toBe(true);
    await setViewSearch(session.container, 'Explosive Slug');
    expect(isCardDone(findCard(session.container, /Explosive Slug/i))).toBe(true);
  });
});
