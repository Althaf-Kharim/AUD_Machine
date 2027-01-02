import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getProductBySlug } from "@/lib/store/queries";
import ProductArtwork from "@/components/shop/ProductArtwork";
import ProductDetailClient from "@/components/shop/ProductDetailClient";
import ShopHeader from "@/components/shop/ShopHeader";

function formatInr(amount: number | null): string {
  if (amount === null || !Number.isFinite(amount) || amount <= 0) {
    return "Quote Only — Request BOM";
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

async function ProductDetailContent({ slug }: { slug: string }) {
  await connection();
  const { product, category, subcategory, related, error } = await getProductBySlug(slug);

  if (error) {
    return (
      <div className="aud-shell py-12">
        <div className="rounded-2xl border border-coral/40 bg-cream p-6 text-sm text-navy">
          Unable to load product: {error}
        </div>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const specEntries = Object.entries(product.technical_specs);
  const keySpecEntries = Object.entries(product.key_specs);

  return (
    <div className="min-h-screen bg-ivory">
      <ShopHeader />

      <div className="aud-shell py-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-steel">
          <Link href="/shop" className="hover:underline">
            Store
          </Link>
          {category && (
            <>
              <span>/</span>
              <span>{category.name}</span>
            </>
          )}
          {subcategory && (
            <>
              <span>/</span>
              <span>{subcategory.name}</span>
            </>
          )}
          <span>/</span>
          <span className="font-semibold text-navy">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ProductArtwork product={product} className="aspect-[4/3]" priority />
          </div>

          <div className="rounded-2xl border border-navy/12 bg-cream p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-navy/90 px-3 py-1 font-mono font-semibold text-lime">
                {product.sku}
              </span>
              <span className="rounded-full border border-navy/15 bg-ivory px-3 py-1 font-medium text-navy">
                {product.pricing_mode === "retail" ? "Retail Ready" : "Quote-Only"}
              </span>
              {product.brand && (
                <span className="rounded-full bg-haze px-3 py-1 font-medium text-steel">
                  {product.brand}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">{product.name}</h1>

            <p className="mt-3 font-heading text-2xl font-extrabold text-navy">
              {formatInr(product.selling_price)}
            </p>
            <p className="mt-1 text-xs text-ink/70">
              Availability:{" "}
              {product.pricing_mode === "retail"
                ? `${product.stock_quantity} units (${product.stock_status.replaceAll("_", " ")})`
                : "Available via BOM / Bulk Quote (zero-price checkout disabled)"}
            </p>

            {product.short_description && (
              <p className="mt-4 text-sm leading-relaxed text-ink/85">
                {product.short_description}
              </p>
            )}

            {keySpecEntries.length > 0 && (
              <dl className="mt-5 grid gap-2 sm:grid-cols-2">
                {keySpecEntries.map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-xl border border-navy/10 bg-ivory px-3.5 py-2.5"
                  >
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-steel">
                      {k}
                    </dt>
                    <dd className="mt-0.5 text-xs font-semibold text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            <ProductDetailClient product={product} />
          </div>
        </div>

        {/* Separated Prose Description & Structured Technical Specifications Table */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-navy/12 bg-cream p-6 lg:col-span-6">
            <h2 className="text-lg font-bold text-navy">Overview &amp; Application Notes</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink/85">
              {product.description || "Detailed description will be updated in Admin."}
            </p>
          </section>

          <section className="rounded-2xl border border-navy/12 bg-cream p-6 lg:col-span-6">
            <h2 className="text-lg font-bold text-navy">Technical Specifications</h2>
            {specEntries.length === 0 ? (
              <p className="mt-3 text-sm text-ink/70">
                Structured parameters are not yet populated for this SKU; manage specs in `/admin`.
              </p>
            ) : (
              <table className="mt-3 w-full border-collapse text-left text-xs">
                <tbody className="divide-y divide-navy/10">
                  {specEntries.map(([key, val]) => (
                    <tr key={key}>
                      <th className="py-2 pr-4 font-heading font-semibold text-steel">{key}</th>
                      <td className="py-2 font-medium text-navy">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-navy">Related Components</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/shop/product/${item.slug}`}
                  className="ios-gloss-card rounded-2xl p-4"
                >
                  <ProductArtwork product={item} />
                  <p className="mt-2.5 font-mono text-[11px] text-steel">{item.sku}</p>
                  <h3 className="mt-0.5 line-clamp-1 font-heading text-sm font-bold text-navy">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-heading text-sm font-bold text-navy">
                    {formatInr(item.selling_price)}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Suspense
      fallback={
        <div className="aud-shell py-14 text-sm text-steel">Loading component details…</div>
      }
    >
      <ProductDetailContent slug={slug} />
    </Suspense>
  );
}
