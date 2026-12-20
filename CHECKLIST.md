# Interactive surprises · local review · 15 December 2026

- [x] Open all seven experiences and personalized records in Chrome, including reduced motion and multilingual messages.
- [x] Verify classic links, QR, clipboard, PNG downloads, validation, moderation and local PostgreSQL quotas.
- [x] Block WebP, audio, native sharing and workers in a fallback test. Interrupt creation and retain input.
- [ ] Review on physical Android and iPhone devices and in messaging webviews before authorizing release. See [evidence](TEST_REPORT.md).

---

- [x] Repository and research
- [x] Scene direction and assets
- [x] Christmas and New Year
- [x] Creator, storage, sharing
- [x] Editorial, SEO, consent, metrics
- [x] Browser QA and deployment guide

## Verified locally on 14 December 2026

The Next.js production build and TypeScript check passed, with 26 static outputs. The Playwright suite ran against that production build in desktop Chrome with viewport emulation. It captured 320, 360, 375, 390, 414, 768 and 1440 pixel layouts, opened the moving present with a pointer, stepped into the New Year, copied the URL without native sharing, displayed the QR code and checked both PNG export heights.

The suite created a multilingual greeting and opened it in a separate browser context with reduced motion. It checked long input, invalid and removed links, hidden sender and recipient metadata, noindex, sitemap exclusion, alternate languages, opt-in event collection, rejected unknown event fields, ad-disabled rendering, unauthorized admin access, moderation, rate limiting and rejection of links and script markup. The final run produced no browser errors.

The isolated PostgreSQL 18 test verified TLS, migration, role privileges, Unicode persistence, retrieval, an opted-in sender image response, report counting, aggregate events, admin removal and expiry cleanup. Supabase Cron was not run.

The final cold-cache Chrome simulation at 390 × 844, 150 ms latency and 200,000 bytes/s download measured 2,328 ms LCP, 0.0096 CLS and a 72 ms maximum observed event duration. The resource timing sum was 456,048 bytes, excluding the initial document. This was a single local test with no CPU throttling. It does not measure field INP, sustained frame rate or a Lighthouse score.

## Launch verification

- [ ] Configure the production domain, database, scheduled cleanup, secrets, contact address and publisher disclosures.
- [ ] Test live links across physical devices, native share sheets, actual social preview caches, speaker output, screen readers and low-end mobile hardware.
- [ ] Verify Search Console, live GA4 settings, consent provider and any eligible editorial ads. Keep ads off until verified.
- [ ] Review translations and dates before each seasonal campaign. Monitor real-user performance, moderation and costs.
