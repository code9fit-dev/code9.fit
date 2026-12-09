-- Purchases: one row per checkout. Written by the server (service role) only.
-- Run after supabase/schema.sql (it uses auth.users, which Supabase provides).

create table if not exists purchases (
  id                 uuid primary key default gen_random_uuid(),
  user_id            uuid not null references auth.users on delete cascade,
  tier               text not null check (tier in ('One-Time', 'Subscription', 'Premium')),
  coach_slug         text,
  program_slug       text,
  amount_cents       integer not null check (amount_cents >= 0),
  mollie_payment_id  text unique,
  status             text not null default 'pending'
                     check (status in ('pending', 'paid', 'failed', 'canceled', 'expired')),
  created_at         timestamptz not null default now(),
  paid_at            timestamptz
);

create index if not exists purchases_user_id_idx on purchases (user_id);

alter table purchases enable row level security;

create policy "users read own purchases"
  on purchases for select
  using (auth.uid() = user_id);
