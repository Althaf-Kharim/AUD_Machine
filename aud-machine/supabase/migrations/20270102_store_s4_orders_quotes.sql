-- Pack S4: Storefront Orders & BOM Quotes tables
create table if not exists public.store_orders (
  id uuid primary key default gen_random_uuid(),
  order_ref text not null unique,
  user_id uuid null,
  email text null,
  shipping_address_id text null,
  status text not null default 'pending_payment' check (status in ('pending_payment', 'paid', 'fulfilled', 'cancelled')),
  subtotal_inr numeric(12, 2) not null check (subtotal_inr > 0),
  currency text not null default 'INR',
  created_at timestamptz not null default now()
);

create table if not exists public.store_order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.store_orders(id) on delete cascade,
  product_id text null,
  sku text not null,
  title text not null,
  qty integer not null check (qty > 0),
  unit_price_inr numeric(12, 2) not null check (unit_price_inr > 0),
  pricing_mode text not null default 'retail'
);

create table if not exists public.store_quotes (
  id uuid primary key default gen_random_uuid(),
  quote_ref text not null unique,
  user_id uuid null,
  organization text null,
  contact_name text null,
  email text null,
  phone text null,
  notes text null,
  status text not null default 'pending_quote' check (status in ('pending_quote', 'quoted', 'accepted', 'closed')),
  item_count integer not null check (item_count > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.store_quote_items (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.store_quotes(id) on delete cascade,
  quote_ref text not null,
  product_id text null,
  sku text not null,
  title text not null,
  qty integer not null check (qty > 0)
);

create index if not exists idx_store_orders_created_at on public.store_orders(created_at desc);
create index if not exists idx_store_quotes_created_at on public.store_quotes(created_at desc);

alter table public.store_orders enable row level security;
alter table public.store_order_items enable row level security;
alter table public.store_quotes enable row level security;
alter table public.store_quote_items enable row level security;
