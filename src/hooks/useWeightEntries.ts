import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useEntriesStore } from '../store/entriesStore';
import { subscribeEntries } from '../services/firebase/weightEntries';

export function useWeightEntries(): void {
  const uid = useAuthStore((s) => s.user?.uid);
  const setSnapshot = useEntriesStore((s) => s.setSnapshot);
  const clear = useEntriesStore((s) => s.clear);

  useEffect(() => {
    if (!uid) {
      clear();
      return;
    }
    const unsub = subscribeEntries(
      uid,
      ({ entries, fromCache }) => setSnapshot(entries, fromCache),
      (err) => console.warn('[useWeightEntries] error', err),
    );
    return unsub;
  }, [uid, setSnapshot, clear]);
}
