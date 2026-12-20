# Interactive surprises · local review · 15 December 2026

The same random identifier, expiry mechanism and moderated write path serve both formats. The API checks experience, festival and topic combinations. Public result parameters select predefined content only. Possession of a greeting link grants access, so treat the full URL as private even though pages are noindex.

Event payloads use strict allowlists and at most 18 samples per batch. The database groups increments in one statement. Counts are approximate and user-submitted. Never use them for payouts. Temporary PostgreSQL testing covered restricted permissions, TLS, new records and shared Netlify-mode quotas. No live credentials or database were used. Existing password rotation and production role status cannot be confirmed locally.

---

# FestMagic defensive security review
14 December 2026 · Local source and isolated tests. No production submissions, probing, database access or configuration changes.

## Findings

Severity describes impact and likelihood before remediation. The previously shared database password is treated as exposed. A high-risk configuration error deserves immediate attention even without evidence of disclosure.

| Priority | Finding and change | Residual action |
|---|---|---|
| High | An uncommitted change put a password-bearing database URI in tracked .env.example. Its committed version was blank. Preserved the line only in ignored local environment backup, which Next does not automatically load. Restored the template. | Retire the exposed value after confirming rotation. Keep only fresh credentials in a secret manager. Keep developer backups out of shared folders, support bundles and manual uploads. |
| High | The original deployment guidance favored an owner database connection. RLS does not protect against an owner or BYPASSRLS connection. Added db/002.sql with a NOLOGIN group, restricted column updates, explicit policies and public-role revocations. A dedicated member login passed local integration. | Review existing grants and policies, then apply the migration under owner control and switch the hosted server to a dedicated login. The live role is unknown. |
| High | Prior rate buckets assumed Vercel or X-Real-IP, potentially grouping all Netlify users together or trusting an unsuitable header. Added explicit Netlify selection and parsed platform addresses. HMAC now includes minute and action. | WM_PROXY=netlify is already configured by the owner. Verify the adapter forwards the trusted value. Missing or invalid addresses share a restrictive unknown bucket. Do not trust a forwarded header outside its configured proxy. |
| High | A markup and URL check alone left spam, harassment and phishing risks. Added Unicode normalization for checks, control and malformed character rejection, domain detection and targeted English, Tamil and Hindi phrase checks. | Lists cannot reliably classify intent, disguised text, dialects, transliteration, hate or explicit material. False positives are possible. Assign a human reviewer and handle appeals. Never place advertising on greetings. |
| Medium | Admin removal formerly accepted loosely typed input. Strict command validation, authenticated dismissal and a confirmation for deletion now separate outcomes. | Single operator bearer secret remains a powerful credential. Use HTTPS, a password manager, short operational sessions and external access restrictions where available. A shared token provides no individual audit trail or MFA. |
| Medium | Missing CSP, pre-consent conversion storage and potential creator URL exposure. Added production CSP, measurement opt-in before session storage, GA exclusions on personal, creator and query-string screens, noindex headers and cache controls. | Static Next pages use inline hydration and styles. The policy allows inline content and is defense in depth. Nonces require dynamic delivery in this Next configuration. Verify actual Netlify headers and vendor CSP before any enablement. |
| Medium | Invalid preview IDs triggered expensive rendering. Invalid format now exits early, missing/expired IDs return 404, private previews are rate limited, and the two generic PNGs are reused per warm process. | Cold instances rebuild previews. Valid-looking requests can still reach Postgres. Request quotas cannot stop all distributed abuse or function invocation fees. |
| Medium | The operator supplied the public mailbox, now verified in the local HTML. | In-greeting reports remain available. Verify delivery and removal escalation after release. |

## Credentials and trust boundaries

Inspected current tracked paths, the available Git history (one reachable commit), .gitignore and .env.example using name-only pattern checks. No committed matches for the tested token, key and connection-string patterns were found. No references to DATABASE_URL, PG_CA, ADMIN_TOKEN or RATE_SECRET were found in the final .next/static JavaScript scan. This cannot certify all historical clones, CI logs, bundles, ignored files or remote secrets.

**Rotation required unless completed since disclosure.** Use the [rotation and migration sequence](ADSENSE_SETUP_GUIDE.md). Do not reuse the old URI for rollback. Check access logs privately. The local inactive credential backup remains ignored pending secure retirement. No operator secret values are included here.

## FestMagic follow-up

The repository now blocks common environment copies, private key files and database dumps through .gitignore and checks staged blobs and outgoing commits using scripts/check-secrets.mjs. Both hooks are enabled in this working copy under .githooks. The guard rejected synthetic secret fixtures and accepted the reviewed example. No hooks can guarantee protection if bypassed, removed, or presented with an unrecognized encoding. New clones need local hook setup. Keep secrets in the server secret store and consider available server-side push protection.

The isolated TLS test used two independent Next processes with WM_PROXY=netlify, a single private RATE_SECRET, one PostgreSQL instance and a restricted wm_runtime member. It accepted eight creates, returned 429 twice despite a changing fallback address, accepted a different connection address and observed two durable buckets. It tested the Netlify header contract, not the actual production adapter. db/002.sql now bounds lock waits and rejects an unexpectedly privileged server group or direct API role membership. Verify indirect membership and existing policies explicitly. No production migration was executed.

## Application review

- Server-only storage uses parameterized postgres.js queries, JSONB, verified TLS with optional CA, prepare disabled, at most two connections per warm module, six-second connection timeout and 15-second idle timeout. Transaction pooling is compatible by design. Supabase pool behavior and certificate chains require live verification.
- POST endpoints use fixed actions, JSON media type, origin and browser fetch-site checks, bounded streaming and an early 4 KiB check. No cross-origin allow-all rule or cookie-based administrator authority. Non-browser clients can omit Origin. Public creation is intentionally unauthenticated. Authentication uses a constant-time digest comparison of the bearer token. Failed API calls return generic errors. No request-body logging was added.
- Names are bounded to 48 UTF-16 code units and custom messages to 350. React escapes visible input. JSON-LD contains editorial data only. Names never become arbitrary HTML. URLs contain random 128-bit identifiers. A wish is a bearer link, so forwarding, browser history and platform caches remain risks. Sender names appear in social artwork only after opt-in. The link holder sees the full message. Cookies and search exclusion are not access controls.
- Public role grants were checked in the temporary PostgreSQL cluster. The server can read wishes, change report counts, delete records and aggregate events. It cannot update arbitrary greeting columns through the group grants. Review permissive policies inherited from other roles. Keep cleanup executable only by the scheduled owner.
- A report flags a row for review. The admin panel lists up to 100 active reported rows. Dismiss resets the count and removal deletes the greeting. Neither deletes copies elsewhere. Test records were synthetic. Expiry and cleanup were tested separately. Verify actual scheduled execution and provider retention.
- Headers include frame denial, no-referrer, nosniff, device restrictions, CSP, private no-store and noindex for private views. The AdSense-specific CSP exception only targets the traditions article with the approval flag. A platform may override headers. No claim is made about production HSTS or CDN behavior.

## Cost and availability

Postgres atomic minute buckets persist across serverless workers. Per source and action, the app allows 8 creates, 8 reports, 15 admin calls, 120 events and 40 ID-specific preview requests per minute. Above-limit attempts stop incrementing after the rejection threshold. They can still cause database calls. The global public reading surface remains open. The local JSON fallback is a single-process test facility and cannot model concurrent serverless writes. Database indexes support expiration, cleanup and report ordering.

The existing daily task targets expired greetings, limit records older than an hour and old counters. Depending on job timing, buckets can remain almost 25 hours. The dashboard displays 90 calendar days. Check successful Cron history and table growth. Disable nonessential integrations, avoid repeated production deploys and inspect credit consumption before campaigns. Netlify Free exhaustion may pause availability. See [Netlify credit rules](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [Supabase pricing](https://supabase.com/pricing), [Netlify header guidance](https://answers.netlify.com/t/upcoming-change-stripping-exposed-netlify-headers-from-function-and-proxy-requests/52665), [Supabase connection options](https://supabase.com/docs/guides/database/connecting-to-postgres) and [OWASP rendering guidance](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html).
