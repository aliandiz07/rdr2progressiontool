// @vitest-environment jsdom
import React, { act, useState } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../src/App';
import { ProfileModal } from '../src/components/ProfileModal';
import { AppStorageState } from '../src/types/checklist';
import { computeProgress } from '../src/utils/progress';
import {
  createDefaultState,
  createEmptyProfile,
  exportStateAsJson,
  importStateFromJson,
  MAX_IMPORT_FILE_BYTES,
  STORAGE_KEY,
} from '../src/utils/storage';

// React 19 testing environment flag for act()
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const noop = () => undefined;

interface HarnessProps {
  initialState: AppStorageState;
  onStateChange: (next: AppStorageState) => void;
}

const ProfileImportHarness: React.FC<HarnessProps> = ({ initialState, onStateChange }) => {
  const [appState, setAppState] = useState<AppStorageState>(initialState);
  const activeProfile =
    appState.profiles.find((p) => p.id === appState.activeProfileId) ?? appState.profiles[0];
  const progress = computeProgress(activeProfile);

  const handleImportJson = (text: string): { ok: boolean; error?: string } => {
    try {
      const next = importStateFromJson(text);
      setAppState(next);
      onStateChange(next);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Geçersiz JSON dosyası.',
      };
    }
  };

  return (
    <ProfileModal
      state={appState}
      progress={progress}
      initialTab="profiles"
      onClose={noop}
      onSelectProfile={noop}
      onCreateProfile={noop}
      onDuplicateProfile={noop}
      onRenameProfile={noop}
      onDeleteProfile={noop}
      onResetActiveProfile={noop}
      onExportJson={noop}
      onImportJson={handleImportJson}
    />
  );
};

async function waitForCondition(predicate: () => boolean, timeoutMs = 1500): Promise<void> {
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

async function selectFileOnInput(
  input: HTMLInputElement,
  file: File,
  waitUntil?: () => boolean
): Promise<void> {
  Object.defineProperty(input, 'files', {
    configurable: true,
    value: [file],
  });
  await act(async () => {
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
  if (waitUntil) {
    await waitForCondition(waitUntil);
  }
}

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? (store.get(key) ?? null) : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
}

describe('ProfileModal JSON Dosya İçe Aktarma (<input type="file">) Testleri', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    const memStorage = createMemoryStorage();
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      writable: true,
      value: memStorage,
    });
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      writable: true,
      value: memStorage,
    });
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('Geçerli JSON yedek dosyası seçildiğinde veriyi geri yükler, geçersiz tarihi düzeltir ve başarı bildirimi gösterir', async () => {
    const initialState = createDefaultState();
    initialState.profiles[0].name = 'Eski Kayıt';

    const backupState = createDefaultState();
    backupState.profiles[0].name = 'Geri Yüklenen Kayıt';
    backupState.profiles[0].updatedAt = 'bozuk-tarih';
    backupState.profiles[0].checked['ch1-01'] = true;
    backupState.profiles[0].herbalist9Plants['plant-yarrow'] = true;
    const secondSlot = createEmptyProfile('2. Oynanış — Yüksek Onur');
    backupState.profiles.push(secondSlot);

    const backupJson = exportStateAsJson(backupState);
    let latestState = initialState;

    await act(async () => {
      root.render(
        <ProfileImportHarness
          initialState={initialState}
          onStateChange={(next) => {
            latestState = next;
          }}
        />
      );
    });

    const fileInput = container.querySelector<HTMLInputElement>('input[type="file"]');
    expect(fileInput).not.toBeNull();

    const validFile = new File([backupJson], 'rdr2-yedek.json', { type: 'application/json' });
    await selectFileOnInput(fileInput!, validFile, () =>
      Boolean(container.querySelector('[role="status"]'))
    );

    const statusBanner = container.querySelector('[role="status"]');
    expect(statusBanner).not.toBeNull();
    expect(statusBanner?.textContent).toContain('Yedek başarıyla geri yüklendi!');
    expect(statusBanner?.className).toContain('tip');

    expect(latestState.profiles.length).toBe(2);
    expect(latestState.profiles[0].name).toBe('Geri Yüklenen Kayıt');
    expect(latestState.profiles[0].checked['ch1-01']).toBe(true);
    expect(latestState.profiles[0].herbalist9Plants['plant-yarrow']).toBe(true);
    expect(container.textContent).toContain('2. Oynanış — Yüksek Onur');
    // Invalid date must never render "Invalid Date" in Turkish UI
    expect(container.textContent).not.toContain('Invalid Date');
    // Input value reset enables selecting the same file again
    expect(fileInput!.value).toBe('');
  });

  it('Bozuk, boş, şema dışı veya 5 MB üzeri dosyada mevcut veriyi korur ve Türkçe hata bildirimi gösterir', async () => {
    const initialState = createDefaultState();
    initialState.profiles[0].name = 'Korunacak Kayıt';
    initialState.profiles[0].checked['ch1-01'] = true;
    initialState.profiles[0].materialInventory['perfect-deer-pelt'] = 4;

    const onStateChange = vi.fn();

    await act(async () => {
      root.render(
        <ProfileImportHarness initialState={initialState} onStateChange={onStateChange} />
      );
    });

    const fileInput = container.querySelector<HTMLInputElement>('input[type="file"]');
    expect(fileInput).not.toBeNull();

    // 1) Sözdizimi bozuk JSON -> raw İngilizce V8 SyntaxError yerine Türkçe hata!
    const malformedFile = new File(['{bozuk-json'], 'bozuk.json', { type: 'application/json' });
    await selectFileOnInput(fileInput!, malformedFile, () =>
      Boolean(container.querySelector('[role="alert"]'))
    );

    let alertBanner = container.querySelector('[role="alert"]');
    expect(alertBanner).not.toBeNull();
    expect(alertBanner?.className).toContain('critical');
    expect(alertBanner?.textContent).toContain('Geçersiz JSON dosyası');
    expect(alertBanner?.textContent).not.toMatch(/Unexpected|Expected property/i);
    expect(onStateChange).not.toHaveBeenCalled();
    expect(container.textContent).toContain('Korunacak Kayıt');

    // 2) Boş dosya (0 byte)
    const emptyFile = new File([''], 'bos.json', { type: 'application/json' });
    await selectFileOnInput(fileInput!, emptyFile, () =>
      Boolean(container.querySelector('[role="alert"]')?.textContent?.includes('boş'))
    );
    alertBanner = container.querySelector('[role="alert"]');
    expect(alertBanner?.textContent).toContain('Seçilen JSON dosyası boş.');
    expect(onStateChange).not.toHaveBeenCalled();

    // 3) 5 MB üzeri aşırı büyük dosya
    const oversizedFile = new File(['x'], 'dev-dosya.json', { type: 'application/json' });
    Object.defineProperty(oversizedFile, 'size', { value: MAX_IMPORT_FILE_BYTES + 1 });
    await selectFileOnInput(fileInput!, oversizedFile, () =>
      Boolean(container.querySelector('[role="alert"]')?.textContent?.includes('5 MB'))
    );
    alertBanner = container.querySelector('[role="alert"]');
    expect(alertBanner?.textContent).toContain('maksimum 5 MB');
    expect(onStateChange).not.toHaveBeenCalled();

    // 4) Geçerli JSON ama şemaya uymayan ilgisiz profil nesnesi ({ profiles: [{ randomKey: 123 }] })
    const garbageProfileFile = new File(
      [JSON.stringify({ version: 1, profiles: [{ randomKey: 123 }] })],
      'ilgisiz-profiller.json',
      { type: 'application/json' }
    );
    await selectFileOnInput(fileInput!, garbageProfileFile, () =>
      Boolean(container.querySelector('[role="alert"]')?.textContent?.includes('geçerli kayıt profili'))
    );

    alertBanner = container.querySelector('[role="alert"]');
    expect(alertBanner).not.toBeNull();
    expect(alertBanner?.className).toContain('critical');
    expect(alertBanner?.textContent).toContain('geçerli kayıt profili');
    expect(onStateChange).not.toHaveBeenCalled();
    expect(container.textContent).toContain('Korunacak Kayıt');
  });

  it('FileReader dosya okuma hatasında kullanıcı verisini koruyarak Türkçe hata mesajı gösterir', async () => {
    const initialState = createDefaultState();
    initialState.profiles[0].name = 'Güvenli Kayıt';
    const onStateChange = vi.fn();

    vi.spyOn(FileReader.prototype, 'readAsText').mockImplementation(function (this: FileReader) {
      queueMicrotask(() => {
        if (this.onerror) {
          this.onerror(new ProgressEvent('error') as ProgressEvent<FileReader>);
        }
      });
    });

    await act(async () => {
      root.render(
        <ProfileImportHarness initialState={initialState} onStateChange={onStateChange} />
      );
    });

    const fileInput = container.querySelector<HTMLInputElement>('input[type="file"]');
    const unreadableFile = new File(['test'], 'okunamayan.json', { type: 'application/json' });
    await selectFileOnInput(fileInput!, unreadableFile, () =>
      Boolean(container.querySelector('[role="alert"]'))
    );

    const alertBanner = container.querySelector('[role="alert"]');
    expect(alertBanner).not.toBeNull();
    expect(alertBanner?.textContent).toContain('Dosya okunurken bir hata oluştu.');
    expect(onStateChange).not.toHaveBeenCalled();
    expect(container.textContent).toContain('Güvenli Kayıt');
  });

  it('Gerçek App + ProfileModal + localStorage uçtan uca akışında içe aktarma kalıcı olur ve hatalı dosya veriyi bozmaz', async () => {
    await act(async () => {
      root.render(<App />);
    });

    // Topbar'daki profil butonuna tıklayıp ProfileModal'ı aç
    const profileBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.getAttribute('title')?.includes('JSON Yedekleme')
    );
    expect(profileBtn).toBeDefined();

    await act(async () => {
      profileBtn!.click();
    });

    const fileInput = container.querySelector<HTMLInputElement>('input[type="file"]');
    expect(fileInput).not.toBeNull();

    // Geçerli yedek yükle
    const backup = createDefaultState();
    backup.theme = 'journal';
    backup.profiles[0].name = 'Uçtan Uca Kayıt';
    backup.profiles[0].checked['ch1-01'] = true;
    backup.profiles[0].checked['ch1-02'] = true;

    const validFile = new File([exportStateAsJson(backup)], 'app-yedek.json', {
      type: 'application/json',
    });
    await selectFileOnInput(fileInput!, validFile, () =>
      Boolean(container.querySelector('[role="status"]'))
    );

    // localStorage ve tema kalıcılığını doğrula
    const storedRaw = localStorage.getItem(STORAGE_KEY);
    expect(storedRaw).not.toBeNull();
    const stored = JSON.parse(storedRaw!) as AppStorageState;
    expect(stored.theme).toBe('journal');
    expect(stored.profiles[0].name).toBe('Uçtan Uca Kayıt');
    expect(stored.profiles[0].checked['ch1-01']).toBe(true);
    expect(document.documentElement.getAttribute('data-theme')).toBe('journal');

    // Ardından bozuk dosya yükle -> localStorage verisi kesinlikle korunmalı!
    const badFile = new File(['{bozuk'], 'bozuk2.json', { type: 'application/json' });
    await selectFileOnInput(fileInput!, badFile, () =>
      Boolean(container.querySelector('[role="alert"]'))
    );

    const storedAfterErr = JSON.parse(localStorage.getItem(STORAGE_KEY)!) as AppStorageState;
    expect(storedAfterErr.profiles[0].name).toBe('Uçtan Uca Kayıt');
    expect(storedAfterErr.profiles[0].checked['ch1-02']).toBe(true);
  });
});
