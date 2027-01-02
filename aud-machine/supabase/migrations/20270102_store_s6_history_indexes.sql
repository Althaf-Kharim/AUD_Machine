-- Pack S6: Storefront Account History & Checkout Polish
create table if not exists public.store_order_items_view_helper (
  id uuid primary key default gen_random_uuid()
);
-- Note: store_orders and store_quotes from S4 already support account history queries.
create index if not exists idx_store_orders_email on public.store_orders(email);
create index if not exists idx_store_quotes_email on public.store_quotes(email);
