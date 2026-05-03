import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import type { WeightUnit } from '../types/units';

const STORAGE_KEY = 'preferences:v1';

interface StoredPrefs {
  unit: WeightUnit;
}

interface PreferencesState {
  unit: WeightUnit;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setUnit: (unit: WeightUnit) => Promise<void>;
}

export const usePreferencesStore = create<PreferencesState>((set, get) => ({
  unit: 'kg',
  hydrated: false,
  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredPrefs>;
        if (parsed.unit === 'kg' || parsed.unit === 'lbs') {
          set({ unit: parsed.unit });
        }
      }
    } finally {
      set({ hydrated: true });
    }
  },
  setUnit: async (unit) => {
    set({ unit });
    const next: StoredPrefs = { unit: get().unit };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  },
}));
