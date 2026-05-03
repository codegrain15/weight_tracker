import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { ensureProfile, subscribeProfile } from '../services/firebase/profile';
import type { Profile } from '../types/profile';

interface UseProfileResult {
  profile: Profile | null;
  loading: boolean;
}

export function useProfile(): UseProfileResult {
  const uid = useAuthStore((s) => s.user?.uid);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) {
      setProfile(null);
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    ensureProfile(uid).catch((err) =>
      console.warn('[useProfile] ensureProfile failed', err),
    );
    const unsub = subscribeProfile(
      uid,
      (p) => {
        if (!active) return;
        setProfile(p);
        setLoading(false);
      },
      (err) => {
        console.warn('[useProfile] subscribe error', err);
        if (active) setLoading(false);
      },
    );
    return () => {
      active = false;
      unsub();
    };
  }, [uid]);

  return { profile, loading };
}
