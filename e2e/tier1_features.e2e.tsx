import { describe, expect, it } from 'vitest';
import {
  clearGlobalSearch,
  clickElement,
  closeProfileModal,
  disableSpoilerShield,
  exportBackupJson,
  findCard,
  findCardsByText,
  getCardBadges,
  getCards,
  getGlobalSearchRows,
  getStrangerPartRows,
  getTreasureStepRows,
  importBackupFile,
  isCardDone,
  openCompendiumTab,
  openProfileModal,
  openRegionTab,
  openSection,
  openTab,
  openWorldTab,
  readActiveProfile,
  renderApp,
  resetActiveProfileViaModal,
  selectOptionByPattern,
  setGlobalSearch,
  setViewFilterCheckbox,
  setViewSearch,
  toggleCardMainCheckbox,
  toggleStrangerPart,
  toggleTreasureStep,
} from './helpers/harness';

describe('Tier 1 — Özellik Kapsamı (Feature Coverage, 50 Senaryo)', () => {
  // =========================================================================
  // F1: "Günlük Çizimleri" Sekme Başlığı & Etiket Tutarlılığı (5 Senaryo)
  // =========================================================================
  describe('F1: "Günlük Çizimleri" Sekme Başlığı & Etiket Tutarlılığı', () => {
    it('E2E-T1-F1-01: Yan Görevler & Dünya sekme şeridinde "Günlük Çizimleri" (0/50) görünür', async () => {
      const { container } = await renderApp();
      await openSection(container, /Yan Görevler & Dünya/i);

      const tabs = Array.from(
        container.querySelectorAll<HTMLButtonElement>('.main-content .tab-strip > button.tab-pill')
      );
      const poiTab = tabs.find((b) => /günlük çizimleri/i.test(b.textContent ?? ''));
      expect(poiTab).toBeDefined();
      expect(poiTab?.textContent).toMatch(/(?:^|[^\d])0\s*\/\s*50/);
    });

    it('E2E-T1-F1-02: İlk POI kartı işaretlendiğinde sekme sayacı 0/50 -> 1/50 olur ve kart .done sınıfı alır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      const cards = getCards(container);
      expect(cards.length).toBeGreaterThan(0);

      await toggleCardMainCheckbox(cards[0]);
      const updatedCards = getCards(container);
      expect(isCardDone(updatedCards[0])).toBe(true);

      const poiTab = Array.from(
        container.querySelectorAll<HTMLButtonElement>('.main-content .tab-strip > button.tab-pill')
      ).find((b) => /günlük çizimleri/i.test(b.textContent ?? ''));
      expect(poiTab?.textContent).toMatch(/(?:^|[^\d])1\s*\/\s*50/);
    });

    it('E2E-T1-F1-03: Global aramada Defaced Grave / Warped Tree sonucu kategori olarak "Günlük Çizimleri" gösterir', async () => {
      const { container } = await renderApp();
      await disableSpoilerShield(container);
      await setGlobalSearch(container, 'Warped Tree');

      const rows = getGlobalSearchRows(container);
      expect(rows.length).toBeGreaterThan(0);
      const match = rows.find((r) => /warped tree/i.test(r.textContent ?? ''));
      expect(match).toBeDefined();
      expect(match?.textContent).toMatch(/günlük çizimleri/i);
    });

    it('E2E-T1-F1-04: Bölge & Harita Rehberi kategori dropdownında "Günlük Çizimleri" bulunur ve yalnızca POI listeler', async () => {
      const { container } = await renderApp();
      await disableSpoilerShield(container);
      await openRegionTab(container, /New Hanover/i);

      const select = container.querySelector<HTMLSelectElement>('.main-content select.select-input');
      expect(select).not.toBeNull();
      await selectOptionByPattern(select!, /günlük çizimleri/i);

      const cards = getCards(container);
      expect(cards.length).toBeGreaterThan(0);
      for (const card of cards) {
        expect(card.textContent).toMatch(/günlük çizimleri/i);
      }
    });

    it('E2E-T1-F1-05: Resmi %100 modalında Koleksiyonlar grubunda 1 hedefiyle "Günlük Çizimi" satırı görünür', async () => {
      const { container } = await renderApp();
      const dialog = await openProfileModal(container, /True %100 & Resmi %100/i);

      const text = dialog.textContent ?? '';
      expect(text).toMatch(/Günlük Çizim(?:i|leri)/i);
      expect(text).toMatch(/Koleksiyonlar.*Günlük Çizim(?:i|leri).*\/\s*1/i);
    });
  });

  // =========================================================================
  // F2: POI Konum Düzeltmeleri (5 Senaryo)
  // =========================================================================
  describe('F2: POI Konum Düzeltmeleri (#34, #27, #19, #24, #23, #47 & 50 POI)', () => {
    it('E2E-T1-F2-01: #34 Defaced Grave Ambarino rozeti, Barrow Lagoon ve NO ICE IN HELL / Grizzlies West içerir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);
      await setViewSearch(container, 'Defaced Grave');

      const card = findCard(container, /Defaced Grave/i);
      expect(card.textContent).toMatch(/Ambarino/i);
      expect(card.textContent).toMatch(/Barrow Lagoon/i);
      expect(card.textContent).toMatch(/NO ICE IN HELL|Grizzlies West/i);
    });

    it('E2E-T1-F2-02: #27 Phonograph Lemoyne rozeti, Bluewater Marsh ve Houseboat / Tekne Ev içerir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);
      await setViewSearch(container, 'Phonograph');

      const card = findCard(container, /Phonograph/i);
      expect(card.textContent).toMatch(/Lemoyne/i);
      expect(card.textContent).toMatch(/Bluewater Marsh/i);
      expect(card.textContent).toMatch(/Houseboat|Tekne Ev|Yüzen Tekne/i);
    });

    it('E2E-T1-F2-03: #19 Abandoned Church (Scarlett Meadows/Bolger Glade) ve #24 Withered Arm (Bayou Nwa/Crawdad Willies) doğrudur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      await setViewSearch(container, 'Abandoned Church');
      const churchCard = findCard(container, /Abandoned Church/i);
      expect(churchCard.textContent).toMatch(/Scarlett Meadows|Bolger Glade/i);

      await setViewSearch(container, 'Withered Arm');
      const armCard = findCard(container, /Withered Arm/i);
      expect(armCard.textContent).toMatch(/Bayou Nwa|Crawdad Willies/i);
    });

    it('E2E-T1-F2-04: #23 Grays\' Secret (Caliga Hall batı/veranda) ve #47 Flying Machine (New Austin / Cholla Springs) doğrudur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      await setViewSearch(container, "Grays' Secret");
      const graysCard = findCard(container, /Grays' Secret/i);
      expect(graysCard.textContent).toMatch(/Caliga Hall/i);
      expect(graysCard.textContent).toMatch(/batı|arka veranda|horse flesh/i);

      await setViewSearch(container, 'Flying Machine');
      const flyingCard = findCard(container, /Flying Machine/i);
      expect(flyingCard.textContent).toMatch(/New Austin/i);
      expect(flyingCard.textContent).toMatch(/Cholla Springs/i);
    });

    it('E2E-T1-F2-05: Günlük Çizimleri sekmesi boş filtreyle tam 50 POI kartını bölge rozeti ve Harita linkiyle render eder', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      const cards = getCards(container);
      expect(cards.length).toBe(50);
      for (const card of cards) {
        expect(card.querySelector('.badge-blue')).not.toBeNull();
        const mapLink = card.querySelector<HTMLAnchorElement>('a[href*="rdr2map.com"]');
        expect(mapLink).not.toBeNull();
      }
    });
  });

  // =========================================================================
  // F3: Mevcut Sekmelerde Loot Alt Bilgileri (5 Senaryo)
  // =========================================================================
  describe('F3: Mevcut Sekmelerde Sabit Loot Alt Bilgileri', () => {
    it('E2E-T1-F3-01: #34 Defaced Grave (Felix Hawley/Sigara Kartı) ve #27 Phonograph (Miss Maud Delancy/Sigara Kartı) loot notu taşır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      await setViewSearch(container, 'Defaced Grave');
      const defacedCard = findCard(container, /Defaced Grave/i);
      expect(defacedCard.textContent).toMatch(/felix hawley|sigara kartı|buz pateni/i);

      await setViewSearch(container, 'Phonograph');
      const phonoCard = findCard(container, /Phonograph/i);
      expect(phonoCard.textContent).toMatch(/miss maud delancy|sigara kartı/i);
    });

    it('E2E-T1-F3-02: #11 Old Tomb, #30 Strange Statues ve #19 Abandoned Church sabit loot notlarını gösterir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /günlük çizimleri/i);

      await setViewSearch(container, 'Old Tomb');
      expect(findCard(container, /Old Tomb/i).textContent).toMatch(/viking/i);

      await setViewSearch(container, 'Strange Statues');
      expect(findCard(container, /Strange Statues/i).textContent).toMatch(/3\s*altın|3\s*gold/i);

      await setViewSearch(container, 'Abandoned Church');
      expect(findCard(container, /Abandoned Church/i).textContent).toMatch(
        /sigara kartı|süngü|bayonet|bıçak/i
      );
    });

    it('E2E-T1-F3-03: Compendium > Silahlar içinde Volatile Fire Bottle konumu Brush Fire bilgisini gösterir', async () => {
      const { container } = await renderApp();
      await openCompendiumTab(container, /Silahlar/i);
      await setViewSearch(container, 'Volatile Fire Bottle');

      const card = findCard(container, /Volatile Fire Bottle/i);
      expect(card.textContent).toMatch(/brush fire|yanmış vagon/i);
    });

    it('E2E-T1-F3-04: Soygunlar sekmesinde Valentine Doktoru, Rhodes Silahçısı ve Saint Denis Silahçısı sabit ganimetlerini gösterir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Soygunlar/i);

      expect(findCard(container, /Valentine Doktor/i).textContent).toMatch(/schofield/i);
      expect(findCard(container, /Rhodes Silahçı/i).textContent).toMatch(/lancaster/i);
      expect(findCard(container, /Saint Denis Silahçı/i).textContent).toMatch(/altın|gold|poker/i);
    });

    it('E2E-T1-F3-05: Şapkalar & Maskeler ve Kulübeler sekmelerinde ilgili kartlar sabit loot/silah notlarını gösterir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Şapkalar & Maskeler/i);

      expect(findCard(container, /Pagan Skull Mask/i).textContent).toMatch(/Pagan/i);
      expect(findCard(container, /Viking/i).textContent).toMatch(/Old Tomb|Viking/i);
      expect(findCard(container, /Cat Skull Mask/i).textContent).toMatch(/Lakay/i);

      await openTab(container, /Kulübeler/i);
      expect(findCard(container, /Watson/i).textContent).toMatch(/Semi-Auto|Shotgun|Pompalı/i);
      expect(findCard(container, /Chez Porter/i).textContent).toMatch(/Pump-Action|Shotgun|Pompalı/i);
    });
  });

  // =========================================================================
  // F4: "Dünya Ganimetleri / Kilitli Kutular & Tarifler" Sekmesi (5 Senaryo)
  // =========================================================================
  describe('F4: "Dünya Ganimetleri / Kilitli Kutular & Tarifler" Sekmesi & Sabit Ganimetler', () => {
    it('E2E-T1-F4-01: Yan Görevler & Dünya altında "Dünya Ganimetleri / Kilitli Kutular & Tarifler" tek sekme olarak açılır', async () => {
      const { container } = await renderApp();
      await openSection(container, /Yan Görevler & Dünya/i);

      const matchingTabs = Array.from(
        container.querySelectorAll<HTMLButtonElement>('.main-content .tab-strip > button.tab-pill')
      ).filter((b) => /dünya ganimetleri/i.test(b.textContent ?? ''));

      expect(matchingTabs.length).toBe(1);
      expect(matchingTabs[0].textContent).toMatch(
        /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i
      );

      await openTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      expect(getCards(container).length).toBeGreaterThan(0);
    });

    it('E2E-T1-F4-02: Limpany, Cotorra Springs, Braithwaite Manor ve Ridgewood Farm sabit altın kayıtları tutar ve konumla listelenir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      await setViewSearch(container, 'Limpany');
      const limpany = findCardsByText(container, /Limpany/i).find((c) =>
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
      );
      expect(limpany).toBeDefined();
      expect(limpany!.textContent).toMatch(/500|altın|gold/i);

      await setViewSearch(container, 'Cotorra');
      const cotorra = findCardsByText(container, /Cotorra/i).find((c) =>
        /2\s*altın|2\s*gold|1\.?000|külçe|bar/i.test(c.textContent ?? '')
      );
      expect(cotorra).toBeDefined();
      expect(cotorra!.textContent).toMatch(/2\s*altın|2\s*gold|1\.?000/i);

      await setViewSearch(container, 'Braithwaite');
      const braithwaite = findCardsByText(container, /Braithwaite/i).find((c) =>
        /500|altın|gold|malikane|manor/i.test(c.textContent ?? '')
      );
      expect(braithwaite).toBeDefined();
      expect(braithwaite!.textContent).toMatch(/500|altın|gold/i);

      await setViewSearch(container, 'Ridgewood');
      const ridgewood = findCardsByText(container, /Ridgewood/i).find((c) =>
        /ingot|külçe|300/i.test(c.textContent ?? '')
      );
      expect(ridgewood).toBeDefined();
      expect(ridgewood!.textContent).toMatch(/ingot|külçe|300/i);
    });

    it('E2E-T1-F4-03: Kalıcı XP iksirleri (Valerian Root, Aged Pirate Rum, Ginseng Elixir) açık dünya sabit konumlarıyla listelenir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      await setViewSearch(container, 'Valerian Root');
      expect(findCard(container, /Valerian Root/i).textContent).toMatch(/dead eye|xp|iksir/i);

      await setViewSearch(container, 'Aged Pirate Rum');
      expect(findCard(container, /Aged Pirate Rum/i).textContent).toMatch(/stamina|dayanıklılık|xp|iksir/i);

      await setViewSearch(container, 'Ginseng Elixir');
      expect(findCard(container, /Ginseng Elixir/i).textContent).toMatch(/sağlık|health|xp|iksir/i);
    });

    it('E2E-T1-F4-04: Benzersiz özel eşyalar (Fertility Statue, Shrunken Head, Reutlinger, Jimmy Brooks, Native American Ring) görünür', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      for (const term of [
        'Fertility',
        'Shrunken Head',
        'Reutlinger',
        'Jimmy Brooks',
        'Native American Ring',
      ]) {
        await setViewSearch(container, term);
        const matches = findCardsByText(container, new RegExp(term, 'i'));
        expect(matches.length).toBeGreaterThan(0);
      }
    });

    it('E2E-T1-F4-05: İlk Dünya Ganimeti kartı işaretlendiğinde .done olur, sekme sayacı 0/N -> 1/N artar ve localStorage\'a yazılır', async () => {
      const { container } = await renderApp();
      const tabBtn = await openWorldTab(
        container,
        /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i
      );
      const beforeMatch = /(?:^|[^\d])0\s*\/\s*(\d+)/.exec(tabBtn.textContent ?? '');
      expect(beforeMatch).not.toBeNull();
      const total = beforeMatch![1];

      const firstCard = getCards(container)[0];
      await toggleCardMainCheckbox(firstCard);

      expect(isCardDone(getCards(container)[0])).toBe(true);
      const updatedTab = Array.from(
        container.querySelectorAll<HTMLButtonElement>('.main-content .tab-strip > button.tab-pill')
      ).find((b) => /dünya ganimetleri/i.test(b.textContent ?? ''));
      expect(updatedTab?.textContent).toMatch(new RegExp(`(?:^|[^\\d])1\\s*\\/\\s*${total}`));

      const profile = readActiveProfile();
      expect(Object.values(profile.checked).filter(Boolean).length).toBeGreaterThanOrEqual(1);
    });
  });

  // =========================================================================
  // F5: Ücretsiz Tarifler (Pamphlets), Hariç Tutmalar (5 Senaryo)
  // =========================================================================
  describe('F5: Ücretsiz Tarifler (Pamphlets), Jenerik Erzak Hariç Tutma & M1 Çakışmazlığı', () => {
    it('E2E-T1-F5-01: Açık dünyada ücretsiz bulunan üretim broşürleri Dünya Ganimetleri sekmesinde listelenir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      for (const name of [
        'Volatile Fire Bottle',
        'Dynamite Arrow',
        'Poison Arrow',
        'Homing Tomahawk',
        'Explosive Slug',
        'Special Horse Stimulant',
      ]) {
        await setViewSearch(container, name);
        expect(findCardsByText(container, new RegExp(name, 'i')).length).toBeGreaterThan(0);
      }
    });

    it('E2E-T1-F5-02: Volatile Fire Bottle broşür kartı Brush Fire konumu ve çantadan okuma uyarısı içerir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(container, 'Volatile Fire Bottle');

      const card = findCard(container, /Volatile Fire Bottle/i);
      expect(card.textContent).toMatch(/brush fire|yanmış vagon/i);
      expect(card.textContent).toMatch(/oku|read/i);
    });

    it('E2E-T1-F5-03: Homing Tomahawk (Flattened Cabin/Moonstone Pond) ve Explosive Slug (Gaptooth Ridge/New Austin) konumları doğrudur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      await setViewSearch(container, 'Homing Tomahawk');
      expect(findCard(container, /Homing Tomahawk/i).textContent).toMatch(
        /flattened cabin|moonstone pond/i
      );

      await setViewSearch(container, 'Explosive Slug');
      expect(findCard(container, /Explosive Slug/i).textContent).toMatch(
        /gaptooth ridge|new austin/i
      );
    });

    it('E2E-T1-F5-04: Dünya Ganimetleri kartları kategori rozeti ve rdr2map Harita bağlantısı taşır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);

      const cards = getCards(container);
      expect(cards.length).toBeGreaterThan(10);
      for (const card of cards.slice(0, 15)) {
        expect(card.querySelectorAll('.badge').length).toBeGreaterThan(0);
        expect(card.querySelector('a[href*="rdr2map.com"]')).not.toBeNull();
      }
    });

    it('E2E-T1-F5-05: "Sadece Eksikler" filtresi açıkken işaretlenen broşür listeden gizlenir, kapatılınca .done görünür', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(container, 'Homing Tomahawk');
      await setViewFilterCheckbox(container, /Sadece Eksikler/i, true);

      const card = findCard(container, /Homing Tomahawk/i);
      await toggleCardMainCheckbox(card);
      expect(findCardsByText(container, /Homing Tomahawk/i).length).toBe(0);

      await setViewFilterCheckbox(container, /Sadece Eksikler/i, false);
      const restored = findCard(container, /Homing Tomahawk/i);
      expect(isCardDone(restored)).toBe(true);
    });
  });

  // =========================================================================
  // F6: "Belgeler Arşivi" Sekmesi & 7 Kategori Kapsamı (5 Senaryo)
  // =========================================================================
  describe('F6: "Belgeler Arşivi" Sekmesi & 7 Belge Kategorisi', () => {
    it('E2E-T1-F6-01: Yan Görevler & Dünya altında "Belgeler Arşivi (0/N)" sekmesi görünür ve kartlar render edilir', async () => {
      const { container } = await renderApp();
      const tabBtn = await openWorldTab(container, /^Belgeler Arşivi/i);

      expect(tabBtn.textContent).toMatch(/Belgeler Arşivi\s*\(0\s*\/\s*\d+\)/i);
      expect(getCards(container).length).toBeGreaterThan(10);
    });

    it('E2E-T1-F6-02: Mektup, Not, Kitap, Fotoğraf, El İlanı/Kartvizit, Gazete ve Harita kategorilerinin tümü .badge rozetlerinde temsil edilir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);

      const categoryPatterns = [
        /Mektup|Letter/i,
        /\bNot\b|\bNote\b/i,
        /Kitap|Book/i,
        /Fotoğraf|Photograph/i,
        /El İlanı|Kartvizit|Handbill|Poster|Business Card/i,
        /Gazete|Newspaper/i,
        /Harita|Map/i,
      ];

      const cards = getCards(container);
      expect(cards.length).toBeGreaterThan(10);
      const allBadges = cards.flatMap((c) => getCardBadges(c));
      expect(allBadges.length).toBeGreaterThan(0);
      for (const pat of categoryPatterns) {
        expect(allBadges.some((b) => pat.test(b))).toBe(true);
      }
    });

    it('E2E-T1-F6-03: Gazete kayıtları (Blackwater Ledger, New Hanover Gazette, Saint Denis Times) Belgeler Arşivi içinde listelenir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);

      for (const newspaper of ['Blackwater Ledger', 'New Hanover Gazette', 'Saint Denis Times']) {
        await setViewSearch(container, newspaper);
        const matches = findCardsByText(container, new RegExp(newspaper, 'i'));
        expect(matches.length).toBeGreaterThan(0);
        expect(getCardBadges(matches[0]).some((b) => /Gazete|Newspaper/i.test(b))).toBe(true);
      }
    });

    it('E2E-T1-F6-04: Çantaya giren haritalar (Panoramic Map, Jack Hall) Belgeler Arşivi içinde yer alır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);

      await setViewSearch(container, 'Panoramic Map');
      const panoramicMatches = findCardsByText(container, /Panoramic Map/i);
      expect(panoramicMatches.length).toBeGreaterThan(0);
      expect(getCardBadges(panoramicMatches[0]).some((b) => /Harita|Map/i.test(b))).toBe(true);

      await setViewSearch(container, 'Jack Hall');
      const jackMatches = findCardsByText(container, /Jack Hall/i);
      expect(jackMatches.length).toBeGreaterThan(0);
      expect(getCardBadges(jackMatches[0]).some((b) => /Harita|Map/i.test(b))).toBe(true);
    });

    it('E2E-T1-F6-05: Belgeler Arşivi kartı işaretlendiğinde sayaç 1/N olur ve "Sadece Eksikler" filtresi kartı gizler', async () => {
      const { container } = await renderApp();
      const tabBtn = await openWorldTab(container, /^Belgeler Arşivi/i);
      const totalMatch = /(?:^|[^\d])0\s*\/\s*(\d+)/.exec(tabBtn.textContent ?? '');
      expect(totalMatch).not.toBeNull();
      const total = totalMatch![1];

      const firstCard = getCards(container)[0];
      await toggleCardMainCheckbox(firstCard);

      const updatedTab = Array.from(
        container.querySelectorAll<HTMLButtonElement>('.main-content .tab-strip > button.tab-pill')
      ).find((b) => /^Belgeler Arşivi/i.test(b.textContent ?? ''));
      expect(updatedTab?.textContent).toMatch(new RegExp(`(?:^|[^\\d])1\\s*\\/\\s*${total}`));

      await setViewFilterCheckbox(container, /Sadece Eksikler/i, true);
      expect(getCards(container).every((c) => !isCardDone(c))).toBe(true);
    });
  });

  // =========================================================================
  // F7: Hazine Avları Düzeltmeleri (#08, #09, #05 & 9 Hazine) (5 Senaryo)
  // =========================================================================
  describe('F7: Hazine Avları Düzeltmeleri (#08, #09, #05 & 9 Hazine)', () => {
    it('E2E-T1-F7-01: #08 Sketched Map (Reed Cottage) ödülü 1 Gold Ingot / $300 gösterir, $500 yazmaz', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Sketched Map');

      const card = findCard(container, /Sketched Map/i);
      expect(card.textContent).toMatch(/300/);
      expect(card.textContent).toMatch(/gold ingot|altın külçe|ingot/i);
      expect(card.textContent).not.toMatch(/\$500|\b500\b/);
    });

    it('E2E-T1-F7-02: #08 Sketched Map kartı Elysian Pool / X işaretli ağaç ve envanter bug uyarısı içerir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Sketched Map');

      const card = findCard(container, /Sketched Map/i);
      expect(card.textContent).toMatch(/Elysian Pool/i);
      expect(card.textContent).toMatch(
        /envanter|taşıma|çanta|dolu|alınamaz|bozdur|bug|sat|hata/i
      );
    });

    it('E2E-T1-F7-03: #09 Le Tresor des Morts ödülü 6 Altın / $3.000 ve Special/Ultimate/Pre-Order notunu gösterir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Le Tresor des Morts');

      const card = findCard(container, /Le Tresor des Morts/i);
      expect(card.textContent).toMatch(/6\s*altın|6\s*gold/i);
      expect(card.textContent).toMatch(/3\.?000/);
      expect(card.textContent).toMatch(/Special|Ultimate|Pre-Order/i);
    });

    it('E2E-T1-F7-04: #05 The Elemental Trail adımları Sea of Coronado -> Greenhollow -> Benedict Point -> Coot\'s Chapel (Cholla Springs) & Crow Beak gösterir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Elemental Trail');

      const card = findCard(container, /Elemental Trail/i);
      const steps = await getTreasureStepRows(card);
      expect(steps.length).toBeGreaterThanOrEqual(3);

      const fullText = card.textContent ?? '';
      expect(fullText).toMatch(/Sea of Coronado/i);
      expect(fullText).toMatch(/Benedict Point/i);
      expect(fullText).toMatch(/Coot'?s Chapel/i);
      expect(fullText).toMatch(/Cholla Springs/i);
      expect(fullText).toMatch(/Crow Beak/i);
    });

    it('E2E-T1-F7-05: Mevcut 9 ana hazinenin tamamı kendi konum ve ödül bilgileriyle render edilir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);

      const expectedTreasures = [
        'Jack Hall',
        'High Stakes',
        'Poisonous Trail',
        'Landmarks of Riches',
        'Elemental Trail',
        'Torn Treasure Map',
        "Chick's Treasure Map",
        'Sketched Map',
        'Le Tresor des Morts',
      ];
      for (const title of expectedTreasures) {
        await setViewSearch(container, title);
        const matches = findCardsByText(container, new RegExp(title, 'i'));
        expect(matches.length).toBeGreaterThan(0);
      }
    });
  });

  // =========================================================================
  // F8: Gizli Haritalar & İpucu Parçaları (5 Senaryo)
  // =========================================================================
  describe('F8: Gizli Haritalar & İpucu Parçaları', () => {
    it('E2E-T1-F8-01: Panoramic Map Hazine/Haritalar sekmesinde Ambarino/donmuş çift konumuyla listelenir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Panoramic Map');

      const card = findCard(container, /Panoramic Map/i);
      expect(card.textContent).toMatch(/Ambarino|Colter|Mount Hagen|donmuş/i);
    });

    it('E2E-T1-F8-02: Panoramic Map Belgeler Arşivi sekmesinde Harita kategorisi altında bulunur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Panoramic Map');

      const card = findCard(container, /Panoramic Map/i);
      const badges = getCardBadges(card);
      expect(badges.some((b) => /Harita|Map/i.test(b))).toBe(true);
    });

    it('E2E-T1-F8-03: Yabancı Görevleri > American Dreams genişletildiğinde 3 ipucu parçası ve Lucky\'s Cabin finali görünür', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Yabancı Görevleri/i);
      const card = findCard(container, /American Dreams/i);

      const rows = await getStrangerPartRows(card);
      expect(rows.length).toBe(4);
      expect(rows[0].text).toMatch(/İpucu 1\/3|Clue 1\/3/i);
      expect(rows[1].text).toMatch(/İpucu 2\/3|Clue 2\/3/i);
      expect(rows[2].text).toMatch(/İpucu 3\/3|Clue 3\/3/i);
      expect(rows[3].text).toMatch(/Lucky'?s Cabin/i);
    });

    it('E2E-T1-F8-04: Belgeler Arşivi içinde 3 Seri Katil ipucu parçası ve birleştirilmiş harita (Pieced-Together Map) bulunur', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, '');

      const matches = findCardsByText(
        container,
        /Serial Killer|Seri Katil|Pieced|Birleştirilmiş/i
      );
      expect(matches.length).toBeGreaterThanOrEqual(4);
      expect(matches.some((c) => /Pieced|Birleştirilmiş/i.test(c.textContent ?? ''))).toBe(true);
    });

    it('E2E-T1-F8-05: Çok adımlı hazinelerde (Jack Hall, Poisonous Trail, Elemental Trail, Torn Treasure Map) bireysel adımlar checkbox ile işaretlenebilir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);

      for (const name of ['Jack Hall', 'Poisonous Trail', 'Elemental Trail', 'Torn Treasure Map']) {
        await setViewSearch(container, name);
        const card = findCard(container, new RegExp(name, 'i'));
        const steps = await getTreasureStepRows(card);
        expect(steps.length).toBeGreaterThanOrEqual(2);
      }

      await setViewSearch(container, 'Jack Hall');
      const jackCard = findCard(container, /Jack Hall/i);
      await toggleTreasureStep(jackCard, 0);
      const updatedSteps = await getTreasureStepRows(findCard(container, /Jack Hall/i));
      expect(updatedSteps[0].checked).toBe(true);
    });
  });

  // =========================================================================
  // F9: Tek Yönlü Senkronizasyon & Çift Yönlü Koruma (5 Senaryo)
  // =========================================================================
  describe('F9: Tek Yönlü Hazine/Adım -> Belgeler Arşivi Senkronizasyonu', () => {
    it('E2E-T1-F9-01: Jack Hall ana checkbox işaretlendiğinde Belgeler Arşivi\'ndeki tüm Jack Hall haritaları otomatik işaretlenir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Jack Hall');

      const jackCard = findCard(container, /Jack Hall/i);
      await toggleCardMainCheckbox(jackCard);

      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Jack Hall');
      const docMaps = findCardsByText(container, /Jack Hall/i);
      expect(docMaps.length).toBeGreaterThanOrEqual(3);
      for (const docCard of docMaps) {
        expect(isCardDone(docCard)).toBe(true);
      }
    });

    it('E2E-T1-F9-02: Jack Hall kartında yalnızca 1. Adım işaretlendiğinde Belgeler Arşivi\'nde sadece 1. Harita işaretlenir, 2. ve 3. işaretlenmez', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Jack Hall');

      const jackCard = findCard(container, /Jack Hall/i);
      await toggleTreasureStep(jackCard, 0);

      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Jack Hall');
      const docMaps = findCardsByText(container, /Jack Hall/i);
      expect(docMaps.length).toBeGreaterThanOrEqual(3);

      const doneCount = docMaps.filter((c) => isCardDone(c)).length;
      expect(doneCount).toBe(1);
    });

    it('E2E-T1-F9-03: Panoramic Map Hazine sekmesinde işaretlendiğinde Belgeler Arşivi\'ndeki Panoramic Map otomatik işaretlenir', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Panoramic Map');

      const card = findCard(container, /Panoramic Map/i);
      await toggleCardMainCheckbox(card);

      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Panoramic Map');
      const docCard = findCard(container, /Panoramic Map/i);
      expect(isCardDone(docCard)).toBe(true);
    });

    it('E2E-T1-F9-04: American Dreams İpucu 1/3 işaretlendiğinde Belgeler Arşivi\'nde Serial Killer Clue 1 otomatik işaretlenir, Clue 2-3 kalır', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /Yabancı Görevleri/i);
      const card = findCard(container, /American Dreams/i);
      await toggleStrangerPart(card, /İpucu 1\/3|Clue 1\/3/i);

      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Serial Killer');
      const clue1 = findCard(container, /Clue 1|İpucu 1|Parça 1/i);
      const clue2 = findCard(container, /Clue 2|İpucu 2|Parça 2/i);
      const clue3 = findCard(container, /Clue 3|İpucu 3|Parça 3/i);

      expect(isCardDone(clue1)).toBe(true);
      expect(isCardDone(clue2)).toBe(false);
      expect(isCardDone(clue3)).toBe(false);
    });

    it('E2E-T1-F9-05: Tek yönlü kural — Belgeler Arşivi\'nde Jack Hall haritası elle işaretlendiğinde Hazine sekmesindeki Jack Hall işaretlenmez', async () => {
      const { container } = await renderApp();
      await openWorldTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Jack Hall');

      const docMap = findCard(container, /Jack Hall/i);
      await toggleCardMainCheckbox(docMap);
      expect(isCardDone(findCard(container, /Jack Hall/i))).toBe(true);

      await openTab(container, /Hazine/i);
      await setViewSearch(container, 'Jack Hall');
      const jackCard = findCard(container, /Jack Hall/i);
      expect(isCardDone(jackCard)).toBe(false);
    });
  });

  // =========================================================================
  // F10: Global Arama, Bölge Rehberi, True %100 & JSON Kalıcılığı (5 Senaryo)
  // =========================================================================
  describe('F10: Global Arama, Bölge Rehberi, True %100 & JSON Kalıcılığı', () => {
    it('E2E-T1-F10-01: Global aramada Dünya Ganimetleri ve Belgeler Arşivi öğeleri görünür ve tıklanınca Yan Görevler & Dünya bölümüne gider', async () => {
      const { container } = await renderApp();
      await disableSpoilerShield(container);

      await setGlobalSearch(container, 'Limpany');
      const lootRows = getGlobalSearchRows(container);
      expect(lootRows.some((r) => /Dünya Ganimet(?:i|leri)/i.test(r.textContent ?? ''))).toBe(true);

      await setGlobalSearch(container, 'Blackwater Ledger');
      const docRows = getGlobalSearchRows(container);
      const ledgerRow = docRows.find((r) =>
        /Belgeler Arşivi|Arşiv Belge/i.test(r.textContent ?? '')
      );
      expect(ledgerRow).toBeDefined();

      await clickElement(ledgerRow!);
      const activeNav = container.querySelector('aside.sidebar button.nav-item.active');
      expect(activeNav?.textContent).toMatch(/Yan Görevler & Dünya/i);
      await clearGlobalSearch(container);
    });

    it('E2E-T1-F10-02: Spoiler Kalkanı kapalıyken Bölge & Harita Rehberi > Ambarino içinde #34, Panoramic Map ve Ambarino ganimetleri görünür', async () => {
      const { container } = await renderApp();
      await disableSpoilerShield(container);
      await openRegionTab(container, /Ambarino/i);

      await setViewSearch(container, 'Defaced Grave');
      expect(findCardsByText(container, /Defaced Grave/i).length).toBeGreaterThan(0);

      await setViewSearch(container, 'Panoramic Map');
      expect(findCardsByText(container, /Panoramic Map/i).length).toBeGreaterThan(0);

      await setViewSearch(container, 'Cotorra');
      expect(findCardsByText(container, /Cotorra/i).length).toBeGreaterThan(0);
    });

    it('E2E-T1-F10-03: Dünya Ganimetleri ve Belgeler Arşivi\'nden 1\'er öğe işaretlenince True %100 toplam done 2 artar ve yeni kategoriler modalda görünür', async () => {
      const { container } = await renderApp();
      const beforeModal = await openProfileModal(container, /True %100 & Resmi %100/i);
      const beforeMatch = /(\d+)\s*\/\s*\d+\s*öğe/i.exec(beforeModal.textContent ?? '');
      expect(beforeMatch).not.toBeNull();
      const beforeDone = Number(beforeMatch![1]);
      await closeProfileModal(container);

      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await toggleCardMainCheckbox(getCards(container)[0]);

      await openTab(container, /^Belgeler Arşivi/i);
      await toggleCardMainCheckbox(getCards(container)[0]);

      const afterModal = await openProfileModal(container, /True %100 & Resmi %100/i);
      const afterMatch = /(\d+)\s*\/\s*\d+\s*öğe/i.exec(afterModal.textContent ?? '');
      expect(afterMatch).not.toBeNull();
      expect(Number(afterMatch![1])).toBe(beforeDone + 2);
      expect(afterModal.textContent).toMatch(/Dünya Ganimet(?:i|leri)/i);
      expect(afterModal.textContent).toMatch(/Belgeler Arşivi|Arşiv Belge/i);
    });

    it('E2E-T1-F10-04: Hazine adımı ve Dünya Ganimeti işaretlendikten sonra remount edildiğinde senkronize belge dahil tüm işaretler korunur', async () => {
      const session = await renderApp();
      const { container } = session;

      await openWorldTab(container, /Hazine/i);
      await setViewSearch(container, 'Jack Hall');
      await toggleTreasureStep(findCard(container, /Jack Hall/i), 0);

      await openTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(container, 'Limpany');
      const limpanyCard = findCardsByText(container, /Limpany/i).find((c) =>
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
      );
      expect(limpanyCard).toBeDefined();
      await toggleCardMainCheckbox(limpanyCard!);

      await session.remount();

      await openWorldTab(session.container, /Hazine/i);
      await setViewSearch(session.container, 'Jack Hall');
      const stepsAfter = await getTreasureStepRows(findCard(session.container, /Jack Hall/i));
      expect(stepsAfter[0].checked).toBe(true);

      await openTab(session.container, /^Belgeler Arşivi/i);
      await setViewSearch(session.container, 'Jack Hall');
      const docMaps = findCardsByText(session.container, /Jack Hall/i);
      expect(docMaps.some((c) => isCardDone(c))).toBe(true);

      await openTab(session.container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(session.container, 'Limpany');
      const limpanyAfter = findCardsByText(session.container, /Limpany/i).find((c) =>
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
      );
      expect(limpanyAfter).toBeDefined();
      expect(isCardDone(limpanyAfter!)).toBe(true);
    });

    it('E2E-T1-F10-05: ProfileModal JSON Dışa Aktar -> Sıfırla -> İçe Aktar döngüsü [role="status"] ve tüm R1-R4 işaretlerini geri getirir', async () => {
      const { container } = await renderApp();

      await openWorldTab(container, /günlük çizimleri/i);
      await toggleCardMainCheckbox(getCards(container)[0]);

      await openTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(container, 'Limpany');
      const limpanyExport = findCardsByText(container, /Limpany/i).find((c) =>
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
      );
      expect(limpanyExport).toBeDefined();
      await toggleCardMainCheckbox(limpanyExport!);

      await openTab(container, /Hazine/i);
      await setViewSearch(container, 'Panoramic Map');
      await toggleCardMainCheckbox(findCard(container, /Panoramic Map/i));

      const { rawText } = await exportBackupJson(container);
      await resetActiveProfileViaModal(container);
      await closeProfileModal(container);

      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(container, 'Limpany');
      const limpanyReset = findCardsByText(container, /Limpany/i).find((c) =>
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
      );
      expect(limpanyReset).toBeDefined();
      expect(isCardDone(limpanyReset!)).toBe(false);

      const res = await importBackupFile(container, rawText, 'tam-yedek.json');
      expect(res.type).toBe('ok');
      expect(res.text).toMatch(/Yedek başarıyla geri yüklendi/i);
      await closeProfileModal(container);

      await openWorldTab(container, /Dünya Ganimetleri \/ Kilitli Kutular & Tarifler/i);
      await setViewSearch(container, 'Limpany');
      const limpanyImported = findCardsByText(container, /Limpany/i).find((c) =>
        /500|altın|gold|şerif|sheriff/i.test(c.textContent ?? '')
      );
      expect(limpanyImported).toBeDefined();
      expect(isCardDone(limpanyImported!)).toBe(true);

      await openTab(container, /^Belgeler Arşivi/i);
      await setViewSearch(container, 'Panoramic Map');
      expect(isCardDone(findCard(container, /Panoramic Map/i))).toBe(true);
    });
  });
});
