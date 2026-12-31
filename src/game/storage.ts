import { SaveData } from './types';

const STORAGE_KEY = 'kitty_cafe_save_v1';
const SCHEMA_VERSION = 1;

export function createDefaultSave(): SaveData {
  return {
    version: SCHEMA_VERSION,
    language: 'ar',
    girl: {
      name: 'نور',
      skinTone: '#f6c8a8',
      hairStyle: 'hijab',
      hairColor: '#d98da2',
      eyeColor: '#422624',
      outfit: 'apron_pink',
      accessory: 'flower'
    },
    cat: {
      breed: 'orange',
      name: 'مشمش'
    },
    catMeters: {
      hunger: 82,
      happiness: 86,
      cleanliness: 88,
      energy: 90
    },
    coins: 40,
    day: 1,
    totalStars: 0,
    tutorialCompleted: false,
    history: [],
    audio: {
      musicVolume: 0.35,
      sfxVolume: 0.65,
      muted: false
    },
    unlockedRecipes: ['coffee', 'tea', 'cupcake']
  };
}

export function loadSave(): SaveData | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    if (!parsed || typeof parsed !== 'object') return null;
    const defaults = createDefaultSave();
    return {
      ...defaults,
      ...parsed,
      girl: { ...defaults.girl, ...(parsed.girl ?? {}) },
      cat: { ...defaults.cat, ...(parsed.cat ?? {}) },
      catMeters: { ...defaults.catMeters, ...(parsed.catMeters ?? {}) },
      audio: { ...defaults.audio, ...(parsed.audio ?? {}) },
      history: Array.isArray(parsed.history) ? parsed.history : [],
      unlockedRecipes: Array.isArray(parsed.unlockedRecipes)
        ? parsed.unlockedRecipes
        : defaults.unlockedRecipes
    };
  } catch {
    return null;
  }
}

export function persistSave(data: SaveData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function clearSave(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
