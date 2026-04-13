import { create } from 'zustand';

export const useCartStore = create((set) => ({
  items: [],
  totalItems: 0,
  totalPrice: 0,
  setCart: (data) => set({
    items: data.items || [],
    totalItems: data.total_items || 0,
    totalPrice: data.total_price || 0,
  }),
  updateCount: (count) => set({ totalItems: count }),
  clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 }),
}));
