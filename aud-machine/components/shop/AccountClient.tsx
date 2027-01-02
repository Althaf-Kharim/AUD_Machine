"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import type { CustomerAddress, CustomerProfile, WishlistEntry } from "@/lib/store/account";
import ShopHeader from "./ShopHeader";
import AccountOrdersQuotesPanel from "./AccountOrdersQuotesPanel";

export default function AccountClient({
  configured,
  userEmail,
  initialProfile,
  initialAddresses,
  initialWishlist,
}: {
  configured: boolean;
  userEmail: string | null;
  initialProfile: CustomerProfile | null;
  initialAddresses: CustomerAddress[];
  initialWishlist: WishlistEntry[];
}) {
  const [email, setEmail] = useState(userEmail);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authStatus, setAuthStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [fullName, setFullName] = useState(initialProfile?.full_name ?? "");
  const [phone, setPhone] = useState(initialProfile?.phone ?? "");
  const [organization, setOrganization] = useState(initialProfile?.organization ?? "");
  const [gstin, setGstin] = useState(initialProfile?.gstin ?? "");
  const [profileMsg, setProfileMsg] = useState<string | null>(null);

  const [addresses, setAddresses] = useState<CustomerAddress[]>(initialAddresses);
  const [addrLabel, setAddrLabel] = useState("School Lab");
  const [recipient, setRecipient] = useState("");
  const [addrPhone, setAddrPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("Bengaluru");
  const [stateName, setStateName] = useState("Karnataka");
  const [postalCode, setPostalCode] = useState("");
  const [addrGstin, setAddrGstin] = useState("");
  const [addrMsg, setAddrMsg] = useState<string | null>(null);

  const [wishlist, setWishlist] = useState<WishlistEntry[]>(initialWishlist);

  async function handleAuthSubmit(e: FormEvent) {
    e.preventDefault();
    if (!configured) return;
    setBusy(true);
    setAuthStatus(null);
    try {
      const supabase = createClient();
      if (authMode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: authEmail.trim(),
          password: authPassword,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/shop/account` },
        });
        if (error) {
          setAuthStatus(error.message);
        } else {
          setAuthStatus("Account created. Check your inbox to verify, or sign in if auto-confirmed.");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: authEmail.trim(),
          password: authPassword,
        });
        if (error) {
          setAuthStatus(error.message);
        } else {
          setEmail(data.user?.email ?? authEmail.trim());
          window.location.reload();
        }
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setEmail(null);
    window.location.reload();
  }

  async function handleSaveProfile(e: FormEvent) {
    e.preventDefault();
    setProfileMsg(null);
    const res = await fetch("/api/store/account/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: fullName,
        phone: phone || null,
        organization: organization || null,
        gstin: gstin || null,
      }),
    });
    const data = await res.json();
    setProfileMsg(res.ok ? "Profile saved." : data.error ?? "Could not save profile.");
  }

  async function handleAddAddress(e: FormEvent) {
    e.preventDefault();
    setAddrMsg(null);
    const res = await fetch("/api/store/account/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: addrLabel,
        recipient_name: recipient,
        phone: addrPhone,
        line1,
        city,
        state: stateName,
        postal_code: postalCode,
        country: "India",
        gstin: addrGstin || null,
        is_default: addresses.length === 0,
      }),
    });
    const data = await res.json();
    if (res.ok && data.address) {
      setAddresses((prev) => [data.address as CustomerAddress, ...prev]);
      setRecipient("");
      setAddrPhone("");
      setLine1("");
      setPostalCode("");
      setAddrGstin("");
      setAddrMsg("Address saved.");
    } else {
      setAddrMsg(data.error ?? "Could not save address.");
    }
  }

  async function handleDeleteAddress(id: string) {
    const res = await fetch(`/api/store/account/addresses?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
    }
  }

  async function handleRemoveWishlist(productId: string) {
    const res = await fetch("/api/store/wishlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product_id: productId }),
    });
    if (res.ok) {
      setWishlist((prev) => prev.filter((w) => w.product_id !== productId));
    }
  }

  return (
    <div className="min-h-screen bg-ivory">
      <ShopHeader />

      <section className="aud-shell py-8">
        {!email ? (
          <div className="mx-auto max-w-md rounded-2xl border border-navy/15 bg-cream p-6">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
              Customer &amp; Institutional Portal
            </p>
            <h1 className="mt-1 text-2xl font-bold text-navy">
              {authMode === "signin" ? "Sign in to AUD Store" : "Create an Account"}
            </h1>
            <p className="mt-1 text-xs text-ink/75">
              Save shipping addresses, GSTIN details, and wishlisted hardware components.
            </p>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setAuthMode("signin")}
                className={`flex-1 rounded-full py-1.5 text-xs font-semibold ${
                  authMode === "signin" ? "bg-navy text-cream" : "bg-ivory text-navy"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("signup")}
                className={`flex-1 rounded-full py-1.5 text-xs font-semibold ${
                  authMode === "signup" ? "bg-navy text-cream" : "bg-ivory text-navy"
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="mt-4 space-y-3">
              <input
                type="email"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                placeholder="Email address"
                className="w-full rounded-xl border border-navy/15 bg-ivory px-3.5 py-2 text-sm"
              />
              <input
                type="password"
                required
                minLength={6}
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                placeholder="Password (min 6 characters)"
                className="w-full rounded-xl border border-navy/15 bg-ivory px-3.5 py-2 text-sm"
              />
              <button
                type="submit"
                disabled={busy || !configured}
                className="btn btn-primary w-full"
              >
                {busy ? "Please waitâ€¦" : authMode === "signin" ? "Sign In" : "Create Account"}
              </button>
            </form>

            {authStatus && <p className="mt-3 text-xs font-semibold text-steel">{authStatus}</p>}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-navy/15 bg-cream p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-steel">
                  Signed In Account
                </p>
                <h1 className="text-2xl font-bold text-navy">{email}</h1>
              </div>
              <button type="button" onClick={handleSignOut} className="btn btn-outline text-xs">
                Sign Out
              </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <form
                onSubmit={handleSaveProfile}
                className="space-y-3 rounded-2xl border border-navy/15 bg-cream p-6"
              >
                <h2 className="text-lg font-bold text-navy">Profile &amp; Billing Details</h2>
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="w-full rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                />
                <input
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="School / Institution / Company"
                  className="w-full rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                />
                <input
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  placeholder="GSTIN (optional)"
                  className="w-full rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                />
                <button type="submit" className="btn btn-primary text-xs">
                  Save Profile
                </button>
                {profileMsg && <p className="text-xs font-semibold text-steel">{profileMsg}</p>}
              </form>

              <form
                onSubmit={handleAddAddress}
                className="space-y-3 rounded-2xl border border-navy/15 bg-cream p-6"
              >
                <h2 className="text-lg font-bold text-navy">Add Shipping Address</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={addrLabel}
                    onChange={(e) => setAddrLabel(e.target.value)}
                    placeholder="Label (e.g., ATL Lab)"
                    className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                  />
                  <input
                    required
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Recipient name"
                    className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    value={addrPhone}
                    onChange={(e) => setAddrPhone(e.target.value)}
                    placeholder="Contact phone"
                    className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                  />
                  <input
                    value={addrGstin}
                    onChange={(e) => setAddrGstin(e.target.value)}
                    placeholder="Address GSTIN (optional)"
                    className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                  />
                </div>
                <input
                  required
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  placeholder="Street / Campus address"
                  className="w-full rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                />
                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                  />
                  <input
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="State"
                    className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                  />
                  <input
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="PIN code"
                    className="rounded-xl border border-navy/15 bg-ivory px-3 py-2 text-sm"
                  />
                </div>
                <button type="submit" className="btn btn-outline text-xs">
                  Save Address
                </button>
                {addrMsg && <p className="text-xs font-semibold text-steel">{addrMsg}</p>}
              </form>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-navy/15 bg-cream p-6">
                <h2 className="text-lg font-bold text-navy">Saved Addresses ({addresses.length})</h2>
                {addresses.length === 0 ? (
                  <p className="mt-2 text-sm text-ink/70">No addresses saved yet.</p>
                ) : (
                  <ul className="mt-3 space-y-3 text-sm">
                    {addresses.map((addr) => (
                      <li
                        key={addr.id}
                        className="flex items-start justify-between gap-3 rounded-xl border border-navy/10 bg-ivory p-3.5"
                      >
                        <div>
                          <p className="font-semibold text-navy">
                            {addr.label} Â· {addr.recipient_name}
                          </p>
                          <p className="text-xs text-ink/80">
                            {addr.line1}, {addr.city}, {addr.state} - {addr.postal_code}
                          </p>
                          <p className="text-xs text-steel">{addr.phone}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteAddress(addr.id)}
                          className="text-xs text-coral underline"
                        >
                          Delete
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-2xl border border-navy/15 bg-cream p-6">
                <h2 className="text-lg font-bold text-navy">Wishlist ({wishlist.length})</h2>
                {wishlist.length === 0 ? (
                  <p className="mt-2 text-sm text-ink/70">No saved items yet.</p>
                ) : (
                  <ul className="mt-3 divide-y divide-navy/10 text-sm">
                    {wishlist.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-3 py-2.5">
                        <div>
                          <Link
                            href={`/shop/product/${item.slug}`}
                            className="font-semibold text-navy hover:underline"
                          >
                            {item.name}
                          </Link>
                          <p className="font-mono text-xs text-steel">{item.sku}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveWishlist(item.product_id)}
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
              <div className="rounded-2xl border border-navy/15 bg-cream p-6">
                <h2 className="text-lg font-bold text-navy">Orders &amp; BOM Quotes</h2>
                <div className="mt-3">
                  <AccountOrdersQuotesPanel email={email ?? undefined} />
                </div>
              </div>
          </div>
        )}
      </section>
    </div>
  );
}

