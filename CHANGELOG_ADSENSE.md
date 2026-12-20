# Interactive surprises · local review · 15 December 2026

Added seven public experiences, shared preview and personalized links, responsive discovery artwork, generic social previews and consent-based aggregate event batches. Preserved the existing ad gate, seller declaration, verification and editorial content. Updated the privacy disclosure. No additional schema, package or service subscription. The previous entry below describes a separate release.

---

# Local AdSense candidate · 14 December 2026

Based on 0f4b4a7. Changes are unstaged. No GitHub push, production deployment, live database update, billing action, test message or Google account action.

## FestMagic follow-up

- Updated the brand in app/Nav.tsx, app/Guide.tsx, app/Share.tsx, app/admin/page.tsx, app/not-found.tsx, app/wish/[festival]/[id]/page.tsx, app/metrics.ts, app/og/[festival]/route.tsx, lib/meta.ts, lib/pages.ts, package.json, package-lock.json, README.md, RESEARCH.md and these six reports. Historical evidence remains historical. Existing Git remote, URLs, SQL identifiers and scheduled job name are unchanged.
- Added app/manifest.ts, updated app/layout.tsx, app/page.tsx and app/[slug]/page.tsx with branded metadata, structured data and the three support links from CONTACT_EMAIL. Public configuration is documented in .env.example. No private credentials added.
- app/Editorial.tsx and new lib/consent.ts replace the generic consent signal with the Google CMP API, revocation entry and a conservative manual-slot guard. No Google advertising request with approval off.
- app/Effects.tsx, lib/particles.ts, lib/particles.worker.ts and app/style.css move drawing into a worker where supported, retain the renderer fallback, and tune compositing. Four local Latin WOFF2 assets from the existing OFL packages in public/fonts allow earlier font loading.
- Updated db/002.sql with role preconditions and transaction timeouts. lib/store.ts uses one minute for key and digest. Added .githooks/pre-commit, .githooks/pre-push and scripts/check-secrets.mjs and extended .gitignore. Installed the hooks locally without staging or pushing.
- tests/postgres.mjs now exercises shared PostgreSQL quotas and Netlify client headers across two app processes. tests/audit.mjs, tests/qa.mjs, tests/safety.mjs and tests/performance.mjs cover branding, verification, support links, worker fallback, consent decisions and repeated timings. Refreshed audit/after, audit/qa, audit/results.json and performance summaries. No further dependency or schema changes were needed for the rename.

## Source changes from the initial audit

| Files | Reason |
|---|---|
| .env.example | Restore blank database setting, use public canonical origin and document WM_PROXY. The pre-existing local database line was preserved in an ignored non-loading backup, outside the deliverable. |
| README.md | Point to the current Netlify process and distinguish the optional Vercel instructions. Correct local QA path and role guidance. |
| app/page.tsx, app/Guide.tsx (new) | Differentiate the homepage and add original help below the full-screen experience plus a visible footer. |
| app/[slug]/page.tsx | Render relationship labels, editable examples, calendar and library separately. Add contact validation, direct help links and season-specific guides. |
| lib/pages.ts, lib/festivals.ts | Expand English, Hindi and Tamil guidance, occasions, about, contact, privacy and terms. Reduce repeated examples. |
| app/create/page.tsx, app/create/Creator.tsx | Add a primary heading and guide, lazy share code, prevent edits during submission and clear untouched suggestions when changing categories. |
| app/Experience.tsx, app/Effects.tsx, app/style.css | Keep the selected season, writing guide and history together. Gate the tab flag, deliver smaller mobile images, pause offscreen drawing, add CSS mobile entrance and keep desktop GSAP. |
| app/forms.css | Improve creator heading, narrow dialogs, editorial reading order, script spacing and links. |
| app/Nav.tsx, app/Share.tsx | Give dialogs accessible names and clarify calendar navigation. |
| app/Editorial.tsx, lib/publisher.ts (new) | Validate publisher settings and the public inbox. Handle unavailable storage and CMP withdrawal. Preserve the fail-closed manual slot. |
| app/layout.tsx, app/ads.txt/route.ts | Use one publisher validator for independent meta verification and the seller file while retaining the Search Console token. |
| app/metrics.ts, lib/tag.js (new) | Exclude creation, private, administrative and query-bearing screens from the optional Google script. Isolate the standard gtag command queue. |
| lib/meta.ts | Avoid a localhost production fallback. Keep all existing public routes and language alternates. |
| app/api/[action]/route.ts, lib/safety.ts (new) | Tighten action shapes, media types and size checks. Add multilingual heuristics and parse trusted proxy addresses. |
| app/admin/Dashboard.tsx, lib/store.ts | Dismiss reviewed reports, distinguish removal, rotate rate bucket inputs by minute, limit excess writes, keep file fallback away from hosted environments. |
| app/og/[festival]/route.tsx | Check private IDs and quotas before image generation, cache two generic images in warm workers and mark previews noindex. |
| db/002.sql (new) | Add optional restricted group grants, policies and indexes. No changes to db/001.sql or existing table columns. Not applied remotely. |
| next.config.mjs | Add production CSP and API/private response restrictions. Scope future ad origin allowances to the traditions article. |
| package.json, package-lock.json, eslint.config.mjs (new config) | Reproducible lint, type, unit and audit commands with free dev tools. |
| tests/qa.mjs | Include 1024 px, disambiguate creator action, isolate new screenshots and clean test storage. |
| tests/postgres.mjs | Exercise migration, restricted login, report dismissal and expiry before purge. |
| tests/audit.mjs (new) | Local route crawl, eight widths, axe, simulated devices, history, sharing and abuse regressions. |
| tests/performance.mjs, tests/safety.mjs (new) | Reproducible local Lighthouse summary and focused server/configuration checks. |

## Dependencies

Added development dependencies @eslint/js, eslint, typescript-eslint, globals, axe-core, chrome-launcher and lighthouse. ESLint 9 was replaced during setup by supported major 10. No previous direct dependency was removed. No new production runtime dependency or subscription. Lockfile changes include their transitive packages.

## Evidence and documents

New root files are ADSENSE_AUDIT.md, ADSENSE_CHECKLIST.md, SECURITY_AUDIT.md, TEST_REPORT.md, ADSENSE_SETUP_GUIDE.md and this CHANGELOG_ADSENSE.md. The audit directory contains BASELINE.md, results.json, Lighthouse JSON summaries and these PNG captures.

- before/ and after/ contain home, new-year, contact, templates, privacy, create and christmas-wishes-in-tamil. after/ also contains christmas-wishes-in-hindi.
- qa/ contains christmas-320, christmas-360, christmas-375, christmas-390, christmas-414, christmas-768, christmas-1024, christmas-1440, creator, new-year, og, opened and sharing.
- lighthouse-first.json is the first audit before mobile resource adjustments. lighthouse-run1.json, lighthouse-run2.json and lighthouse-run3.json record the three optimized measurements before the last scene-history refinement. lighthouse-final1.json through lighthouse-final4.json preserve the original pre-rebrand release results. lighthouse.json is the latest standalone run. festmagic-1.json through festmagic-3.json show the rebrand iterations and browser-comparison.jsonl distinguishes first and repeat loads.

## Configuration actions

Keep NEXT_PUBLIC_ADS_APPROVED=no. Public site, contact, publisher and WM_PROXY values were supplied and configured by the owner. Retain the Search Console token and private function secrets. Follow the rotation sequence. Keep NEXT_PUBLIC_GA_ID and the slot blank at this stage. See [operator instructions](ADSENSE_SETUP_GUIDE.md).
