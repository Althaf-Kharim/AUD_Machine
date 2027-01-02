"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CategoryNode } from "@/lib/store/queries";
import type { StoreProduct } from "@/lib/store/types";
import { MAX_COMPARE_ITEMS, useStore } from "./StoreContext";
import ProductArtwork from "./ProductArtwork";
import ShopHeader from "./ShopHeader";
import OrderSubmitPanel from "./OrderSubmitPanel";
import QuoteSubmitPanel from "./QuoteSubmitPanel";

type SortMode = "relevance" | "price_asc" | "price_desc" | "name_asc";

function formatInr(amount: number | null): string {
  if (amount === null || !Number.isFinite(amount) || amount <= 0) {
    return "Quote Only";
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function StorefrontClient({
  configured,
  error,
  categories,
  products,
  brands,
}: {
  configured: boolean;
  error: string | null;
  categories: CategoryNode[];
  products: StoreProduct[];
  brands: string[];
}) {
  const {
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
  } = useStore();

  const [query, setQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string>("all");
  const [modeFilter, setModeFilter] = useState<"all" | "retail" | "quote_only">("all");
  const [stockFilter, setStockFilter] = useState<"all" | "in_stock" | "on_request">("all");
  const [brandFilter, setBrandFilter] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortMode>("relevance");
  const [toast, setToast] = useState<string | null>(null);

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === selectedCategoryId) ?? null,
    [categories, selectedCategoryId],
  );

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) {
      if (p.category_id) map.set(p.category_id, (map.get(p.category_id) ?? 0) + 1);
    }
    return map;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const priceCap = maxPrice.trim() ? Number(maxPrice) : null;

    const matches = products.filter((p) => {
      if (selectedCategoryId !== "all" && p.category_id !== selectedCategoryId) {
        return false;
      }
      if (selectedSubcategoryId !== "all" && p.subcategory_id !== selectedSubcategoryId) {
        return false;
      }
      if (modeFilter !== "all" && p.pricing_mode !== modeFilter) {
        return false;
      }
      if (stockFilter === "in_stock" && p.pricing_mode !== "retail") {
        return false;
      }
      if (stockFilter === "on_request" && p.pricing_mode !== "quote_only") {
        return false;
      }
      if (brandFilter !== "all" && (p.brand ?? "") !== brandFilter) {
        return false;
      }
      if (priceCap !== null && Number.isFinite(priceCap) && priceCap > 0) {
        if (p.selling_price === null || p.selling_price > priceCap) return false;
      }
      if (q) {
        const hay = [
          p.name,
          p.sku,
          p.legacy_sku ?? "",
          p.brand ?? "",
          p.short_description,
          p.description,
          JSON.stringify(p.key_specs),
          JSON.stringify(p.technical_specs),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...matches];
    if (sortBy === "price_asc") {
      sorted.sort((a, b) => (a.selling_price ?? Number.POSITIVE_INFINITY) - (b.selling_price ?? Number.POSITIVE_INFINITY));
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => (b.selling_price ?? -1) - (a.selling_price ?? -1));
    } else if (sortBy === "name_asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => {
        if (a.pricing_mode !== b.pricing_mode) {
          return a.pricing_mode === "retail" ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
      });
    }
    return sorted;
  }, [
    products,
    query,
    selectedCategoryId,
    selectedSubcategoryId,
    modeFilter,
    stockFilter,
    brandFilter,
    maxPrice,
    sortBy,
  ]);

  const compareProducts = useMemo(
    () => compareIds.map((id) => products.find((p) => p.id === id)).filter((p): p is StoreProduct => Boolean(p)),
    [compareIds, products],
  );

  const retailCount = useMemo(
    () => products.filter((p) => p.pricing_mode === "retail").length,
    [products],
  );
  const quoteOnlyCount = products.length - retailCount;

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2800);
  };

  return (
    <div className="min-h-screen bg-ivory">
      <ShopHeader searchQuery={query} onSearchChange={setQuery} />

      <section className="aud-shell py-8">
        <div className="vintage-frame flex flex-wrap items-end justify-between gap-4 rounded-2xl p-6">
          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
              AUD Machine Hardware Catalogue
            </p>
            <h1 className="mt-1 text-2xl font-bold text-navy sm:text-3xl">
              Robotics, Sensors, Power &amp; Lab Components
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-ink/80">
              All {products.length} master catalogue items are visible: {retailCount} priced items
              can be added to cart, and {quoteOnlyCount} unpriced/quote-only items can be
              shortlisted for BOM quoting (zero-price checkout is blocked).
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full border border-navy/15 bg-cream px-3 py-1.5 text-navy">
              Total: {products.length}
            </span>
            <span className="rounded-full border border-navy/15 bg-lime/25 px-3 py-1.5 text-navy">
              Retail Ready: {retailCount}
            </span>
            <span className="rounded-full border border-navy/15 bg-haze px-3 py-1.5 text-steel">
              Quote-Only: {quoteOnlyCount}
            </span>
          </div>
        </div>

        {toast && (
          <div
            role="status"
            className="mt-4 rounded-xl border border-navy/20 bg-navy px-4 py-2.5 text-sm font-medium text-cream"
          >
            {toast}
          </div>
        )}

        {!configured && (
          <div className="mt-6 rounded-2xl border border-steel/30 bg-haze p-5 text-sm text-navy">
            Supabase environment variables are not set yet. Configure `.env.local` and run the S1
            migrations to load live products.
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-2xl border border-coral/40 bg-cream p-5 text-sm text-navy">
            Catalogue load warning: {error}
          </div>
        )}

        {/* 13-Category Strip */}
        <div className="mt-6">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCategoryId("all");
                setSelectedSubcategoryId("all");
              }}
              className={`ios-pill rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                selectedCategoryId === "all"
                  ? "border-navy bg-navy text-cream"
                  : "border-navy/15 bg-cream text-navy hover:bg-haze"
              }`}
            >
              All Categories ({products.length})
            </button>
            {categories.map((cat) => {
              const active = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategoryId(cat.id);
                    setSelectedSubcategoryId("all");
                  }}
                  className={`ios-pill rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                    active
                      ? "border-navy bg-navy text-cream"
                      : "border-navy/15 bg-cream text-navy hover:bg-haze"
                  }`}
                >
                  {cat.name} ({categoryCounts.get(cat.id) ?? 0})
                </button>
              );
            })}
          </div>

          {activeCategory && activeCategory.subcategories.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-navy/10 bg-cream/80 px-4 py-2.5">
              <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-steel">
                Subcategories:
              </span>
              <button
                type="button"
                onClick={() => setSelectedSubcategoryId("all")}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  selectedSubcategoryId === "all"
                    ? "bg-steel text-cream"
                    : "bg-haze/70 text-navy hover:bg-haze"
                }`}
              >
                All
              </button>
              {activeCategory.subcategories.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedSubcategoryId(sub.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    selectedSubcategoryId === sub.id
                      ? "bg-steel text-cream"
                      : "bg-haze/70 text-navy hover:bg-haze"
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filters + Sort Toolbar */}
        <div className="mt-6 grid gap-3 rounded-2xl border border-navy/12 bg-cream/90 p-4 sm:grid-cols-2 lg:grid-cols-5">
          <select
            aria-label="Pricing mode filter"
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value as "all" | "retail" | "quote_only")}
            className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm text-navy"
          >
            <option value="all">All Pricing Modes</option>
            <option value="retail">Retail Priced Only</option>
            <option value="quote_only">Quote-Only / BOM</option>
          </select>

          <select
            aria-label="Stock status filter"
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value as "all" | "in_stock" | "on_request")}
            className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm text-navy"
          >
            <option value="all">All Availability</option>
            <option value="in_stock">Retail In Stock</option>
            <option value="on_request">Quote On Request</option>
          </select>

          <select
            aria-label="Brand filter"
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
            className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm text-navy"
          >
            <option value="all">All Brands</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <input
            type="number"
            min={1}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max price (â‚¹)"
            aria-label="Maximum retail price in INR"
            className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm text-navy"
          />

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm text-navy"
          >
            <option value="relevance">Sort: Retail First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name_asc">Name: A to Z</option>
          </select>
        </div>

        {/* Result Count & Clear */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-ink/80">
          <span>
            Showing <strong className="text-navy">{filteredProducts.length}</strong> of{" "}
            <strong className="text-navy">{products.length}</strong> items
          </span>
          {(query ||
            selectedCategoryId !== "all" ||
            modeFilter !== "all" ||
            stockFilter !== "all" ||
            brandFilter !== "all" ||
            maxPrice) && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategoryId("all");
                setSelectedSubcategoryId("all");
                setModeFilter("all");
                setStockFilter("all");
                setBrandFilter("all");
                setMaxPrice("");
              }}
              className="font-semibold text-steel underline hover:text-navy"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-navy/12 bg-cream p-10 text-center">
            <p className="font-heading text-lg font-bold text-navy">No matching components</p>
            <p className="mt-1 text-sm text-ink/75">
              Try clearing a filter or searching by SKU (for example `AUD-ARDUINO-UNO-REV3`).
            </p>
          </div>
        ) : (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const isRetail =
                product.pricing_mode === "retail" &&
                product.selling_price !== null &&
                product.selling_price > 0;
              const isCompared = compareIds.includes(product.id);

              return (
                <article
                  key={product.id}
                  className="ios-gloss-card flex flex-col justify-between rounded-2xl p-4"
                >
                  <div>
                    <Link href={`/shop/product/${product.slug}`} className="block">
                      <ProductArtwork product={product} />
                    </Link>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-steel">
                        {product.sku}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                          isRetail
                            ? "bg-lime/25 text-navy"
                            : "bg-haze text-steel"
                        }`}
                      >
                        {isRetail ? "Retail Ready" : "Quote Only"}
                      </span>
                    </div>

                    <Link href={`/shop/product/${product.slug}`} className="mt-1.5 block">
                      <h2 className="line-clamp-2 font-heading text-base font-bold text-navy hover:text-steel">
                        {product.name}
                      </h2>
                    </Link>

                    <p className="mt-1.5 line-clamp-2 text-xs text-ink/75">
                      {product.short_description || product.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-navy/10 pt-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-heading text-lg font-extrabold text-navy">
                        {formatInr(product.selling_price)}
                      </span>
                      <span className="text-[11px] text-ink/65">
                        {isRetail ? `${product.stock_quantity} in stock` : "BOM / Quote"}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      {isRetail ? (
                        <button
                          type="button"
                          onClick={() => {
                            const res = addToCart(product, 1);
                            notify(res.ok ? `Added ${product.name} to cart.` : res.reason ?? "");
                          }}
                          className="btn btn-primary flex-1 py-2 text-xs"
                        >
                          Add to Cart
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            addToQuote(product, 1);
                            notify(`Added ${product.name} to BOM quote list.`);
                          }}
                          className="btn btn-outline flex-1 py-2 text-xs"
                        >
                          Request Quote
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          const res = toggleCompare(product.id);
                          notify(
                            res.ok
                              ? isCompared
                                ? `Removed ${product.name} from compare.`
                                : `Added ${product.name} to compare.`
                              : res.reason ?? "",
                          );
                        }}
                        className={`rounded-full border px-3 py-2 text-xs font-semibold ${
                          isCompared
                            ? "border-navy bg-navy text-cream"
                            : "border-navy/15 bg-ivory text-navy hover:bg-haze"
                        }`}
                      >
                        {isCompared ? "Comparing" : "Compare"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Compare Tray (up to 4 items) */}
        <section
          id="compare-tray"
          className="mt-10 rounded-2xl border border-navy/15 bg-cream p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-navy">
                Specification Comparison ({compareProducts.length}/{MAX_COMPARE_ITEMS})
              </h2>
              <p className="text-xs text-ink/70">
                Compare SKU, pricing mode, stock, and extracted technical specifications side by side.
              </p>
            </div>
            {compareProducts.length > 0 && (
              <button type="button" onClick={clearCompare} className="btn btn-outline py-1.5 text-xs">
                Clear Compare
              </button>
            )}
          </div>

          {compareProducts.length === 0 ? (
            <p className="mt-3 text-sm text-ink/70">
              Select up to {MAX_COMPARE_ITEMS} products using the Compare button above.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-navy/15 text-navy">
                    <th className="py-2 pr-4 font-heading">Field</th>
                    {compareProducts.map((p) => (
                      <th key={p.id} className="py-2 pr-4 font-heading">
                        <Link href={`/shop/product/${p.slug}`} className="underline">
                          {p.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  <tr>
                    <td className="py-2 pr-4 font-semibold text-steel">SKU</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-2 pr-4 font-mono">
                        {p.sku}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-semibold text-steel">Price / Mode</td>
                    {compareProducts.map((p) => (
                      <td key={p.id} className="py-2 pr-4">
                        {formatInr(p.selling_price)} ({p.pricing_mode})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-semibold text-steel">Key Specs</td>
                    {compareProducts.map((p) => {
                      const entries = Object.entries(p.technical_specs);
                      return (
                        <td key={p.id} className="py-2 pr-4">
                          {entries.length === 0
                            ? "Specs pending Admin update"
                            : entries
                                .slice(0, 4)
                                .map(([k, v]) => `${k}: ${v}`)
                                .join(" Â· ")}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Cart & BOM Shortlist Preview (local S2 state; DB persistence in S3/S6) */}
        <div
          id="bom-shortlist"
          className="mt-6 grid gap-6 lg:grid-cols-2"
        >
          <div className="rounded-2xl border border-navy/15 bg-cream p-6">
            <h2 className="text-lg font-bold text-navy">Retail Cart ({cart.length} lines)</h2>
            {cart.length === 0 ? (
              <p className="mt-2 text-sm text-ink/70">No retail items added yet.</p>
            ) : (
              <>
              <ul className="mt-3 divide-y divide-navy/10 text-sm">
                {cart.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div>
                      <p className="font-semibold text-navy">{item.name}</p>
                      <p className="font-mono text-xs text-steel">
                        {item.sku} Â· {formatInr(item.selling_price)} each
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, item.quantity - 1)}
                        className="glass-icon-btn h-7 w-7 text-xs"
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        âˆ’
                      </button>
                      <span className="w-6 text-center font-mono text-xs">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, item.quantity + 1)}
                        className="glass-icon-btn h-7 w-7 text-xs"
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-coral underline"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-navy/10 pt-4">
                <OrderSubmitPanel
                  items={cart.map((item) => ({
                    productId: item.id,
                    sku: item.sku,
                    title: item.name,
                    qty: item.quantity,
                    unitPriceInr: item.selling_price ?? 0,
                    pricingMode: "retail",
                  }))}
                  onSuccess={() => {
                    cart.forEach((c) => removeFromCart(c.id));
                    notify("Retail order submitted.");
                  }}
                />
              </div>
              </>
            )}
          </div>

          <div className="rounded-2xl border border-navy/15 bg-cream p-6">
            <h2 className="text-lg font-bold text-navy">BOM Quote Shortlist ({quoteList.length} lines)</h2>
            {quoteList.length === 0 ? (
              <p className="mt-2 text-sm text-ink/70">
                Shortlist any quote-only components for institutional/lab bulk quotations.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-navy/10 text-sm">
                {quoteList.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div>
                      <p className="font-semibold text-navy">{item.name}</p>
                      <p className="font-mono text-xs text-steel">
                        {item.sku} Â· Qty {item.quantity}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromQuote(item.id)}
                      className="text-xs text-coral underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}




