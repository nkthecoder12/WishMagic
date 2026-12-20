# FestMagic AdSense readiness review

20 December 2026 · Local candidate based on 2f7041f · [Public site](https://festmagic.netlify.app/)

## 1. Executive summary

The submitted site already offered a working product and original cards. Its strongest material sat behind interactions. A reader looking for the right words had fewer reasons to stay. This update gives visitors a way to learn, choose and adapt a greeting even without running the animations. It preserves all 26 public paths and adds six distinct reading destinations. No paid service, production write, deployment, GitHub push or review submission was made for this audit.

**Decision.** Review the candidate locally before authorizing publication. Do not request another review until the public checks below pass and the actual AdSense notice has been reconciled. The owner reported a request for changes. The account notice and policy details were unavailable. Low-value content is a plausible concern, not an established rejection reason.

## 2–3. Priorities, causes and evidence

The audit covered the tracked source, migrations, project Markdown, prior local reports, deployment settings, assets and licenses, tests, static HTML and a read-only sample of production. The earlier reports refer to different builds. The baseline here is the seven-experience release, not the older 19-page version.

| Priority | Finding and evidence | Response |
| --- | --- | --- |
| Critical | No confirmed critical defect. A previously disclosed database password would be critical if still valid. Rotation and the actual production role cannot be inferred from source. | Owner must confirm rotation and restricted access. No secret was tested or printed. |
| High | Confirmed limited standalone guidance. The library had one introductory paragraph, four samples and grouped links. Several English collections had only one advice section. The seven public scene pages relied on a short tip and idea. | Added practical examples and situation-specific choices throughout. The assessment of perceived value remains subjective. |
| High | Confirmed gaps in user journeys. No client collection, New Year language destinations or full creation walkthrough. Even a work card used a romantic sign-off. | Added those paths, matched closings to Colleagues, and tested the handoff from reading to creating. Existing colleague cards now also use the updated closing when rendered. |
| High | Unverified account and operational matters. The exact AdSense issue, Search Console coverage, real report handling and production cleanup cannot be seen in the repository. | Keep as release checks. An ownership tag alone proves none of these. |
| Medium | No dedicated editorial policy or support FAQ. Removal instructions used the last 32 characters, which could include a result query. | Added process and correction guidance, link-code clarification and footer access. |
| Medium | A Christmas preview could accompany an unrelated policy or help page. The old structured-data check accepted an empty array on the creator and two classic pages. Only Christmas had language alternates. | Added article-specific covers, missing schema, nonempty schema assertions and reciprocal alternates for both festivals. |
| Medium | Some routes pointed back to themselves or repeated an animation link. The menu depended on JavaScript and disabled scripting left unusable controls. | Contextual reading links, visible navigation, fallback instructions and static message checks. |
| Medium | Some local performance samples show long main-thread blocking. Real phones, assistive technology, field INP and human language review remain unverified. | Preserve reduced motion, preload only the mobile hero on small screens and record the measured variability. |
| Low | The 404 copy assumed a greeting even on mistyped guide URLs. Keyboard guidance described the wrong snow globe target. | Added recovery links and corrected instructions. |

There was no evidence of a broken sitemap, an empty indexed route, a missing publisher ID, a known npm advisory or an active ad on a greeting. The old public site was sampled, not exhaustively tested. No word count or minimum number of articles was treated as a Google rule.

## 4. Implemented improvements

- **/greeting-guide** takes a video-call memory from a first draft through a reveal, QR print and accessible plain-text alternative.
- **/christmas-wishes-for-work** separates peers, customers and mixed-faith groups. The four examples open the same editor with Colleagues selected. All three languages use a professional closing.
- **/new-year-wishes-in-tamil** and **/new-year-wishes-in-hindi** combine the corresponding six existing suggestions with original local-language guidance about address, distance and difficult circumstances.
- **/faq** covers preview, saving, edits, copies, delivery, link failures and abuse. **/editorial-guidelines** explains assisted creation, prepared templates, fictional examples, rights, corrections and moderation.
- Expanded family, partner, friendship, Christmas traditions, calendar, midnight etiquette and encouragement writing. Added an activity or worked example to every experience. Changed homepage discovery, library navigation, header shortcuts, footer links, related reading and language switching.
- A selected example now survives a change of experience within the same festival. Personal text continues to override suggestions. Reporting keeps its existing rate-limited endpoint and adds an announcement for status updates.

## 5. Files

| Scope | Paths |
| --- | --- |
| Collections, guidance and sign-offs | lib/pages.ts, lib/festivals.ts, lib/magic.ts |
| Page structure, navigation and styles | app/[slug]/page.tsx, app/[slug]/[experience]/page.tsx, app/Guide.tsx, app/Nav.tsx, app/Editorial.tsx, app/forms.css, app/magic/Discover.tsx |
| Creation, fallback, metadata and sharing | app/create/Creator.tsx, app/create/page.tsx, app/layout.tsx, app/not-found.tsx, app/page.tsx, app/og/[festival]/route.tsx |
| Verification | tests/audit.mjs, new tests/reading.mjs, audit/results.json, audit/lighthouse.json, audit/reading-initial.json, audit/reading-1.json, audit/reading-2.json, refreshed PNG captures under audit/after, audit/qa and audit/magic, and this report |

The public page registry feeds static generation and the existing sitemap. No package, credential, schema, migration, URL rewrite, publisher identifier or hosting change is needed.

## 6. Content quality

The six pages answer different questions. Reusing a short suggestion in the creator is intentional. The surrounding examples explain what to change, when to avoid sending a link and how to respect the recipient. Public copy has no fabricated staff credentials, ratings or claims of historical authority. Original illustrations and existing license records were reviewed against ART.md, RESEARCH.md and public/licenses. No obvious unauthorised third-party material surfaced. This was not an independent rights clearance. Have fluent readers check register and spelling before launch. Navigation remains largely English.

## 7. Technical SEO

The public inventory is the homepage, creator, 21 editorial and informational pages, two classic greetings and seven scenes. See the [route inventory and crawl](audit/results.json). Query selections use base canonicals. English, Tamil and Hindi articles identify their language and expose alternate links. The surrounding interface uses English. Public routes have a title, description, canonical, social metadata and JSON-LD. Article images render only registered titles, with the festival checked. Private previews retain the separate ID path and sender opt-in. No custom message or recipient is injected into a public cover.

The sitemap excludes personalized URLs, API, OG endpoints and admin. Robots allows discovery of public paths and leaves /wish accessible to see noindex. Private responses carry exclusion headers and use unlisted random identifiers. Missing or expired records fall through to the 404 path. Possession of a valid link grants access. Noindex cannot protect a forwarded link.

## 8. Policy assessment

- [Google’s site readiness guidance](https://support.google.com/adsense/answer/7299563?hl=en) and [people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) informed the practical writing and navigation work. [Search Essentials](https://developers.google.com/search/docs/essentials), [localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) and [noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) informed the crawl checks.
- Under [Google Publisher Policies](https://support.google.com/adsense/answer/10502938?hl=en), the publisher is responsible for content around ads. Keep all personal, interactive, administrative and error screens ad-free. The inactive placement remains confined to the traditions article and separated from controls by reading content. Review [screens without publisher content](https://support.google.com/publisherpolicies/answer/11112688?hl=en) and [placement rules](https://support.google.com/adsense/answer/1346295?hl=en). Do not enable Auto ads across this site, incentivize clicks or test by clicking ads.
- The operator can review flags and remove or dismiss records. Automated wording checks cover selected patterns, not all harmful speech. A routine for reviewing reports is still essential. Expiry does not recall downloads or third-party caches.
- The combined privacy and cookie page documents local and session keys, optional measurement, external sharing, provider processing and removal. The consent unit tests use synthetic values. The current gate requires positive applicable TCF signals and also withholds ads outside that branch. Serving outside it would need a separate policy decision. Before monetization confirm the [Google-certified CMP requirements](https://support.google.com/adsense/answer/13554116?hl=en) and test real consent, refusal and withdrawal. No live CMP or ad delivery was exercised.
- Read-only production checks on 20 December found 200 responses at / and /christmas/santa-surprise, both verification markers and no ad loader. The live sitemap contained 26 URLs. Robots referenced it and an unknown route returned 404. The public seller line matched `google.com, pub-5461470148973779, DIRECT, f08c47fec0942fa0`. Live tags do not verify Google account status. No personal link was requested from production.

## 9. Validation evidence

Local production build with synthetic test records. The scripts under tests launch their own loopback services. Run browser suites sequentially because they share a disposable file.

| Check | Result |
| --- | --- |
| npm run build, npm run lint, npm run typecheck | Passed. Next 16.5.1 generated 40 outputs including 32 sitemap entries. TypeScript caught a narrow image-alt type during implementation. Rebuilt successfully after constructing fresh metadata objects. |
| npm run test:unit | 9 passed. Includes moderation, proxy parsing, ad configuration, consent gate and wheel checks. |
| npm run test:audit | Passed. [32 public pages](audit/results.json), no recorded failures. Canonicals, unique metadata, publisher verification, contact, seller, robots, structured data URLs, one main heading, internal paths, nonredirecting responses, keyboard checks and automated axe scans. Layout widths 320, 360, 375, 390, 414, 430, 768, 1024 and 1440 px. The test now fails if JSON-LD is missing. No external ad request was observed. |
| node tests/reading.mjs | Passed after correcting the festival selector in the test. All 32 routes reachable from home via visible links without JS. 58 message links checked for nonempty bounded text, both language clusters checked for reciprocal alternates. Four editorial social PNGs tested. Saved and reopened a professional greeting. Verified Tamil and Hindi handoffs. |
| npm test | Passed on the final build. Classic greeting, animation and worker fallback, clipboard, QR, downloads, retrieval, validation, moderation and rate limiting. Throttled Christmas sample recorded 2.324 s LCP, 0.0096 CLS and 40 ms maximum observed event duration. |
| npm run test:magic and node tests/fallback.mjs | Seven scene and recipient flows passed during this revision, including replay, Unicode and reduced motion. The scene suite ran before final metadata changes. Rechecked all seven social previews, missing artwork, unavailable APIs and interrupted creation on the final build. |
| node tests/postgres.mjs | Passed disposable PostgreSQL TLS, restricted permissions, cross-worker quotas, Unicode, expiry, reporting, removal and cleanup. No remote database connection. |
| npm audit with and without dev dependencies, secret guard and git diff --check | Both registry checks returned zero known vulnerabilities. Guard self-tests and working-tree pattern scan passed. These checks cannot rule out unknown vulnerabilities or historical leaks. |

Inspected mobile captures for the [library](audit/after/templates.png), [professional wishes](audit/after/christmas-wishes-for-work.png), [Tamil New Year](audit/after/new-year-wishes-in-tamil.png) and [writing guide](audit/after/greeting-guide.png). No layout defect was visible in the inspected areas.

### Performance

Simulated mobile Lighthouse 13.8.0 on the local homepage. [Initial candidate](audit/reading-initial.json) scored 66 before the mobile preload. The prior release recorded 66, 91 and 85 on a different day. These are uncontrolled samples.

| Final sample | Performance | LCP | Total blocking time | CLS |
| --- | ---: | ---: | ---: | ---: |
| [1](audit/reading-1.json) | 68 | 2.317 s | 5,726 ms | 0 |
| [2](audit/reading-2.json) | 67 | 2.321 s | 7,210 ms | 0 |
| [3](audit/lighthouse.json) | 67 | 2.303 s | 5,350 ms | 0 |

All three recorded 100 for automated accessibility and SEO. Transfer size was 612,014 bytes including 153,529 bytes of script. Median performance was 67, below the previous recorded median of 85. Each run showed a long unattributed task. In separate unthrottled Chrome sessions at 390 px, the PerformanceObserver long-task samples were 79 and 72 ms on home, 72 ms on the guide and 89 ms on a second home load. Each home load requested the mobile hero once. The two methods measure different conditions. Blocking remains unresolved and cannot be dismissed as browser overhead. Repeat on a physical low-end phone and check field LCP, INP and CLS when available.

## 10. Limits and remaining issues

- **High, unresolved evidence.** No access to the actual review message, AdSense crawler history, indexed canonicals, inbox delivery, operator moderation queue, production credentials or cleanup schedule. Confirm these before resubmission. Search Console verification was present in the live sample and intentionally absent from the local environment.
- **Medium, release validation.** Test keyboard and screen reader use on physical devices, native sharing, Tamil and Hindi phrasing and real social preview crops. Automated checks do not certify accessibility or translation quality. Some UI remains English. The date-specific writing requires another editorial pass before next season.
- **Medium, monetization only.** Verify the actual published consent flow and deployment security headers in a suitable test context before enabling advertising. Ads remain disabled. Never enable them merely to request review.
- **Low, tooling.** Node warns about type detection for directly imported TypeScript in some tests. No package mode was changed to silence it.

## 11. Manual steps in order

1. In AdSense, open **Sites** and the FestMagic entry. Save the exact issue text and review the [site review troubleshooting guidance](https://support.google.com/adsense/answer/12176698?hl=en). If it identifies different pages, ownership, access or another violation, resolve that before proceeding. Check Policy center for any separate notices.
2. Confirm support delivery and responsibility for reviewing flags, rotation of the previously exposed password, restricted database access and scheduled cleanup. Review local samples on phones with readers familiar with Tamil and Hindi. Confirm rights to all assets. No new environment setup or schema change is needed for this patch.
3. After separate authorization, release the reviewed diff through the existing GitHub and Netlify process. Verify the deployed revision. Open the new guide and both New Year language collections, test an old and a new greeting with permission, and confirm no ad loads on either. If core functionality breaks, restore the prior successful Netlify deployment and revert the release commit with authorization. Keep stored records.
4. Check production source for both verification tags and the exact seller line at /ads.txt. Confirm the correct site under [AdSense site connection](https://support.google.com/adsense/answer/7584263?hl=en). Keep Auto ads off. Prepare Google Privacy & messaging for applicable visitors before future advertising and test consent controls independently.
5. In Search Console, check [Sitemaps](https://support.google.com/webmasters/answer/7451001?hl=en) for https://festmagic.netlify.app/sitemap.xml. Submit it if missing or correct a reported fetch problem. Confirm it serves 32 public URLs after deployment. Use [URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en) on the home, guide, professional and language pages. Compare rendered text, indexing permission and canonical selection. Request indexing only for relevant changed public pages. Never submit personal greetings. Review field performance when data is available.
6. When the notice and production checks are resolved, return to **AdSense → Sites → FestMagic** and use **Request review** if available. Do not submit while the improved pages exist only locally.

## 12. Final pre-submission checklist

- [x] Local production build, content, technical SEO, sharing and privacy regressions reviewed.
- [x] Publisher and seller values retained. No new ad slots, hidden content, bulk link submission or ad traffic.
- [ ] Exact account issue addressed and production operations confirmed.
- [ ] Physical-device, language, copyright and support checks completed.
- [ ] Authorized release visible, crawlable and validated in Search Console.
- [ ] AdSense site status rechecked and owner ready to submit.

## 13. Estimated readiness

These are internal engineering and editorial judgements. Google does not provide this rubric. It estimates coverage of the requested work, not review odds. The before column scores the actual December 20 baseline, not the earlier audit from before the interactive upgrade. Each category awards its maximum for complete implementation and verification. Missing functionality and unverified operation reduce the score as described.

| Dimension | Maximum | Before | Local candidate | Rationale |
| --- | ---: | ---: | ---: | --- |
| Independent reader value | 30 | 18 | 27 | Practical guides, audience coverage and worked examples added. Reserve three points for reader and language validation. |
| Trust and safety | 20 | 14 | 17 | Editorial, support, reporting and privacy clarity improved. Reserve three for unverified operator procedures. |
| Crawlability and metadata | 20 | 16 | 19 | Existing canonicals and sitemap retained. Added alternate language paths, contextual linking, preview and schema checks. Reserve one for live indexing evidence. |
| UX and reliability | 15 | 11 | 13 | More usable reading, fallback and navigation. Reserve two for physical devices and performance variability. |
| Ad controls and evidence | 15 | 11 | 11 | Disabled inventory, verification and local gates preserved. Reserve four for account findings and real consent validation. |
| **Total** | **100** | **70** | **87** | **Local work adds 17 points. The published release has not changed.** |
