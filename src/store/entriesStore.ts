import { create } from 'zustand';
import type { WeightEntry } from '../types/weightEntry';

interface EntriesState {
  entries: WeightEntry[];
  fromCache: boolean;
  loaded: boolean;
  setSnapshot: (entries: WeightEntry[], fromCache: boolean) => void;
  clear: () => void;
}

export const useEntriesStore = create<EntriesState>((set) => ({
  entries: [],
  fromCache: false,
  loaded: false,
  setSnapshot: (entries, fromCache) =>
    set({ entries, fromCache, loaded: true }),
  clear: () => set({ entries: [], fromCache: false, loaded: false }),
}));
