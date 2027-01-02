"use client";

import Link from "next/link";
import { useStore } from "./StoreContext";

function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ShopHeader({
  searchQuery,
  onSearchChange,
}: {
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}) {
  const { cartCount, cartSubtotal, quoteCount, compareIds } = useStore();

  return (
    <div className="mt-20 border-b border-navy/10 bg-ivory/85 backdrop-blur-md sm:mt-24">
      <div className="aud-shell flex flex-wrap items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="glass-sheen ios-pill rounded-full border border-navy/15 bg-cream/70 px-3 py-1.5 text-xs font-semibold text-navy hover:border-navy/30"
          >
            ← Back to AUD Machine
          </Link>
          <Link
            href="/shop"
            className="font-heading text-sm font-bold tracking-tight text-navy"
          >
            Hardware Store
          </Link>
        </div>

        {onSearchChange && (
          <div className="order-3 w-full md:order-2 md:max-w-md md:flex-1">
            <label htmlFor="shop-search-input" className="sr-only">
              Search products by name, SKU, or specifications
            </label>
            <input
              id="shop-search-input"
              type="search"
              value={searchQuery ?? ""}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search name, AUD- SKU, RF- legacy SKU, specs…"
              className="w-full rounded-full border border-navy/18 bg-cream px-4 py-2 text-sm text-navy placeholder:text-ink/50 focus:border-steel focus:outline-none"
            />
          </div>
        )}

        <div className="order-2 flex items-center gap-2 md:order-3">
          <Link
            href="/shop/account"
            className="ios-pill rounded-full border border-navy/14 bg-cream/65 px-3 py-1.5 text-xs font-medium text-navy hover:bg-haze"
          >
            Account
          </Link>
          <Link
            href="/shop#compare-tray"
            className="ios-pill rounded-full border border-navy/14 bg-cream/65 px-3 py-1.5 text-xs font-medium text-navy hover:bg-haze"
          >
            Compare ({compareIds.length}/4)
          </Link>
          <Link
            href="/shop#bom-shortlist"
            className="ios-pill rounded-full border border-navy/14 bg-cream/65 px-3 py-1.5 text-xs font-medium text-navy hover:bg-haze"
          >
            BOM Quote ({quoteCount})
          </Link>
          <span className="ios-shop-btn px-3.5 py-1.5 text-xs font-semibold">
            Cart ({cartCount}) · {formatInr(cartSubtotal)}
          </span>
        </div>
      </div>
    </div>
  );
}
