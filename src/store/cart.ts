import { create } from 'zustand';

import type { Product } from '@/types/domain';

export interface CartItem {
  id: string;
  product: Product;
  size: string;
  color: string;
  quantity: number;
  addedAt: number;
}

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  add: (product: Product, size: string, color: string) => void;
  remove: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  applyPromo: (code: string) => void;
  clearPromo: () => void;
  clear: () => void;
  itemCount: () => number;
  subtotal: () => number;
}

const FREE_SHIP_THRESHOLD = 2500;

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  promoCode: null,
  add: (product, size, color) =>
    set((state) => {
      const existingIndex = state.items.findIndex(
        (i) => i.product.id === product.id && i.size === size && i.color === color,
      );
      if (existingIndex >= 0) {
        const next = [...state.items];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + 1,
        };
        return { items: next };
      }
      return {
        items: [
          ...state.items,
          {
            id: `${product.id}-${size}-${color}-${Date.now()}`,
            product,
            size,
            color,
            quantity: 1,
            addedAt: Date.now(),
          },
        ],
      };
    }),
  remove: (itemId) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== itemId) })),
  updateQuantity: (itemId, quantity) =>
    set((state) => ({
      items: state.items
        .map((i) => (i.id === itemId ? { ...i, quantity } : i))
        .filter((i) => i.quantity > 0),
    })),
  applyPromo: (code) => set({ promoCode: code }),
  clearPromo: () => set({ promoCode: null }),
  clear: () => set({ items: [], promoCode: null }),
  itemCount: () => get().items.reduce((acc, i) => acc + i.quantity, 0),
  subtotal: () =>
    get().items.reduce((acc, i) => acc + i.product.price * i.quantity, 0),
}));

export const freeShipThreshold = (): number => FREE_SHIP_THRESHOLD;
