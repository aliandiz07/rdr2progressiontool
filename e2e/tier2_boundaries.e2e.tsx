import { describe, expect, it } from 'vitest';
import {
  closeProfileModal,
  disableSpoilerShield,
  expandRegionShowAll,
  findCard,
  findCardsByText,
  getCards,
  getCardTitleText,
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
  readStoredState,
  renderApp,
  selectOptionByPattern,
  setGlobalSearch,
  setViewFilterCheckbox,
  setViewSearch,
  toggleCardMainCheckbox,
  toggleStrangerPart,
  toggleTreasureStep,
} from './helpers/harness';

describe('Tier 2 — Sınır & Köşe Durumları (Boundary & Corner Cases, 50 Senaryo)', () => {
  // =========================================================================
  // F1: Başlık & Etiket Sınır Durumları (5 Senaryo)
  // =========================================================================
  describe('F1: Başlık & Etiket Sınır Durumları', () => {
    it('E2E-T2-F1-01: Yan Görevler, Bölge Rehberi dropdown ve Resmi %100 modalında "Nokta-i Nazar" sıfır kalıntı içerir', async () => {
      const { container } = await renderApp();
      await disableSpoilerShield(container);

      await openWorldTab(container, /günlük çizimleri/i);
      const tabStripText = container.querySelector('.main-content .tab-strip')?.textContent ?? '';
      expect(tabStripText).not.toMatch(/nokta-i\s*nazar/i);

      await openRegionTab(container, /New Hanover/i);
      const select = container.querySelector<HTMLSelectElement>('.main-content select.select-input');
      expect(select?.textContent ?? '').not.toMatch(/nokta-i\s*nazar/i);

      const dialog = await openProfileModal(container, /True %100 & Resmi %100/i);
      expect(dialog.textContent ?? '').not.toMatch(/nokta-i\s*nazar/i);
    });

    it('E2E-T2-F1-02: Global aramada eski ad "Nokta-i Nazar" yazıldığında POI kategorisi dönmez', async () => {
      const { container } = await renderApp();
      await disableSpoilerShield(container);
      await setGlobalSearch(container, 'Nokta-i Nazar');

      const rows = getGlobalSearchRows(container);
      const hasLegacyCategory = rows.some((r) => /nokta-i\s*nazar/i.test(r.textContent ?? ''));
      expect(hasLegacyCategory).toBe(false);
    });

    it('E2E-T2-F1-03: Global aramada Türkçe karaktersiz "gunluk cizimleri" araması POI sonuçlarını eşleştirir', async () => {
      const { container } = await renderApp();
      await disableSpoilerShield(container);
      await setGlobalSearch(container, 'gunluk cizimleri');

      const rows = getGlobalSearchRows(container);
      expect(rows.length).toBeGreaterThan(0);
      expect(rows.some((r) => /günlük çizimleri/i.test(r.textContent ?? ''))).toBe(true);
    });

    it('E2E-T2-F1-04: #01..#50 tüm POI işaretlenip sonuncusu kaldırılınca 50/50 -> 49/50 olur ve Resmi %100 1/1 kalır; 0/50 olunca 0/1 olur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      const cards = getCards(container);
      expect(cards.length).toBe(50);

      for (const card of cards) {
        await toggleCardMainCheckbox(card);
      }
      const tabAt50 = Array.from(
        container.querySelectorAll<HTMLButtonElement>('.main-content .tab-strip > button.tab-pill')
      ).find((b) => /günlük çizimleri/i.test(b.textContent ?? ''));
      expect(tabAt50?.textContent).toMatch(/(?:^|[^\d])50\s*\/\s*50/);

      // Sonuncuyu kaldır -> 49/50
      await toggleCardMainCheckbox(getCards(container)[49]);
      const tabAt49 = Array.from(
        container.querySelectorAll<HTMLButtonElement>('.main-content .tab-strip > button.tab-pill')
      ).find((b) => /günlük çizimleri/i.test(b.textContent ?? ''));
      expect(tabAt49?.textContent).toMatch(/(?:^|[^\d])49\s*\/\s*50/);

      const modal49 = await openProfileModal(container, /True %100 & Resmi %100/i);
      expect(modal49.textContent).toMatch(/Günlük Çizim(?:i|leri)[^0-9]*(?:^|[^\d])1\s*\/\s*1/i);
      await closeProfileModal(container);

      // Kalan 49 taneyi de kaldır -> 0/50 ve Resmi %100 0/1
      for (let i = 0; i < 49; i += 1) {
        await toggleCardMainCheckbox(getCards(container)[i]);
      }
      const modal0 = await openProfileModal(container, /True %100 & Resmi %100/i);
      expect(modal0.textContent).toMatch(/Günlük Çizim(?:i|leri)[^0-9]*(?:^|[^\d])0\s*\/\s*1/i);
    });

    it('E2E-T2-F1-05: Günlük Çizimleri sekmesinde "Sadece Kaçırılabilirler" yalnızca #21 Braithwaites\' Secret kartını gösterir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);
      await setViewFilterCheckbox(container, /Sadece Kaçırılabilirler/i, true);

      const cards = getCards(container);
      expect(cards.length).toBe(1);
      expect(cards[0].textContent).toMatch(/Braithwaites'? Secret/i);
    });
  });

  // =========================================================================
  // F2: POI Konum Sınır Durumları (5 Senaryo)
  // =========================================================================
  describe('F2: POI Konum Sınır Durumları', () => {
    it('E2E-T2-F2-01: #34 Defaced Grave eski hatalı Grizzlies East / Moonstone Pond / O\'Creagh\'s Run metinlerini içermez', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);
      await setViewSearch(container, 'Defaced Grave');

      const card = findCard(container, /Defaced Grave/i);
      expect(card.textContent).not.toMatch(/Grizzlies East/i);
      expect(card.textContent).not.toMatch(/Moonstone Pond/i);
      expect(card.textContent).not.toMatch(/O'Creagh's Run/i);
      expect(card.textContent).toMatch(/Grizzlies West|Barrow Lagoon/i);
    });

    it('E2E-T2-F2-02: #27 Phonograph eski "harap kulübe" metnini içermez; Houseboat / Tekne Ev içerir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);
      await setViewSearch(container, 'Phonograph');

      const card = findCard(container, /Phonograph/i);
      expect(card.textContent).not.toMatch(/harap kulübe/i);
      expect(card.textContent).toMatch(/Houseboat|Tekne Ev|Yüzen Tekne/i);
    });

    it('E2E-T2-F2-03: #19 Abandoned Church "Saint Denis kuzeybatısı" içermez; #24 Withered Arm "Scarlett Meadows" / "Rhodes batısı" içermez', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      await setViewSearch(container, 'Abandoned Church');
      const church = findCard(container, /Abandoned Church/i);
      expect(church.textContent).not.toMatch(/Saint Denis kuzeybatısı/i);

      await setViewSearch(container, 'Withered Arm');
      const arm = findCard(container, /Withered Arm/i);
      expect(arm.textContent).not.toMatch(/Scarlett Meadows/i);
      expect(arm.textContent).not.toMatch(/Rhodes batısı/i);
    });

    it('E2E-T2-F2-04: Bölge Rehberi New Austin içinde #47–#50 POI\'leri Spoiler Kalkanı açıkken gizli, kapalıyken görünürdür', async () => {
      const { container } = await renderApp();
      await openRegionTab(container, /New Austin/i);
      await expandRegionShowAll(container);

      expect(findCardsByText(container, /Flying Machine|Donkey Lady|Jesuit Missionary|Sperm Whale Bones/i).length).toBe(0);

      await disableSpoilerShield(container);
      await expandRegionShowAll(container);

      for (const poiName of ['Flying Machine', 'Donkey Lady', 'Jesuit Missionary', 'Sperm Whale Bones']) {
        expect(findCardsByText(container, new RegExp(poiName, 'i')).length).toBeGreaterThan(0);
      }
    });

    it('E2E-T2-F2-05: #36 Crashed Airship West Elizabeth, #47 Flying Machine New Austin rozetlidir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      await setViewSearch(container, 'Crashed Airship');
      expect(findCard(container, /Crashed Airship/i).textContent).toMatch(/West Elizabeth/i);

      await setViewSearch(container, 'Flying Machine');
      expect(findCard(container, /Flying Machine/i).textContent).toMatch(/New Austin/i);
    });
  });

  // =========================================================================
  // F3: Mevcut Sekmelerde Loot Sınır Durumları (5 Senaryo)
  // =========================================================================
  describe('F3: Mevcut Sekmelerde Loot Sınır Durumları', () => {
    it('E2E-T2-F3-01: Compendium > Silahlar içinde Volatile Fire Bottle kartında eski "Cumberland Falls" bulunmaz, Brush Fire bulunur', async () => {
      const { container } = await renderApp();
      await openCompendiumTab(container, /Silahlar/i);
      await setViewSearch(container, 'Volatile Fire Bottle');

      const card = findCard(container, /Volatile Fire Bottle/i);
      expect(card.textContent).not.toMatch(/Cumberland Falls/i);
      expect(card.textContent).toMatch(/Brush Fire/i);
    });

    it('E2E-T2-F3-02: #30 Strange Statues, #07 Meteorite House ve #08 Meteorite kartları kendi sabit loot notlarını gösterir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      await setViewSearch(container, 'Strange Statues');
      expect(findCard(container, /Strange Statues/i).textContent).toMatch(/3\s*Altın/i);

      await setViewSearch(container, 'Meteorite House');
      expect(findCard(container, /Meteorite House/i).textContent).toMatch(/1\.\s*Göktaşı/i);

      await setViewSearch(container, '#08');
      expect(findCard(container, /#08/i).textContent).toMatch(/2\.\s*Göktaşı/i);
    });

    it('E2E-T2-F3-03: Şapkalar & Maskeler içinde Cat Skull Mask (Lakay), Pagan Skull Mask (Pagan) ve Pig Mask (Butcher Creek) tutarlıdır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Şapkalar & Maskeler/i);

      expect(findCard(container, /Cat Skull Mask/i).textContent).toMatch(/Lakay/i);
      expect(findCard(container, /Pagan Skull Mask/i).textContent).toMatch(/Pagan/i);
      expect(findCard(container, /Pig Mask/i).textContent).toMatch(/Butcher Creek/i);
    });

    it('E2E-T2-F3-04: Compendium > Ekipman altında Tılsımlar & Muskalar (Cat Eye, Crow Beak, Hawk Talon, Shark Tooth, Raven Claw) görünür', async () => {
      const { container } = await renderApp();
      await openCompendiumTab(container, /Ekipman/i);

      for (const trinket of ['Cat Eye', 'Crow Beak', 'Hawk Talon', 'Shark Tooth', 'Raven Claw']) {
        await setViewSearch(container, trinket);
        expect(findCardsByText(container, new RegExp(trinket, 'i')).length).toBeGreaterThan(0);
      }
    });

    it('E2E-T2-F3-05: Loot içermeyen görsel POI\'lerde (#01 Warped Tree, #28 Meditating Monk) hayali altın/silah lootu uydurulmaz', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      await setViewSearch(container, 'Warped Tree');
      const warped = findCard(container, /Warped Tree/i);
      expect(warped.textContent).not.toMatch(/Altın Külçe|Gold Bar|Shotgun|Revolver/i);

      await setViewSearch(container, 'Meditating Monk');
      const monk = findCard(container, /Meditating Monk/i);
      expect(monk.textContent).not.toMatch(/Altın Külçe|Gold Bar|Shotgun|Revolver/i);
    });
  });

  // =========================================================================
  // F4: Dünya Ganimetleri Sınır Durumları (5 Senaryo)
  // =========================================================================
  describe('F4: Dünya Ganimetleri Sınır Durumları', () => {
    it('E2E-T2-F4-01: Braithwaite Manor (Bölüm 4+ / yanık malikane) ve Ridgewood Farm (Epilogue / New Austin) bölüm kısıtı notu taşır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      await setViewSearch(container, 'Braithwaite');
      const braithwaite = findCardsByText(container, /Braithwaite/i).find((c) =>
        /500|altın|gold|malikane|manor|yanık/i.test(c.textContent ?? '')
      );
      expect(braithwaite).toBeDefined();
      expect(braithwaite!.textContent).toMatch(/Bölüm 4|Chapter 4|yanık|yangın/i);

      await setViewSearch(container, 'Ridgewood');
      const ridgewood = findCardsByText(container, /Ridgewood/i).find((c) =>
        /ingot|külçe|300/i.test(c.textContent ?? '')
      );
      expect(ridgewood).toBeDefined();
      expect(ridgewood!.textContent).toMatch(/Epilogue|New Austin/i);
    });

    it('E2E-T2-F4-02: Limpany altın külçesi kartı şerif ofisi masa altı konumu ve $500 tutarını belirtir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(container, 'Limpany');

      const card = findCardsByText(container, /Limpany/i).find((c) =>
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
      );
      expect(card).toBeDefined();
      expect(card!.textContent).toMatch(/şerif|sheriff|masa/i);
      expect(card!.textContent).toMatch(/500/);
    });

    it('E2E-T2-F4-03: Var olmayan terim arandığında Dünya Ganimetleri 0 kart gösterir ve uygulama çökmez', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(container, 'unicorn laser gun');

      expect(getCards(container).length).toBe(0);
      expect(container.querySelector('.page-title')).not.toBeNull();
    });

    it('E2E-T2-F4-04: Türkçe karaktersiz "kulce", "iksir", "zula", "kilitli kutu" aramaları Dünya Ganimetleri\'nde eşleşir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      for (const query of ['kulce', 'iksir', 'zula', 'kilitli kutu']) {
        await setViewSearch(container, query);
        expect(getCards(container).length).toBeGreaterThan(0);
      }
    });

    it('E2E-T2-F4-05: Dünya Ganimetleri sekmesinde "Sadece Kaçırılabilirler" açılıp kapatıldığında UI bozulmaz ve kartlar geri döner', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      const totalBefore = getCards(container).length;
      expect(totalBefore).toBeGreaterThan(0);

      await setViewFilterCheckbox(container, /Sadece Kaçırılabilirler/i, true);
      const filteredCards = getCards(container);
      expect(filteredCards.length).toBeLessThanOrEqual(totalBefore);

      await setViewFilterCheckbox(container, /Sadece Kaçırılabilirler/i, false);
      expect(getCards(container).length).toBe(totalBefore);
    });
  });

  // =========================================================================
  // F5: Broşür & Hariç Tutma Sınır Durumları (5 Senaryo)
  // =========================================================================
  describe('F5: Broşür & Hariç Tutma Sınır Durumları', () => {
    it('E2E-T2-F5-01: Dünya Ganimetleri\'nde jenerik erzak terimleri (konserve fasulye, canned beans, salted offal, sıradan çekmece) 0 sonuç döner', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      for (const genericTerm of [
        'konserve fasulye',
        'canned beans',
        'assorted biscuits',
        'salted offal',
        'sıradan çekmece',
        'ordinary drawer',
      ]) {
        await setViewSearch(container, genericTerm);
        expect(getCards(container).length).toBe(0);
      }
    });

    it('E2E-T2-F5-02: Mevcut M1 öğeleri (Strange Statues, Viking Comb, Old Brass Compass, Ancient Arrowhead, Watson\'s Cabin, Valentine Doctor) R2\'de tekrarlanmaz', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      const allTitles = getCards(container)
        .map((c) => getCardTitleText(c))
        .join('\n');

      for (const m1Term of [
        /Strange Statues/i,
        /Viking Comb/i,
        /Old Brass Compass/i,
        /Ancient Arrowhead/i,
        /Watson'?s Cabin/i,
        /Valentine Doctor/i,
      ]) {
        expect(allTitles).not.toMatch(m1Term);
      }
    });

    it('E2E-T2-F5-03: Story Mode\'da açık dünya sandığında bulunmayan "Express Explosive" broşürü yanlış konumla R2\'de listelenmez', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(container, 'Express Explosive');

      expect(getCards(container).length).toBe(0);
    });

    it('E2E-T2-F5-04: Female Fertility Statue konumu Moonstone Pond değil Van Horn kuzeyi Roadside Brothel olarak görünür', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(container, 'Female Fertility');

      const card = findCard(container, /Female Fertility/i);
      expect(card.textContent).not.toMatch(/Moonstone Pond/i);
      expect(card.textContent).toMatch(/Roadside Brothel|Van Horn/i);
    });

    it('E2E-T2-F5-05: Dünya Ganimetleri sekmesindeki hiçbir kartta boş isim, undefined veya null metni render edilmez', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      const cards = getCards(container);
      expect(cards.length).toBeGreaterThan(0);
      for (const card of cards) {
        const text = (card.textContent ?? '').trim();
        expect(text.length).toBeGreaterThan(5);
        expect(text).not.toMatch(/\bundefined\b|\bnull\b/);
      }
    });
  });

  // =========================================================================
  // F6: Belgeler Arşivi Sınır Durumları (5 Senaryo)
  // =========================================================================
  describe('F6: Belgeler Arşivi Sınır Durumları', () => {
    it('E2E-T2-F6-01: Kaçırılabilir Belgeler listesindeki 6 temsili belge Belgeler Arşivi\'nde 0 eşleşme verir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);

      const missableSamples = [
        'Mining Company Letter to Cornwall',
        'Charity Handbill',
        'Letter to Nigel from Tom',
        'Letter to Edmund from Mother',
        'Electric Chair Blueprint',
        "Wild Man's Journal",
      ];
      for (const docTitle of missableSamples) {
        await setViewSearch(container, docTitle);
        expect(getCards(container).length).toBe(0);
      }
    });

    it('E2E-T2-F6-02: R2 ücretsiz üretim broşürleri Belgeler Arşivi\'nde mükerrer kayıt olarak yer almaz', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);

      for (const pamphlet of [
        'Volatile Fire Bottle Pamphlet',
        'Dynamite Arrow Pamphlet',
        'Homing Tomahawk Pamphlet',
        'Explosive Slug Pamphlet',
      ]) {
        await setViewSearch(container, pamphlet);
        expect(getCards(container).length).toBe(0);
      }
    });

    it('E2E-T2-F6-03: Blackwater Ledger Scrap Kaçırılabilir Belgeler\'de kalır; normal gazeteler Belgeler Arşivi\'ndedir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Kaçırılabilir Belgeler/i);
      await setViewSearch(container, 'Blackwater Ledger Scrap');
      expect(findCardsByText(container, /Blackwater Ledger Scrap/i).length).toBe(1);

      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Blackwater Ledger Scrap');
      expect(getCards(container).length).toBe(0);

      await setViewSearch(container, 'Blackwater Ledger');
      expect(getCards(container).length).toBeGreaterThan(0);
    });

    it('E2E-T2-F6-04: Belgeler Arşivi içinde "Sadece Kaçırılabilirler" açıldığında çökmez ve yalnızca kaçırılabilir olmayanlar dışlanır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);
      await setViewFilterCheckbox(container, /Sadece Kaçırılabilirler/i, true);

      expect(getCards(container).length).toBe(0);
      expect(container.querySelector('.page-title')).not.toBeNull();
    });

    it('E2E-T2-F6-05: Belgeler Arşivi Türkçe karaktersiz "fotograf", "el ilani", "gazete", "harita" terimlerini eşleştirir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);

      for (const query of ['fotograf', 'el ilani', 'gazete', 'harita']) {
        await setViewSearch(container, query);
        expect(getCards(container).length).toBeGreaterThan(0);
      }
    });
  });

  // =========================================================================
  // F7: Hazine Avları Sınır Durumları (5 Senaryo)
  // =========================================================================
  describe('F7: Hazine Avları Sınır Durumları', () => {
    it('E2E-T2-F7-01: #08 Sketched Map kartında eski $500 tutarı bulunmaz; $300 / 1 Gold Ingot bulunur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Sketched Map');

      const card = findCard(container, /Sketched Map/i);
      expect(card.textContent).not.toMatch(/\$500|\b500\b/);
      expect(card.textContent).toMatch(/300/);
      expect(card.textContent).toMatch(/Gold Ingot|Altın Külçe/i);
    });

    it('E2E-T2-F7-02: #09 Le Tresor des Morts kartında eski "5 Altın" / "$2.500" bulunmaz; "6 Altın" / "$3.000" bulunur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Le Tresor des Morts');

      const card = findCard(container, /Le Tresor des Morts/i);
      expect(card.textContent).not.toMatch(/5\s*Altın|2\.?500/i);
      expect(card.textContent).toMatch(/6\s*Altın|6\s*Gold/i);
      expect(card.textContent).toMatch(/3\.?000/);
    });

    it('E2E-T2-F7-03: #05 The Elemental Trail kartında eski "Gaptooth Breach şapeli" bulunmaz; Coot\'s Chapel bulunur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Elemental Trail');

      const card = findCard(container, /Elemental Trail/i);
      expect(card.textContent).not.toMatch(/Gaptooth Breach şapeli/i);
      expect(card.textContent).toMatch(/Coot'?s Chapel/i);
    });

    it('E2E-T2-F7-04: Çok adımlı hazinede kısmi adım işaretleme ana hazineyi tamamlamaz; tüm adımlar bitince ana hazine ON olur, bir adım kaldırılınca OFF olur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Jack Hall');

      const initialSteps = await getTreasureStepRows(findCard(container, /Jack Hall/i));
      expect(initialSteps.length).toBeGreaterThanOrEqual(3);

      // Son adım hariç tüm adımları işaretle
      for (let i = 0; i < initialSteps.length - 1; i += 1) {
        await toggleTreasureStep(findCard(container, /Jack Hall/i), i);
      }
      expect(isCardDone(findCard(container, /Jack Hall/i))).toBe(false);

      // Son adımı da işaretle -> ana hazine otomatik ON
      await toggleTreasureStep(findCard(container, /Jack Hall/i), initialSteps.length - 1);
      expect(isCardDone(findCard(container, /Jack Hall/i))).toBe(true);

      // Son adımın işaretini kaldır -> ana hazine OFF
      await toggleTreasureStep(findCard(container, /Jack Hall/i), initialSteps.length - 1);
      expect(isCardDone(findCard(container, /Jack Hall/i))).toBe(false);
    });

    it('E2E-T2-F7-05: Aynı hazine ana checkbox\'ına ON -> OFF art arda 2 tıklama ana hazineyi temizler, ters yön tetiklemez ve sonraki tek yönlü davranışı korur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Jack Hall');

      await toggleCardMainCheckbox(findCard(container, /Jack Hall/i));
      expect(isCardDone(findCard(container, /Jack Hall/i))).toBe(true);

      await toggleCardMainCheckbox(findCard(container, /Jack Hall/i));
      expect(isCardDone(findCard(container, /Jack Hall/i))).toBe(false);

      // Belgeler Arşivi'nden bir haritaya tıklamak (ON/OFF) ters yönden Jack Hall'ı ON yapmamalı
      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Jack Hall');
      const firstDoc = findCardsByText(container, /Jack Hall/i)[0];
      const wasDone = isCardDone(firstDoc);
      await toggleCardMainCheckbox(firstDoc);
      expect(isCardDone(findCardsByText(container, /Jack Hall/i)[0])).toBe(!wasDone);

      await openTab(container, /Hazine/i);
      await setViewSearch(container, 'Jack Hall');
      expect(isCardDone(findCard(container, /Jack Hall/i))).toBe(false);

      // Sonraki tek yönlü davranış tutarlı kalmalı: Jack Hall tekrar ON -> Belgeler Arşivi'ndeki haritalar ON
      await toggleCardMainCheckbox(findCard(container, /Jack Hall/i));
      expect(isCardDone(findCard(container, /Jack Hall/i))).toBe(true);

      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Jack Hall');
      const jackDocsAfter = findCardsByText(container, /Jack Hall/i);
      expect(jackDocsAfter.length).toBeGreaterThanOrEqual(3);
      expect(jackDocsAfter.every((c) => isCardDone(c))).toBe(true);
    });
  });

  // =========================================================================
  // F8: Gizli Haritalar Sınır Durumları (5 Senaryo)
  // =========================================================================
  describe('F8: Gizli Haritalar Sınır Durumları', () => {
    it('E2E-T2-F8-01: American Dreams ipuçları sırasız (önce 3, sonra 1) işaretlendiğinde Belgeler\'de yalnızca Clue 3 ve Clue 1 ON olur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Yabancı Görevleri/i);

      await toggleStrangerPart(findCard(container, /American Dreams/i), /İpucu 3\/3|Clue 3\/3/i);
      await toggleStrangerPart(findCard(container, /American Dreams/i), /İpucu 1\/3|Clue 1\/3/i);

      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Serial Killer');

      expect(isCardDone(findCard(container, /Clue 1|İpucu 1|Parça 1/i))).toBe(true);
      expect(isCardDone(findCard(container, /Clue 2|İpucu 2|Parça 2/i))).toBe(false);
      expect(isCardDone(findCard(container, /Clue 3|İpucu 3|Parça 3/i))).toBe(true);
    });

    it('E2E-T2-F8-02: American Dreams 4/4 tamamlandığında ana kart %100 .done olur ve Belgeler Arşivi\'nde 3 ipucu + Pieced-Together haritası ON görünür', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Yabancı Görevleri/i);

      for (const label of [
        /İpucu 1\/3|Clue 1\/3/i,
        /İpucu 2\/3|Clue 2\/3/i,
        /İpucu 3\/3|Clue 3\/3/i,
        /Final \(Lucky'?s Cabin\)|Finale \(Lucky'?s Cabin\)/i,
      ]) {
        await toggleStrangerPart(findCard(container, /American Dreams/i), label);
      }

      const completedCard = findCard(container, /American Dreams/i);
      expect(completedCard.textContent).toMatch(/4\/4 Bölüm/);
      expect(isCardDone(completedCard)).toBe(true);

      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Serial Killer');
      expect(isCardDone(findCard(container, /Clue 1|İpucu 1|Parça 1/i))).toBe(true);
      expect(isCardDone(findCard(container, /Clue 2|İpucu 2|Parça 2/i))).toBe(true);
      expect(isCardDone(findCard(container, /Clue 3|İpucu 3|Parça 3/i))).toBe(true);
      await setViewSearch(container, '');
      expect(isCardDone(findCard(container, /Pieced|Birleştirilmiş/i))).toBe(true);
    });

    it('E2E-T2-F8-03: Belgeler Arşivi\'nde Serial Killer harita/ipucu belgelerini işaretlemek American Dreams görevini etkilemez', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, '');

      const serialDocs = findCardsByText(
        container,
        /Serial Killer|Seri Katil|Pieced|Birleştirilmiş/i
      );
      expect(serialDocs.length).toBeGreaterThanOrEqual(4);
      for (const docCard of serialDocs) {
        await toggleCardMainCheckbox(docCard);
      }

      await openTab(container, /Yabancı Görevleri/i);
      const dreamsCard = findCard(container, /American Dreams/i);
      expect(dreamsCard.textContent).toMatch(/0\/4 Bölüm/);
      expect(isCardDone(dreamsCard)).toBe(false);
    });

    it('E2E-T2-F8-04: Torn Treasure Map (Otis Miller) Hermit Woman, Hermit Man ve Cholla Springs mağarası ayrımını içerir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Torn Treasure Map');

      const card = findCard(container, /Torn Treasure Map/i);
      const steps = await getTreasureStepRows(card);
      expect(steps.length).toBeGreaterThanOrEqual(2);
      const text = card.textContent ?? '';
      expect(text).toMatch(/Hermit Woman/i);
      expect(text).toMatch(/Hermit Man/i);
      expect(text).toMatch(/Cholla Springs/i);
      expect(text).toMatch(/Otis Miller/i);
    });

    it('E2E-T2-F8-05: Bölge Rehberi New Austin sekmesinde #05 Elemental Trail Spoiler Kalkanı açıkken gizli, kapalıyken görünürdür', async () => {
      const { container } = await renderApp();
      await openRegionTab(container, /New Austin/i);
      await expandRegionShowAll(container);
      expect(
        findCardsByText(container, /Elementlerin İzi|The Elemental Trail Treasure/i).length
      ).toBe(0);

      await disableSpoilerShield(container);
      await expandRegionShowAll(container);
      expect(
        findCardsByText(container, /Elementlerin İzi|The Elemental Trail Treasure/i).length
      ).toBeGreaterThan(0);
    });
  });

  // =========================================================================
  // F9: Tek Yönlü Senkronizasyon & Çift Yönlü Koruma (5 Senaryo)
  // =========================================================================
  describe('F9: Tek Yönlü Senkronizasyon & Çift Yönlü Koruma', () => {
    it('E2E-T2-F9-01: Belgeler Arşivi\'ndeki tüm hazine haritaları işaretlense bile Hazine sekmesi 0/9 kalır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, '');

      const mapCards = findCardsByText(
        container,
        /Jack Hall|High Stakes|Poisonous Trail|Landmarks|Elemental Trail|Torn Treasure|Chick'?s|Sketched Map|Tresor des Morts/i
      );
      expect(mapCards.length).toBeGreaterThanOrEqual(3);
      for (const card of mapCards) {
        if (!isCardDone(card)) {
          await toggleCardMainCheckbox(card);
        }
      }

      await openTab(container, /Hazine/i);
      const heading = Array.from(container.querySelectorAll('h3')).find((h) =>
        /Hazine/i.test(h.textContent ?? '')
      );
      expect(heading?.textContent).toMatch(/(?:^|[^\d]|\()0\s*\/\s*\d+/);
    });

    it('E2E-T2-F9-02: Jack Hall ana hazinesi ON iken Belgeler Arşivi\'nden Jack Hall Map 1 kaldırılsa bile Jack Hall hazinesi ON kalır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Jack Hall');
      await toggleCardMainCheckbox(findCard(container, /Jack Hall/i));

      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Jack Hall');
      const map1 = findCardsByText(container, /Jack Hall/i)[0];
      expect(isCardDone(map1)).toBe(true);
      await toggleCardMainCheckbox(map1);
      expect(isCardDone(findCardsByText(container, /Jack Hall/i)[0])).toBe(false);

      await openTab(container, /Hazine/i);
      await setViewSearch(container, 'Jack Hall');
      expect(isCardDone(findCard(container, /Jack Hall/i))).toBe(true);
    });

    it('E2E-T2-F9-03: Belgeler Arşivi\'nde Serial Killer Clue 1-3 işaretlendiğinde American Dreams 0/4 Bölüm kalır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Serial Killer');

      const clueDocs = findCardsByText(container, /Clue|İpucu|Parça/i);
      expect(clueDocs.length).toBeGreaterThanOrEqual(3);
      for (const card of clueDocs) {
        await toggleCardMainCheckbox(card);
      }

      await openTab(container, /Yabancı Görevleri/i);
      const dreamsCard = findCard(container, /American Dreams/i);
      expect(dreamsCard.textContent).toMatch(/0\/4 Bölüm/);
    });

    it('E2E-T2-F9-04: Mevcut çift yönlü sync — Pearson Çantalar\'da işaretlenen çanta Compendium > Ekipman\'da ON olur ve tersi de çalışır', async () => {
      const { container } = await renderApp();
      await openCraftingTab(container, /Pearson Çantalar/i);
      await setViewSearch(container, 'Tonics');
      const tonicSatchel = findCard(container, /Tonics Satchel/i);
      await toggleCardMainCheckbox(tonicSatchel);
      expect(isCardDone(findCard(container, /Tonics Satchel/i))).toBe(true);

      await openCompendiumTab(container, /Ekipman/i);
      await setViewSearch(container, 'Tonics Satchel');
      const compSatchel = findCard(container, /Tonics Satchel/i);
      expect(isCardDone(compSatchel)).toBe(true);

      // Ters yönden kaldır -> Pearson'dan da kalkmalı
      await toggleCardMainCheckbox(compSatchel);
      await openCraftingTab(container, /Pearson Çantalar/i);
      await setViewSearch(container, 'Tonics');
      expect(isCardDone(findCard(container, /Tonics Satchel/i))).toBe(false);
    });

    it('E2E-T2-F9-05: Mevcut çift yönlü 4-yollu Efsanevi Hayvan ve Efsanevi Balık senkronizasyonu sağlam çalışır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Efsanevi Hayvan & Balık/i);

      const legBear = findCard(container, /Bharati Grizzly Bear/i);
      await toggleCardMainCheckbox(legBear);

      const legBluegill = findCard(container, /Legendary Bluegill/i);
      await toggleCardMainCheckbox(legBluegill);

      await openCompendiumTab(container, /Hayvanlar/i);
      await setViewSearch(container, 'Bharati Grizzly Bear');
      expect(isCardDone(findCard(container, /Bharati Grizzly Bear/i))).toBe(true);

      await openTab(container, /Balıklar/i);
      await setViewSearch(container, 'Legendary Bluegill');
      expect(isCardDone(findCard(container, /Legendary Bluegill/i))).toBe(true);
    });
  });

  // =========================================================================
  // F10: Arama, Bölge, İlerleme & JSON Sınır Durumları (5 Senaryo)
  // =========================================================================
  describe('F10: Arama, Bölge, İlerleme & JSON Sınır Durumları', () => {
    it('E2E-T2-F10-01: Bölge Rehberi > Guarma (Bölüm 5) sekmesi ve kategori filtresi çökmeden çalışır', async () => {
      const { container } = await renderApp();
      await disableSpoilerShield(container);
      await openRegionTab(container, /Guarma/i);

      const select = container.querySelector<HTMLSelectElement>('.main-content select.select-input');
      expect(select).not.toBeNull();
      await selectOptionByPattern(select!, /Tüm Kategoriler/i);
      expect(getCards(container).length).toBeGreaterThan(0);
    });

    it('E2E-T2-F10-02: Global aramada boşluk ("   ") dropdown açmaz; genel aramada ("a") sonuç sayısı <= 40 ile sınırlıdır', async () => {
      const { container } = await renderApp();
      await disableSpoilerShield(container);

      await setGlobalSearch(container, '   ');
      expect(container.querySelector('.topbar-search .search-dropdown')).toBeNull();

      await setGlobalSearch(container, 'a');
      const rows = getGlobalSearchRows(container);
      expect(rows.length).toBeGreaterThan(0);
      expect(rows.length).toBeLessThanOrEqual(40);
    });

    it('E2E-T2-F10-03: Dünya Ganimetleri ve Belgeler Arşivi\'nden 5\'er öğe işaretlenince True %100 artar ama Resmi %100 %0.0 kalır', async () => {
      const { container } = await renderApp();
      const before = getTopbarMetrics(container);
      expect(before.officialPercent).toBe(0);

      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      const lootCards = getCards(container);
      for (let i = 0; i < 5; i += 1) {
        await toggleCardMainCheckbox(lootCards[i]);
      }

      await openTab(container, /^Belgeler Arşivi/i);
      const docCards = getCards(container);
      for (let i = 0; i < 5; i += 1) {
        await toggleCardMainCheckbox(docCards[i]);
      }

      const after = getTopbarMetrics(container);
      expect(after.sidebarTrueDone).toBe(before.sidebarTrueDone + 10);
      expect(after.officialPercent).toBe(0);
    });

    it('E2E-T2-F10-04: Bozuk JSON, 0 byte dosya ve __proto__/constructor enjeksiyonlu dosya veri koruyarak reddedilir/sanitize edilir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Soygunlar/i);
      await toggleCardMainCheckbox(getCards(container)[0]);

      const badRes = await importBackupFile(container, '{bozuk', 'bozuk.json');
      expect(badRes.type).toBe('err');
      expect(badRes.text).toMatch(/Geçersiz JSON/i);

      const emptyRes = await importBackupFile(container, '', 'bos.json');
      expect(emptyRes.type).toBe('err');
      expect(emptyRes.text).toMatch(/boş/i);

      const protoPayload =
        '{"version":1,"activeProfileId":"s1","profiles":[{"id":"s1","name":"Safe","checked":{"__proto__":true,"constructor":true,"poi-01-warped-tree":true}}]}';
      const protoRes = await importBackupFile(container, protoPayload, 'proto.json');
      expect(protoRes.type).toBe('ok');
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
      expect(Object.prototype).not.toHaveProperty('poi-01-warped-tree');
      const stored = readStoredState();
      expect(
        Object.prototype.hasOwnProperty.call(stored!.profiles[0].checked, 'constructor')
      ).toBe(false);
    });

    it('E2E-T2-F10-05: treasureSteps alanı hiç olmayan eski şemalı JSON içe aktarılır ve hazine adımı işaretleme sorunsuz çalışır', async () => {
      const { container } = await renderApp();
      const legacyJson = JSON.stringify({
        version: 1,
        activeProfileId: 'legacy-1',
        theme: 'outlaw',
        spoilerShield: true,
        profiles: [
          {
            id: 'legacy-1',
            name: 'Eski Sürüm Kaydı',
            checked: { 'ch1-01': true },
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

      const res = await importBackupFile(container, legacyJson, 'legacy.json');
      expect(res.type).toBe('ok');
      await closeProfileModal(container);

      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Jack Hall');
      await toggleTreasureStep(findCard(container, /Jack Hall/i), 0);
      const steps = await getTreasureStepRows(findCard(container, /Jack Hall/i));
      expect(steps[0].checked).toBe(true);
    });
  });
});
