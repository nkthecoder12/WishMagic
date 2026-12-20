# FestMagic release guide · 14 December 2026

This is the remaining sequence for the existing Netlify project and pending AdSense application. No new account or site submission is required. The operator already set the public origin, publisher client, contact, WM_PROXY and ads-off flag. Keep those settings and the existing Search Console token. GA4 stays unset.

## 1. Rotate the exposed credential first

Treat the previously shared database password as compromised. If it has already been replaced since disclosure, verify that the previous credential is unusable and skip another rotation. Otherwise rotate it immediately. Schedule for possible interruption of active connections.

- For the project postgres password use Supabase Dashboard → project → Database → Settings → Reset database password. For a separate login, use an authorized administrative psql session and the interactive password command for that login. Generate a unique password in a password manager. Do not enter passwords in SQL Editor history, Git or chat.
- Replace any affected connection strings in the private settings of services that use that role. The existing production function may require a separately authorized rebuild to pick up the new secret. Coordinate this with the release below or use an emergency credential-only rollout if necessary. Review connected clients and terminate obsolete sessions using the provider’s controls. Validate new credentials with a fresh connection and allow for pooler caches. Do not restore the exposed value during rollback.
- Inspect recent database access, invalidate other secrets if they were disclosed and securely retire the inactive local backup once verified. [Supabase connections](https://supabase.com/docs/guides/database/connecting-to-postgres) and [pooler credential refresh](https://supabase.com/kb/troubleshooting/fatal-password-authentication-failed) describe the relevant behavior.

## 2. Apply the restricted role migration in Supabase

Confirm the correct project, a recent recoverable backup, and a quiet period. The migration leaves existing table structures and records intact. It creates indexes, revokes direct browser grants and installs a server group with RLS policies. It assumes the existing 001 schema. Do not rerun 001 on production.

In Supabase SQL Editor as the migration owner, run the read-only preflight.

```sql
select current_database(),current_user;
select c.relname,c.relrowsecurity,pg_get_userbyid(c.relowner) as owner
from pg_class c join pg_namespace ns on ns.oid=c.relnamespace
where ns.nspname='public' and c.relname in ('wm_wishes','wm_counts','wm_limits');
select rolname,rolcanlogin,rolsuper,rolbypassrls,rolcreaterole,rolcreatedb
from pg_roles where rolname in ('wm_runtime','festmagic_app');
select pg_get_userbyid(roleid) as group_role,pg_get_userbyid(member) as member_role
from pg_auth_members where 'wm_runtime' in (pg_get_userbyid(roleid),pg_get_userbyid(member));
select tablename,policyname,roles,cmd from pg_policies
where schemaname='public' and tablename in ('wm_wishes','wm_counts','wm_limits');
```

Expect all three tables with RLS true. On first installation expect neither new role. Stop and investigate unexpected roles, memberships, permissive policies, displaced owners or a conflicting wm_server policy. Review grants outside these tables and the default PUBLIC schema and function permissions. A group role cannot remove unrelated inherited privileges.

1. Open [db/002.sql](db/002.sql). Paste its **entire** contents into one fresh query and run once as the owner. The transaction has short lock and statement timeouts. On error confirm rollback, diagnose and retry only after resolving the conflict. Do not grant BYPASSRLS or disable RLS.
2. Using an authorized psql session against the Supabase direct endpoint or session pooler over verified TLS, execute the following. Use the Dashboard Connect dialog for the correct project host and administrative username. Use the password prompt, never a password in the command line. The following assumes the preflight showed no festmagic_app.

```sql
create role festmagic_app nologin inherit nosuperuser nocreatedb nocreaterole noreplication nobypassrls;
grant wm_runtime to festmagic_app;
```

3. In that same **psql** session, run the interactive command below, enter a new separate generated password twice, then enable login. The backslash command is not SQL Editor syntax.

```text
\password festmagic_app
ALTER ROLE festmagic_app LOGIN;
```

4. Verify grants before changing the application connection.

```sql
select pg_has_role('festmagic_app','wm_runtime','usage') as member_ok,
has_table_privilege('festmagic_app','public.wm_wishes','select') as can_read,
has_column_privilege('festmagic_app','public.wm_wishes','reports','update') as can_review,
has_column_privilege('festmagic_app','public.wm_wishes','payload','update') as can_change_payload,
has_function_privilege('festmagic_app','public.wm_cleanup()','execute') as can_purge;
select r,t,has_table_privilege(r,t,'select,insert,update,delete') as unexpected_access
from unnest(array['anon','authenticated']) r
cross join unnest(array['public.wm_wishes','public.wm_limits','public.wm_counts']) t;
```

Expect true, true, true, false, false in the first row and six false results. Connect as the restricted login over TLS and verify current_user and a read from each table. Check that a successful daily retention Cron run (existing job name from db/schedule.sql) exists under the migration owner. Never grant cleanup execution to the runtime user.

5. In the Netlify Functions secret DATABASE_URL, use the Supabase **transaction pooler** URI from Connect, normally port 6543. Replace the username prefix with festmagic_app while keeping the project reference suffix. URL-encode the password. Preserve certificate verification and PG_CA if required. No changes to the five already supplied variables. Keep ADMIN_TOKEN and RATE_SECRET private and independent. If this fails, revert to a known working **rotated** server login while resolving the grant or pooler issue. Disable the new login if abandoning it.

[Supabase role documentation](https://supabase.com/docs/guides/database/postgres/roles)

## 3. Prepare Google’s free CMP

Use the existing AdSense account → Privacy & messaging → European regulations → Create message or edit the existing one. Select festmagic.netlify.app, use FestMagic as the site name and https://festmagic.netlify.app/privacy as the policy link. Select the supported languages, a default language and applicable EEA, UK and Switzerland targeting. Offer consent, refusal and manage-options choices. Review purposes, partners including Google Advertising Products, storage and withdrawal settings. Preview phone and desktop layouts. Confirm the disclosures and operator details, save and publish the **message** when ready. Leave Auto ads and all automatic formats off. Review obligations outside this region separately.

The code uses Google’s own AdSense-delivered CMP and the Google Funding Choices callback queue, not a second consent banner. With approval off no ad script, CMP bootstrap or unit loads. The future manual slot is confined to /christmas-traditions. A Google privacy-settings control becomes available when the API is ready. Unknown applicability, unavailable API, missing TCF data and refusal do not authorize a slot. The conservative implementation leaves non-TCF regions off. The analytics toggle is independent.

Before any future advertising release, verify the published message and Google’s current requirements, test the integration in a controlled preview with ad delivery blocked, and review CSP vendor domains and consent withdrawal. A published dashboard message alone does not prove it displays. Keep the production flag off until approval and these controls are verified. See [Google’s setup instructions](https://support.google.com/adsense/answer/10960768), [JavaScript API](https://developers.google.com/funding-choices/fc-api-docs) and [certified CMP requirements](https://support.google.com/adsense/answer/13554116).

## Local candidate · 15 December 2026

1. Review the local build and the device checks in TEST_REPORT.md. No new SQL or environment setup is required. Earlier database hardening instructions are for installations that still need them. Never rerun a production migration as part of this release.
2. After separate release approval, review the diff on main, verify the existing remote and run the commands below. Keep ads disabled, analytics deferred and verification intact.
3. Verify the deployed revision, the original URLs and an older private link. Check a newly created surprise, its preview and reply, all seven public pages, share sheets, sitemap, ads.txt and both verification tags. Confirm that no ads load on the scenes.
4. If a regression appears, restore the previous successful Netlify deploy from Deploys. Pause automatic publishing if necessary. With authorization revert the release commit in Git, test and publish the revert to realign main. Preserve database rows. Pre-upgrade code can lose scene-specific presentation on new links, so test a post-upgrade record as well. The local starting revision was ce17acf. Confirm the actual previous live deploy in Netlify.

## 4. Owner-authorized release only

The existing Git remote and site paths stay unchanged. Use Node 24 and a reviewed checkout. Pre-commit and pre-push checks are enabled in this checkout. In a fresh Windows checkout first inspect the hook files and run git config --local core.hooksPath .githooks. Only use the following after authorizing release. Keep local environment files and private backups out of the upload.

```powershell
git status --short
node scripts/check-secrets.mjs
git add -- README.md ART.md CHECKLIST.md app lib tests public/magic package.json next.config.mjs audit ADSENSE_AUDIT.md ADSENSE_CHECKLIST.md SECURITY_AUDIT.md TEST_REPORT.md ADSENSE_SETUP_GUIDE.md CHANGELOG_ADSENSE.md
node scripts/check-secrets.mjs --index
git diff --cached --stat
git diff --cached --check
git commit -m "Add seven FestMagic experiences and shared creation, discovery and sharing"
git push origin main
```

Stop at any failed check. A push to the existing linked production branch triggers Netlify's build. Do not run a second deploy. Confirm the expected site and deploy commit in Netlify. If automatic Git publishing is disabled, use Netlify → Deploys → Trigger deploy → Deploy site for the reviewed main commit. For an explicitly authorized CLI deployment instead, use a clean linked checkout with no local secret backups, verify the project with `netlify status`, then use `netlify deploy --build --prod` only if its environment has the required production build settings and private function variables. Avoid manual folder uploads.

## 5. Verify the deployed candidate

Open the homepage source, verify the existing Search Console tag, one google-adsense-account tag with the supplied client and no ad request. Check /ads.txt against the account seller line. Validate /contact, /privacy and /terms and send a private delivery-and-reply test. Create one synthetic link, open it on a second physical device, test reporting and delete it in /admin. Confirm distinct client buckets on the hosted adapter through sanitized counts, never by logging addresses or flooding the site. Check the new manifest, Open Graph image and mobile responsiveness.

In AdSense Sites check the pending entry. Use meta-tag verification if needed. Do not create another account or re-request a pending review. After approval, keep ads disabled until the CMP tests pass, a real responsive display unit is selected, disclosures are current and activation is authorized. Only then provide the slot and change the approval setting in a separate release. Never click your own ads. Monitor policy notices and invalid traffic. [AdSense connection guidance](https://support.google.com/adsense/answer/7584263).
