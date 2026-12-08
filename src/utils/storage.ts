import { AppStorageState, SaveProfile, ThemeId } from '../types/checklist';

export const STORAGE_KEY = 'rdr2_true100_checklist_v1';

export function createEmptyProfile(name = 'Arthur — 1. Kayıt'): SaveProfile {
  const now = new Date().toISOString();
  return {
    id: `slot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    createdAt: now,
    updatedAt: now,
    checked: {},
    animalProgress: {},
    horseCoats: {},
    goldObjectives: {},
    strangerParts: {},
    treasureSteps: {},
    herbalist9Plants: {},
    materialInventory: {},
    acknowledgedWarnings: {},
  };
}

export function createDefaultState(): AppStorageState {
  const first = createEmptyProfile('Arthur — True %100 Kaydı');
  return {
    version: 1,
    activeProfileId: first.id,
    theme: 'outlaw',
    spoilerShield: true,
    profiles: [first],
  };
}

export function loadAppState(): AppStorageState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppStorageState>;
    return validateAndNormalizeState(parsed);
  } catch {
    return createDefaultState();
  }
}

export function saveAppState(state: AppStorageState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage quota or private mode fallback
  }
}

export const MAX_IMPORT_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function isSafeKey(key: string): boolean {
  return key.length > 0 && !FORBIDDEN_KEYS.has(key);
}

function isPlainRecord(val: unknown): val is Record<string, unknown> {
  return Boolean(val && typeof val === 'object' && !Array.isArray(val));
}

function sanitizeIsoDate(val: unknown): string {
  if (typeof val === 'string' && val.trim().length > 0 && Number.isFinite(Date.parse(val))) {
    return val;
  }
  return new Date().toISOString();
}

function sanitizeBooleanMap(val: unknown): Record<string, boolean> {
  if (!isPlainRecord(val)) return {};
  const out: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(val)) {
    if (isSafeKey(k) && typeof v === 'boolean' && v) out[k] = true;
  }
  return out;
}

function sanitizeNumberMap(val: unknown): Record<string, number> {
  if (!isPlainRecord(val)) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(val)) {
    if (isSafeKey(k) && typeof v === 'number' && Number.isFinite(v) && v > 0) {
      out[k] = Math.floor(v);
    }
  }
  return out;
}

function sanitizeAnimalProgress(val: unknown): SaveProfile['animalProgress'] {
  if (!isPlainRecord(val)) return {};
  const out: SaveProfile['animalProgress'] = {};
  for (const [k, v] of Object.entries(val)) {
    if (isSafeKey(k) && isPlainRecord(v)) {
      out[k] = {
        study: Boolean(v.study),
        track: Boolean(v.track),
        kill: Boolean(v.kill),
        skin: Boolean(v.skin),
      };
    }
  }
  return out;
}

function hasRecognizedProfileShape(p: Record<string, unknown>): boolean {
  const hasAnyProgressMap =
    isPlainRecord(p.checked) ||
    isPlainRecord(p.animalProgress) ||
    isPlainRecord(p.horseCoats) ||
    isPlainRecord(p.goldObjectives) ||
    isPlainRecord(p.strangerParts) ||
    isPlainRecord(p.treasureSteps) ||
    isPlainRecord(p.herbalist9Plants) ||
    isPlainRecord(p.materialInventory) ||
    isPlainRecord(p.acknowledgedWarnings);
  return hasAnyProgressMap;
}

export function validateAndNormalizeState(
  raw: unknown,
  options: { strict?: boolean } = {}
): AppStorageState {
  if (!isPlainRecord(raw)) {
    throw new Error('Geçersiz JSON formatı (nesne bekleniyordu).');
  }
  const obj = raw;
  if (options.strict && !Array.isArray(obj.profiles)) {
    throw new Error('Geçersiz yedek dosyası: "profiles" listesi bulunamadı.');
  }
  const profilesRaw: unknown[] = Array.isArray(obj.profiles) ? obj.profiles : [];
  const usedIds = new Set<string>();
  const normalizedProfiles: SaveProfile[] = profilesRaw
    .filter(
      (p): p is Record<string, unknown> =>
        isPlainRecord(p) && (!options.strict || hasRecognizedProfileShape(p))
    )
    .map((p, idx) => {
      let id = typeof p.id === 'string' && p.id.trim() ? p.id.trim() : `slot-imported-${idx + 1}`;
      if (usedIds.has(id)) {
        id = `${id}-${idx + 1}`;
      }
      usedIds.add(id);
      return {
        id,
        name: typeof p.name === 'string' && p.name.trim() ? p.name.trim() : `Kayıt #${idx + 1}`,
        createdAt: sanitizeIsoDate(p.createdAt),
        updatedAt: sanitizeIsoDate(p.updatedAt),
        checked: sanitizeBooleanMap(p.checked),
        animalProgress: sanitizeAnimalProgress(p.animalProgress),
        horseCoats: sanitizeBooleanMap(p.horseCoats),
        goldObjectives: sanitizeBooleanMap(p.goldObjectives),
        strangerParts: sanitizeBooleanMap(p.strangerParts),
        treasureSteps: sanitizeBooleanMap(p.treasureSteps),
        herbalist9Plants: sanitizeBooleanMap(p.herbalist9Plants),
        materialInventory: sanitizeNumberMap(p.materialInventory),
        acknowledgedWarnings: sanitizeBooleanMap(p.acknowledgedWarnings),
      };
    });

  if (normalizedProfiles.length === 0) {
    if (options.strict) {
      throw new Error('Geçersiz yedek dosyası: en az 1 geçerli kayıt profili içermelidir.');
    }
    return createDefaultState();
  }

  const activeId = normalizedProfiles.some((p) => p.id === obj.activeProfileId)
    ? (obj.activeProfileId as string)
    : normalizedProfiles[0].id;

  const theme: ThemeId = obj.theme === 'journal' ? 'journal' : 'outlaw';
  const spoilerShield = typeof obj.spoilerShield === 'boolean' ? obj.spoilerShield : true;

  return {
    version: 1,
    activeProfileId: activeId,
    theme,
    spoilerShield,
    profiles: normalizedProfiles,
  };
}

export function exportStateAsJson(state: AppStorageState): string {
  return JSON.stringify(state, null, 2);
}

export function importStateFromJson(jsonText: string): AppStorageState {
  if (!jsonText || !jsonText.trim()) {
    throw new Error('Seçilen JSON dosyası boş.');
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('Geçersiz JSON dosyası: dosya sözdizimi bozuk veya JSON formatında değil.');
  }
  // Support importing either a full AppStorageState OR a single SaveProfile object
  if (isPlainRecord(parsed) && !('profiles' in parsed) && isPlainRecord(parsed.checked)) {
    const wrapped = {
      version: 1,
      activeProfileId: typeof parsed.id === 'string' && parsed.id.trim() ? parsed.id : 'imported',
      theme: 'outlaw',
      spoilerShield: true,
      profiles: [parsed],
    };
    return validateAndNormalizeState(wrapped, { strict: true });
  }
  return validateAndNormalizeState(parsed, { strict: true });
}
