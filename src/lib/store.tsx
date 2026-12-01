"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { PRODUCTS, type Product } from "./products";

export type CartItem = { slug: string; ml: number; qty: number };

type Store = {
  cart: CartItem[];
  wishlist: string[];
  add: (slug: string, ml: number, qty?: number) => void;
  remove: (slug: string, ml: number) => void;
  setQty: (slug: string, ml: number, qty: number) => void;
  clearCart: () => void;
  toggleWish: (slug: string) => void;
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const Ctx = createContext<Store | null>(null);

function useLocal<T>(key: string, initial: T) {
  const [val, setVal] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setVal(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, [key]);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }, [key, val, ready]);
  return [val, setVal] as const;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useLocal<CartItem[]>("dp_cart", []);
  const [wishlist, setWish] = useLocal<string[]>("dp_wish", []);
  const [open, setOpen] = useState(false);

  const add = useCallback((slug: string, ml: number, qty = 1) => {
    setCart((c) => {
      const i = c.findIndex((x) => x.slug === slug && x.ml === ml);
      if (i === -1) return [...c, { slug, ml, qty }];
      const next = [...c];
      next[i] = { ...next[i], qty: next[i].qty + qty };
      return next;
    });
    setOpen(true);
  }, [setCart]);

  const remove = useCallback((slug: string, ml: number) =>
    setCart((c) => c.filter((x) => !(x.slug === slug && x.ml === ml))), [setCart]);

  const setQty = useCallback((slug: string, ml: number, qty: number) =>
    setCart((c) =>
      qty <= 0
        ? c.filter((x) => !(x.slug === slug && x.ml === ml))
        : c.map((x) => (x.slug === slug && x.ml === ml ? { ...x, qty } : x))
    ), [setCart]);

  const clearCart = useCallback(() => setCart([]), [setCart]);

  const toggleWish = useCallback((slug: string) =>
    setWish((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug])), [setWish]);

  const count = cart.reduce((n, x) => n + x.qty, 0);

  return (
    <Ctx.Provider value={{ cart, wishlist, add, remove, setQty, clearCart, toggleWish, count, open, setOpen }}>
      {children}
    </Ctx.Provider>
  );
}

export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside provider");
  return s;
};

/** Resolve cart items to products + line prices. Unknown slugs are dropped. */
export function cartLines(cart: CartItem[]) {
  return cart.flatMap((item) => {
    const p: Product | undefined = PRODUCTS.find((x) => x.slug === item.slug);
    const size = p?.sizes.find((s) => s.ml === item.ml);
    if (!p || !size) return [];
    return [{ item, product: p, size, lineTotal: size.price * item.qty }];
  });
}
