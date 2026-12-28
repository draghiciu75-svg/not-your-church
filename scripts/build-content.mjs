#!/usr/bin/env node
// Turns content/articles/*.md into pages, the Articles list and the home page cards.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "content", "articles");
const BASE = "https://draghiciu75-svg.github.io/not-your-church/";
const MARK = "<!-- generated from content/articles -->";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const inline = (s) => esc(s)
  .replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|\.\/)[^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/\*([^*]+)\*/g, "<em>$1</em>");

function markdown(text) {
  return text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean).map((block) => {
    const lines = block.split("\n");
    const heading = lines[0].match(/^#{1,3}\s+(.*)/);
    if (heading) {
      const rest = lines.slice(1).join("\n").trim();
      return `<h2>${inline(heading[1])}</h2>` + (rest ? markdown(rest) : "");
    }
    if (lines.every((l) => /^[-*]\s+/.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^[-*]\s+/, ""))}</li>`).join("")}</ul>`;
    if (lines.every((l) => l.startsWith(">"))) return `<blockquote>${inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "))}</blockquote>`;
    return `<p>${inline(lines.join(" "))}</p>`;
  }).join("");
}

export function readArticles() {
  return fs.readdirSync(SRC).filter((f) => f.endsWith(".md")).map((name) => {
    const slug = name.slice(0, -3);
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`${name}: use only lowercase letters, digits and hyphens in the file name`);
    const raw = fs.readFileSync(path.join(SRC, name), "utf8").replace(/^\uFEFF/, "").replace(/\r/g, "");
    const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!m) throw new Error(`${name}: the file must start with the --- block (see CONTENT-GUIDE.md)`);
    const meta = {};
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
    }
    for (const key of ["title", "summary", "category", "date"]) if (!meta[key]) throw new Error(`${name}: "${key}" is missing`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`${name}: date must look like 2026-12-31`);
    return { ...meta, slug, file: `${slug}.html`, body: m[2].trim() };
  }).filter((a) => a.draft !== "yes").sort((a, b) => b.date.localeCompare(a.date) || (a.card || "").localeCompare(b.card || "") || a.slug.localeCompare(b.slug));
}

function build() {
  const force = process.argv.includes("--force");
  const articles = readArticles();
  const template = fs.readFileSync(path.join(ROOT, "about.html"), "utf8");
  const bodyStart = template.indexOf("<body>");
  const mainOpen = template.search(/<main\b[^>]*>/);
  const mainClose = template.indexOf("</main>");
  if (bodyStart < 0 || mainOpen < 0 || mainClose < 0) {
    throw new Error("about.html template is missing <body>, <main>, or </main>");
  }
  const header = template.slice(bodyStart, mainOpen)
    .replace(/ class="nav-cta" aria-current="page" href="\.\/about\.html"| aria-current="page"/g, (m) => (m.includes("about") ? ' href="./about.html"' : ""));
  const footer = template.slice(mainClose);
  const page = (file, title, description, main) => `<!doctype html>
<html lang="en">
<head>
<script defer src="./analytics.js"></script>
${MARK}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com; object-src 'none'; base-uri 'self'; form-action 'self'">
<meta name="theme-color" content="#142d27">
<title>${esc(title)} | What Remains Sacred</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${BASE}${file}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="What Remains Sacred">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${BASE}${file}">
<meta property="og:image" content="${BASE}pastor.webp">
<meta property="og:image:width" content="1452">
<meta property="og:image:height" content="1083">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${BASE}pastor.webp">
<link rel="icon" href="./favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="./site.css?v=20261225-q1">
<link rel="stylesheet" href="./spirit.css?v=20261227b">
<script defer src="./spirit.js"></script>
</head>
${header}<main id="main" tabindex="-1">
${main}
${footer}`;
  const intro = (eyebrow, title, lead) => `<div class="page-intro"><div class="shell"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1><p>${esc(lead)}</p></div></div>`;
  const related = (a) => `<a class="related-card" href="./${a.file}"><span>${esc(a.title)}</span><small>Read more <span aria-hidden="true">→</span></small></a>`;
  const write = (file, html) => {
    const target = path.join(ROOT, file);
    if (fs.existsSync(target) && !fs.readFileSync(target, "utf8").includes(MARK)) {
      console.log(`Skipped hand-made page: ${file}`);
      return false;
    }
    if (fs.existsSync(target) && !force) {
      return false;
    }
    fs.writeFileSync(target, html);
    return true;
  };

  // Remove pages whose article was deleted or set to draft
  const wanted = new Set([...articles.map((a) => a.file), "articles.html"]);
  for (const f of fs.readdirSync(ROOT)) {
    if (f.endsWith(".html") && !wanted.has(f) && fs.readFileSync(path.join(ROOT, f), "utf8").includes(MARK)) fs.unlinkSync(path.join(ROOT, f));
  }

  let builtCount = 0;
  for (const a of articles) {
    const others = articles.filter((o) => o !== a).slice(0, 3).map(related).join("");
    if (write(a.file, page(a.file, a.title, a.summary, `${intro(a.category, a.title, a.summary)}
<section class="category-reading section-pad"><div class="shell article-page-shell">
<article class="category-article article-full">${markdown(a.body)}${a.question ? `<p class="article-close">A question to take with you: ${inline(a.question)}</p>` : ""}</article>
<div class="category-end"><a class="button button-outline" href="./articles.html"><span aria-hidden="true">←</span> All articles</a><a class="button button-dark" href="./conversations.html">Talk to me about it <span aria-hidden="true">→</span></a></div>
</div></section>
${others ? `<section class="related-reading"><div class="shell"><p class="eyebrow">You may also be asking</p><h2>Keep exploring</h2><div class="related-grid">${others}</div></div></section>` : ""}`))) builtCount++;
  }

  write("articles.html", page("articles.html", "Articles", "Reflections on faith, doubt, meaning and living with mutual respect.", `${intro("What Remains Sacred", "Articles", "Reflections on faith, doubt, meaning and living with mutual respect.")}
<section class="section-pad"><div class="shell"><div class="related-grid">${articles.map(related).join("")}</div></div></section>`));

  const index = path.join(ROOT, "index.html");
  const cards = articles.filter((a) => a.card).sort((a, b) => a.slug.localeCompare(b.slug) * 0 || Number(a.order || 99) - Number(b.order || 99))
    .map((a, i) => `<a class="dilemma-card" href="./${a.file}"><small>${String(i + 1).padStart(2, "0")} · ${esc(a.category)}</small><strong>“${esc(a.card)}”</strong><span>${esc(a.title)} <span aria-hidden="true">→</span></span></a>`).join("");
  const home = fs.readFileSync(index, "utf8");
  if (!home.includes("<!-- cards -->")) {
    console.log("Skipped index.html card injection (no <!-- cards --> markers).");
  } else {
    fs.writeFileSync(index, home.replace(/<!-- cards -->[\s\S]*?<!-- \/cards -->/, () => `<!-- cards -->${cards}<!-- /cards -->`));
  }
  console.log(`Checked ${articles.length} articles (wrote ${builtCount}${force ? ", --force" : "; pass --force to regenerate existing generated pages"}).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) build();
