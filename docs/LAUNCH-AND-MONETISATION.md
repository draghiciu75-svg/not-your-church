# Not Your Church — launch, monetisation and app roadmap

Updated: 22 December 2026

## Current verified baseline
- GitHub Pages deployment for commit 39775c413ea4269dc2d1d16aad29df548d90f1ee completed successfully.
- The founder portrait is now served as `pastor.webp`; `pastor.jpg` remains in the repository as the original.
- The website is a static GitHub Pages site with a CMS-powered article library.
- Dedicated 192px, 512px, maskable and Apple home-screen PNG icons have now been generated and committed.
- A Progressive Web App foundation exists (`manifest.webmanifest`, `service-worker.js`, `app.html`). This is not yet a native Play Store or App Store release.
- The site currently has no payment processor or analytics tracker enabled.

## 1. Quality assurance
Before every public launch:
- Check homepage, article library, individual article links, About, Conversations, Privacy, Terms and app installation page on desktop and mobile.
- Test the PWA installation on Android Chrome and iOS Safari.
- Check keyboard navigation, reduced motion, image loading, offline fallback and current CMS article data.
- Run the GitHub Actions checks and verify the Pages deployment after each release.

## 2. Monetisation — AI Companion Pro
The only planned paid product is AI Companion Pro. Keep the existing free articles and human-led Conversations free as currently promised.
- Public preview: `pro.html`.
- Indicative price range for testing: €1–€5/month. No final price is set.
- Do not accept payments until the product, privacy policy, cancellation/refund terms, tax/VAT handling and support process are ready.
- Stripe is the preferred payment provider candidate. GitHub Pages cannot safely store a Stripe secret key or create secure Checkout sessions on its own. A server-side endpoint (for example, Cloudflare Worker) is required.
- Before enabling checkout: create the Stripe product and recurring price in the merchant's account; configure server-side secrets; implement signed webhook verification; store subscription status securely; implement customer portal/cancellation; test successful, failed, cancelled and refunded payments.
- Never put secret keys in HTML, JavaScript, GitHub Pages files or public Git history.

## 3. Android and Apple
- The current deliverable is an installable PWA. It is not a native application and has not been submitted to either store.
- PWA requirements: HTTPS, valid manifest, 192px and 512px icons, service worker, responsive layout and a working offline shell.
- Android store route: evaluate Trusted Web Activity or a Capacitor wrapper only after device testing and a clear reason to be in Google Play. Prepare a Play Console account, privacy/data-safety declarations, screenshots, app description, content rating and signing key.
- Apple route: evaluate a genuinely useful Capacitor/iOS app, not merely a thin website wrapper. Apple Developer Program membership, App Store privacy details, screenshots, review notes and device testing are required. Apple may reject apps with insufficient native functionality.
- Keep the website and PWA fully usable if store publication is delayed.

## 4. Audience and discoverability
- Maintain the existing editorial voice: thoughtful, inclusive, self-aware and lightly humorous; no preaching or caricaturing religion.
- Publish useful, original articles with clear titles, excerpts, canonical URLs and internal links.
- Submit `sitemap.xml` in Google Search Console and inspect indexing/coverage. Re-submit after meaningful content changes.
- Use GA4 only after a measurement ID is supplied and the privacy/cookie approach is updated. Prefer consent-aware, minimal analytics. Do not silently add tracking.
- Use newsletter sign-up through the existing Substack page. Do not create a second email list without a clear consent flow.

## 5. Accounts and secrets still needed
These are intentionally not embedded in the repository:
- Stripe merchant account and verified business/payout details.
- Server-side hosting account for the Checkout endpoint and webhook secrets.
- Google Search Console ownership verification and GA4 measurement ID (only if analytics is wanted).
- Google Play Console and Apple Developer accounts if native store publication is pursued.
- Final Pro price, feature scope, refund/cancellation wording and customer support process.

## Launch principle
Do not claim a feature is live until it is deployed, tested and usable. Do not collect money before the paid service and its legal, privacy and support obligations are ready.
