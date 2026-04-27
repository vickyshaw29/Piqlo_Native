import { create } from 'zustand';

export type BodyShape = 'flat' | 'average' | 'round' | 'narrow' | 'broad';

export interface SizeProfile {
  top: string | null;
  bottom: string | null;
  shoe: string | null;
}

export interface StyleDNAVector {
  tailored: number;
  streetwear: number;
  heritage: number;
  avantgarde: number;
  athleisure: number;
}

interface ProfileState {
  bodyShape: BodyShape | null;
  sizes: SizeProfile;
  styleDNA: StyleDNAVector | null;
  notificationsOptIn: boolean;
  setBodyShape: (shape: BodyShape) => void;
  setSize: (key: keyof SizeProfile, value: string) => void;
  setStyleDNA: (vector: StyleDNAVector) => void;
  setNotificationsOptIn: (optIn: boolean) => void;
  reset: () => void;
}

const initialSizes: SizeProfile = { top: null, bottom: null, shoe: null };

export const useProfileStore = create<ProfileState>((set) => ({
  bodyShape: null,
  sizes: initialSizes,
  styleDNA: null,
  notificationsOptIn: false,
  setBodyShape: (shape) => set({ bodyShape: shape }),
  setSize: (key, value) =>
    set((state) => ({ sizes: { ...state.sizes, [key]: value } })),
  setStyleDNA: (vector) => set({ styleDNA: vector }),
  setNotificationsOptIn: (optIn) => set({ notificationsOptIn: optIn }),
  reset: () =>
    set({
      bodyShape: null,
      sizes: initialSizes,
      styleDNA: null,
      notificationsOptIn: false,
    }),
}));
