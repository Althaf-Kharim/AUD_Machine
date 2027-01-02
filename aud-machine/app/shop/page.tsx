import { Suspense } from "react";
import { connection } from "next/server";
import { getStorefrontCatalogue } from "@/lib/store/queries";
import StorefrontClient from "@/components/shop/StorefrontClient";

async function LiveStorefront() {
  await connection();
  const data = await getStorefrontCatalogue();
  return (
    <StorefrontClient
      configured={data.configured}
      error={data.error}
      categories={data.categories}
      products={data.products}
      brands={data.brands}
    />
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="aud-shell py-14 text-sm text-steel">
          Loading AUD Machine hardware catalogue…
        </div>
      }
    >
      <LiveStorefront />
    </Suspense>
  );
}
