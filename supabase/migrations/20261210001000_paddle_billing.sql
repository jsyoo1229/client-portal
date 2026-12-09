-- Paddle starter webhook storage. Sandbox only; no entitlement is derived from email.
create table public.customers(customer_id text primary key,email text not null,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.subscriptions(subscription_id text primary key,subscription_status text not null,price_id text,product_id text,scheduled_change text,customer_id text not null references public.customers(customer_id),created_at timestamptz not null default now(),updated_at timestamptz not null default now());
alter table public.customers enable row level security;
alter table public.subscriptions enable row level security;
revoke all on public.customers,public.subscriptions from anon,authenticated;
grant select,insert,update on public.customers,public.subscriptions to service_role;
