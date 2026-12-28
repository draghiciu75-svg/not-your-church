#!/usr/bin/env node
// Regenerates sitemap.xml for the English-only site.
import fs from "node:fs";
import path from "node:path";
import { readArticles } from "./build-content.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const BASE_URL = "https://draghiciu75-svg.github.io/not-your-church";
const TODAY = "2026-12-21";

const PAGES = [
  { file: "", freq: "weekly", prio: "1.0" },
  { file: "privacy.html", freq: "monthly", prio: "0.4" },
  { file: "terms.html", freq: "monthly", prio: "0.4" },
  { file: "spirit-without-borders.html", freq: "weekly", prio: "0.85" },
  { file: "explore.html", freq: "weekly", prio: "0.85" },
  { file: "perspectives.html", freq: "weekly", prio: "0.8" },
  { file: "about.html", freq: "monthly", prio: "0.7" },
  { file: "about-house-rules.html", freq: "monthly", prio: "0.65" },
  { file: "about-human.html", freq: "monthly", prio: "0.65" },
  { file: "about-language.html", freq: "monthly", prio: "0.65" },
  { file: "about-why.html", freq: "monthly", prio: "0.65" },
  { file: "app.html", freq: "monthly", prio: "0.7" },
  { file: "open-letter.html", freq: "monthly", prio: "0.65" },
  { file: "the-open-door.html", freq: "monthly", prio: "0.8" },
  { file: "spirituality-and-religion.html", freq: "monthly", prio: "0.7" },
  { file: "thoughts.html", freq: "weekly", prio: "0.7" },
  { file: "conversations.html", freq: "monthly", prio: "0.7" },
  { file: "personal-conversations.html", freq: "monthly", prio: "0.6" },
  { file: "faq.html", freq: "monthly", prio: "0.6" },
  { file: "christianity-bible.html", freq: "weekly", prio: "0.75" },
  { file: "world-religions.html", freq: "weekly", prio: "0.75" },
  { file: "philosophy-meaning.html", freq: "weekly", prio: "0.75" },
  { file: "spirituality-reflection.html", freq: "weekly", prio: "0.75" },
  { file: "nature-humanity.html", freq: "weekly", prio: "0.75" },
  { file: "faith-doubt-beyond-religion.html", freq: "weekly", prio: "0.75" },
  { file: "christianity-bible-reading-the-bible-without-switching-off-your-questions.html", freq: "monthly", prio: "0.65" },
  { file: "christianity-bible-one-bible-many-christian-traditions.html", freq: "monthly", prio: "0.65" },
  { file: "christianity-bible-what-happens-when-faith-meets-doubt.html", freq: "monthly", prio: "0.65" },
  { file: "world-religions-how-should-we-begin-learning-about-a-religion.html", freq: "monthly", prio: "0.65" },
  { file: "world-religions-what-happens-when-religious-traditions-meet.html", freq: "monthly", prio: "0.65" },
  { file: "world-religions-can-one-person-represent-an-entire-religion.html", freq: "monthly", prio: "0.65" },
  { file: "philosophy-meaning-does-life-need-one-great-purpose-to-be-meaningful.html", freq: "monthly", prio: "0.65" },
  { file: "philosophy-meaning-how-free-are-our-choices.html", freq: "monthly", prio: "0.65" },
  { file: "philosophy-meaning-can-we-disagree-without-losing-respect.html", freq: "monthly", prio: "0.65" },
  { file: "spirituality-reflection-what-can-silence-reveal-and-what-can-it-not.html", freq: "monthly", prio: "0.65" },
  { file: "spirituality-reflection-prayer-meditation-and-reflection-what-makes-them-different.html", freq: "monthly", prio: "0.65" },
  { file: "spirituality-reflection-can-an-ordinary-day-become-a-practice-of-attention.html", freq: "monthly", prio: "0.65" },
  { file: "nature-humanity-why-does-nature-inspire-wonder.html", freq: "monthly", prio: "0.65" },
  { file: "nature-humanity-is-compassion-a-feeling-a-belief-or-a-practice.html", freq: "monthly", prio: "0.65" },
  { file: "nature-humanity-what-does-it-mean-to-belong-to-the-living-world.html", freq: "monthly", prio: "0.65" },
  { file: "faith-doubt-beyond-religion-is-doubt-a-failure-of-faith.html", freq: "monthly", prio: "0.65" },
  { file: "faith-doubt-beyond-religion-can-a-spiritual-life-exist-outside-organised-religion.html", freq: "monthly", prio: "0.65" },
  { file: "faith-doubt-beyond-religion-what-if-my-beliefs-change-over-time.html", freq: "monthly", prio: "0.65" },
];
PAGES.push({ file: "articles.html", freq: "weekly", prio: "0.8" });
for (const a of readArticles()) PAGES.push({ file: a.file, freq: "monthly", prio: "0.8", lastmod: a.date });

const cmsPath = path.join(ROOT, "content", "articles.json");
if (fs.existsSync(cmsPath)) {
  const cmsArticles = JSON.parse(fs.readFileSync(cmsPath, "utf8"));
  for (const a of cmsArticles) {
    if (!a?.slug) continue;
    PAGES.push({
      file: `article.html?slug=${encodeURIComponent(a.slug)}`,
      freq: "monthly",
      prio: "0.65",
      lastmod: /^\d{4}-\d{2}-\d{2}$/.test(a.date || "") ? a.date : TODAY,
    });
  }
}

const seen = new Set();
const uniquePages = PAGES.filter((p) => (seen.has(p.file) ? false : seen.add(p.file)));

const urls = uniquePages.map((p) =>
  `  <url>\n    <loc>${BASE_URL}/${p.file}</loc>\n    <lastmod>${p.lastmod || TODAY}</lastmod>\n    <changefreq>${p.freq}</changefreq>\n    <priority>${p.prio}</priority>\n  </url>`);
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`, "utf8");
console.log(`Built sitemap.xml (${uniquePages.length} URLs).`);
