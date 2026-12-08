import { describe, expect, it } from 'vitest';
import {
  clearGlobalSearch,
  clickElement,
  closeProfileModal,
  createProfileSlot,
  disableSpoilerShield,
  expandRegionShowAll,
  exportBackupJson,
  findCard,
  findCardsByText,
  getCards,
  getGlobalSearchRows,
  getTopbarMetrics,
  getTreasureStepRows,
  importBackupFile,
  isCardDone,
  openCompendiumTab,
  openCraftingTab,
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
  setViewFilterCheckbox,
  setViewSearch,
  toggleCardMainCheckbox,
  toggleStrangerPart,
  toggleTheme,
  toggleTreasureStep,
} from './helpers/harness';

describe('Tier 3 — Çapraz Özellik Kombinasyonları (Cross-Feature Combinations, 12 Senaryo)', () => {
  it('E2E-T3-01: F7+F8+F9+F10 — #05 Elemental Trail adımları tamamlandıkça haritalar Belgeler Arşivi\'nde işaretlenir, Resmi %100 1 Hazine 1/1 olur ve localStorage\'a yazılır', async () => {
    const { container } = await renderApp();
    await openWorldTab(container, /Hazine/i);
    await setViewSearch(container, 'Elemental Trail');

    const card = findCard(container, /Elemental Trail/i);
    const steps = await getTreasureStepRows(card);
    expect(steps.length).toBeGreaterThanOrEqual(3);

    for (let i = 0; i < steps.length; i += 1) {
      await toggleTreasureStep(findCard(container, /Elemental Trail/i), i);
    }

    expect(isCardDone(findCard(container, /Elemental Trail/i))).toBe(true);

    await openTab(container, /^Belgeler Arşivi/i);
    await setViewSearch(container, 'Elemental Trail');
    const docMaps = findCardsByText(container, /Elemental Trail/i);
    expect(docMaps.length).toBeGreaterThan(0);
    for (const d of docMaps) {
      expect(isCardDone(d)).toBe(true);
    }

    const modal = await openProfileModal(container, /True %100 & Resmi %100/i);
    expect(modal.textContent).toMatch(/1 Hazine Haritası Zinciri[^0-9]*1\s*\/\s*1/i);
    const storedProfile = readActiveProfile();
    expect(Object.values(storedProfile.treasureSteps ?? {}).filter(Boolean).length).toBe(
      steps.length
    );
  });

  it('E2E-T3-02: F4+F10 — Global aramadan Limpany hızlı checkbox ile işaretlendiğinde Bölge Rehberi (New Hanover) güncellenir', async () => {
    const { container } = await renderApp();
    await disableSpoilerShield(container);

    await setGlobalSearch(container, 'Limpany');
    const rows = getGlobalSearchRows(container);
    const limpanyRow = rows.find(
      (r) =>
        /Limpany/i.test(r.textContent ?? '') &&
        /Dünya Ganimet(?:i|leri)/i.test(r.textContent ?? '') &&
        /500|altın|gold|şerif|sheriff/i.test(r.textContent ?? '')
    ) ?? rows.find(
      (r) =>
        /Limpany/i.test(r.textContent ?? '') &&
        /Dünya Ganimet(?:i|leri)/i.test(r.textContent ?? '')
    );
    expect(limpanyRow).toBeDefined();

    const quickCheck = limpanyRow!.querySelector<HTMLButtonElement>('button.checkbox-btn');
    expect(quickCheck).not.toBeNull();
    await clickElement(quickCheck!);
    await clearGlobalSearch(container);

    await openRegionTab(container, /New Hanover/i);
    await expandRegionShowAll(container);
    await setViewSearch(container, 'Limpany');

    // Sadece Yapılmamışlar varsayılan açık -> işaretlenen Limpany altın kartı listeden düşmüş olmalı
    const uncheckedMatches = findCardsByText(container, /Dünya Ganimet(?:i|leri)/i).filter(
      (c) =>
        /Limpany/i.test(c.textContent ?? '') &&
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    );
    expect(uncheckedMatches.length).toBe(0);

    // Kapatınca .done olarak görünmeli
    await setViewFilterCheckbox(container, /Sadece Yapılmamışlar/i, false);
    await expandRegionShowAll(container);
    const allMatches = findCardsByText(container, /Dünya Ganimet(?:i|leri)/i).filter(
      (c) =>
        /Limpany/i.test(c.textContent ?? '') &&
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    );
    expect(allMatches.length).toBeGreaterThan(0);
    expect(isCardDone(allMatches[0])).toBe(true);
  });

  it('E2E-T3-03: F6+F10 — Belgeler Arşivi belgesi Global Aramadan bulunup işaretlendiğinde True %100 kategori sayacı artar', async () => {
    const { container } = await renderApp();
    await disableSpoilerShield(container);
    const before = getTopbarMetrics(container);

    await setGlobalSearch(container, 'New Hanover Gazette');
    const rows = getGlobalSearchRows(container);
    const docRow = rows.find((r) => /Belgeler Arşivi|Arşiv Belge/i.test(r.textContent ?? ''));
    expect(docRow).toBeDefined();
    await clickElement(docRow!);

    await openWorldTab(container, /^Belgeler Arşivi/i);
    await setViewSearch(container, 'New Hanover Gazette');
    const card = findCard(container, /New Hanover Gazette/i);
    await toggleCardMainCheckbox(card);

    const after = getTopbarMetrics(container);
    expect(after.sidebarTrueDone).toBe(before.sidebarTrueDone + 1);

    const modal = await openProfileModal(container, /True %100 & Resmi %100/i);
    expect(modal.textContent).toMatch(/Belgeler Arşivi|Arşiv Belge/i);
  });

  it('E2E-T3-04: F1+F2+F10 — Bölge Rehberi Ambarino > Günlük Çizimleri filtresinde #34 Defaced Grave işaretlenince Resmi %100 POI 1/1 tamamlanır', async () => {
    const { container } = await renderApp();
    await disableSpoilerShield(container);
    await openRegionTab(container, /Ambarino/i);

    const select = container.querySelector<HTMLSelectElement>('.main-content select.select-input');
    expect(select).not.toBeNull();
    await selectOptionByPattern(select!, /Günlük Çizimleri/i);

    const defaced = findCard(container, /Defaced Grave/i);
    await toggleCardMainCheckbox(defaced);

    const modal = await openProfileModal(container, /True %100 & Resmi %100/i);
    expect(modal.textContent).toMatch(/Günlük Çizim(?:i|leri)[^0-9]*1\s*\/\s*1/i);
  });

  it('E2E-T3-05: F3+F5 — Volatile Fire Bottle, Brush Fire Broşürü ve #05 Brush Fire POI\'si her üç sekmede aynı gerçek konumla tutarlıdır', async () => {
    const { container } = await renderApp();

    await openCompendiumTab(container, /Silahlar/i);
    await setViewSearch(container, 'Volatile Fire Bottle');
    const weaponCard = findCard(container, /Volatile Fire Bottle/i);
    expect(weaponCard.textContent).not.toMatch(/Cumberland Falls/i);
    expect(weaponCard.textContent).toMatch(/Brush Fire/i);

    await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(container, 'Volatile Fire Bottle');
    const lootCard = findCard(container, /Volatile Fire Bottle/i);
    expect(lootCard.textContent).not.toMatch(/Cumberland Falls/i);
    expect(lootCard.textContent).toMatch(/Brush Fire|yanmış vagon/i);

    await openTab(container, /günlük çizimleri/i);
    await setViewSearch(container, 'Brush Fire');
    const poiCard = findCard(container, /Brush Fire/i);
    expect(poiCard.textContent).toMatch(/New Hanover/i);
  });

  it('E2E-T3-06: F6+F8+F9 — American Dreams ipucu 1-3 Belgeler Arşivi\'ndeki haritaları işaretlerken 2 kaçırılabilir mektup Kaçırılabilir Belgeler\'de kalır', async () => {
    const { container } = await renderApp();
    await openWorldTab(container, /Yabancı Görevleri/i);

    for (const part of [/İpucu 1\/3|Clue 1\/3/i, /İpucu 2\/3|Clue 2\/3/i, /İpucu 3\/3|Clue 3\/3/i]) {
      await toggleStrangerPart(findCard(container, /American Dreams/i), part);
    }

    await openTab(container, /^Belgeler Arşivi/i);
    await setViewSearch(container, 'Serial Killer');
    expect(isCardDone(findCard(container, /Clue 1|İpucu 1|Parça 1/i))).toBe(true);
    expect(isCardDone(findCard(container, /Clue 2|İpucu 2|Parça 2/i))).toBe(true);
    expect(isCardDone(findCard(container, /Clue 3|İpucu 3|Parça 3/i))).toBe(true);

    // Bodrumdaki kaçırılabilir mektuplar Belgeler Arşivi'nde değil Kaçırılabilir Belgeler'de olmalı
    await setViewSearch(container, 'Letter to Edmund from Mother');
    expect(getCards(container).length).toBe(0);

    await openTab(container, /Kaçırılabilir Belgeler/i);
    await setViewSearch(container, 'Letter to Edmund from Mother');
    expect(findCardsByText(container, /Letter to Edmund from Mother/i).length).toBe(1);
  });

  it('E2E-T3-07: F5+F6 — Dünya Ganimetleri broşürleri ve Kaçırılabilir Belgeler ile Belgeler Arşivi arasında 0 kesişim vardır', async () => {
    const { container } = await renderApp();
    await openWorldTab(container, /Kaçırılabilir Belgeler/i);
    const missableTitles = getCards(container).map((c) => {
      const en = c.querySelector('.en-sub')?.textContent?.replace(/[()]/g, '').trim() ?? '';
      return en;
    });
    expect(missableTitles.length).toBe(36);

    await openTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(container, 'Pamphlet');
    const pamphletTitles = getCards(container).map(
      (c) => c.querySelector('.en-sub')?.textContent?.replace(/[()]/g, '').trim() ?? ''
    );
    expect(pamphletTitles.length).toBeGreaterThan(0);

    await openTab(container, /^Belgeler Arşivi/i);
    await setViewSearch(container, '');
    const archiveCards = getCards(container);
    expect(archiveCards.length).toBeGreaterThan(10);
    const archiveText = archiveCards
      .map((c) => c.querySelector('.en-sub')?.textContent ?? '')
      .join('\n')
      .toLowerCase();

    for (const mTitle of missableTitles) {
      expect(archiveText).not.toContain(`(${mTitle.toLowerCase()})`);
    }
    for (const pTitle of pamphletTitles) {
      expect(archiveText).not.toContain(`(${pTitle.toLowerCase()})`);
    }
  });

  it('E2E-T3-08: F4+F5+F1 — Ambarino bölgesinde #30 Strange Statues yalnızca Günlük Çizimleri\'nde, bağımsız zulalar Dünya Ganimetleri\'nde görünür', async () => {
    const { container } = await renderApp();
    await disableSpoilerShield(container);
    await openRegionTab(container, /Ambarino/i);
    await expandRegionShowAll(container);

    const select = container.querySelector<HTMLSelectElement>('.main-content select.select-input');
    expect(select).not.toBeNull();

    await selectOptionByPattern(select!, /Dünya Ganimet(?:i|leri)/i);
    const lootInAmbarino = getCards(container);
    expect(lootInAmbarino.length).toBeGreaterThan(0);
    expect(lootInAmbarino.some((c) => /Strange Statues/i.test(c.textContent ?? ''))).toBe(false);

    await selectOptionByPattern(select!, /Günlük Çizimleri/i);
    expect(findCardsByText(container, /Strange Statues/i).length).toBe(1);
  });

  it('E2E-T3-09: F9+F10 — Çift yönlü (Pearson) + Tek yönlü (Jack Hall) eşzamanlı JSON Export -> Reset -> Import round-trip sonrası iki senkronizasyon da korunur', async () => {
    const { container } = await renderApp();

    await openWorldTab(container, /Hazine/i);
    await setViewSearch(container, 'Jack Hall');
    await toggleCardMainCheckbox(findCard(container, /Jack Hall/i));

    await openCraftingTab(container, /Pearson Çantalar/i);
    await setViewSearch(container, 'Tonics');
    await toggleCardMainCheckbox(findCard(container, /Tonics Satchel/i));

    const { rawText } = await exportBackupJson(container);
    await resetActiveProfileViaModal(container);
    await closeProfileModal(container);

    const res = await importBackupFile(container, rawText, 'sync-roundtrip.json');
    expect(res.type).toBe('ok');
    await closeProfileModal(container);

    await openWorldTab(container, /^Belgeler Arşivi/i);
    await setViewSearch(container, 'Jack Hall');
    expect(findCardsByText(container, /Jack Hall/i).every((c) => isCardDone(c))).toBe(true);

    await openCompendiumTab(container, /Ekipman/i);
    await setViewSearch(container, 'Tonics Satchel');
    expect(isCardDone(findCard(container, /Tonics Satchel/i))).toBe(true);
  });

  it('E2E-T3-10: F2+F7+F10 — Spoiler Kalkanı kapalıyken Epilogue öğeleri (#47 Flying Machine, #05 Elemental Trail, Ridgewood Farm) tam görünür, açıkken gizlenir', async () => {
    const { container } = await renderApp();

    await setGlobalSearch(container, 'Flying Machine');
    expect(getGlobalSearchRows(container).length).toBe(0);

    await setGlobalSearch(container, 'Elementlerin İzi');
    expect(
      getGlobalSearchRows(container).filter((r) => /Hazine Haritası/i.test(r.textContent ?? ''))
        .length
    ).toBe(0);

    await setGlobalSearch(container, 'Ridgewood');
    expect(getGlobalSearchRows(container).length).toBe(0);

    await disableSpoilerShield(container);

    await setGlobalSearch(container, 'Flying Machine');
    expect(getGlobalSearchRows(container).length).toBeGreaterThan(0);

    await setGlobalSearch(container, 'Elementlerin İzi');
    expect(
      getGlobalSearchRows(container).filter((r) => /Hazine Haritası/i.test(r.textContent ?? ''))
        .length
    ).toBeGreaterThan(0);

    await setGlobalSearch(container, 'Ridgewood');
    expect(getGlobalSearchRows(container).length).toBeGreaterThan(0);
  });

  it('E2E-T3-11: F4+F6+F10 — Çoklu profil izolasyonu: Profil 1 işaretleri Profil 2\'yi etkilemez ve geri dönünce korunur', async () => {
    const { container } = await renderApp();

    await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(container, 'Limpany');
    const limpanyP1 = findCardsByText(container, /Limpany/i).find((c) =>
      /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    );
    expect(limpanyP1).toBeDefined();
    await toggleCardMainCheckbox(limpanyP1!);

    await openTab(container, /^Belgeler Arşivi/i);
    await toggleCardMainCheckbox(getCards(container)[0]);

    await createProfileSlot(container, '2. Oynanış');
    await selectProfileSlot(container, /2\. Oynanış/i);
    await closeProfileModal(container);

    await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(container, 'Limpany');
    const limpanyP2 = findCardsByText(container, /Limpany/i).find((c) =>
      /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    );
    expect(limpanyP2).toBeDefined();
    expect(isCardDone(limpanyP2!)).toBe(false);

    await selectProfileSlot(container, /Arthur — True %100 Kaydı/i);
    await closeProfileModal(container);

    await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(container, 'Limpany');
    const limpanyBack = findCardsByText(container, /Limpany/i).find((c) =>
      /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    );
    expect(limpanyBack).toBeDefined();
    expect(isCardDone(limpanyBack!)).toBe(true);
  });

  it('E2E-T3-12: F1+F4+F6+F10 — Parşömen Tema (data-theme="journal") + Dünya Ganimetleri / Belgeler Arşivi filtreleri remount sonrası korunur', async () => {
    const session = await renderApp();
    const { container } = session;

    await toggleTheme(container);
    expect(document.documentElement.getAttribute('data-theme')).toBe('journal');

    await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(container, 'Limpany');
    const limpanyJournal = findCardsByText(container, /Limpany/i).find((c) =>
      /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    );
    expect(limpanyJournal).toBeDefined();
    await toggleCardMainCheckbox(limpanyJournal!);
    await setViewFilterCheckbox(container, /Sadece Eksikler/i, true);
    expect(
      findCardsByText(container, /Limpany/i).some((c) =>
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
      )
    ).toBe(false);

    await session.remount();
    expect(document.documentElement.getAttribute('data-theme')).toBe('journal');

    await openWorldTab(session.container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
    await setViewSearch(session.container, 'Limpany');
    const limpanyRemount = findCardsByText(session.container, /Limpany/i).find((c) =>
      /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
    );
    expect(limpanyRemount).toBeDefined();
    expect(isCardDone(limpanyRemount!)).toBe(true);
  });
});
