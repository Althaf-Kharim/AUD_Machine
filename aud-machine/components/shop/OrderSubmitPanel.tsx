"use client";

import { useState, type FormEvent } from "react";
import { submitRetailOrder, type CheckoutItemPayload } from "@/lib/store/checkout-client";

export default function OrderSubmitPanel({
  items,
  onSuccess,
}: {
  items: CheckoutItemPayload[];
  onSuccess?: (orderRef: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderRef, setOrderRef] = useState<string | null>(null);

  const hasQuoteOnly = items.some(
    (i) => i.pricingMode === "quote_only" || !i.unitPriceInr || i.unitPriceInr <= 0
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (hasQuoteOnly) {
      setError("Remove quote-only / zero-price items before retail checkout.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await submitRetailOrder({ items, email });
      if (!res.ok || !res.orderRef) {
        setError(res.error ?? "Failed to place order.");
        return;
      }
      setOrderRef(res.orderRef);
      onSuccess?.(res.orderRef);
    } catch {
      setError("Network error while placing order.");
    } finally {
      setSubmitting(false);
    }
  }

  if (orderRef) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
        <p className="font-semibold">Retail Order Validated</p>
        <p className="mt-1">Reference: <span className="font-mono font-semibold">{orderRef}</span></p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 border-t border-slate-200 pt-4">
      <input
        type="email"
        required
        placeholder="Order confirmation email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />
      {hasQuoteOnly && (
        <p className="text-xs text-amber-700">
          Quote-only or zero-price items detected. Move them to BOM Quote to proceed.
        </p>
      )}
      {error && <p className="text-xs text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={submitting || items.length === 0 || hasQuoteOnly}
        className="w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
      >
        {submitting ? "Validating Order..." : "Place Retail Order"}
      </button>
    </form>
  );
}
