"use client";

import { useState } from "react";
import type { StoreProduct } from "@/lib/store/types";
import { useStore } from "./StoreContext";

export default function ProductDetailClient({ product }: { product: StoreProduct }) {
  const { addToCart, addToQuote, toggleCompare, compareIds } = useStore();
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState<string | null>(null);

  const isRetail =
    product.pricing_mode === "retail" &&
    product.selling_price !== null &&
    product.selling_price > 0;
  const isCompared = compareIds.includes(product.id);

  return (
    <div className="mt-6 space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="detail-qty" className="text-xs font-semibold text-steel">
          Quantity
        </label>
        <input
          id="detail-qty"
          type="number"
          min={1}
          max={999}
          value={qty}
          onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
          className="w-20 rounded-xl border border-navy/18 bg-ivory px-3 py-2 text-sm font-mono text-navy"
        />

        {isRetail ? (
          <button
            type="button"
            onClick={() => {
              const res = addToCart(product, qty);
              setMessage(res.ok ? `Added ${qty} × ${product.name} to cart.` : res.reason ?? "");
            }}
            className="btn btn-primary"
          >
            Add to Cart
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              addToQuote(product, qty);
              setMessage(`Added ${qty} × ${product.name} to BOM Quote Shortlist.`);
            }}
            className="btn btn-outline"
          >
            Add to BOM Quote
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            const res = toggleCompare(product.id);
            setMessage(
              res.ok
                ? isCompared
                  ? "Removed from comparison tray."
                  : "Added to comparison tray."
                : res.reason ?? "",
            );
          }}
          className="rounded-full border border-navy/15 bg-cream px-4 py-2 text-xs font-semibold text-navy hover:bg-haze"
        >
          {isCompared ? "Comparing" : "Compare Spec"}
        </button>
      </div>

      {message && (
        <p role="status" className="text-xs font-semibold text-steel">
          {message}
        </p>
      )}
    </div>
  );
}
