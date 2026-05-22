'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { CartDrawer } from './CartDrawer';

interface CartUIContextValue {
  open: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  setOpen: (v: boolean) => void;
}

const CartUIContext = createContext<CartUIContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);
  return (
    <CartUIContext.Provider value={{ open, openDrawer, closeDrawer, setOpen }}>
      {children}
      <CartDrawer open={open} onOpenChange={setOpen} />
    </CartUIContext.Provider>
  );
}

export function useCartUI(): CartUIContextValue {
  const ctx = useContext(CartUIContext);
  if (!ctx) {
    return {
      open: false,
      openDrawer: () => {},
      closeDrawer: () => {},
      setOpen: () => {},
    };
  }
  return ctx;
}
