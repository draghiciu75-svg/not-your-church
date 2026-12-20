# Changelog — Not Your Church

## [2.1.0] — 2026-12-20
### Added
- Automatic `?interest=circle|oneonone|intro` funnel pre-selection across offering CTAs -> `contact/`.
- Pre-launch `[WARN]` checks in `scripts/check-site.mjs` for unconfigured Stripe Payment Links (`paymentCircleUrl`, `paymentOneOnOneUrl`, `paymentPackUrl`).
- `loading="lazy" decoding="async"` on below-the-fold images via `scripts/build-i18n.mjs`.
- Professional `README.md`, `CHANGELOG.md`, `LICENSE` (MIT), `.github/workflows/ci.yml`, and `.github/dependabot.yml`.

### Changed & Optimized
- Self-hosted `Fraunces` & `Plus Jakarta Sans` variable `.woff2` fonts (`0` Google Fonts requests across all 28 pages).
- Set `noindex, nofollow` on `investors.html` and excluded it from `sitemap.xml` (`27` public trilingual URLs).
- Compressed `pastor.jpg` from 277 KB to 119 KB and removed unused empty `posts.json`.
- Localized all 20 editorial images to `img/editorial/*.webp` (`0` external Unsplash requests).
- Fixed self-referencing `canonical` & `og:url` across all EN / RO / DE pages.
