# Design and implementation notes

The [Awwwards archive on Resn’s interactive launch](https://assets.awwwards.com/awards/gallery/2020/10/resn-vanmoof.pdf), [Codrops’ interactive Christmas tree](https://tympanus.net/codrops/hub/author/ksenia/), [GSAP showcase](https://gsap.com/showcase/) and [Rive’s character interaction examples](https://rive.app/use-cases/character-animation) informed the decision to lead with a scene that reacts to the visitor. Awwwards’ live Christmas gallery was inaccessible during research. The scene uses a separate hand, body, package, ribbon and lid. No third-party character rig or WebGL download is needed.

[DesiWish](https://desiwish.in/) shows how short a name-to-WhatsApp flow can be. WishMagic adds an editable multilingual preview, optional sender disclosure, a link anyone can open and a separate image export. Opening a gift never requires sharing.

## Implementation references

- [Next App Router](https://nextjs.org/docs/app), [ImageResponse](https://nextjs.org/docs/app/api-reference/functions/image-response), [Tailwind](https://tailwindcss.com/docs/installation/framework-guides/nextjs), [GSAP timelines](https://gsap.com/docs/v3/GSAP/Timeline/), [Motion](https://motion.dev/docs/animate), [Playwright](https://playwright.dev/docs/intro), [Supabase connections](https://supabase.com/docs/guides/database/connecting-to-postgres) and [Vercel request headers](https://vercel.com/docs/headers/request-headers).
- [Google Search Essentials](https://developers.google.com/search/docs/essentials) and [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) inform static content, internal links, crawlable noindex responses and mobile measurement.
- [Ad placement](https://support.google.com/adsense/answer/1346295), [publisher content](https://support.google.com/publisherpolicies/answer/11112688), [consent platform requirements](https://support.google.com/adsense/answer/13554116) and [manual GA4 views](https://developers.google.com/analytics/devguides/collection/ga4/views) inform the single editorial slot and separate opt-in measurement. Review current requirements again before enabling any vendor.

## Asset provenance

The four illustrations were generated specifically for this project with the built-in imagegen tool. See [ART.md](ART.md) for prompts and paths. Small WebP files are delivery derivatives. No reference-site assets were copied. The bell sequence and icon.svg were authored in code. There are no third-party sound recordings. Generated imagery is not guaranteed to be exclusive.

Outfit, Cormorant Garamond, Great Vibes, Noto Sans Tamil and Noto Sans Devanagari are self-hosted under SIL OFL 1.1, which permits commercial use with the license notices. [Lucide license](https://lucide.dev/license/) covers the icons, including inherited Feather notices. Preserve public/licenses. GSAP is distributed under its [standard license](https://gsap.com/standard-license/), used here for playback on a free website. Recheck terms before redistributing authoring tools. Package versions are pinned in package-lock.json.
