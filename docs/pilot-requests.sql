create table if not exists public.pilot_requests (
  id bigserial primary key,
  name text not null,
  email text not null,
  use_case text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists pilot_requests_email_key
  on public.pilot_requests (lower(email));
