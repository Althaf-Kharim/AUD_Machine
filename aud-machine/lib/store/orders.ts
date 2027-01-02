export type OrderItemInput = {
  productId?: string;
  sku?: string;
  title?: string;
  qty?: number;
  unitPriceInr?: number | null;
  pricingMode?: string;
};

export type QuoteItemInput = {
  productId?: string;
  sku?: string;
  title?: string;
  qty?: number;
};

export function validateRetailOrderItems(items: unknown):
  | { ok: true; validItems: Array<OrderItemInput & { qty: number; unitPriceInr: number }>; subtotalInr: number }
  | { ok: false; error: string } {
  if (!Array.isArray(items) || items.length === 0) {
    return { ok: false, error: "Cart is empty." };
  }

  for (const raw of items) {
    const item = raw as OrderItemInput | null;
    if (
      !item ||
      typeof item.qty !== "number" ||
      !Number.isFinite(item.qty) ||
      item.qty <= 0 ||
      item.pricingMode === "quote_only" ||
      typeof item.unitPriceInr !== "number" ||
      !Number.isFinite(item.unitPriceInr) ||
      item.unitPriceInr <= 0
    ) {
      return {
        ok: false,
        error: "Zero-price or quote-only items cannot be checked out as retail orders. Move them to BOM Quote.",
      };
    }
  }

  const validItems = items.map((raw) => {
    const item = raw as OrderItemInput;
    return {
      ...item,
      sku: (item.sku ?? "AUD-SKU").trim() || "AUD-SKU",
      title: (item.title ?? "Hardware Item").trim() || "Hardware Item",
      qty: Math.floor(item.qty as number),
      unitPriceInr: item.unitPriceInr as number,
    };
  });

  const subtotalInr = validItems.reduce((sum, i) => sum + i.unitPriceInr * i.qty, 0);
  return { ok: true, validItems, subtotalInr };
}

export function validateQuoteItems(items: unknown):
  | { ok: true; validItems: Array<{ productId?: string; sku: string; title: string; qty: number }>; itemCount: number }
  | { ok: false; error: string } {
  if (!Array.isArray(items)) {
    return { ok: false, error: "Invalid items array." };
  }

  const validItems = items
    .map((raw) => raw as QuoteItemInput | null)
    .filter((i): i is QuoteItemInput => Boolean(i && typeof i.qty === "number" && Number.isFinite(i.qty) && i.qty > 0))
    .map((i) => ({
      productId: i.productId,
      sku: (i.sku ?? "AUD-SKU").trim() || "AUD-SKU",
      title: (i.title ?? "BOM Item").trim() || "BOM Item",
      qty: Math.floor(i.qty as number),
    }));

  if (validItems.length === 0) {
    return { ok: false, error: "At least one quote item with qty > 0 is required." };
  }

  const itemCount = validItems.reduce((sum, i) => sum + i.qty, 0);
  return { ok: true, validItems, itemCount };
}

export function generateStoreRef(prefix: "AUD-O" | "AUD-Q"): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${stamp}-${rand}`;
}
