import "server-only";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/store/env";

export type CustomerProfile = {
  id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  organization: string | null;
  gstin: string | null;
  role: string;
};

export type CustomerAddress = {
  id: string;
  label: string;
  recipient_name: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  gstin: string | null;
  is_default: boolean;
};

export type WishlistEntry = {
  id: string;
  product_id: string;
  sku: string;
  slug: string;
  name: string;
  pricing_mode: "retail" | "quote_only";
  selling_price: number | null;
};

export async function getAccountSnapshot() {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      user: null,
      profile: null,
      addresses: [] as CustomerAddress[],
      wishlist: [] as WishlistEntry[],
      error: null as string | null,
    };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userErr,
    } = await supabase.auth.getUser();

    if (userErr || !user) {
      return {
        configured: true,
        user: null,
        profile: null,
        addresses: [] as CustomerAddress[],
        wishlist: [] as WishlistEntry[],
        error: null as string | null,
      };
    }

    const [profileRes, addrRes, wishRes] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
      supabase
        .from("customer_addresses")
        .select("*")
        .eq("user_id", user.id)
        .order("is_default", { ascending: false })
        .order("created_at", { ascending: false }),
      supabase
        .from("wishlists")
        .select("id, product_id, products(sku, slug, name, pricing_mode, selling_price)")
        .eq("user_id", user.id),
    ]);

    const profile: CustomerProfile = {
      id: user.id,
      email: user.email ?? null,
      full_name: (profileRes.data?.full_name as string | null) ?? null,
      phone: (profileRes.data?.phone as string | null) ?? null,
      organization: (profileRes.data?.organization as string | null) ?? null,
      gstin: (profileRes.data?.gstin as string | null) ?? null,
      role: (profileRes.data?.role as string | null) ?? "customer",
    };

    const addresses: CustomerAddress[] = (addrRes.data ?? []).map((r) => ({
      id: String(r.id),
      label: String(r.label ?? "Shipping"),
      recipient_name: String(r.recipient_name ?? ""),
      phone: String(r.phone ?? ""),
      line1: String(r.line1 ?? ""),
      line2: r.line2 ? String(r.line2) : null,
      city: String(r.city ?? ""),
      state: String(r.state ?? ""),
      postal_code: String(r.postal_code ?? ""),
      country: String(r.country ?? "India"),
      gstin: r.gstin ? String(r.gstin) : null,
      is_default: Boolean(r.is_default),
    }));

    const wishlist: WishlistEntry[] = (wishRes.data ?? []).map((row) => {
      const rec = row as Record<string, unknown>;
      const prod = (rec.products ?? {}) as Record<string, unknown>;
      const priceVal =
        prod.selling_price === null || prod.selling_price === undefined
          ? null
          : Number(prod.selling_price);
      return {
        id: String(rec.id ?? ""),
        product_id: String(rec.product_id ?? ""),
        sku: String(prod.sku ?? ""),
        slug: String(prod.slug ?? ""),
        name: String(prod.name ?? "Component"),
        pricing_mode: prod.pricing_mode === "retail" ? "retail" : "quote_only",
        selling_price: priceVal && Number.isFinite(priceVal) && priceVal > 0 ? priceVal : null,
      };
    });

    return {
      configured: true,
      user: { id: user.id, email: user.email ?? null },
      profile,
      addresses,
      wishlist,
      error: profileRes.error?.message ?? addrRes.error?.message ?? wishRes.error?.message ?? null,
    };
  } catch (err) {
    return {
      configured: true,
      user: null,
      profile: null,
      addresses: [] as CustomerAddress[],
      wishlist: [] as WishlistEntry[],
      error: err instanceof Error ? err.message : "Failed to load account.",
    };
  }
}
