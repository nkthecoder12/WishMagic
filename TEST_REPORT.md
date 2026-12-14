# Test report · FestMagic · 14 December 2026

## FestMagic follow-up · 14 December 2026

The following results supersede the historical deployment findings below for the **local release candidate only**. The public deployment was not changed or retested.

- The production build generated 27 static outputs including manifest.webmanifest. The site retains all 19 existing public routes. A raw HTML check of all 19 heads found FestMagic and the correct publisher tag. /ads.txt matched the expected seller record including the trailing newline. The AdSense flag was no. No ad or analytics request was made. The Search Console verification field still reads GOOGLE_SITE_VERIFICATION. The private production setting was not copied into the test.
- Contact, Privacy and Terms all rendered mailto:festmagic.support@gmail.com from CONTACT_EMAIL. Delivery was not tested. [Contact capture](audit/after/contact.png) and [branded social card](audit/qa/og.png).
- npm run test:unit passed seven tests including synthetic CMP accept, refusal, missing data and publisher restrictions. No real AdSense message was published. Rendering, withdrawal and geographic targeting need confirmation in the actual account.
- node tests/postgres.mjs passed both migrations under isolated PostgreSQL with a non-owner login, TLS and two independent app workers. The same Netlify source address hit a shared limit at request nine, a distinct address succeeded, and no raw IP was stored in the two buckets. This does not verify the live adapter.
- The staged-file guard is active locally. Path and token fixtures passed, the current index passed and the outgoing revision scanner passed against the existing local commit without any network push. The previous password must be rotated unless already replaced.
- During development, TypeScript caught an accidental change to local bucket cleanup, and the initial guard fixtures caught an overly broad match across empty template lines. Both were corrected. The particle test now waits for the transferred drawing surface to report its dimensions. The worker and fallback both passed in Chrome. The diagnostic trace reader was corrected to use Lighthouse’s installed Trace format.

### Current measurements

Lint, TypeScript, npm test and the production build passed. The final Playwright /christmas run on a throttled connection measured LCP 2,348 ms, CLS 0.00955 and maximum recorded event duration 40 ms. This value is not field INP. A verified separate browser path exercised the main-thread fallback with transferControlToOffscreen unavailable.

The FestMagic build preloads local fonts, reduces unnecessary animation work and transfers the drawing surface to a worker where supported. The final Lighthouse mobile runs returned accessibility 100 and SEO 100. First home loads still miss the previous 67–69 performance range. LCP improved against the prior median but blocking time worsened substantially. No production field claims are made.

| Chrome observation | Performance | LCP | Total blocking time |
|---|---:|---:|---:|
| [Fresh process, homepage](audit/festmagic-3.json) |65|2.286 s|6,061 ms|
| [First homepage after About](audit/browser-comparison.jsonl) |66|2.276 s|5,274 ms|
| [Repeat 1 in the same process](audit/browser-comparison.jsonl) |95|2.194 s|216 ms|
| [Repeat 2 in the same process](audit/browser-comparison.jsonl) |93|2.197 s|280 ms|

The first fresh run reported a 5,761 ms unattributed task. A separate About control scored 99. The first two earlier FestMagic builds are captured in [run 1](audit/festmagic-1.json) and [run 2](audit/festmagic-2.json). They preceded the worker change and scored 63 and 67. Disabling individual effects in temporary diagnostic copies did not eliminate the delay. Those copies are excluded from the scores. The visual effects remain enabled. The first-load bottleneck is unresolved. Do not substitute repeat-load scores for a fresh visit. Reproduce with node tests/performance.mjs and node tests/performance.mjs --compare. Profile a physical phone after release.

## Initial audit archive · scope and result

The final local application build and automated functional suites passed. Production contact verification failed. The mobile LCP goal was inconsistent and simulated main-thread blocking remains high. No field INP or real-device results are available.

### Public deployment

A read-only Node HTTPS crawl retrieved the sitemap, its 19 pages, robots.txt and ads.txt. A single extra /contact read confirmed the fallback. Every sitemap page returned 200 without a followed redirect, with a canonical tag, Google Search Console verification, no localhost string and no detected ad or GA script. No google-adsense-account tag was visible. The HTTPS sitemap lists 19 entries. robots.txt permits the public surface and points to the production sitemap. ads.txt returned a disabled comment. /contact lacked an email link. These findings concern the original deployment only. This does not establish actual Googlebot reach, ownership status in Google’s UI or indexing.

### Local automated checks

| Command | Result and evidence |
|---|---|
| npm audit | 0 reported vulnerabilities in the initial and updated dependency audits. This only covers known advisories. |
| npm run lint | PASS. ESLint on app, lib and tests with zero warnings allowed. |
| npm run test:unit | PASS, six tests covering valid multilingual input, hostile text and controls, explicit phrases, proxy IP choice, ad defaults and malformed inbox configuration. Node emitted a module-format inference warning during direct TS imports. |
| npm run build | PASS, Next.js 16.5.1, 26 generated static outputs including framework and technical routes, with dynamic API, OG and personalized endpoints. NEXT_PUBLIC_SITE_URL used the production origin. NEXT_PUBLIC_ADS_APPROVED was no. |
| npm run typecheck | PASS, TypeScript 5.9 with no emit after the build. |
| node tests/postgres.mjs | PASS in an isolated PostgreSQL 18 cluster with TLS and a restricted login. Verified db/001.sql plus db/002.sql, anonymous read denial, no broad table update grant, Unicode round trip, report counts, dismissal, aggregate metrics, opt-in social image response, removal, expired 404 before cleanup and physical deletion. The cluster was stopped and removed. No real Supabase project was used. |
| npm run test:audit | PASS. 19 routes × 8 widths, 152 layout combinations, no recorded errors. See [results](audit/results.json). |
| npm test | PASS. Full local production-mode Playwright regression, including animation, API, link, preview, download and slow-network checks. |
| node tests/performance.mjs | Completed. See the variability and missed targets below. |
| git diff --check and name-only secret scans | No whitespace errors in tracked diffs. Available commit and client checks described in SECURITY_AUDIT.md. |

PowerShell used npm.cmd. The two browser suites share a disposable local data store and were run sequentially. The tests use synthetic inputs, clear the local test file and preserve user data. Heavy traffic stayed on local servers.

## Coverage

All public routes were checked in production and locally.

- /, /christmas, /new-year, /create, /templates, /festivals, /countdown
- /christmas-wishes, /christmas-wishes-for-friends, /christmas-wishes-for-family, /christmas-wishes-in-tamil, /christmas-wishes-in-hindi, /christmas-traditions
- /new-year-wishes, /inspirational-new-year-messages, /about, /contact, /privacy, /terms

Additional local checks covered /robots.txt, /sitemap.xml, /ads.txt, /admin, /og/christmas, /og/new-year, /wish/christmas/{id}, malformed, removed and expired IDs, an unknown path and the create, report, event and admin API actions.

The local crawler checked unique titles and descriptions, canonical origins and paths, OG image URLs, one h1, alt presence, index directives, internal path targets, structured-data URLs where present, CSP and no ad elements. The regression suite checked three hreflang links and personalized noindex. The two Google privacy destinations responded 200 after normal redirects. External messaging services were not sent any data.

**Mobile and accessibility.** Widths were 320, 360, 375, 390, 414, 768, 1024 and 1440 CSS pixels. No document overflow, detected pairs of overlapping controls, controls outside horizontal bounds or checked targets smaller than 24 px were found. Checkbox inputs were excluded from that geometric test. The axe-core WCAG 2.0/2.1 A and AA automated subset found zero violations on the 19 initial pages at 390 px with reduced motion. This does not certify accessibility across all states. Chrome used Pixel 7 and iPhone 13 profiles to check menu focus, Escape, Enter, About navigation, Back, scene switching, guide updates and reload. Both used Chromium, not physical phones or iOS Safari. Play/mute control states passed. Audio quality, sustained frame rate, haptics, assistive technologies and every possible long translation remain unverified.

**Personalized flow.** Verified a click on the moving gift, Santa hand animation, transition, no-motion rendering, template selection, Hindi and Tamil switches, English custom text, maximum lengths, clipboard, accessible modal dismissal, unique random paths, separate sessions, QR image presence and square/vertical PNG heights. Confirmed WhatsApp, Telegram and Facebook target domains and encoded links. The native share function was simulated to inspect its payload, and its absence was tested. The production-origin check intercepted all browser requests in a separate context, served the synthetic greeting from loopback and confirmed the copied-form link used https://festmagic.netlify.app. This verifies URL construction, not live cross-device delivery. QR scanning and external social cache rendering remain manual.

**Abuse and privacy.** Checked invalid and oversized input, representative harmful phrases in all three scripts at the server, cross-origin denial, unknown event fields, unauthorized admin access, typed moderation commands, quota response, report button, private preview exclusions, disabled ads and opt-in first-party counting. No unexpected browser page or console errors were recorded by the final suites. No production abuse tests or administrative actions occurred.

## Mobile performance

The dedicated /christmas run used a cold browser cache, 390 × 844 viewport, 150 ms simulated latency, 200,000 bytes/s download and 90,000 bytes/s upload. It measured 2,356 ms LCP, 0.0096 CLS, 96 ms maximum observed event duration and 480,661 resource bytes excluding the document. Event duration is not field INP.

Lighthouse 13.8.0 tested the local homepage with simulated mobile throttling. Accessibility and SEO were both 100 in all recorded runs. The first sample preceded the image and animation adjustments. The final four follow the scene history fix.

| Sample | Performance /100 | LCP ms | CLS | TBT ms | Total bytes | JS bytes |
|---|---:|---:|---:|---:|---:|---:|
| [First](audit/lighthouse-first.json) |89|2722|0.0116|243|729396|185343|
| [Intermediate 1](audit/lighthouse-run1.json) |79|2282|0.0114|810|495588|157093|
| [Intermediate 2](audit/lighthouse-run2.json) |89|2269|0.0116|395|495588|157093|
| [Intermediate 3](audit/lighthouse-run3.json) |95|2688|0.0116|78|495588|157093|
| [Final 1](audit/lighthouse-final1.json) |67|2699|0.0116|1597|497223|158707|
| [Final 2](audit/lighthouse-final2.json) |67|2712|0|1612|497223|158707|
| [Final 3](audit/lighthouse-final3.json) |68|2280|0.0116|2499|497223|158707|
| [Final 4](audit/lighthouse-final4.json) |69|2298|0.0116|2356|497223|158707|

Homepage transfer fell about 32%. Two of four final LCP samples exceeded 2.5 seconds. Final CLS stayed below 0.1. TBT worsened and remained a significant limitation. The last trace classified its largest task, about 2.21 s, as unattributable. Script evaluation and layout also consumed time. The evidence does not isolate a specific cause. Profile the deployed page on a low-end physical Android device before drawing conclusions about field responsiveness. No paid monitoring was activated.

## Failures and corrections

- Sandbox DNS blocked the first npm and production reads. Authorized network retries succeeded.
- Initial lint lacked globals and then identified a mutable binding, the gtag argument convention and blank startup catches. Added the development dependency, corrected the binding, isolated the standard command queue and documented startup polling. The final run passed.
- A standalone type check raced regeneration of Next route types. Repeating sequentially after the build passed.
- New instructional copy made a text-only test selector ambiguous. The test now targets the exact button. A browser reload raced history restoration and simultaneous captures produced a repeated section. The crawl now captures pages sequentially and waits for restored navigation.
- Manual screenshot inspection found that the New Year transition displayed the Christmas guide. Fixed scene history and guide state, then added both to the device tests. Final functional suite failures were zero.

## Visual evidence

[Before home](audit/before/home.png) · [After home](audit/after/home.png) · [Before library](audit/before/templates.png) · [After library](audit/after/templates.png) · [Tamil](audit/after/christmas-wishes-in-tamil.png) · [Hindi](audit/after/christmas-wishes-in-hindi.png) · [Desktop](audit/qa/christmas-1440.png) · [Small phone](audit/qa/christmas-320.png) · [Gift](audit/qa/opened.png) · [New Year](audit/qa/new-year.png) · [Sharing](audit/qa/sharing.png) · [Preview](audit/qa/og.png)

Screenshots are local captures, some at different animation frames. Before captures used the existing local build. The earlier no-inbox state is preserved in [the historical contact capture](audit/before/contact.png). Real publisher ID, slot, live ad callbacks, consent withdrawal, inbox delivery, actual Google account status, hosted database grants, Cron and live service quotas require owner access. No generated IDs were used to simulate real ad credentials.
