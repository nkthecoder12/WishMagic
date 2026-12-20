# Interactive surprises · local review · 15 December 2026

- [x] Verify the server-rendered AdSense account and seller entry locally.
- [ ] Confirm the Search Console tag on the deployed build. The existing GOOGLE_SITE_VERIFICATION integration is unchanged. No token was present in the local build.
- [x] Check public experience canonical tags, headings, structured data and sitemap exclusion of private links. No ad scripts or units in the disabled build.
- [ ] After a separately authorized release, confirm the deployed source, crawler access, seller file and consent configuration. Keep ads off on interactive and private pages.

---

# Review checklist · 14 December 2026

Status refers to the audited code and available evidence. PASS for a local check does not imply a production deployment. The scoring method is in [ADSENSE_AUDIT.md](ADSENSE_AUDIT.md).

| Category | Status | Evidence, issues and work completed | Required follow-up |
|---|---|---|---|
| 1. Original content · 8/10 | PARTIAL | Inspected lib/pages.ts, lib/festivals.ts, app/Guide.tsx, app/[slug]/page.tsx, ART.md and license notices. Replaced duplicate library/calendar navigation, added distinct scene advice, examples and localized labels. Crawled all 19 routes and checked template selection. | Verify published copy, native-speaker review and future campaign dates. No independent copyright clearance. |
| 2. About · 9/10 | PASS | lib/pages.ts and app/[slug]/page.tsx now distinguish FestMagic branding from the Netlify hostname, explain audience, languages, workflow, art, moderation and contact. Browser navigation reached the page. | Confirm the description remains accurate after publication. Add actual operator disclosures if required. |
| 3. Contact · 8/10 | MANUAL VERIFICATION REQUIRED | The operator supplied CONTACT_EMAIL. tests/audit.mjs verified the three server-rendered mail links using festmagic.support@gmail.com. | Test delivery and reply after release. |
| 4. Privacy and consent · 8/10 | PARTIAL | Compared lib/pages.ts with app/metrics.ts, app/Experience.tsx, app/Editorial.tsx and db/001.sql. Corrected tab flag, processing, providers and deletion disclosures. Tested optional measurement and no-ad state. | Confirm cleanup, logs and legal basis. Publish the Google CMP message and verify withdrawal, region treatment and vendor disclosures before ads. |
| 5. Terms · 8/10 | MANUAL VERIFICATION REQUIRED | lib/pages.ts now covers abuse, permission, ownership, sharing, moderation, deletion and availability. Policy navigation and rendering checked. | Have the operator or a qualified professional review applicable law, child-directed use, rights, contact information and regional disclosures. |
| 6. Navigation · 9/10 | PASS | app/Nav.tsx, app/Guide.tsx, app/Experience.tsx and app/[slug]/page.tsx provide footer, contextual links, named dialogs and scene history. Checked menus, Escape, keyboard activation, refresh and links. | Confirm hosted routing and screen-reader experience after release. |
| 7. Mobile · 8/10 | PARTIAL | app/style.css, app/forms.css, app/Effects.tsx and app/Experience.tsx preserve artwork with smaller phone downloads, CSS entrance and offscreen pause. Playwright exercised eight widths and axe checked public pages. | Check physical low-end devices and field INP. Lab performance varies. |
| 8. Greetings · 9/10 | PARTIAL | app/create/Creator.tsx, app/Share.tsx, app/wish, app/og, lib/store.ts and tests cover synthetic creation, retrieval, sharing URLs, exports and PostgreSQL expiry. | Verify hosted links across two actual devices, social crawlers and native share completion. |
| 9. Moderation · 6/10 | PARTIAL | lib/safety.ts, app/api/[action]/route.ts, app/admin/Dashboard.tsx and lib/store.ts now add normalized checks and dismissal. Server rejection, reporting, dismissal, deletion and noindex verified locally. | Assign a moderator and review abuse patterns across languages. No assurance of complete hate, threat or spam detection. |
| 10. Security · 7/10 | PARTIAL | next.config.mjs, .env.example, db/002.sql, lib/store.ts, server routes and Git reviewed. Local role, TLS, validation, CSP, token gates and dependency checks passed. Uncommitted credential removed from template and preserved privately. | Confirm exposed password rotation, restricted login, rates behind Netlify, scheduled cleanup, headers, logs and actual credit balance. |

## Follow-up checks

- [x] FestMagic logo, metadata, support links, manifest and publisher settings verified in the local build.
- [x] Two independent workers with the Netlify header share a PostgreSQL quota.
- [x] Seven local unit tests including the consent gate. Git hooks enabled locally.
- [x] Advertising remains disabled. Google Analytics remains deferred.

## Owner release gates

- [ ] Confirm the pending Sites entry and accepted hostname. Preserve Search Console verification.
- [ ] Verify the real contact mailbox, moderation process and policy disclosures.
- [ ] Review the server role, database cleanup and local credential custody.
- [ ] Authorize a release separately. Verify live canonical URLs, unlisted access, deletion and mobile sharing.
- [ ] Confirm the actual AdSense connection method. Check the published tag and seller line.
- [ ] Leave automated and manual advertising disabled until approval and verified consent integration. Do not repeat a pending review request.
