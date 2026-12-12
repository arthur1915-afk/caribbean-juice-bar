-- Caribbean Juice Bar loyalty and welcome coupon storage
create extension if not exists pgcrypto;

create table if not exists public.loyalty_customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  phone_normalized text not null,
  email text not null,
  email_normalized text not null,
  date_of_birth date not null,
  created_at timestamptz not null default now()
);

create unique index if not exists loyalty_customers_phone_normalized_uidx on public.loyalty_customers(phone_normalized);
create unique index if not exists loyalty_customers_email_normalized_uidx on public.loyalty_customers(email_normalized);

create table if not exists public.loyalty_coupons (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.loyalty_customers(id) on delete cascade,
  coupon_code text not null unique,
  reward_name text not null default 'Free Smoothie',
  status text not null default 'active' check (status in ('active','redeemed','expired')),
  issued_at timestamptz not null default now(),
  expires_at timestamptz not null,
  redeemed_at timestamptz,
  redeemed_by text,
  created_at timestamptz not null default now()
);

create index if not exists loyalty_coupons_customer_id_idx on public.loyalty_coupons(customer_id);
create index if not exists loyalty_coupons_status_expiry_idx on public.loyalty_coupons(status, expires_at);

alter table public.loyalty_customers enable row level security;
alter table public.loyalty_coupons enable row level security;
revoke all on public.loyalty_customers from anon, authenticated;
revoke all on public.loyalty_coupons from anon, authenticated;
grant all on public.loyalty_customers to service_role;
grant all on public.loyalty_coupons to service_role;
