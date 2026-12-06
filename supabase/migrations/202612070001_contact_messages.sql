-- Private inbox: only trusted server credentials may access contact messages.
begin;
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  message text not null check (char_length(message) between 1 and 5000),
  resend_id text not null unique,
  read_at timestamptz
);
alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from public, anon, authenticated;
grant select, insert, update, delete on public.contact_messages to service_role;
create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);
commit;
