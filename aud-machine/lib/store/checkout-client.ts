export type CheckoutItemPayload = {
  productId?: string;
  sku?: string;
  title?: string;
  qty: number;
  unitPriceInr?: number | null;
  pricingMode?: string;
};

export type OrderResponse = {
  ok: boolean;
  orderRef?: string;
  status?: string;
  subtotalInr?: number;
  itemCount?: number;
  persisted?: boolean;
  message?: string;
  error?: string;
};

export type QuoteResponse = {
  ok: boolean;
  quoteRef?: string;
  status?: string;
  itemCount?: number;
  persisted?: boolean;
  message?: string;
  error?: string;
};

export async function submitRetailOrder(payload: {
  items: CheckoutItemPayload[];
  email?: string;
  shippingAddressId?: string;
}): Promise<OrderResponse> {
  const res = await fetch("/api/store/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return (await res.json()) as OrderResponse;
}

export async function submitBomQuote(payload: {
  items: CheckoutItemPayload[];
  organization?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  notes?: string;
}): Promise<QuoteResponse> {
  const res = await fetch("/api/store/quotes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return (await res.json()) as QuoteResponse;
}
