# "Not Your Church" — Open Spiritual Community & Counseling

English static website for **"Not Your Church"**, hosted by Constantin Daniel Ziegler. Conversations are free at launch.

**Live Website:** https://draghiciu75-svg.github.io/not-your-church/

- Old `/ro/`, `/de/` and folder URLs redirect to the current English pages.
- The contact form on `conversations.html` sends through Formspree.
- `node scripts/build-i18n.mjs` regenerates `sitemap.xml`; add new pages to its list.
- `site.js`, `visuals.*`, `legal.css` and `content/daily-posts.json` belong to the previous version and are no longer used.

## Local Development & Verification
```bash
# 1. Build articles and sitemap.xml
node scripts/build-content.mjs
node scripts/build-i18n.mjs

# 2. Run automated link, SEO, font-privacy & accessibility checks
node scripts/check-site.mjs

# 3. Preview locally
python3 -m http.server 8080
```

## Editing Content
Articles live in `content/articles/` (see `CONTENT-GUIDE.md`). Edit other HTML pages directly. If the contact form provider changes, update `privacy.html`.

## License
MIT — see [LICENSE](./LICENSE).
