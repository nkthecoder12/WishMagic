# FestMagic

A mobile-first Christmas 2026 and New Year 2027 greeting site. Classic greetings open immediately, with optional music, a gift reveal, a local-time countdown and free link or image sharing. See [screenshots](screenshots), [research and licenses](RESEARCH.md), [art prompts](ART.md) and [QA results](CHECKLIST.md).

## Interactive surprises · 15 December 2026

Try a public experience directly or choose **Personalize this surprise**. The creator plays the real scene in a modal before saving. Share a greeting using the generated private link. A reply opens the editor without putting names or messages into the URL.

| Experience | Public route | Interaction |
| --- | --- | --- |
| Santa's Secret Delivery | /christmas/santa-surprise | Watch the sleigh, open the parcel or skip straight to the greeting |
| Portal to 2027 | /new-year/portal | Enter a symbolic new year, reveal three wishes and optionally spin |
| Spin Your Destiny | /new-year/fortune-wheel | Spin for one of 24 entertainment prompts across eight segments |
| Message From Your Future Self | /new-year/future-self | Open a fictional letter from one of seven categories |
| Magical Snow Globe | /christmas/snow-globe | Swipe horizontally or activate the button |
| Wish Among the Stars | /experiences/stars | Gather stars to reveal a name and message |
| Magical Fortune Cookie | /experiences/fortune-cookie | Crack a cookie and share one of twelve original notes |

### How it fits together

- lib/magic.ts defines paths, compatible festivals, topics, the target year and timing. lib/messages.ts holds English, Tamil and Hindi content. Site navigation and some controls remain in English. Update target for a new portal season and review classic festival dates and editorial copy separately.
- app/magic/Discover.tsx renders discovery. app/[slug]/[experience]/page.tsx statically generates the public pages with canonical metadata and WebPage markup. The sitemap includes them. Result query values are bounded indexes into public text. Social cards omit private messages and recipients. The existing sender opt-in still applies.
- app/magic/Scene.tsx runs the optional intro and arrival, waits for input, reveals the greeting and offers replay. Rendering uses CSS, app/Effects.tsx and a user-initiated soundtrack. The clock pauses when hidden and cleans up on unmount. Reduced motion bypasses transitions. A button works independently of decorative image loading. Wheel.tsx draws the pointer and segments. Preview.tsx hosts the same controller without recording scene events.
- app/create/Creator.tsx, app/Share.tsx and the existing API serve both formats. Optional magic, topic, general, chime and addWheel fields fit the existing JSON record. Old records without magic use app/Experience.tsx. No new dependency, SQL migration or environment variable is needed.
- Opted-in event batches contain event, festival, language, coarse source and optional experience. The admin dashboard compares event totals, including repeat visits. It cannot identify unique people or confirm that a message arrived. Share clicks and download requests are separate. Batches can be lost on exit. An isolated page view can wait in session storage for another event.
- To add a scene, register an ID and route, define allowed topics and translated content, implement the interaction in Scene and scene.css, add optimized artwork and update social rendering and tests. Verify the API rejects invalid pairings. Keep personalized and interactive routes free of ad placements.

Review [test evidence](TEST_REPORT.md), [captures](audit/magic) and the [release and rollback guide](ADSENSE_SETUP_GUIDE.md) before considering production.

## Release status

The support address and publisher ID are public configuration. Use the checked-in .env.example as a local template without adding secrets to that file. Keep the WM_PROXY value blank for file-backed testing. Production sets it to netlify. Run node scripts/check-secrets.mjs before preparing a release. Activate the reviewed Git hooks with git config --local core.hooksPath .githooks on each new clone.

## Run locally

Use Node 24 and npm 11. In PowerShell use npm.cmd if script execution is restricted.

```powershell
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open http://127.0.0.1:3000. Without DATABASE_URL the development server uses .local-wishes.json in the project folder. This is single-process local storage. A local URL does not give a friend internet access. Use fictional data. The app refuses file storage on Vercel and when Netlify hosting is configured. For an offline production-build demonstration only, set LOCAL_DEMO=1 before npm start. Do not expose that server publicly.

```powershell
npm run build
npm test
npm run test:magic
npm run test:audit
node tests/postgres.mjs
```

The browser test starts its own production server on 127.0.0.1 port 3187 with disposable .local-qa.json, uses installed Chrome through Playwright and writes screenshots under audit/qa. Run with optional integrations unset. It replaces previous test data and screenshots. The optional PostgreSQL test requires Windows with PostgreSQL 18 utilities on PATH, Git for Windows OpenSSL and free ports 55438 and 3189. It creates a temporary password-protected cluster and certificate, emulates Supabase roles, runs the migration, exercises the application over TLS to Postgres, stops the cluster and removes it. It never needs a hosted connection string.

## Current Netlify deployment

Use [the Netlify setup guide](ADSENSE_SETUP_GUIDE.md) for festmagic.netlify.app. Keep analytics deferred and ads disabled while review is pending. The Netlify functions environment uses WM_PROXY=netlify. Keep the existing Search Console token. Read [the security audit](SECURITY_AUDIT.md) before applying db/002.sql for the runtime role. Leave secrets out of .env.example. Run npm run lint, npm run test:unit, npm run build, npm run typecheck, npm test, npm run test:magic and npm run test:audit sequentially. The browser suites share a disposable local data file. Use node tests/performance.mjs for a separate Lighthouse run. Reports and captures are under audit/.

## Optional alternative deployment with Supabase and Vercel

1. Create a Supabase project in the intended region. Run [db/001.sql](db/001.sql) as project database owner in the SQL editor. Enable the Cron integration and run [db/schedule.sql](db/schedule.sql) once. Verify the job runs. Expired records are hidden on read, then physically purged daily. Counters are aggregated over 90 days. No seed database import is required. The 36 localized templates are versioned in lib/festivals.ts.
2. In Connect, copy the [transaction pooler](https://supabase.com/docs/guides/database/connecting-to-postgres) Postgres URI for the project, port 6543. URL-encode the password. Supply DATABASE_URL only to server environments. The code uses verified TLS, two connections per instance and no prepared statements. Supply PG_CA as a PEM certificate if the endpoint uses a private CA. Avoid URL flags that override TLS. The database connection needs access to all three tables through a restricted server role. Browser roles have no policies or grants. Avoid putting a database credential in a NEXT_PUBLIC variable.
3. Generate two independent 32-byte random values using the following command twice. Save the first in RATE_SECRET and the second in ADMIN_TOKEN in a secret manager. Do not commit them.
   
   ```powershell
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```
4. Import the source into Vercel as a Next.js project with Node 24. Set the server variables above, CONTACT_EMAIL to a monitored address and NEXT_PUBLIC_SITE_URL to the final HTTPS origin without a trailing slash. Use separate preview credentials and a separate database for testing. Leave LOCAL_DEMO and WM_TEST unset. Check [.env.example](.env.example) for optional variables. Changes affecting static pages require a rebuild. Use npm ci and npm run build. Never upload .env files, local stores or .next from your workstation.
5. Review privacy, terms, translations and contact details with the publisher. Verify cookies, retention, data processing arrangements and regional obligations. Restrict access to hosting logs and redact wish paths in any log drains. Set cache rules for versioned static assets only. Never cache personalized HTML or administration API responses publicly.
6. Deploy, create a sample wish, open its HTTPS link on a separate device and test sharing from a real phone. Verify social images with and without sender opt-in. Check the admin workflow and delete the test link. Test missing and expired links. Turn on spend alerts and monitor error rates, database capacity, traffic spikes and cache performance.

## Operation and security

Open /admin over HTTPS. The static login screen has no metrics. Enter ADMIN_TOKEN to fetch aggregates and reported links. Each request requires the bearer key, compared using constant-time digest comparison. Only a single operator is supported. It stays in page memory until sign-out or reload. Rotate by replacing the secret and redeploying. Restrict /admin and /api/admin behind an additional identity-aware gateway for teams. Review reported greetings in a new tab. A confirmed removal deletes the record. A sender can request removal through /contact using the 32-character link ID. Downloads and social caches cannot be recalled.

Names are limited to 48 UTF-16 code units, messages to 350 and JSON requests to 4 KiB. The API rejects markup, common links and unknown fields. React escapes text and SQL values are parameterized. IDs have 128 bits of randomness. Anyone with a URL can view it for 180 days unless removed. Reports are counters per wish. Limits per minute are 8 per create or report route, 15 for admin and 120 for analytics. Vercel supplies the forwarded IP. For other hosts put a trusted proxy in front, overwrite X-Real-IP and block direct access. Addresses are keyed before being used in database rate buckets. Configure edge abuse controls separately for high traffic. Rate limiting alone cannot prevent distributed spam.

## Measurement and advertising

- Analytics starts off. Open /privacy to opt in or withdraw. First-party event aggregates use fixed vocabularies. GA4 is optional. Set NEXT_PUBLIC_GA_ID to a G- measurement ID, disable Enhanced Measurement and automatic page views in the web stream, disable advertising features and review DebugView with synthetic data. The client reports a normalized festival path. GA4 scripts are excluded from greeting, creation, administration and query-string URLs. Recipient activity is available in first-party counts only. Existing Google cookies can be cleared in browser settings.
- /admin shows creation events per creator visit, shares initiated per start, recipient conversions per recipient open, opens per creation and a viral coefficient proxy of recipient conversions per creation. A measurement opt-in session flag links a receipt to the next creation in that tab. Ratios count events and may exceed 100%. They exclude nonconsenting sessions and cannot distinguish all duplicate or automated views. Acquisition uses broad referrer classes, so messaging-app traffic may appear direct.
- Google Search Console can verify via the HTML tag. Put only its content token in GOOGLE_SITE_VERIFICATION. Redeploy, verify the domain, submit /sitemap.xml and inspect public URLs. Personalized routes use noindex and are absent from the sitemap. Allow crawlers to see the directive. The language alternates cover the three Christmas collections.
- Leave advertising disabled pending publisher approval. NEXT_PUBLIC_ADSENSE_CLIENT accepts ca-pub- followed by 16 digits and configures /ads.txt. Set NEXT_PUBLIC_ADSENSE_SLOT to a responsive display unit ID. Disable Auto ads, anchor and vignette formats. Only /christmas-traditions reserves space for a manual unit. Verify sufficient original content and separation from controls on a phone before launch.
- The manual unit uses Google Privacy & messaging. See [the operator guide](ADSENSE_SETUP_GUIDE.md) for message setup, consent and withdrawal gates. The current site has ads disabled and GA4 deferred.

## Architecture and extension

Next App Router renders the static editorial collection from lib/pages.ts and app/[slug]/page.tsx. The homepage revalidates hourly and uses New Year sharing metadata from Dec 26 through January, Christmas otherwise. The campaign dates are fixed for this launch. app/Experience.tsx orchestrates scene states. app/Effects.tsx draws adaptive particles and synthesizes sound. GSAP controls the entrance, CSS controls gesture layers and Motion opens the lazy share dialog. Canvas downloads use browser typography and Intl.Segmenter. Preview images use Next ImageResponse, Sharp and local fonts. Art assets and optimized variants reside in public.

Add a festival to lib/festivals.ts with dates, localized headings, templates in group order, scene, colors, type, timings, artwork, effects and related slug. Add licensed WebP files and a small variant. Register the ID in the API validator, add editorial pages, and adjust season selection. For a new scene type add its interaction and layout in Experience, effects in Effects, and its social layout in app/og. Current Christmas and New Year scenes use specific artwork geometry, so a different character needs its own hand pivot and gift position. Rebuild and check all widths, language selection, expiry, social previews, accessibility and the sharing flow.

## Optional Vercel pricing (not the current deployment)

At the reviewed prices, [Vercel Pro](https://vercel.com/pricing) starts around US$20 per month for one developer. Hobby is for personal noncommercial use. [Supabase](https://supabase.com/pricing) has a free tier with 500 MB database storage and inactivity pauses. Pro starts at US$25 per month. A small commercial deployment therefore starts near US$20 to US$45 monthly before taxes, domain, vendor fees and usage overages. Large peaks can increase bandwidth, image rendering, database, egress and function costs. No paid service was enabled.
