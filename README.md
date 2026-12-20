# "Not Your Church" — Open Spiritual Community & Counseling

Multilingual static website (`EN` / `RO` / `DE`) for **"Not Your Church"**, founded by Constantin Daniel Ziegler (M.A. Theology) — offering Free Intro Calls (via Cal.com), Small Circles, One-on-One conversations, Daily Reflections, and seamless integration with the companion AI app [Not Your Bible Chat](https://draghiciu75-svg.github.io/not-your-bible-chat/).

**Live Website:** https://draghiciu75-svg.github.io/not-your-church/

## Highlights
- **True Static Trilingual SEO (`24` public URLs):** pre-rendered English (`/`), Romanian (`/ro/`), and German (`/de/`) pages with self-referencing `<link rel="canonical">`, `og:url`, and cross-language `hreflang` alternates.
- **Privacy-First & EU/GDPR-Friendly:** 100% self-hosted `woff2` variable fonts (`Fraunces` & `Plus Jakarta Sans`) and local `WebP` editorial photography — **zero** Google Fonts requests, **zero** Unsplash requests, **zero** tracking cookies. The privacy notice lists the third-party services actually used (GitHub Pages, Formspree, Cal.com, Substack) and CI fails if it drifts.
- **Visitor-to-Member Funnel:** Cal.com 15-min & 30-min booking links, `?interest=...` pre-selection on `contact/`, Formspree contact delivery (Web3Forms is only a code fallback when no Formspree endpoint is set), and Substack newsletter/blog links — all configured in `SITE_CONFIG` in `site.js`.
- **Automated Quality Gate (GitHub Actions):** rebuilds `/ro/` & `/de/` pages and verifies `0` broken links, `0` missing `alt` attributes, `0` external font/image trackers, favicon + `404.html` present, a privacy notice consistent with the code, and `noindex` on `investors.html`.

## Project Structure
```text
index.html, about/, how/, daily/, faq/, contact/               EN source pages
termeni.html, confidentialitate.html                           Terms & privacy notice (EN source, trilingual)
ro/, de/                                                       Pre-rendered static RO & DE pages (generated — do not edit by hand)
404.html, favicon.svg                                          Not-found page and site icon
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

## Editing Content
- Edit only the EN source pages and the `TRANSLATIONS` dictionaries (in `site.js`, `termeni.html`, `confidentialitate.html`), then run `node scripts/build-i18n.mjs` to regenerate `/ro/`, `/de/` and `sitemap.xml`. CI rejects a push if the generated files are out of date.
- The public "Offerings" section and its subpages were removed; the `payment*Url` keys in `SITE_CONFIG` are currently unused. Bookings and inquiries go through Cal.com and the contact form.
- If the Formspree endpoint is ever changed or removed, update the privacy notice (section 4) in all three languages to name the service that actually receives form data.

## License
MIT — see [LICENSE](./LICENSE).
