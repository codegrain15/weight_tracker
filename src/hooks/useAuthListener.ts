import { useEffect } from 'react';
import { onAuthStateChanged } from '../services/firebase/auth';
import { useAuthStore } from '../store/authStore';
import { useEntriesStore } from '../store/entriesStore';

export function useAuthListener(): void {
  const setUser = useAuthStore((s) => s.setUser);
  const clearEntries = useEntriesStore((s) => s.clear);
  useEffect(() => {
    const unsub = onAuthStateChanged((user) => {
      setUser(user);
      if (!user) clearEntries();
    });
    return unsub;
  }, [setUser, clearEntries]);
}
