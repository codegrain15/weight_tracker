import { create } from 'zustand';
import type { FirebaseAuthTypes } from '@react-native-firebase/auth';

type AuthStatus = 'loading' | 'signedIn' | 'signedOut';

interface AuthState {
  user: FirebaseAuthTypes.User | null;
  status: AuthStatus;
  setUser: (user: FirebaseAuthTypes.User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  status: 'loading',
  setUser: (user) =>
    set({ user, status: user ? 'signedIn' : 'signedOut' }),
}));
