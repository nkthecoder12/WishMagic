create table if not exists public.wm_wishes (
 id text primary key, festival text not null, payload jsonb not null,
 created timestamptz not null default now(), expires timestamptz not null default now()+interval '180 days',
 reports integer not null default 0
);
create index if not exists wm_expiry on public.wm_wishes(expires);
create table if not exists public.wm_limits(bucket text primary key, n integer not null, created timestamptz default now());
create table if not exists public.wm_counts(day date default current_date, metric text, n bigint default 1, primary key(day,metric));
alter table public.wm_wishes enable row level security;
alter table public.wm_limits enable row level security;
alter table public.wm_counts enable row level security;
revoke all on public.wm_wishes,public.wm_limits,public.wm_counts from anon,authenticated;
create or replace function public.wm_cleanup() returns void language sql as $$
 delete from public.wm_wishes where expires<=now();
 delete from public.wm_limits where created<now()-interval '1 hour';
 delete from public.wm_counts where day<current_date-90;
$$;
revoke all on function public.wm_cleanup() from public;
