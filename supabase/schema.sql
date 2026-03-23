create extension if not exists "pgcrypto";

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  seller_id uuid not null,
  seller_name text not null,
  title text not null,
  description text not null,
  price numeric not null check (price >= 0),
  category text not null,
  location text not null,
  image_urls text[] not null default '{}'
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid not null,
  total_amount numeric not null check (total_amount >= 0),
  payment_method text not null,
  status text not null default 'Pending',
  items jsonb not null default '[]'::jsonb
);

alter table public.products enable row level security;
alter table public.orders enable row level security;

create policy "Products are readable by everyone"
on public.products for select
using (true);

create policy "Sellers can insert own products"
on public.products for insert
with check (auth.uid() = seller_id);

create policy "Users can read own orders"
on public.orders for select
using (auth.uid() = user_id);

create policy "Users can create own orders"
on public.orders for insert
with check (auth.uid() = user_id);
