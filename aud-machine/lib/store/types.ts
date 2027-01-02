// Strict TypeScript types matching supabase/migrations/0001_store_schema.sql

export type UserRole = "customer" | "admin";

export type PricingMode = "retail" | "quote_only";
export type ProductStatus = "active" | "draft" | "inactive";
export type StockStatus = "in_stock" | "low_stock" | "out_of_stock" | "on_request";

export type OrderStatus =
  | "pending_payment"
  | "payment_details_received"
  | "payment_received"
  | "order_confirmed"
  | "processing"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "refunded";

export type PaymentMethod =
  | "razorpay"
  | "upi_qr"
  | "manual_upi"
  | "cod"
  | "upi_cod_split";

export type PaymentStatus =
  | "unpaid"
  | "pending_verification"
  | "partially_paid"
  | "paid"
  | "failed"
  | "refunded";

export type QuotationStatus =
  | "new"
  | "reviewing"
  | "quoted"
  | "accepted"
  | "declined"
  | "closed";

export type ProductImage = {
  url: string;
  alt: string;
  source?: string;
};

export type StoreCategory = {
  id: string;
  name: string;
  slug: string;
  parent_id: string | null;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type StoreProduct = {
  id: string;
  sku: string;
  legacy_sku: string | null;
  slug: string;
  name: string;
  category_id: string | null;
  subcategory_id: string | null;
  source_category: string | null;
  brand: string | null;
  selling_price: number | null;
  mrp: number | null;
  gst_rate: number | null;
  hsn_code: string | null;
  pricing_mode: PricingMode;
  status: ProductStatus;
  stock_quantity: number;
  low_stock_threshold: number;
  stock_status: StockStatus;
  short_description: string;
  description: string;
  key_specs: Record<string, string>;
  technical_specs: Record<string, string>;
  images: ProductImage[];
  related_product_ids: string[];
  is_featured: boolean;
  raw_price_note: string | null;
  needs_review: boolean;
  audit_notes: string | null;
  created_at: string;
  updated_at: string;
};

export type UserProfile = {
  id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  institution_name: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
};

export type StoreSettingRow = {
  key: string;
  value: Record<string, unknown>;
  is_public: boolean;
  description: string | null;
  updated_at: string;
};
