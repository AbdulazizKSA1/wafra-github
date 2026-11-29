create table if not exists public.usage_events (
  id bigint generated always as identity primary key,
  anonymous_token text not null,
  event_type text not null,
  created_at timestamptz not null default now(),
  constraint usage_events_event_type_check
    check (event_type in ('profile_saved', 'income_setup')),
  constraint usage_events_anonymous_token_check
    check (anonymous_token ~ '^[0-9a-f]{64}$'),
  constraint usage_events_anonymous_token_event_type_key
    unique (anonymous_token, event_type)
);

create index if not exists usage_events_created_at_idx
  on public.usage_events (created_at desc);
create index if not exists usage_events_event_type_created_at_idx
  on public.usage_events (event_type, created_at desc);

alter table public.usage_events enable row level security;

drop policy if exists "anonymous clients may insert usage events" on public.usage_events;
create policy "anonymous clients may insert usage events"
  on public.usage_events
  for insert
  to anon, authenticated
  with check (
    event_type in ('profile_saved', 'income_setup')
    and anonymous_token ~ '^[0-9a-f]{64}$'
  );

drop policy if exists "owner may read usage events" on public.usage_events;
create policy "owner may read usage events"
  on public.usage_events
  for select
  to authenticated
  using (lower(coalesce(auth.jwt()->>'email', '')) = lower('Abdulazizkfupm25@gmail.com'));

revoke all on table public.usage_events from anon, authenticated;
grant insert (anonymous_token, event_type) on table public.usage_events to anon, authenticated;

create or replace function public.get_usage_metrics()
returns table (
  named_profiles bigint,
  income_setups bigint,
  unique_users bigint,
  daily_users bigint,
  weekly_users bigint,
  monthly_users bigint
)
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
begin
  if lower(coalesce(auth.jwt()->>'email', '')) <> lower('Abdulazizkfupm25@gmail.com') then
    raise exception 'not authorized' using errcode = '42501';
  end if;

  return query
    select
      count(distinct anonymous_token) filter (where event_type = 'profile_saved'),
      count(distinct anonymous_token) filter (where event_type = 'income_setup'),
      count(distinct anonymous_token),
      count(distinct anonymous_token) filter (where created_at >= now() - interval '24 hours'),
      count(distinct anonymous_token) filter (where created_at >= now() - interval '7 days'),
      count(distinct anonymous_token) filter (where created_at >= now() - interval '30 days')
    from public.usage_events;
end;
$$;

revoke all on function public.get_usage_metrics() from public, anon;
grant execute on function public.get_usage_metrics() to authenticated;
