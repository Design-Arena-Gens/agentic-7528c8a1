'use client';

import {create} from 'zustand';

type CartItem = {
  id: string;
  price: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  add: (item: {id: string; price: number}) => void;
  remove: (id: string) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],
  add: (item) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? {...i, quantity: i.quantity + 1} : i
          )
        };
      }
      return {items: [...state.items, {id: item.id, price: item.price, quantity: 1}]};
    }),
  remove: (id) => set((state) => ({items: state.items.filter((i) => i.id !== id)})),
  clear: () => set({items: []})
}));
