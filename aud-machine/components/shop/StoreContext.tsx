"use client";

import {
createContext,
Suspense,
useCallback,
useContext,
useEffect,
useMemo,
useRef,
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
};

export type QuoteEntry = {
id: string;
sku: string;
slug: string;
name: string;
category_id: string | null;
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
removeFromCart: (id: string) => void;
updateCartQty: (id: string, qty: number) => void;
clearCart: () => void;
addToQuote: (product: StoreProduct, qty?: number) => void;
removeFromQuote: (id: string) => void;
clearQuote: () => void;
toggleCompare: (id: string) => { ok: boolean; reason?: string };
clearCompare: () => void;
};

const CART_KEY = "aud_store_cart_v1";
const QUOTE_KEY = "aud_store_quote_v1";
const COMPARE_KEY = "aud_store_compare_v1";
const EMPTY_CART: CartEntry[] = [];
const EMPTY_QUOTE: QuoteEntry[] = [];
const EMPTY_COMPARE: string[] = [];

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

const StoreContext = createContext<StoreContextValue | null>(null);

function StoreProviderInner({ children }: { children: ReactNode }) {
const [cart, setCart] = useState<CartEntry[]>(EMPTY_CART);
const [quoteList, setQuoteList] = useState<QuoteEntry[]>(EMPTY_QUOTE);
const [compareIds, setCompareIds] = useState<string[]>(EMPTY_COMPARE);
const initializedRef = useRef(false);

useEffect(() => {
const timer = window.setTimeout(() => {
  setCart(readJson<CartEntry[]>(CART_KEY, EMPTY_CART));
  setQuoteList(readJson<QuoteEntry[]>(QUOTE_KEY, EMPTY_QUOTE));
  setCompareIds(readJson<string[]>(COMPARE_KEY, EMPTY_COMPARE));
  initializedRef.current = true;
}, 0);
return () => window.clearTimeout(timer);
}, []);

useEffect(() => {
if (!initializedRef.current) return;
try {
  window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
} catch {
  // Ignore storage quota errors
}
}, [cart]);

useEffect(() => {
if (!initializedRef.current) return;
try {
  window.localStorage.setItem(QUOTE_KEY, JSON.stringify(quoteList));
} catch {
  // Ignore storage quota errors
}
}, [quoteList]);

useEffect(() => {
if (!initializedRef.current) return;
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
  initializedRef.current = true;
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
      },
    ];
  });
  return { ok: true };
},
[],
);

const removeFromCart = useCallback((id: string) => {
initializedRef.current = true;
setCart((prev) => prev.filter((item) => item.id !== id));
}, []);

const updateCartQty = useCallback((id: string, qty: number) => {
initializedRef.current = true;
if (qty <= 0) {
  setCart((prev) => prev.filter((item) => item.id !== id));
  return;
}
const safeQty = Math.max(1, Math.min(999, Math.floor(qty)));
setCart((prev) =>
  prev.map((item) => (item.id === id ? { ...item, quantity: safeQty } : item)),
);
}, []);

const clearCart = useCallback(() => {
initializedRef.current = true;
setCart([]);
}, []);

const addToQuote = useCallback((product: StoreProduct, qty = 1) => {
const safeQty = Math.max(1, Math.min(9999, Math.floor(qty)));
initializedRef.current = true;
setQuoteList((prev) => {
  const existing = prev.find((item) => item.id === product.id);
  if (existing) {
    return prev.map((item) =>
      item.id === product.id
        ? { ...item, quantity: Math.min(9999, item.quantity + safeQty) }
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
      category_id: product.category_id ?? null,
      quantity: safeQty,
    },
  ];
});
}, []);

const removeFromQuote = useCallback((id: string) => {
initializedRef.current = true;
setQuoteList((prev) => prev.filter((item) => item.id !== id));
}, []);

const clearQuote = useCallback(() => {
initializedRef.current = true;
setQuoteList([]);
}, []);

const toggleCompare = useCallback((id: string): { ok: boolean; reason?: string } => {
let outcome: { ok: boolean; reason?: string } = { ok: true };
initializedRef.current = true;
setCompareIds((prev) => {
  if (prev.includes(id)) return prev.filter((item) => item !== id);
  if (prev.length >= MAX_COMPARE_ITEMS) {
    outcome = {
      ok: false,
      reason: `You can compare up to ${MAX_COMPARE_ITEMS} products at a time.`,
    };
    return prev;
  }
  return [...prev, id];
});
return outcome;
}, []);

const clearCompare = useCallback(() => {
initializedRef.current = true;
setCompareIds([]);
}, []);

const cartCount = useMemo(
() => cart.reduce((sum, item) => sum + item.quantity, 0),
[cart],
);
const cartSubtotal = useMemo(
() => cart.reduce((sum, item) => sum + item.selling_price * item.quantity, 0),
[cart],
);
const quoteCount = useMemo(
() => quoteList.reduce((sum, item) => sum + item.quantity, 0),
[quoteList],
);

const value = useMemo<StoreContextValue>(
() => ({
  cart,
  quoteList,
  compareIds,
  cartCount,
  cartSubtotal,
  quoteCount,
  addToCart,
  removeFromCart,
  updateCartQty,
  clearCart,
  addToQuote,
  removeFromQuote,
  clearQuote,
  toggleCompare,
  clearCompare,
}),
[
  cart,
  quoteList,
  compareIds,
  cartCount,
  cartSubtotal,
  quoteCount,
  addToCart,
  removeFromCart,
  updateCartQty,
  clearCart,
  addToQuote,
  removeFromQuote,
  clearQuote,
  toggleCompare,
  clearCompare,
],
);

return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function StoreProvider({ children }: { children: ReactNode }) {
return (
<Suspense fallback={children}>
  <StoreProviderInner>{children}</StoreProviderInner>
</Suspense>
);
}

export function useStore(): StoreContextValue {
const ctx = useContext(StoreContext);
if (!ctx) throw new Error("useStore must be used inside StoreProvider");
return ctx;
}