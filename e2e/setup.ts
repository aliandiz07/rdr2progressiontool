import { afterEach, beforeEach, vi } from 'vitest';
import { cleanupAllSessions } from './helpers/harness';

// React 19 act() ortam bayrağı
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function createCleanMemoryStorage(): Storage {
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

export function installCleanMemoryStorage(): Storage {
  const mem = createCleanMemoryStorage();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    writable: true,
    value: mem,
  });
  if (typeof window !== 'undefined') {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      writable: true,
      value: mem,
    });
  }
  return mem;
}

// İlk yüklemede Node --localstorage-file uyarısını/sızıntısını önle
installCleanMemoryStorage();

beforeEach(() => {
  installCleanMemoryStorage();
});

afterEach(async () => {
  await cleanupAllSessions();
  vi.restoreAllMocks();
  if (typeof document !== 'undefined') {
    document.body.innerHTML = '';
    document.documentElement.removeAttribute('data-theme');
  }
});
