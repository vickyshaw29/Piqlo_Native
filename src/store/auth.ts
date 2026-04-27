import { create } from 'zustand';

export interface AuthUser {
  id: string;
  name: string;
  phone: string;
  email?: string;
  tier: 'silver' | 'gold' | 'atelier';
  joinedAt: number;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  hydrate: (user: AuthUser) => void;
  signIn: (user: AuthUser) => void;
  completeOnboarding: () => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isOnboarded: false,
  hydrate: (user) => set({ user, isAuthenticated: true }),
  signIn: (user) => set({ user, isAuthenticated: true }),
  completeOnboarding: () => set({ isOnboarded: true }),
  signOut: () =>
    set({ user: null, isAuthenticated: false, isOnboarded: false }),
}));
