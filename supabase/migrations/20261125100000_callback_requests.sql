create table public.callback_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  business text not null check (char_length(business) between 2 and 100),
  phone text not null check (phone ~ '^\+90[2-9][0-9]{9}$'),
  interest text check (interest in ('google', 'meta', 'website')),
  created_at timestamptz not null default now()
);

alter table public.callback_requests enable row level security;
revoke all on table public.callback_requests from anon, authenticated;
grant insert on table public.callback_requests to service_role;
