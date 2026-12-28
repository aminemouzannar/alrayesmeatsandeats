create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null check (char_length(customer_name) between 1 and 80),
  customer_phone text not null check (char_length(customer_phone) between 7 and 25),
  items jsonb not null check (jsonb_typeof(items) = 'array'),
  estimated_subtotal_cents integer not null default 0 check (estimated_subtotal_cents >= 0),
  contains_unpriced_items boolean not null default false,
  status text not null default 'new' check (status in ('new', 'accepted', 'preparing', 'ready', 'completed', 'cancelled'))
);

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_customer_phone_created_at_idx on public.orders (customer_phone, created_at desc);

create table if not exists public.staff_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;
alter table public.staff_users enable row level security;

create or replace function public.is_order_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.staff_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_order_staff() from public;
grant execute on function public.is_order_staff() to authenticated;

revoke all on public.orders from anon, authenticated;
grant select, update on public.orders to authenticated;
grant all on public.orders to service_role;

revoke all on public.staff_users from anon, authenticated;

drop policy if exists "Order staff can read orders" on public.orders;
create policy "Order staff can read orders"
  on public.orders for select
  to authenticated
  using (public.is_order_staff());

drop policy if exists "Order staff can update orders" on public.orders;
create policy "Order staff can update orders"
  on public.orders for update
  to authenticated
  using (public.is_order_staff())
  with check (public.is_order_staff());