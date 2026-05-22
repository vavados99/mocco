'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartLine {
  sku: string;
  variant: string;
  qty: number;
  price_uah: number;
}

interface CartState {
  lines: CartLine[];
  add:    (line: CartLine) => void;
  remove: (sku: string, variant: string) => void;
  setQty: (sku: string, variant: string, qty: number) => void;
  clear:  () => void;
  total:  () => number;
  count:  () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (line) =>
        set((s) => {
          const i = s.lines.findIndex((l) => l.sku === line.sku && l.variant === line.variant);
          if (i >= 0) {
            const next = [...s.lines];
            next[i] = { ...next[i], qty: next[i].qty + line.qty };
            return { lines: next };
          }
          return { lines: [...s.lines, line] };
        }),
      remove: (sku, variant) =>
        set((s) => ({ lines: s.lines.filter((l) => !(l.sku === sku && l.variant === variant)) })),
      setQty: (sku, variant, qty) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.sku === sku && l.variant === variant ? { ...l, qty } : l))
            .filter((l) => l.qty > 0),
        })),
      clear: () => set({ lines: [] }),
      total: () => get().lines.reduce((acc, l) => acc + l.price_uah * l.qty, 0),
      count: () => get().lines.reduce((acc, l) => acc + l.qty, 0),
    }),
    { name: 'mocco-cart' },
  ),
);
