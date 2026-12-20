# "Not Your Church" — Open Spiritual Community & Counseling

Multilingual static website (`EN` / `RO` / `DE`) for **"Not Your Church"**, founded by Constantin Daniel Ziegler (M.A. Theology) — offering Free Intro Calls (via Cal.com), Small Circles, One-on-One conversations, Daily Reflections, and seamless integration with the companion AI app [Not Your Bible Chat](https://draghiciu75-svg.github.io/not-your-bible-chat/).

**Live Website:** https://draghiciu75-svg.github.io/not-your-church/

## Highlights
- **True Static Trilingual SEO (`27` public URLs):** pre-rendered English (`/`), Romanian (`/ro/`), and German (`/de/`) pages with self-referencing `<link rel="canonical">`, `og:url`, and cross-language `hreflang` alternates.
- **Privacy-First & EU/GDPR-Friendly:** 100% self-hosted `woff2` variable fonts (`Fraunces` & `Plus Jakarta Sans`) and local `WebP` editorial photography — **zero** Google Fonts requests, **zero** Unsplash requests, **zero** tracking cookies.
- **Visitor-to-Member Funnel:** Cal.com 15-min & 30-min booking links, offering CTAs with automatic `?interest=...` pre-selection on `contact/`, Web3Forms contact delivery, and configurable Stripe Payment Links (`SITE_CONFIG.paymentCircleUrl`, `paymentOneOnOneUrl`, `paymentPackUrl` in `site.js`).
- **Automated Quality Gate (GitHub Actions):** rebuilds `/ro/` & `/de/` pages and verifies `0` broken links, `0` missing `alt` attributes, `0` external font/image trackers, and `noindex` on `investors.html`.

## Project Structure
```text
index.html, about/, how/, offerings/, daily/, faq/, contact/   EN source pages
ro/, de/                                                       Pre-rendered static RO & DE pages
site.css, legal.css, visuals.css                               Shared stylesheets (self-hosted fonts)
site.js, visuals.js                                            i18n, booking/payment wiring, visual reveals
fonts/                                                         Self-hosted Fraunces & Plus Jakarta Sans woff2
img/editorial/                                                 Local WebP editorial photography
scripts/build-i18n.mjs                                         Static trilingual generator & sitemap builder
scripts/check-site.mjs                                         Link, SEO, accessibility & privacy checker
```

## Local Development & Verification
```bash
# 1. Regenerate static /ro/ & /de/ pages and sitemap.xml
node scripts/build-i18n.mjs

# 2. Run automated link, SEO, font-privacy & accessibility checks
node scripts/check-site.mjs

# 3. Preview locally
python3 -m http.server 8080
```

## Configuring Payments Before Paid Campaigns
In `site.js` (`SITE_CONFIG`), paste your live Stripe Payment Links for:
- `paymentCircleUrl` (Small Circle)
- `paymentOneOnOneUrl` (One-on-One Session)
- `paymentPackUrl` (4-Session Pack)

Until configured, offering buttons automatically route visitors into the `contact/?interest=...` funnel so no CTA is ever broken.

## License
MIT — see [LICENSE](./LICENSE).
