import React, { act } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { vi } from 'vitest';
import { App } from '../../src/App';

export const STORAGE_KEY = 'rdr2_true100_checklist_v1';

export interface StoredProfileShape {
  id: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
  checked: Record<string, boolean>;
  animalProgress?: Record<string, Record<string, boolean>>;
  horseCoats?: Record<string, boolean>;
  goldObjectives?: Record<string, boolean>;
  strangerParts?: Record<string, boolean>;
  treasureSteps?: Record<string, boolean>;
  herbalist9Plants?: Record<string, boolean>;
  materialInventory?: Record<string, number>;
  acknowledgedWarnings?: Record<string, boolean>;
}

export interface StoredAppShape {
  version: number;
  activeProfileId: string;
  theme: string;
  spoilerShield: boolean;
  profiles: StoredProfileShape[];
}

export interface AppSession {
  container: HTMLDivElement;
  unmount: () => Promise<void>;
  remount: () => Promise<void>;
}

const activeCleanups = new Set<() => Promise<void>>();

export async function cleanupAllSessions(): Promise<void> {
  for (const fn of Array.from(activeCleanups)) {
    await fn();
  }
}

export function seedStorageRaw(rawJson: string): void {
  localStorage.setItem(STORAGE_KEY, rawJson);
}

export function seedStorageState(state: unknown): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function readStoredState(): StoredAppShape | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  return JSON.parse(raw) as StoredAppShape;
}

export function readActiveProfile(): StoredProfileShape {
  const state = readStoredState();
  if (!state || !Array.isArray(state.profiles) || state.profiles.length === 0) {
    throw new Error('localStorage içinde aktif kayıt profili bulunamadı.');
  }
  return state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];
}

export async function renderApp(options?: {
  seedState?: unknown;
  seedRaw?: string;
}): Promise<AppSession> {
  if (options?.seedRaw !== undefined) {
    seedStorageRaw(options.seedRaw);
  } else if (options?.seedState !== undefined) {
    seedStorageState(options.seedState);
  }

  let container = document.createElement('div');
  document.body.appendChild(container);
  let root: Root = createRoot(container);
  let isMounted = true;

  await act(async () => {
    root.render(<App />);
  });

  const unmount = async () => {
    if (!isMounted) return;
    isMounted = false;
    await act(async () => {
      root.unmount();
    });
    container.remove();
    activeCleanups.delete(unmount);
  };

  const remount = async () => {
    if (isMounted) {
      await act(async () => {
        root.unmount();
      });
      container.remove();
    }
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    isMounted = true;
    await act(async () => {
      root.render(<App />);
    });
  };

  activeCleanups.add(unmount);

  return {
    get container() {
      return container;
    },
    unmount,
    remount,
  };
}

export async function waitForCondition(
  predicate: () => boolean,
  timeoutMs = 2000
): Promise<void> {
  const start = Date.now();
  while (!predicate()) {
    if (Date.now() - start > timeoutMs) {
      throw new Error(`waitForCondition zaman aşımına uğradı (${timeoutMs}ms).`);
    }
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
    });
  }
}

export async function clickElement(el: HTMLElement): Promise<void> {
  await act(async () => {
    el.click();
  });
}

export async function setInputValue(
  input: HTMLInputElement,
  value: string
): Promise<void> {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    'value'
  )?.set;
  if (!setter) {
    throw new Error('HTMLInputElement value setter bulunamadı.');
  }
  await act(async () => {
    setter.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

export async function selectOptionByPattern(
  select: HTMLSelectElement,
  pattern: RegExp | string
): Promise<HTMLOptionElement> {
  const options = Array.from(select.options);
  const match = options.find((opt) =>
    typeof pattern === 'string'
      ? (opt.textContent ?? '').includes(pattern) || opt.value === pattern
      : pattern.test(opt.textContent ?? '') || pattern.test(opt.value)
  );
  if (!match) {
    const labels = options.map((o) => o.textContent ?? o.value).join(', ');
    throw new Error(
      `Select seçeneği bulunamadı (${String(pattern)}). Mevcut seçenekler: ${labels}`
    );
  }
  const setter = Object.getOwnPropertyDescriptor(
    HTMLSelectElement.prototype,
    'value'
  )?.set;
  if (!setter) {
    throw new Error('HTMLSelectElement value setter bulunamadı.');
  }
  await act(async () => {
    setter.call(select, match.value);
    select.dispatchEvent(new Event('change', { bubbles: true }));
  });
  return match;
}

export function findButton(
  root: ParentNode,
  selector: string,
  pattern: RegExp | string
): HTMLButtonElement | undefined {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>(selector));
  return buttons.find((btn) => {
    const text = btn.textContent ?? '';
    return typeof pattern === 'string' ? text.includes(pattern) : pattern.test(text);
  });
}

export async function openSection(
  container: HTMLElement,
  pattern: RegExp | string
): Promise<void> {
  const btn = findButton(container, 'aside.sidebar button.nav-item', pattern);
  if (!btn) {
    const existing = Array.from(
      container.querySelectorAll('aside.sidebar button.nav-item')
    )
      .map((b) => b.textContent?.trim())
      .join(' | ');
    throw new Error(
      `Kenar çubuğu bölümü bulunamadı (${String(pattern)}). Mevcut: ${existing}`
    );
  }
  await clickElement(btn);
}

export async function openTab(
  container: HTMLElement,
  pattern: RegExp | string
): Promise<HTMLButtonElement> {
  const btn = findButton(container, '.main-content .tab-strip > button.tab-pill', pattern);
  if (!btn) {
    const existing = Array.from(
      container.querySelectorAll('.main-content .tab-strip > button.tab-pill')
    )
      .map((b) => b.textContent?.trim())
      .join(' | ');
    throw new Error(
      `Alt sekme bulunamadı (${String(pattern)}). Mevcut sekmeler: ${existing}`
    );
  }
  await clickElement(btn);
  return btn;
}

export async function openWorldTab(
  container: HTMLElement,
  tabPattern: RegExp | string
): Promise<HTMLButtonElement> {
  await openSection(container, /Yan Görevler & Dünya/i);
  return openTab(container, tabPattern);
}

export async function openCompendiumTab(
  container: HTMLElement,
  tabPattern: RegExp | string
): Promise<HTMLButtonElement> {
  await openSection(container, /Compendium/i);
  return openTab(container, tabPattern);
}

export async function openCraftingTab(
  container: HTMLElement,
  tabPattern: RegExp | string
): Promise<HTMLButtonElement> {
  await openSection(container, /Kamp, Pearson & Tuzakçı/i);
  return openTab(container, tabPattern);
}

export async function openRegionTab(
  container: HTMLElement,
  regionPattern: RegExp | string
): Promise<HTMLButtonElement> {
  await openSection(container, /Bölge & Harita Rehberi/i);
  return openTab(container, regionPattern);
}

export function getSpoilerButton(container: HTMLElement): HTMLButtonElement {
  const btn = container.querySelector<HTMLButtonElement>(
    'button[title*="Gelecek bölümleri gizle"]'
  );
  if (!btn) {
    throw new Error('Spoiler Kalkanı butonu bulunamadı.');
  }
  return btn;
}

export async function disableSpoilerShield(container: HTMLElement): Promise<void> {
  const btn = getSpoilerButton(container);
  if (/Spoiler Kalkanı:\s*Açık/i.test(btn.textContent ?? '')) {
    await clickElement(btn);
  }
}

export async function enableSpoilerShield(container: HTMLElement): Promise<void> {
  const btn = getSpoilerButton(container);
  if (/Tüm Rehber Açık/i.test(btn.textContent ?? '')) {
    await clickElement(btn);
  }
}

export async function toggleTheme(container: HTMLElement): Promise<void> {
  const btn = container.querySelector<HTMLButtonElement>(
    'button[title*="Temayı değiştir"]'
  );
  if (!btn) {
    throw new Error('Tema değiştirme butonu bulunamadı.');
  }
  await clickElement(btn);
}

export function getGlobalSearchInput(container: HTMLElement): HTMLInputElement {
  const input = container.querySelector<HTMLInputElement>(
    '.topbar-search input.search-input'
  );
  if (!input) {
    throw new Error('Topbar global arama kutusu bulunamadı.');
  }
  return input;
}

export async function setGlobalSearch(
  container: HTMLElement,
  query: string
): Promise<void> {
  const input = getGlobalSearchInput(container);
  await setInputValue(input, query);
}

export async function clearGlobalSearch(container: HTMLElement): Promise<void> {
  const clearBtn = container.querySelector<HTMLButtonElement>(
    '.topbar-search button[aria-label="Temizle"]'
  );
  if (clearBtn) {
    await clickElement(clearBtn);
  } else {
    await setGlobalSearch(container, '');
  }
}

export function getGlobalSearchRows(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>('.topbar-search .search-dropdown .search-result-row')
  );
}

export function getViewSearchInput(container: HTMLElement): HTMLInputElement {
  const input = container.querySelector<HTMLInputElement>(
    '.main-content .filter-bar input.search-input'
  );
  if (!input) {
    throw new Error('Görünüm filtreleme arama kutusu bulunamadı.');
  }
  return input;
}

export async function setViewSearch(
  container: HTMLElement,
  query: string
): Promise<void> {
  const input = getViewSearchInput(container);
  await setInputValue(input, query);
}

export async function setViewFilterCheckbox(
  container: HTMLElement,
  labelPattern: RegExp | string,
  desiredChecked: boolean
): Promise<void> {
  const labels = Array.from(
    container.querySelectorAll<HTMLLabelElement>('.main-content .filter-bar label')
  );
  const target = labels.find((lbl) => {
    const txt = lbl.textContent ?? '';
    return typeof labelPattern === 'string'
      ? txt.includes(labelPattern)
      : labelPattern.test(txt);
  });
  if (!target) {
    throw new Error(`Filtre checkbox etiketi bulunamadı: ${String(labelPattern)}`);
  }
  const checkbox = target.querySelector<HTMLInputElement>('input[type="checkbox"]');
  if (!checkbox) {
    throw new Error(`Etiket içinde checkbox bulunamadı: ${String(labelPattern)}`);
  }
  if (checkbox.checked !== desiredChecked) {
    await clickElement(checkbox);
  }
}

export async function expandRegionShowAll(container: HTMLElement): Promise<void> {
  const showAllBtn = findButton(
    container,
    '.main-content button',
    /Tümünü Göster/i
  );
  if (showAllBtn) {
    await clickElement(showAllBtn);
  }
}

export function getCards(container: ParentNode): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      '.main-content .item-card, .main-content .stranger-card'
    )
  );
}

export function findCardsByText(
  container: ParentNode,
  pattern: RegExp | string
): HTMLElement[] {
  return getCards(container).filter((card) => {
    const text = card.textContent ?? '';
    return typeof pattern === 'string'
      ? text.toLowerCase().includes(pattern.toLowerCase())
      : pattern.test(text);
  });
}

export function findCard(
  container: ParentNode,
  pattern: RegExp | string
): HTMLElement {
  const matches = findCardsByText(container, pattern);
  if (matches.length === 0) {
    throw new Error(`Beklenen kart DOM içinde bulunamadı: ${String(pattern)}`);
  }
  return matches[0];
}

export function getCardBadges(card: HTMLElement): string[] {
  return Array.from(card.querySelectorAll<HTMLElement>('.badge')).map(
    (b) => (b.textContent ?? '').trim()
  );
}

export function getCardTitleText(card: HTMLElement): string {
  const titleEl = card.querySelector<HTMLElement>('.item-title');
  if (titleEl) {
    return (titleEl.textContent ?? '').trim();
  }
  const enSub = card.querySelector<HTMLElement>('.en-sub');
  if (enSub?.parentElement) {
    return (enSub.parentElement.textContent ?? '').trim();
  }
  const firstHeading = card.querySelector<HTMLElement>(':scope > div > div:first-child, h3, h4');
  return (firstHeading?.textContent ?? card.textContent ?? '').trim();
}

export function getCardMainCheckbox(card: HTMLElement): HTMLButtonElement {
  const direct = card.querySelector<HTMLButtonElement>(':scope > button.checkbox-btn');
  if (direct) return direct;
  const strangerTop = card.querySelector<HTMLButtonElement>(
    '.stranger-card-top > button.checkbox-btn'
  );
  if (strangerTop) return strangerTop;
  const anyBtn = card.querySelector<HTMLButtonElement>('button.checkbox-btn');
  if (!anyBtn) {
    throw new Error('Kart içinde checkbox butonu bulunamadı.');
  }
  return anyBtn;
}

export function isCardDone(card: HTMLElement): boolean {
  const btn = getCardMainCheckbox(card);
  return card.classList.contains('done') || btn.classList.contains('checked');
}

export async function toggleCardMainCheckbox(card: HTMLElement): Promise<void> {
  const btn = getCardMainCheckbox(card);
  await clickElement(btn);
}

export interface StepRowInfo {
  element: HTMLElement;
  checkbox: HTMLButtonElement;
  text: string;
  checked: boolean;
}

function getMainCheckboxElement(card: HTMLElement): HTMLButtonElement | null {
  return (
    card.querySelector<HTMLButtonElement>(':scope > button.checkbox-btn') ??
    card.querySelector<HTMLButtonElement>('.stranger-card-top > button.checkbox-btn') ??
    card.querySelector<HTMLButtonElement>('button.checkbox-btn')
  );
}

export async function expandTreasureSteps(card: HTMLElement): Promise<void> {
  const mainBtn = getMainCheckboxElement(card);
  const existingSteps = Array.from(
    card.querySelectorAll<HTMLButtonElement>('button.checkbox-btn')
  ).filter((btn) => btn !== mainBtn);
  if (existingSteps.length > 0) {
    return;
  }

  const expandBtn = Array.from(card.querySelectorAll<HTMLButtonElement>('button')).find(
    (btn) => {
      if (btn.classList.contains('checkbox-btn')) return false;
      const aria = btn.getAttribute('aria-expanded');
      const txt = btn.textContent ?? '';
      return aria !== null || /adım|harita|bölüm|detay|ipucu|göster|gizle/i.test(txt);
    }
  );
  if (expandBtn) {
    const aria = expandBtn.getAttribute('aria-expanded');
    if (aria === 'false' || aria === null) {
      await clickElement(expandBtn);
    }
  }
}

export async function getTreasureStepRows(card: HTMLElement): Promise<StepRowInfo[]> {
  await expandTreasureSteps(card);
  const mainBtn = getMainCheckboxElement(card);
  const allCheckboxes = Array.from(
    card.querySelectorAll<HTMLButtonElement>('button.checkbox-btn')
  ).filter((btn) => btn !== mainBtn);

  return allCheckboxes.map((checkbox) => {
    const rowEl =
      checkbox.closest<HTMLElement>(
        '.treasure-step-row, .stranger-part-row, [class*="step"], li, div'
      ) ?? checkbox.parentElement ?? checkbox;
    return {
      element: rowEl,
      checkbox,
      text: rowEl.textContent ?? '',
      checked: checkbox.classList.contains('checked') || rowEl.classList.contains('done'),
    };
  });
}

export async function toggleTreasureStep(
  card: HTMLElement,
  selector: number | RegExp | string
): Promise<StepRowInfo> {
  const rows = await getTreasureStepRows(card);
  if (rows.length === 0) {
    throw new Error(
      `Hazine kartı içinde genişletilebilir alt adım checkbox'ı bulunamadı: ${(card.textContent ?? '').slice(0, 120)}`
    );
  }
  const target =
    typeof selector === 'number'
      ? rows[selector]
      : rows.find((r) =>
          typeof selector === 'string'
            ? r.text.toLowerCase().includes(selector.toLowerCase())
            : selector.test(r.text)
        );
  if (!target) {
    throw new Error(
      `Beklenen hazine adımı bulunamadı (${String(selector)}). Bulunan adımlar: ${rows
        .map((r) => r.text.trim())
        .join(' | ')}`
    );
  }
  await clickElement(target.checkbox);
  return target;
}

export async function expandStrangerParts(card: HTMLElement): Promise<void> {
  const toggleBtn = card.querySelector<HTMLButtonElement>('button.stranger-parts-toggle');
  if (!toggleBtn) {
    throw new Error('Yabancı görevi bölüm açma butonu (.stranger-parts-toggle) bulunamadı.');
  }
  if (toggleBtn.getAttribute('aria-expanded') === 'false') {
    await clickElement(toggleBtn);
  }
}

export async function getStrangerPartRows(card: HTMLElement): Promise<StepRowInfo[]> {
  await expandStrangerParts(card);
  const rows = Array.from(
    card.querySelectorAll<HTMLElement>('.stranger-parts-panel .stranger-part-row')
  );
  return rows.map((rowEl) => {
    const checkbox = rowEl.querySelector<HTMLButtonElement>('button.checkbox-btn');
    if (!checkbox) {
      throw new Error('Yabancı görevi parça satırında checkbox bulunamadı.');
    }
    return {
      element: rowEl,
      checkbox,
      text: rowEl.textContent ?? '',
      checked: checkbox.classList.contains('checked') || rowEl.classList.contains('done'),
    };
  });
}

export async function toggleStrangerPart(
  card: HTMLElement,
  pattern: RegExp | string
): Promise<void> {
  const rows = await getStrangerPartRows(card);
  const matchesTarget = (text: string) =>
    typeof pattern === 'string'
      ? text.toLowerCase().includes(pattern.toLowerCase())
      : pattern.test(text);
  const match =
    rows.find((r) => matchesTarget(r.checkbox.getAttribute('aria-label') ?? '')) ??
    rows.find((r) => matchesTarget(r.text));
  if (!match) {
    throw new Error(`Yabancı görevi parçası bulunamadı: ${String(pattern)}`);
  }
  await clickElement(match.checkbox);
}

export async function openProfileModal(
  container: HTMLElement,
  tabPattern?: RegExp | string
): Promise<HTMLElement> {
  const existingDialog = container.querySelector<HTMLElement>('[role="dialog"]');
  if (!existingDialog) {
    const profileBtn = container.querySelector<HTMLButtonElement>(
      'button[title*="JSON Yedekleme"]'
    );
    if (!profileBtn) {
      throw new Error('Profil / JSON modalı açma butonu bulunamadı.');
    }
    await clickElement(profileBtn);
  }
  const dialog = container.querySelector<HTMLElement>('[role="dialog"]');
  if (!dialog) {
    throw new Error('ProfileModal ([role="dialog"]) açılmadı.');
  }
  if (tabPattern) {
    const tabBtn = findButton(dialog, '.tab-strip > button.tab-pill', tabPattern);
    if (!tabBtn) {
      throw new Error(`ProfileModal sekmesi bulunamadı: ${String(tabPattern)}`);
    }
    await clickElement(tabBtn);
  }
  return dialog;
}

export async function closeProfileModal(container: HTMLElement): Promise<void> {
  const closeBtn = container.querySelector<HTMLButtonElement>(
    '[role="dialog"] button[aria-label="Kapat"]'
  );
  if (closeBtn) {
    await clickElement(closeBtn);
  }
}

export async function createProfileSlot(
  container: HTMLElement,
  slotName: string
): Promise<void> {
  const dialog = await openProfileModal(container, /Kayıt Profilleri/i);
  const input = dialog.querySelector<HTMLInputElement>(
    'input[placeholder*="Yeni kayıt profili adı"]'
  );
  const createBtn = findButton(dialog, 'button', /Yeni Slot/i);
  if (!input || !createBtn) {
    throw new Error('Yeni profil slotu oluşturma kontrolleri bulunamadı.');
  }
  await setInputValue(input, slotName);
  await clickElement(createBtn);
}

export async function selectProfileSlot(
  container: HTMLElement,
  namePattern: RegExp | string
): Promise<void> {
  const dialog = await openProfileModal(container, /Kayıt Profilleri/i);
  const cards = Array.from(dialog.querySelectorAll<HTMLElement>('.card'));
  const targetCard = cards.find((c) => {
    const txt = c.textContent ?? '';
    return typeof namePattern === 'string' ? txt.includes(namePattern) : namePattern.test(txt);
  });
  if (!targetCard) {
    throw new Error(`Profil kartı bulunamadı: ${String(namePattern)}`);
  }
  const selectBtn = findButton(targetCard, 'button', /^Seç$/i);
  if (selectBtn) {
    await clickElement(selectBtn);
  }
}

export async function resetActiveProfileViaModal(container: HTMLElement): Promise<void> {
  const dialog = await openProfileModal(container, /Kayıt Profilleri/i);
  const resetBtn = findButton(dialog, 'button', /Aktif Kaydı Sıfırla/i);
  if (!resetBtn) {
    throw new Error('Aktif Kaydı Sıfırla butonu bulunamadı.');
  }
  const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true);
  try {
    await clickElement(resetBtn);
  } finally {
    confirmSpy.mockRestore();
  }
}

async function readBlobAsText(blob: Blob): Promise<string> {
  if (typeof blob.text === 'function') {
    return blob.text();
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('Blob okunamadı.'));
    reader.readAsText(blob, 'utf-8');
  });
}

export async function exportBackupJson(container: HTMLElement): Promise<{
  rawText: string;
  parsed: StoredAppShape;
}> {
  const dialog = await openProfileModal(container, /Kayıt Profilleri/i);
  const exportBtn = findButton(dialog, 'button', /JSON Dışa Aktar/i);
  if (!exportBtn) {
    throw new Error('JSON Dışa Aktar butonu bulunamadı.');
  }

  let capturedBlob: Blob | null = null;
  const origCreateDesc = Object.getOwnPropertyDescriptor(URL, 'createObjectURL');
  const origRevokeDesc = Object.getOwnPropertyDescriptor(URL, 'revokeObjectURL');

  Object.defineProperty(URL, 'createObjectURL', {
    configurable: true,
    writable: true,
    value: (obj: Blob | MediaSource) => {
      if (obj instanceof Blob) {
        capturedBlob = obj;
      }
      return 'blob:e2e-export-mock';
    },
  });
  Object.defineProperty(URL, 'revokeObjectURL', {
    configurable: true,
    writable: true,
    value: () => undefined,
  });
  const anchorClickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, 'click')
    .mockImplementation(() => undefined);

  try {
    await clickElement(exportBtn);
  } finally {
    anchorClickSpy.mockRestore();
    if (origCreateDesc) {
      Object.defineProperty(URL, 'createObjectURL', origCreateDesc);
    } else {
      delete (URL as unknown as Record<string, unknown>).createObjectURL;
    }
    if (origRevokeDesc) {
      Object.defineProperty(URL, 'revokeObjectURL', origRevokeDesc);
    } else {
      delete (URL as unknown as Record<string, unknown>).revokeObjectURL;
    }
  }

  if (!capturedBlob) {
    throw new Error('JSON Dışa Aktar işlemi Blob üretmedi.');
  }
  const rawText = await readBlobAsText(capturedBlob);
  const parsed = JSON.parse(rawText) as StoredAppShape;
  return { rawText, parsed };
}

export async function importBackupFile(
  container: HTMLElement,
  content: string,
  filename = 'yedek.json',
  options?: { overrideSize?: number; waitForText?: RegExp }
): Promise<{ type: 'ok' | 'err'; text: string }> {
  const dialog = await openProfileModal(container, /Kayıt Profilleri/i);
  const fileInput = dialog.querySelector<HTMLInputElement>(
    'input[type="file"][aria-label="JSON Yedek Dosyası Seç"]'
  );
  if (!fileInput) {
    throw new Error('JSON içe aktarma dosya inputu bulunamadı.');
  }

  const prevBanner = dialog.querySelector<HTMLElement>('[role="status"], [role="alert"]');
  const prevRole = prevBanner?.getAttribute('role') ?? '';
  const prevText = prevBanner?.textContent ?? '';

  const file = new File([content], filename, { type: 'application/json' });
  if (options?.overrideSize !== undefined) {
    Object.defineProperty(file, 'size', { value: options.overrideSize });
  }

  Object.defineProperty(fileInput, 'files', {
    configurable: true,
    value: [file],
  });

  await act(async () => {
    fileInput.dispatchEvent(new Event('change', { bubbles: true }));
  });

  await waitForCondition(() => {
    const cur = dialog.querySelector<HTMLElement>('[role="status"], [role="alert"]');
    if (!cur) return false;
    const curRole = cur.getAttribute('role') ?? '';
    const curText = cur.textContent ?? '';
    if (options?.waitForText) {
      return options.waitForText.test(curText);
    }
    return curRole !== prevRole || curText !== prevText;
  });

  const statusEl = dialog.querySelector<HTMLElement>('[role="status"]');
  if (statusEl) {
    return { type: 'ok', text: statusEl.textContent ?? '' };
  }
  const alertEl = dialog.querySelector<HTMLElement>('[role="alert"]');
  return { type: 'err', text: alertEl?.textContent ?? '' };
}

export function getTopbarMetrics(container: HTMLElement): {
  truePercentText: string;
  truePercent: number;
  officialPercentText: string;
  officialPercent: number;
  sidebarTrueDone: number;
  sidebarTrueTotal: number;
} {
  const gaugeValues = Array.from(
    container.querySelectorAll<HTMLElement>('.topbar-gauges .gauge-pill .gauge-val')
  );
  if (gaugeValues.length < 2) {
    throw new Error('Topbar ilerleme göstergeleri bulunamadı.');
  }
  const truePercentText = (gaugeValues[0].textContent ?? '').trim();
  const officialPercentText = (gaugeValues[1].textContent ?? '').trim();
  const parsePct = (s: string) => Number(s.replace('%', '').replace(',', '.'));

  const sidebarText = container.querySelector('aside.sidebar')?.textContent ?? '';
  const match = /True %100:\s*(\d+)\s*\/\s*(\d+)/i.exec(sidebarText);

  return {
    truePercentText,
    truePercent: parsePct(truePercentText),
    officialPercentText,
    officialPercent: parsePct(officialPercentText),
    sidebarTrueDone: match ? Number(match[1]) : 0,
    sidebarTrueTotal: match ? Number(match[2]) : 0,
  };
}
