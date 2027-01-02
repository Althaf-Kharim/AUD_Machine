"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { StoreProduct } from "@/lib/store/types";

export const MAX_COMPARE_ITEMS = 4;

export type CartEntry = {
  id: string;
  sku: string;
  slug: string;
  name: string;
  selling_price: number;
  quantity: number;
  image_url: string | null;
};

export type QuoteEntry = {
  id: string;
  sku: string;
  slug: string;
  name: string;
  quantity: number;
};

type StoreContextValue = {
  cart: CartEntry[];
  quoteList: QuoteEntry[];
  compareIds: string[];
  cartCount: number;
  cartSubtotal: number;
  quoteCount: number;
  addToCart: (product: StoreProduct, qty?: number) => { ok: boolean; reason?: string };
  updateCartQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  addToQuote: (product: StoreProduct, qty?: number) => void;
  removeFromQuote: (id: string) => void;
  toggleCompare: (id: string) => { ok: boolean; reason?: string };
  clearCompare: () => void;
};

const CART_KEY = "aud_shop_cart_v1";
const QUOTE_KEY = "aud_shop_quote_v1";
const COMPARE_KEY = "aud_shop_compare_v1";

const StoreContext = createContext<StoreContextValue | null>(null);

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartEntry[]>(() => readJson<CartEntry[]>(CART_KEY, []));
  const [quoteList, setQuoteList] = useState<QuoteEntry[]>(() =>
    readJson<QuoteEntry[]>(QUOTE_KEY, []),
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readJson<string[]>(COMPARE_KEY, []),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUOTE_KEY, JSON.stringify(quoteList));
    } catch {
      // Ignore storage quota errors
    }
  }, [quoteList]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPARE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [compareIds]);

  const addToCart = useCallback(
    (product: StoreProduct, qty = 1): { ok: boolean; reason?: string } => {
      if (
        product.pricing_mode !== "retail" ||
        product.selling_price === null ||
        product.selling_price <= 0
      ) {
        return { ok: false, reason: "This component is Quote-Only. Add it to your BOM list." };
      }
      const safeQty = Math.max(1, Math.min(999, Math.floor(qty)));
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: Math.min(999, item.quantity + safeQty) }
              : item,
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            sku: product.sku,
            slug: product.slug,
            name: product.name,
            selling_price: product.selling_price!,
            quantity: safeQty,
            image_url: product.images[0]?.url ?? null,
          },
        ];
      });
      return { ok: true };
    },
    [],
  );

  const updateCartQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.min(999, Math.floor(qty)) } : item,
      ),
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToQuote = useCallback((product: StoreProduct, qty = 1) => {
    const safeQty = Math.max(1, Math.min(9999, Math.floor(qty)));
    setQuoteList((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + safeQty } : item,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          sku: product.sku,
          slug: product.slug,
          name: product.name,
          quantity: safeQty,
        },
      ];
    });
  }, []);

  const removeFromQuote = useCallback((id: string) => {
    setQuoteList((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleCompare = useCallback(
    (id: string): { ok: boolean; reason?: string } => {
      let result: { ok: boolean; reason?: string } = { ok: true };
      setCompareIds((prev) => {
        if (prev.includes(id)) {
          return prev.filter((x) => x !== id);
        }
        if (prev.length >= MAX_COMPARE_ITEMS) {
          result = {
            ok: false,
            reason: `You can compare up to ${MAX_COMPARE_ITEMS} items at a time.`,
          };
          return prev;
        }
        return [...prev, id];
      });
      return result;
    },
    [],
  );

  const clearCompare = useCallback(() => setCompareIds([]), []);

  const value = useMemo<StoreContextValue>(() => {
    const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
    const cartSubtotal = cart.reduce((sum, i) => sum + i.selling_price * i.quantity, 0);
    const quoteCount = quoteList.reduce((sum, i) => sum + i.quantity, 0);
    return {
      cart,
      quoteList,
      compareIds,
      cartCount,
      cartSubtotal,
      quoteCount,
      addToCart,
      updateCartQty,
      removeFromCart,
      addToQuote,
      removeFromQuote,
      toggleCompare,
      clearCompare,
    };
  }, [
    cart,
    quoteList,
    compareIds,
    addToCart,
    updateCartQty,
    removeFromCart,
    addToQuote,
    removeFromQuote,
    toggleCompare,
    clearCompare,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
