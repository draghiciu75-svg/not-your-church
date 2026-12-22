#!/usr/bin/env node
// Automated CI verification for Not Your Church:
// - Syntax-checks JS files
// - Verifies zero external Google Fonts / Unsplash requests
// - Verifies every <img> has an alt attribute
// - Verifies self-referencing canonical & og:url on every page
// - Verifies all local href/src asset links resolve on disk
// - Verifies every sitemap entry exists and investors.html is not published
// - Verifies every page declares a favicon and 404.html exists
// - Verifies the privacy notice does not omit third-party services the site uses
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const BASE = "https://draghiciu75-svg.github.io/not-your-church";

let failures = 0;
const fail = (msg) => {
  failures++;
  console.error(`  [FAIL] ${msg}`);
};
const pass = (msg) => console.log(`  [PASS] ${msg}`);

// 1. JS syntax checks
for (const jsFile of ["spirit.js", "article-library.js", "service-worker.js", "scripts/build-content.mjs", "scripts/build-i18n.mjs"]) {
  try {
    execFileSync(process.execPath, ["--check", path.join(ROOT, jsFile)], { stdio: "pipe" });
  } catch (e) {
    fail(`Syntax error in ${jsFile}: ${e.message}`);
  }
}
pass("JS syntax checks passed");
for (const rel of ["privacy.html", "terms.html"]) {
  const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
  if (!html.includes('<html lang="en"')) fail(`${rel} must be English-only`);
  if (!html.includes('rel="canonical"')) fail(`${rel} is missing a canonical URL`);
  if (!html.includes('href="./spirit.css"')) fail(`${rel} is missing the launch stylesheet`);
}
const landing = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const conversationsPage = fs.readFileSync(path.join(ROOT, "conversations.html"), "utf8");
const appPage = fs.readFileSync(path.join(ROOT, "app.html"), "utf8");
for (const required of ['href="./manifest.webmanifest"', 'href="./spirit.css"', 'src="./spirit.js"', 'class="skip-link"', 'id="menuToggle"', 'id="installAppButton"']) {
  if (!appPage.includes(required)) fail(`app.html is missing install/accessibility requirement: ${required}`);
}
for (const field of ['name="name"', 'name="email"', 'name="topic"', 'name="message"']) {
  if (!conversationsPage.includes(field)) fail(`conversations.html form is missing ${field}`);
}
const newTerms = fs.readFileSync(path.join(ROOT, "terms.html"), "utf8");
if (!/free of charge/i.test(newTerms)) fail("terms.html must state that conversations are free at launch");
if (/Cal\.com|Zoom|refund|payment link/i.test(newTerms)) fail("terms.html contains obsolete paid-booking language");

// 2. Gather all HTML files
function walkHtml(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === ".git" || ent.name === "node_modules" || ent.name === ".github") continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, acc);
    else if (ent.name.endsWith(".html")) acc.push(p);
  }
  return acc;
}
const htmlFiles = walkHtml(ROOT);
let brokenLinks = 0;
let missingAlt = 0;
let googleFontRefs = 0;
let unsplashRefs = 0;
let badCanonicals = 0;

for (const abs of htmlFiles) {
  const rel = path.relative(ROOT, abs);
  const html = fs.readFileSync(abs, "utf8");

  if (/fonts\.(googleapis|gstatic)\.com/i.test(html)) {
    googleFontRefs++;
    fail(`Google Fonts still referenced in ${rel}`);
  }
  if (/images\.unsplash\.com/i.test(html)) {
    unsplashRefs++;
    fail(`Unsplash still referenced in ${rel}`);
  }

  // Check img alt
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=/i.test(m[0])) {
      missingAlt++;
      fail(`Missing alt on <img> in ${rel}`);
    }
  }

  // Check local href / src resolution
  for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
    const raw = m[1];
    if (!raw || /^(https?:|mailto:|tel:|#|data:|javascript:)/i.test(raw)) continue;
    const clean = raw.split(/[?#]/)[0];
    if (!clean) continue;
    const target = path.resolve(path.dirname(abs), clean);
    const exists = fs.existsSync(target) || (clean.endsWith("/") && fs.existsSync(path.join(target, "index.html")));
    if (!exists) {
      brokenLinks++;
      fail(`Broken local link "${raw}" in ${rel}`);
    }
  }

  // Favicon on every page
  if (!/<link\s+rel="icon"/i.test(html)) {
    fail(`Missing favicon <link rel="icon"> in ${rel}`);
  }

  // 404.html is served at arbitrary URLs, so it has no self-referencing canonical
  if (rel === "404.html") continue;

  // Redirect stubs point their canonical at the new page
  if (/http-equiv="refresh"/i.test(html)) continue;

  // Spirit layout pages must have exactly one <main> and one <footer>
  if (html.includes('href="./spirit.css"')) {
    const mainCount = (html.match(/<main\b/gi) || []).length;
    const footerCount = (html.match(/<footer\b/gi) || []).length;
    if (mainCount !== 1) fail(`Expected 1 <main> in ${rel}, found ${mainCount}`);
    if (footerCount !== 1) fail(`Expected 1 <footer> in ${rel}, found ${footerCount}`);
  }

  // Self-referencing canonical
  const expectedSlug = rel === "index.html" ? "" : rel.endsWith("/index.html") ? rel.replace(/index\.html$/, "") : rel;
  const expectedUrl = `${BASE}/${expectedSlug}`;
  const canMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canMatch || canMatch[1] !== expectedUrl) {
    badCanonicals++;
    fail(`Bad canonical in ${rel}: got ${canMatch?.[1]}, expected ${expectedUrl}`);
  }
}

// 3. Required files, sitemap and privacy notice
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const cmsArticles = JSON.parse(fs.readFileSync(path.join(ROOT, "content/articles.json"), "utf8"));
const cmsSlugs = new Set(cmsArticles.map(article => article.slug));
const sitemapLocations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (new Set(sitemapLocations).size !== sitemapLocations.length) fail("sitemap.xml contains duplicate URLs");
const listedCmsSlugs = new Set(sitemapLocations
  .filter(url => url.includes("/article.html?"))
  .map(url => new URL(url).searchParams.get("slug"))
  .filter(Boolean));
for (const slug of cmsSlugs) {
  if (!listedCmsSlugs.has(slug)) fail(`sitemap.xml is missing CMS article: ${slug}`);
}
for (const icon of ["icons/icon-192.png", "icons/icon-512.png", "icons/icon-512-maskable.png", "icons/apple-touch-icon.png"]) {
  if (!fs.existsSync(path.join(ROOT, icon))) fail(`PWA icon is missing: ${icon}`);
}
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.webmanifest"), "utf8"));
for (const icon of manifest.icons || []) {
  if (!fs.existsSync(path.join(ROOT, icon.src.replace(/^\.\//, "")))) fail(`Manifest icon does not exist: ${icon.src}`);
}
if (landing.includes('href="./pro.html"')) fail("Paused monetisation page must not be promoted from the homepage");
const proPage = fs.readFileSync(path.join(ROOT, "pro.html"), "utf8");
if (!proPage.includes('<meta name="robots" content="noindex, nofollow">')) fail("Paused monetisation page must be excluded from search indexing");
if (sitemapLocations.some(url => url.endsWith("/pro.html"))) fail("Paused monetisation page must not appear in sitemap.xml");
if (fs.readFileSync(path.join(ROOT, "service-worker.js"), "utf8").includes('"./pro.html"')) fail("Paused monetisation page must not be precached in the app shell");
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const relative = m[1].slice(BASE.length + 1) || "index.html";
  const [file, query = ""] = relative.split("?", 2);
  if (!fs.existsSync(path.join(ROOT, file))) {
    fail(`sitemap.xml lists a missing page: ${file}`);
    continue;
  }
  if (file === "article.html") {
    const slug = new URLSearchParams(query).get("slug");
    if (!slug || !cmsSlugs.has(slug)) fail(`sitemap.xml lists an unknown CMS article: ${relative}`);
  }
}
for (const f of ["404.html", "favicon.svg"]) {
  if (!fs.existsSync(path.join(ROOT, f))) fail(`${f} is missing`);
}
if (fs.existsSync(path.join(ROOT, "investors.html"))) {
  fail("investors.html must not be published");
}
const privacy = fs.readFileSync(path.join(ROOT, "privacy.html"), "utf8");
for (const svc of ["GitHub Pages", "Formspree", "Substack"]) {
  if (!privacy.includes(svc)) fail(`privacy.html does not list ${svc}`);
}

if (failures === 0) {
  pass(`Checked ${htmlFiles.length} HTML pages: 0 broken links, 0 missing alt, 0 Google Fonts, 0 Unsplash, 0 bad canonicals, favicon + 404 present, privacy notice OK.`);
} else {
  console.error(`\nTotal failures: ${failures}`);
  process.exit(1);
}
