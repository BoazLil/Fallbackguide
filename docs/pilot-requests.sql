create table if not exists public.pilot_requests (
  id bigserial primary key,
  name text,
  full_name text not null,
  email text not null,
  social_profile_url text not null,
  platforms text[] not null default '{}',
  location text not null default '',
  preparedness_level text not null default '',
  about text not null default '',
  use_case text,
  primary_use_case text not null default '',
  device_details text not null default '',
  status text not null default 'new',
  review_notes text not null default '',
  invite_link text not null default '',
  invite_sent_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint pilot_requests_status_check check (status in ('new', 'reviewing', 'approved', 'invited', 'waitlisted', 'rejected'))
);

alter table public.pilot_requests
  add column if not exists full_name text not null default '';

alter table public.pilot_requests
  add column if not exists social_profile_url text not null default '';

alter table public.pilot_requests
  add column if not exists platforms text[] not null default '{}';

alter table public.pilot_requests
  add column if not exists location text not null default '';

alter table public.pilot_requests
  add column if not exists preparedness_level text not null default '';

alter table public.pilot_requests
  add column if not exists about text not null default '';

alter table public.pilot_requests
  add column if not exists primary_use_case text not null default '';

alter table public.pilot_requests
  add column if not exists device_details text not null default '';

alter table public.pilot_requests
  add column if not exists status text not null default 'new';

alter table public.pilot_requests
  add column if not exists review_notes text not null default '';

alter table public.pilot_requests
  add column if not exists invite_link text not null default '';

alter table public.pilot_requests
  add column if not exists invite_sent_at timestamptz;

alter table public.pilot_requests
  add column if not exists updated_at timestamptz not null default timezone('utc', now());

update public.pilot_requests
set
  full_name = case when full_name = '' then coalesce(name, '') else full_name end,
  primary_use_case = case when primary_use_case = '' then coalesce(use_case, '') else primary_use_case end,
  updated_at = timezone('utc', now())
where full_name = '' or primary_use_case = '';

create unique index if not exists pilot_requests_email_key
  on public.pilot_requests (email);

create table if not exists public.backoffice_access_list (
  email text primary key,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.backoffice_login_otps (
  email text primary key,
  code_hash text not null,
  expires_at timestamptz not null,
  attempts integer not null default 0,
  last_sent_at timestamptz not null default timezone('utc', now()),
  used_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.backoffice_login_otps
  add column if not exists attempts integer not null default 0;

alter table public.backoffice_login_otps
  add column if not exists last_sent_at timestamptz not null default timezone('utc', now());

insert into public.backoffice_access_list (email)
values
  ('boaz@ownplay.co'),
  ('tomer@ownplay.co'),
  ('alexander@ownplay.co')
on conflict (email) do nothing;
