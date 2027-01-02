import { Suspense } from "react";
import { connection } from "next/server";
import { getAccountSnapshot } from "@/lib/store/account";
import AccountClient from "@/components/shop/AccountClient";

async function AccountContent() {
  await connection();
  const snap = await getAccountSnapshot();
  return (
    <AccountClient
      configured={snap.configured}
      userEmail={snap.user?.email ?? null}
      initialProfile={snap.profile}
      initialAddresses={snap.addresses}
      initialWishlist={snap.wishlist}
    />
  );
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="aud-shell py-14 text-sm text-steel">Loading account portal…</div>
      }
    >
      <AccountContent />
    </Suspense>
  );
}
