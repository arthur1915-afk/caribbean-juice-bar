"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartLine = { id: string; name: string; price: number; qty: number; category: string; image?: string };
type CartContextValue = {
  items: CartLine[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  addItem: (item: Omit<CartLine, "qty">) => void;
  setQuantity: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};
const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "caribbean-juice-bar-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch { /* Ignore invalid local cart data. */ }
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);
  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.qty, 0),
    subtotal: items.reduce((sum, item) => sum + item.price * item.qty, 0),
    hydrated,
    addItem: (item) => setItems(current => {
      const found = current.find(line => line.id === item.id);
      return found
        ? current.map(line => line.id === item.id ? { ...line, qty: line.qty + 1 } : line)
        : [...current, { ...item, qty: 1 }];
    }),
    setQuantity: (id, qty) => setItems(current => qty < 1 ? current.filter(item => item.id !== id) : current.map(item => item.id === id ? { ...item, qty } : item)),
    removeItem: (id) => setItems(current => current.filter(item => item.id !== id)),
    clearCart: () => setItems([]),
  }), [items, hydrated]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
