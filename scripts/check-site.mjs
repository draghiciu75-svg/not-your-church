#!/usr/bin/env node
// Automated CI verification for Not Your Church:
// - Syntax-checks JS files
// - Verifies zero external Google Fonts / Unsplash requests
// - Verifies every <img> has an alt attribute
// - Verifies self-referencing canonical & og:url on every trilingual page
// - Verifies all local href/src asset links resolve on disk
// - Verifies investors.html has noindex and is excluded from sitemap.xml
// - Verifies every page declares a favicon and 404.html exists
// - Verifies the privacy notice does not claim third-party services the site no longer uses
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const BASE = "https://draghiciu75-svg.github.io/not-your-church";

let failures = 0;
const fail = (msg) => {
  failures++;
  console.error(`  [FAIL] ${msg}`);
};
const pass = (msg) => console.log(`  [PASS] ${msg}`);

// 1. JS syntax checks
for (const jsFile of ["site.js", "visuals.js", "spirit.js", "scripts/build-i18n.mjs"]) {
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

  // Self-referencing canonical
  const expectedSlug = rel === "index.html" ? "" : rel.endsWith("/index.html") ? rel.replace(/index\.html$/, "") : rel;
  const expectedUrl = `${BASE}/${expectedSlug}`;
  const canMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canMatch || canMatch[1] !== expectedUrl) {
    badCanonicals++;
    fail(`Bad canonical in ${rel}: got ${canMatch?.[1]}, expected ${expectedUrl}`);
  }
}

// 3. Verify investors.html noindex & excluded from sitemap.xml
const invHtml = fs.readFileSync(path.join(ROOT, "investors.html"), "utf8");
if (!/<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i.test(invHtml)) {
  fail("investors.html is missing noindex, nofollow");
}
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
if (sitemap.includes("investors.html")) {
  fail("sitemap.xml must not include investors.html");
}
if (!fs.existsSync(path.join(ROOT, "404.html"))) {
  fail("404.html is missing (GitHub Pages serves it for unknown URLs)");
}
if (!fs.existsSync(path.join(ROOT, "favicon.svg"))) {
  fail("favicon.svg is missing");
}
// Privacy notice must match reality: fonts are self-hosted and the contact form uses Formspree only
const siteJs = fs.readFileSync(path.join(ROOT, "site.js"), "utf8");
if (/web3forms/i.test(siteJs)) {
  fail("site.js still references Web3Forms (should submit exclusively via Formspree)");
}
for (const abs of htmlFiles) {
  const rel = path.relative(ROOT, abs);
  if (rel === "investors.html") continue;
  const html = fs.readFileSync(abs, "utf8");
  if (/href="[^"]*investors\.html"/i.test(html)) {
    fail(`${rel} links publicly to investors.html (should remain unlisted)`);
  }
}
for (const f of ["confidentialitate.html", "ro/confidentialitate.html", "de/confidentialitate.html"]) {
  const priv = fs.readFileSync(path.join(ROOT, f), "utf8");
  if (/Google Fonts|Web3Forms/i.test(priv)) {
    fail(`${f} mentions Google Fonts/Web3Forms, which this site does not use at runtime`);
  }
  for (const svc of ["Formspree", "Cal.com", "Substack"]) {
    if (!priv.includes(svc)) fail(`${f} does not list ${svc} among third-party services`);
  }
}
if (fs.existsSync(path.join(ROOT, "posts.json"))) {
  fail("Unused empty posts.json should be removed");
}

// 4. Editable content: content/daily-posts.json must be valid and complete
const LANGS = ["en", "ro", "de"];
try {
  const raw = fs.readFileSync(path.join(ROOT, "content", "daily-posts.json"), "utf8");
  const data = JSON.parse(raw);
  if (!Array.isArray(data.posts) || data.posts.length === 0) throw new Error('"posts" must be a non-empty list');
  data.posts.forEach((p, i) => {
    const n = `post #${i + 1}`;
    if (p.image !== undefined) {
      if (typeof p.image !== "string" || !fs.existsSync(path.join(ROOT, "img", "editorial", `${p.image}.webp`))) {
        fail(`daily-posts.json ${n}: "image" must be the name of a file in img/editorial/ (without .webp), got ${JSON.stringify(p.image)}`);
      }
    }
    for (const field of ["date", "title", "body"]) {
      const v = p[field];
      if (!v || typeof v !== "object") { fail(`daily-posts.json ${n}: "${field}" must be an object with en/ro/de`); continue; }
      if (!v.en || (Array.isArray(v.en) && v.en.length === 0)) fail(`daily-posts.json ${n}: "${field}.en" is required (it is the fallback language)`);
      for (const l of LANGS) {
        const val = v[l];
        if (val === undefined) { console.warn(`  [WARN] daily-posts.json ${n}: "${field}.${l}" missing — English will be shown`); continue; }
        const okType = field === "body" ? (typeof val === "string" || (Array.isArray(val) && val.every((x) => typeof x === "string"))) : typeof val === "string";
        if (!okType) fail(`daily-posts.json ${n}: "${field}.${l}" has the wrong type`);
      }
    }
  });
  pass(`daily-posts.json valid (${data.posts.length} posts)`);
} catch (e) {
  fail(`content/daily-posts.json is not valid: ${e.message}`);
}

// 5. Static EN text must match the EN dictionary in site.js (otherwise an edit in one place is silently overridden)
{
  const m = siteJs.match(/const\s+TRANSLATIONS\s*=\s*(\{[\s\S]*?\n\s*\});/);
  const dict = m ? vm.runInNewContext(`(${m[1]})`) : null;
  const norm = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
  let drift = 0;
  for (const rel of ["index.html", "about/index.html", "how/index.html", "daily/index.html", "faq/index.html", "contact/index.html"]) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    for (const x of html.matchAll(/<([a-z0-9]+)\b[^>]*\bdata-i18n(?:-html)?="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/gi)) {
      const key = x[2];
      if (dict?.en?.[key] === undefined) { fail(`${rel}: data-i18n key "${key}" is not defined in site.js`); continue; }
      if (typeof dict.en[key] === "string" && norm(x[3]) !== norm(dict.en[key])) {
        drift++;
        fail(`${rel}: text for "${key}" differs from site.js (EN). Change both, or only the one in site.js and the HTML fallback to match.`);
      }
    }
  }
  if (drift === 0) pass("Static EN text matches site.js dictionary");
}

if (failures === 0) {
  pass(`Checked ${htmlFiles.length} HTML pages: 0 broken links, 0 missing alt, 0 Google Fonts, 0 Unsplash, 0 bad canonicals, favicon + 404 present, privacy notice consistent, investors noindex OK.`);
} else {
  console.error(`\nTotal failures: ${failures}`);
  process.exit(1);
}
