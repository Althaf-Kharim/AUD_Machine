-- =====================================================================
-- AUD Machine Hardware Store — Iteration S1 Core Database Schema & RLS
-- Target: Supabase PostgreSQL 15+ (Mumbai / ap-south-1 recommended)
-- Design: Supports all 308 master catalogue rows immediately (retail +
--         quote_only), structured specs separate from prose, full 9-status
--         order lifecycle, Razorpay/dynamic UPI QR + optional manual review,
--         independent BOM/bulk quotation workflow, RBAC (admin/customer),
--         and private Supabase Storage buckets.
-- Safe to run once on a fresh project (uses IF NOT EXISTS where practical).
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Non-exposed schema for security-definer RLS helper functions
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;
GRANT USAGE ON SCHEMA private TO authenticated, service_role;

-- ---------- Utility Triggers ----------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := pg_catalog.now();
  RETURN NEW;
END;
$$;

-- ---------- Profiles (RBAC: customer / admin) ----------
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  full_name text,
  phone text,
  institution_name text,
  role text NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- Helper: admin check wrapped in private schema (not callable by anon)
CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = (SELECT auth.uid())
      AND role = 'admin'
  );
$$;

REVOKE ALL ON FUNCTION private.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION private.is_admin() TO authenticated, service_role;

-- Auto-create customer profile when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    'customer'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Prevent customers from self-promoting to admin
CREATE OR REPLACE FUNCTION public.prevent_role_escalation()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role THEN
    IF current_user IN ('postgres', 'supabase_admin')
       OR COALESCE(current_setting('request.jwt.claim.role', true), '') = 'service_role'
       OR (SELECT private.is_admin()) THEN
      RETURN NEW;
    ELSE
      RAISE EXCEPTION 'Only administrators may change user roles';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_profiles_prevent_role_escalation ON public.profiles;
CREATE TRIGGER trg_profiles_prevent_role_escalation
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.prevent_role_escalation();

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------- Categories (nested parent -> subcategory) ----------
CREATE TABLE IF NOT EXISTS public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  parent_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  description text,
  image_url text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_categories_parent ON public.categories(parent_id);
CREATE INDEX IF NOT EXISTS idx_categories_active_sort ON public.categories(is_active, sort_order);

DROP TRIGGER IF EXISTS trg_categories_updated_at ON public.categories;
CREATE TRIGGER trg_categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------- Products (308+ catalogue items, structured specs separated) ----------
CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sku text NOT NULL UNIQUE,
  legacy_sku text,
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  subcategory_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  source_category text,
  brand text,
  selling_price numeric(12,2) CHECK (selling_price IS NULL OR selling_price > 0),
  mrp numeric(12,2) CHECK (mrp IS NULL OR mrp > 0),
  gst_rate numeric(5,2) CHECK (gst_rate IS NULL OR (gst_rate >= 0 AND gst_rate <= 28)),
  hsn_code text,
  pricing_mode text NOT NULL DEFAULT 'quote_only' CHECK (pricing_mode IN ('retail', 'quote_only')),
  CHECK (pricing_mode <> 'retail' OR selling_price IS NOT NULL),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'draft', 'inactive')),
  stock_quantity integer NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  low_stock_threshold integer NOT NULL DEFAULT 10 CHECK (low_stock_threshold >= 0),
  stock_status text NOT NULL DEFAULT 'on_request'
    CHECK (stock_status IN ('in_stock', 'low_stock', 'out_of_stock', 'on_request')),
  short_description text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  key_specs jsonb NOT NULL DEFAULT '{}'::jsonb,
  technical_specs jsonb NOT NULL DEFAULT '{}'::jsonb,
  images jsonb NOT NULL DEFAULT '[]'::jsonb,
  related_product_ids uuid[] NOT NULL DEFAULT '{}',
  is_featured boolean NOT NULL DEFAULT false,
  raw_price_note text,
  needs_review boolean NOT NULL DEFAULT false,
  audit_notes text,
  search_vector tsvector GENERATED ALWAYS AS (
    to_tsvector(
      'english',
      coalesce(name, '') || ' ' ||
      coalesce(sku, '') || ' ' ||
      coalesce(legacy_sku, '') || ' ' ||
      coalesce(brand, '') || ' ' ||
      coalesce(short_description, '') || ' ' ||
      coalesce(description, '') || ' ' ||
      coalesce(key_specs::text, '') || ' ' ||
      coalesce(technical_specs::text, '')
    )
  ) STORED,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_subcategory ON public.products(subcategory_id);
CREATE INDEX IF NOT EXISTS idx_products_status_mode ON public.products(status, pricing_mode);
CREATE INDEX IF NOT EXISTS idx_products_price ON public.products(selling_price) WHERE selling_price IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_products_needs_review ON public.products(needs_review) WHERE needs_review = true;
CREATE INDEX IF NOT EXISTS idx_products_search_gin ON public.products USING gin(search_vector);

-- Auto-compute stock_status & updated_at cleanly on insert/update
CREATE OR REPLACE FUNCTION public.compute_product_stock_status()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF NEW.pricing_mode = 'quote_only' THEN
    NEW.stock_status := 'on_request';
  ELSIF NEW.stock_quantity <= 0 THEN
    NEW.stock_status := 'out_of_stock';
  ELSIF NEW.stock_quantity <= NEW.low_stock_threshold THEN
    NEW.stock_status := 'low_stock';
  ELSE
    NEW.stock_status := 'in_stock';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_products_stock_status ON public.products;
CREATE TRIGGER trg_products_stock_status
  BEFORE INSERT OR UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.compute_product_stock_status();

DROP TRIGGER IF EXISTS trg_products_updated_at ON public.products;
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------- Customer Addresses & Wishlists ----------
CREATE TABLE IF NOT EXISTS public.customer_addresses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  label text NOT NULL DEFAULT 'Home',
  recipient_name text NOT NULL,
  phone text NOT NULL,
  line1 text NOT NULL,
  line2 text,
  city text NOT NULL,
  state text NOT NULL,
  pincode text NOT NULL,
  institution_name text,
  gstin text,
  is_default boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_addresses_user ON public.customer_addresses(user_id);

DROP TRIGGER IF EXISTS trg_addresses_updated_at ON public.customer_addresses;
CREATE TRIGGER trg_addresses_updated_at
  BEFORE UPDATE ON public.customer_addresses
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.wishlists (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, product_id)
);

CREATE INDEX IF NOT EXISTS idx_wishlists_product ON public.wishlists(product_id);

-- ---------- Persistent Carts ----------
CREATE TABLE IF NOT EXISTS public.carts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  guest_token_hash text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_carts_updated_at ON public.carts;
CREATE TRIGGER trg_carts_updated_at
  BEFORE UPDATE ON public.carts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.cart_items (
  cart_id uuid NOT NULL REFERENCES public.carts(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  quantity integer NOT NULL CHECK (quantity > 0 AND quantity <= 999),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (cart_id, product_id)
);

-- ---------- Orders, Line Items & Status History (All 9 statuses) ----------
CREATE SEQUENCE IF NOT EXISTS public.order_number_seq START 1001;

CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE DEFAULT ('AUD-ORD-' || lpad(nextval('public.order_number_seq')::text, 6, '0')),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  guest_email text,
  guest_phone text,
  guest_access_token_hash text,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  shipping_address jsonb NOT NULL,
  billing_address jsonb,
  status text NOT NULL DEFAULT 'pending_payment' CHECK (
    status IN (
      'pending_payment',
      'payment_details_received',
      'payment_received',
      'order_confirmed',
      'processing',
      'shipped',
      'out_for_delivery',
      'delivered',
      'cancelled',
      'refunded'
    )
  ),
  payment_method text NOT NULL CHECK (
    payment_method IN ('razorpay', 'upi_qr', 'manual_upi', 'cod', 'upi_cod_split')
  ),
  payment_status text NOT NULL DEFAULT 'unpaid' CHECK (
    payment_status IN ('unpaid', 'pending_verification', 'partially_paid', 'paid', 'failed', 'refunded')
  ),
  subtotal numeric(12,2) NOT NULL CHECK (subtotal >= 0),
  discount_total numeric(12,2) NOT NULL DEFAULT 0 CHECK (discount_total >= 0),
  tax_total numeric(12,2) NOT NULL DEFAULT 0 CHECK (tax_total >= 0),
  shipping_total numeric(12,2) NOT NULL DEFAULT 0 CHECK (shipping_total >= 0),
  grand_total numeric(12,2) NOT NULL CHECK (grand_total >= 0),
  upfront_amount numeric(12,2) NOT NULL DEFAULT 0 CHECK (upfront_amount >= 0),
  cod_due_amount numeric(12,2) NOT NULL DEFAULT 0 CHECK (cod_due_amount >= 0),
  currency text NOT NULL DEFAULT 'INR',
  razorpay_order_id text UNIQUE,
  razorpay_payment_id text,
  razorpay_qr_id text,
  courier_name text,
  tracking_number text,
  tracking_url text,
  notes text,
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_user ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_payment_status ON public.orders(payment_status);

DROP TRIGGER IF EXISTS trg_orders_updated_at ON public.orders;
CREATE TRIGGER trg_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  sku text NOT NULL,
  name text NOT NULL,
  unit_price numeric(12,2) NOT NULL CHECK (unit_price >= 0),
  gst_rate numeric(5,2) NOT NULL DEFAULT 0,
  quantity integer NOT NULL CHECK (quantity > 0),
  line_total numeric(12,2) NOT NULL CHECK (line_total >= 0)
);

CREATE INDEX IF NOT EXISTS idx_order_items_order ON public.order_items(order_id);

CREATE TABLE IF NOT EXISTS public.order_status_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  from_status text,
  to_status text NOT NULL,
  note text,
  changed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_order_history_order ON public.order_status_history(order_id, created_at DESC);

-- ---------- Payment Transactions & Webhook Idempotency ----------
CREATE TABLE IF NOT EXISTS public.payment_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  provider text NOT NULL CHECK (provider IN ('razorpay', 'manual_upi', 'cod')),
  provider_order_id text,
  provider_payment_id text,
  provider_qr_id text,
  utr_or_txn_ref text,
  proof_storage_path text,
  amount numeric(12,2) NOT NULL CHECK (amount >= 0),
  currency text NOT NULL DEFAULT 'INR',
  status text NOT NULL DEFAULT 'initiated' CHECK (
    status IN ('initiated', 'pending_verification', 'captured', 'verified', 'failed', 'refunded')
  ),
  raw_payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  verified_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payment_tx_order ON public.payment_transactions(order_id);
CREATE INDEX IF NOT EXISTS idx_payment_tx_provider_pay ON public.payment_transactions(provider_payment_id);

CREATE TABLE IF NOT EXISTS public.webhook_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider text NOT NULL,
  event_id text NOT NULL,
  event_type text NOT NULL,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  processed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider, event_id)
);

-- ---------- Independent BOM / Bulk Quotations ----------
CREATE SEQUENCE IF NOT EXISTS public.quote_number_seq START 1001;

CREATE TABLE IF NOT EXISTS public.quotations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_number text NOT NULL UNIQUE DEFAULT ('AUD-QT-' || lpad(nextval('public.quote_number_seq')::text, 6, '0')),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  institution_name text,
  contact_name text NOT NULL,
  contact_email text NOT NULL,
  contact_phone text NOT NULL,
  city text,
  state text,
  gstin text,
  bom_file_path text,
  bom_file_name text,
  requirements_note text,
  status text NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'reviewing', 'quoted', 'accepted', 'declined', 'closed')
  ),
  quoted_total numeric(12,2) CHECK (quoted_total IS NULL OR quoted_total >= 0),
  admin_response text,
  responded_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_quotations_user ON public.quotations(user_id);
CREATE INDEX IF NOT EXISTS idx_quotations_status ON public.quotations(status, created_at DESC);

DROP TRIGGER IF EXISTS trg_quotations_updated_at ON public.quotations;
CREATE TRIGGER trg_quotations_updated_at
  BEFORE UPDATE ON public.quotations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.quotation_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quotation_id uuid NOT NULL REFERENCES public.quotations(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  sku text,
  name text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_quote_price numeric(12,2) CHECK (unit_quote_price IS NULL OR unit_quote_price >= 0),
  notes text
);

CREATE INDEX IF NOT EXISTS idx_quotation_items_quote ON public.quotation_items(quotation_id);

-- ---------- Store Settings (Public-safe flag separates secrets/emails) ----------
CREATE TABLE IF NOT EXISTS public.store_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_public boolean NOT NULL DEFAULT false,
  description text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_store_settings_updated_at ON public.store_settings;
CREATE TRIGGER trg_store_settings_updated_at
  BEFORE UPDATE ON public.store_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Safe configurable defaults (NO legacy addresses, NO hardcoded prices/credentials)
INSERT INTO public.store_settings (key, value, is_public, description) VALUES
  ('store_identity', '{"name":"AUD Machine Hardware Store","currency":"INR","whatsapp_number":"","support_email":"","orders_email":"","quotes_email":""}'::jsonb, true, 'Public contact & storefront identity settings'),
  ('shipping_policy', '{"flat_fee_inr":0,"free_shipping_above_inr":null,"note":"Shipping calculated or confirmed during checkout."}'::jsonb, true, 'Configurable shipping rules'),
  ('tax_policy', '{"gst_enabled":false,"prices_include_gst":true,"default_gst_rate":18}'::jsonb, true, 'Configurable GST display and calculation rules'),
  ('return_policy', '{"text":"Edit your cancellation, warranty, and return policy in Admin Settings."}'::jsonb, true, 'Store return and cancellation policy'),
  ('payment_methods', '{"razorpay_enabled":false,"upi_qr_enabled":false,"manual_upi_enabled":false,"cod_enabled":false,"upi_cod_split_enabled":false,"manual_upi_id":"","manual_merchant_name":"AUD Machine"}'::jsonb, true, 'Publicly displayed active payment methods (configure secrets in env vars)'),
  ('mentorship_config', '{"enabled":false,"plans":[]}'::jsonb, true, 'Optional V2 mentorship module toggle'),
  ('admin_notifications', '{"admin_alert_email":"","order_alerts_enabled":true,"quote_alerts_enabled":true}'::jsonb, false, 'Internal admin email routing (private)')
ON CONFLICT (key) DO NOTHING;

-- ---------- Admin Audit Logs ----------
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text,
  diff jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs(created_at DESC);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS) — Enabled on EVERY public table
-- =====================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "profiles_select_own_or_admin" ON public.profiles
  FOR SELECT TO authenticated
  USING (id = (SELECT auth.uid()) OR (SELECT private.is_admin()));
CREATE POLICY "profiles_update_own_or_admin" ON public.profiles
  FOR UPDATE TO authenticated
  USING (id = (SELECT auth.uid()) OR (SELECT private.is_admin()))
  WITH CHECK (id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

-- Categories (public read active; admin full)
CREATE POLICY "categories_public_read" ON public.categories
  FOR SELECT TO anon, authenticated
  USING (is_active = true);
CREATE POLICY "categories_admin_all" ON public.categories
  FOR ALL TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

-- Products (public read active — includes BOTH retail & quote_only; admin full)
CREATE POLICY "products_public_read" ON public.products
  FOR SELECT TO anon, authenticated
  USING (status = 'active');
CREATE POLICY "products_admin_all" ON public.products
  FOR ALL TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

-- Customer addresses
CREATE POLICY "addresses_owner_or_admin" ON public.customer_addresses
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()))
  WITH CHECK (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

-- Wishlists
CREATE POLICY "wishlists_owner_or_admin" ON public.wishlists
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()))
  WITH CHECK (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

-- Carts (signed-in owner; guest carts handled via server API with secret key)
CREATE POLICY "carts_owner_all" ON public.carts
  FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));
CREATE POLICY "cart_items_owner_all" ON public.cart_items
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.carts c
      WHERE c.id = cart_id AND c.user_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.carts c
      WHERE c.id = cart_id AND c.user_id = (SELECT auth.uid())
    )
  );

-- Orders (read own or admin; mutations strictly via server route handlers/admin)
CREATE POLICY "orders_select_own_or_admin" ON public.orders
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));
CREATE POLICY "orders_admin_all" ON public.orders
  FOR ALL TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "order_items_select_own_or_admin" ON public.order_items
  FOR SELECT TO authenticated
  USING (
    (SELECT private.is_admin()) OR EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_id AND o.user_id = (SELECT auth.uid())
    )
  );
CREATE POLICY "order_items_admin_all" ON public.order_items
  FOR ALL TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "order_history_select_own_or_admin" ON public.order_status_history
  FOR SELECT TO authenticated
  USING (
    (SELECT private.is_admin()) OR EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_id AND o.user_id = (SELECT auth.uid())
    )
  );
CREATE POLICY "order_history_admin_all" ON public.order_status_history
  FOR ALL TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

-- Payments & Webhooks (never direct browser writes)
CREATE POLICY "payment_tx_select_own_or_admin" ON public.payment_transactions
  FOR SELECT TO authenticated
  USING (
    (SELECT private.is_admin()) OR EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_id AND o.user_id = (SELECT auth.uid())
    )
  );
CREATE POLICY "payment_tx_admin_all" ON public.payment_transactions
  FOR ALL TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "webhook_events_admin_select" ON public.webhook_events
  FOR SELECT TO authenticated
  USING ((SELECT private.is_admin()));

-- Quotations (read own or admin; submissions via server API / authenticated)
CREATE POLICY "quotations_select_own_or_admin" ON public.quotations
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));
CREATE POLICY "quotations_admin_all" ON public.quotations
  FOR ALL TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

CREATE POLICY "quotation_items_select_own_or_admin" ON public.quotation_items
  FOR SELECT TO authenticated
  USING (
    (SELECT private.is_admin()) OR EXISTS (
      SELECT 1 FROM public.quotations q
      WHERE q.id = quotation_id AND q.user_id = (SELECT auth.uid())
    )
  );
CREATE POLICY "quotation_items_admin_all" ON public.quotation_items
  FOR ALL TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

-- Store settings (public read ONLY is_public=true; admin full)
CREATE POLICY "store_settings_public_read" ON public.store_settings
  FOR SELECT TO anon, authenticated
  USING (is_public = true);
CREATE POLICY "store_settings_admin_all" ON public.store_settings
  FOR ALL TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));

-- Audit logs (admin read only)
CREATE POLICY "audit_logs_admin_select" ON public.audit_logs
  FOR SELECT TO authenticated
  USING ((SELECT private.is_admin()));

-- =====================================================================
-- SUPABASE STORAGE BUCKETS & ACCESS CONTROL
-- =====================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('product-images', 'product-images', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('bom-uploads', 'bom-uploads', false, 15728640, ARRAY['application/pdf', 'text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']),
  ('payment-proofs', 'payment-proofs', false, 8388608, ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Product images: public read, admin write
DROP POLICY IF EXISTS "product_images_public_read" ON storage.objects;
CREATE POLICY "product_images_public_read" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "product_images_admin_write" ON storage.objects;
CREATE POLICY "product_images_admin_write" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id = 'product-images' AND (SELECT private.is_admin()))
  WITH CHECK (bucket_id = 'product-images' AND (SELECT private.is_admin()));

-- Private BOM uploads: owner folder or admin
DROP POLICY IF EXISTS "bom_uploads_owner_insert" ON storage.objects;
CREATE POLICY "bom_uploads_owner_insert" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'bom-uploads'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

DROP POLICY IF EXISTS "bom_uploads_owner_or_admin_select" ON storage.objects;
CREATE POLICY "bom_uploads_owner_or_admin_select" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'bom-uploads'
    AND (
      (storage.foldername(name))[1] = (SELECT auth.uid())::text
      OR (SELECT private.is_admin())
    )
  );

-- Private payment proofs: owner folder or admin
DROP POLICY IF EXISTS "payment_proofs_owner_insert" ON storage.objects;
CREATE POLICY "payment_proofs_owner_insert" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'payment-proofs'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

DROP POLICY IF EXISTS "payment_proofs_owner_or_admin_select" ON storage.objects;
CREATE POLICY "payment_proofs_owner_or_admin_select" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'payment-proofs'
    AND (
      (storage.foldername(name))[1] = (SELECT auth.uid())::text
      OR (SELECT private.is_admin())
    )
  );
