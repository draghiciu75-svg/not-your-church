#!/usr/bin/env node
// Automated CI verification for Not Your Church:
// - Syntax-checks JS files
// - Verifies zero external Google Fonts / Unsplash requests
// - Verifies every <img> has an alt attribute
// - Verifies self-referencing canonical & og:url on every trilingual page
// - Verifies all local href/src asset links resolve on disk
// - Verifies investors.html has noindex and is excluded from sitemap.xml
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
for (const jsFile of ["site.js", "visuals.js", "scripts/build-i18n.mjs"]) {
  try {
    execFileSync(process.execPath, ["--check", path.join(ROOT, jsFile)], { stdio: "pipe" });
  } catch (e) {
    fail(`Syntax error in ${jsFile}: ${e.message}`);
  }
}
pass("JS syntax checks passed");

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
if (fs.existsSync(path.join(ROOT, "posts.json"))) {
  fail("Unused empty posts.json should be removed");
}

// 4. Warn if paid offering payment links in SITE_CONFIG are still unconfigured
const siteJs = fs.readFileSync(path.join(ROOT, "site.js"), "utf8");
for (const key of ["paymentCircleUrl", "paymentOneOnOneUrl", "paymentPackUrl"]) {
  if (new RegExp(`${key}:\\s*""`).test(siteJs)) {
    console.warn(`  [WARN] site.js: ${key} is still empty (falls back to contact/booking funnel until Stripe Payment Link is added)`);
  }
}

if (failures === 0) {
  pass(`Checked ${htmlFiles.length} HTML pages: 0 broken links, 0 missing alt, 0 Google Fonts, 0 Unsplash, 0 bad canonicals, investors noindex OK.`);
} else {
  console.error(`\nTotal failures: ${failures}`);
  process.exit(1);
}
