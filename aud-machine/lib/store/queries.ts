import "server-only";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/store/env";
import type { StoreCategory, StoreProduct } from "@/lib/store/types";

export type CategoryNode = StoreCategory & {
  subcategories: StoreCategory[];
};

export type StorefrontQueryResult = {
  configured: boolean;
  error: string | null;
  categories: CategoryNode[];
  products: StoreProduct[];
  brands: string[];
};

function normalizeProductRow(raw: Record<string, unknown>): StoreProduct {
  const imagesRaw = Array.isArray(raw.images) ? raw.images : [];
  const images = imagesRaw
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const rec = item as Record<string, unknown>;
      const url = typeof rec.url === "string" ? rec.url.trim() : "";
      if (!url) return null;
      return {
        url,
        alt: typeof rec.alt === "string" && rec.alt.trim() ? rec.alt : String(raw.name ?? "AUD Machine component"),
        source: typeof rec.source === "string" ? rec.source : undefined,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const toSpecMap = (v: unknown): Record<string, string> => {
    if (!v || typeof v !== "object" || Array.isArray(v)) return {};
    const out: Record<string, string> = {};
    for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
      if (val !== null && val !== undefined && String(val).trim() !== "") {
        out[String(k)] = String(val);
      }
    }
    return out;
  };

  const priceNum =
    raw.selling_price === null || raw.selling_price === undefined || raw.selling_price === ""
      ? null
      : Number(raw.selling_price);

  const pricingMode =
    raw.pricing_mode === "retail" && priceNum !== null && Number.isFinite(priceNum) && priceNum > 0
      ? "retail"
      : "quote_only";

  return {
    id: String(raw.id ?? ""),
    sku: String(raw.sku ?? ""),
    legacy_sku: raw.legacy_sku ? String(raw.legacy_sku) : null,
    slug: String(raw.slug ?? ""),
    name: String(raw.name ?? ""),
    category_id: raw.category_id ? String(raw.category_id) : null,
    subcategory_id: raw.subcategory_id ? String(raw.subcategory_id) : null,
    source_category: raw.source_category ? String(raw.source_category) : null,
    brand: raw.brand ? String(raw.brand) : null,
    selling_price: pricingMode === "retail" ? priceNum : null,
    mrp: raw.mrp !== null && raw.mrp !== undefined ? Number(raw.mrp) : null,
    gst_rate: raw.gst_rate !== null && raw.gst_rate !== undefined ? Number(raw.gst_rate) : null,
    hsn_code: raw.hsn_code ? String(raw.hsn_code) : null,
    pricing_mode: pricingMode,
    status: raw.status === "draft" || raw.status === "inactive" ? raw.status : "active",
    stock_quantity: Number(raw.stock_quantity ?? 0),
    low_stock_threshold: Number(raw.low_stock_threshold ?? 10),
    stock_status:
      raw.stock_status === "in_stock" ||
      raw.stock_status === "low_stock" ||
      raw.stock_status === "out_of_stock"
        ? raw.stock_status
        : "on_request",
    short_description: String(raw.short_description ?? ""),
    description: String(raw.description ?? ""),
    key_specs: toSpecMap(raw.key_specs),
    technical_specs: toSpecMap(raw.technical_specs),
    images,
    related_product_ids: Array.isArray(raw.related_product_ids)
      ? raw.related_product_ids.map(String)
      : [],
    is_featured: Boolean(raw.is_featured),
    raw_price_note: raw.raw_price_note ? String(raw.raw_price_note) : null,
    needs_review: Boolean(raw.needs_review),
    audit_notes: raw.audit_notes ? String(raw.audit_notes) : null,
    created_at: String(raw.created_at ?? ""),
    updated_at: String(raw.updated_at ?? ""),
  };
}

function buildCategoryTree(rows: StoreCategory[]): CategoryNode[] {
  const parents = rows
    .filter((c) => c.parent_id === null && c.is_active)
    .sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name));

  const byParent = new Map<string, StoreCategory[]>();
  for (const row of rows) {
    if (!row.parent_id || !row.is_active) continue;
    const list = byParent.get(row.parent_id) ?? [];
    list.push(row);
    byParent.set(row.parent_id, list);
  }

  return parents.map((parent) => ({
    ...parent,
    subcategories: (byParent.get(parent.id) ?? []).sort(
      (a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name),
    ),
  }));
}

export async function getStorefrontCatalogue(): Promise<StorefrontQueryResult> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      error: "Supabase environment variables are not configured.",
      categories: [],
      products: [],
      brands: [],
    };
  }

  try {
    const supabase = await createClient();

    const [catsRes, prodsRes] = await Promise.all([
      supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("products")
        .select("*")
        .eq("status", "active")
        .order("name", { ascending: true }),
    ]);

    if (catsRes.error || prodsRes.error) {
      return {
        configured: true,
        error: catsRes.error?.message ?? prodsRes.error?.message ?? "Failed to load catalogue.",
        categories: [],
        products: [],
        brands: [],
      };
    }

    const catRows = (catsRes.data ?? []) as StoreCategory[];
    const products = (prodsRes.data ?? []).map((r) =>
      normalizeProductRow(r as Record<string, unknown>),
    );

    const brandSet = new Set<string>();
    for (const p of products) {
      if (p.brand && p.brand.trim()) brandSet.add(p.brand.trim());
    }

    return {
      configured: true,
      error: null,
      categories: buildCategoryTree(catRows),
      products,
      brands: Array.from(brandSet).sort((a, b) => a.localeCompare(b)),
    };
  } catch (err) {
    return {
      configured: true,
      error: err instanceof Error ? err.message : "Unexpected catalogue error.",
      categories: [],
      products: [],
      brands: [],
    };
  }
}

export async function getProductBySlug(slug: string): Promise<{
  product: StoreProduct | null;
  category: StoreCategory | null;
  subcategory: StoreCategory | null;
  related: StoreProduct[];
  error: string | null;
}> {
  if (!isSupabaseConfigured()) {
    return { product: null, category: null, subcategory: null, related: [], error: null };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .eq("status", "active")
      .maybeSingle();

    if (error) {
      return { product: null, category: null, subcategory: null, related: [], error: error.message };
    }
    if (!data) {
      return { product: null, category: null, subcategory: null, related: [], error: null };
    }

    const product = normalizeProductRow(data as Record<string, unknown>);

    const catIds = [product.category_id, product.subcategory_id].filter(
      (id): id is string => Boolean(id),
    );

    let category: StoreCategory | null = null;
    let subcategory: StoreCategory | null = null;

    if (catIds.length > 0) {
      const { data: catRows } = await supabase
        .from("categories")
        .select("*")
        .in("id", catIds);
      for (const c of (catRows ?? []) as StoreCategory[]) {
        if (c.id === product.category_id) category = c;
        if (c.id === product.subcategory_id) subcategory = c;
      }
    }

    let related: StoreProduct[] = [];
    if (product.related_product_ids.length > 0) {
      const { data: relRows } = await supabase
        .from("products")
        .select("*")
        .eq("status", "active")
        .in("id", product.related_product_ids.slice(0, 4));
      related = (relRows ?? []).map((r) => normalizeProductRow(r as Record<string, unknown>));
    } else if (product.category_id) {
      const { data: relRows } = await supabase
        .from("products")
        .select("*")
        .eq("status", "active")
        .eq("category_id", product.category_id)
        .neq("id", product.id)
        .limit(4);
      related = (relRows ?? []).map((r) => normalizeProductRow(r as Record<string, unknown>));
    }

    return { product, category, subcategory, related, error: null };
  } catch (err) {
    return {
      product: null,
      category: null,
      subcategory: null,
      related: [],
      error: err instanceof Error ? err.message : "Failed to load product.",
    };
  }
}
