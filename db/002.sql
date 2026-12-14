-- Run once as migration owner. Assign this group to a dedicated non-owner
-- server login using the dashboard. Never assign to API or browser roles.
begin;
set local lock_timeout = '5s';
set local statement_timeout = '60s';
create index if not exists wm_limits_created on public.wm_limits(created);
create index if not exists wm_moderation on public.wm_wishes(reports desc) where reports>0;
revoke all on public.wm_wishes, public.wm_limits, public.wm_counts from public, anon, authenticated;
do $$ begin
 if exists(select 1 from pg_roles where rolname='wm_runtime' and
   (rolcanlogin or rolsuper or rolbypassrls or rolcreaterole or rolcreatedb or rolreplication)) then
   raise exception 'Existing wm_runtime is privileged or can log in. Review it before proceeding.';
 end if;
 if exists(select 1 from pg_auth_members m join pg_roles r on r.oid=m.roleid
   join pg_roles member_role on member_role.oid=m.member
   where r.rolname='wm_runtime' and member_role.rolname in ('anon','authenticated','authenticator')) then
   raise exception 'API membership in wm_runtime is unsafe';
 end if;
 if not exists(select 1 from pg_roles where rolname='wm_runtime') then
   create role wm_runtime nologin nobypassrls;
 end if;
end $$;
grant usage on schema public to wm_runtime;
grant select, insert, delete, update(reports) on public.wm_wishes to wm_runtime;
grant select, insert, update(n) on public.wm_counts, public.wm_limits to wm_runtime;
drop policy if exists wm_server on public.wm_wishes;
drop policy if exists wm_server on public.wm_counts;
drop policy if exists wm_server on public.wm_limits;
create policy wm_server on public.wm_wishes to wm_runtime using(true) with check(true);
create policy wm_server on public.wm_counts to wm_runtime using(true) with check(true);
create policy wm_server on public.wm_limits to wm_runtime using(true) with check(true);
commit;
