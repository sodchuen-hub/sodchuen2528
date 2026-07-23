"use client";

import * as React from "react";
import { CartItem, Product } from "@/lib/types";
import { products } from "@/lib/products";

type CartContextValue = {
  items: CartItem[];
  addItem: (productId: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  lines: { product: Product; quantity: number }[];
  subtotal: number;
  count: number;
  coupon: string | null;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  discount: number;
};

const CartContext = React.createContext<CartContextValue | null>(null);
const STORAGE_KEY = "sodchuen2528_cart_v1";
const COUPON_KEY = "sodchuen2528_coupon_v1";

const VALID_COUPONS: Record<string, number> = {
  SODCHUEN10: 0.1,
  WELCOME50: 50,
  FRESH100: 100,
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [coupon, setCoupon] = React.useState<string | null>(null);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
      const c = localStorage.getItem(COUPON_KEY);
      if (c) setCoupon(c);
    } catch {}
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  React.useEffect(() => {
    if (!hydrated) return;
    if (coupon) localStorage.setItem(COUPON_KEY, coupon);
    else localStorage.removeItem(COUPON_KEY);
  }, [coupon, hydrated]);

  const addItem = React.useCallback((productId: string, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { productId, quantity }];
    });
  }, []);

  const removeItem = React.useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const updateQuantity = React.useCallback((productId: string, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((i) => i.productId !== productId)
        : prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }, []);

  const clear = React.useCallback(() => {
    setItems([]);
    setCoupon(null);
  }, []);

  const lines = React.useMemo(
    () =>
      items
        .map((i) => {
          const product = products.find((p) => p.id === i.productId);
          return product ? { product, quantity: i.quantity } : null;
        })
        .filter((x): x is { product: Product; quantity: number } => Boolean(x)),
    [items]
  );

  const subtotal = React.useMemo(
    () => lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0),
    [lines]
  );

  const count = React.useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);

  const discount = React.useMemo(() => {
    if (!coupon) return 0;
    const rule = VALID_COUPONS[coupon];
    if (!rule) return 0;
    return rule < 1 ? Math.round(subtotal * rule) : rule;
  }, [coupon, subtotal]);

  const applyCoupon = React.useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (VALID_COUPONS[normalized]) {
      setCoupon(normalized);
      return { ok: true, message: `ใช้คูปอง ${normalized} สำเร็จ` };
    }
    return { ok: false, message: "ไม่พบคูปองนี้ หรือคูปองหมดอายุแล้ว" };
  }, []);

  const removeCoupon = React.useCallback(() => setCoupon(null), []);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clear,
        lines,
        subtotal,
        count,
        coupon,
        applyCoupon,
        removeCoupon,
        discount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
