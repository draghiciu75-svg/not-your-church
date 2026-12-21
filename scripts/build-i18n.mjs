#!/usr/bin/env node
// Builds static pre-rendered /ro/ and /de/ HTML pages for Not Your Church from the existing
// TRANSLATIONS dictionaries (zero invented editorial text), fixes self-referencing canonical & og:url,
// extracts shared legal.css, and regenerates sitemap.xml with all public localized URLs.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const BASE_URL = "https://draghiciu75-svg.github.io/not-your-church";
const TODAY = new Date().toISOString().slice(0, 10);

function escHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function extractTranslationsFromJs(code) {
  const m = code.match(/const\s+TRANSLATIONS\s*=\s*(\{[\s\S]*?\n\s*\});/);
  if (!m) throw new Error("Could not locate TRANSLATIONS object");
  return vm.runInNewContext(`(${m[1]})`);
}

function hreflangBlock(enUrl, roUrl, deUrl) {
  return [
    `  <link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `  <link rel="alternate" hreflang="ro" href="${roUrl}" />`,
    `  <link rel="alternate" hreflang="de" href="${deUrl}" />`,
    `  <link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
  ].join("\n");
}

function updateHeadSeo(html, { lang, selfUrl, enUrl, roUrl, deUrl, title, desc, isLegal = false }) {
  const locale = lang === "ro" ? "ro_RO" : lang === "de" ? "de_DE" : "en_US";
  const altLocales = ["en_US", "ro_RO", "de_DE"].filter((l) => l !== locale);

  // Set <html lang="..." data-page-lang="...">
  html = html.replace(/<html\b[^>]*>/i, `<html lang="${lang}" data-page-lang="${lang}">`);

  if (title) {
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escHtml(title)}</title>`);
    html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, `$1${escHtml(title)}$2`);
  }
  if (desc) {
    html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${escHtml(desc)}$2`);
    html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${escHtml(desc)}$2`);
  }

  // Remove external Google Fonts links (fonts are self-hosted in ./fonts/*.woff2 for GDPR/EU privacy)
  html = html.replace(/\s*<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*\/?>/gi, "");

  // Add loading="lazy" decoding="async" to below-the-fold images for faster mobile LCP
  let imgIdx = 0;
  html = html.replace(/<img\b([^>]*)>/gi, (full, attrs) => {
    imgIdx++;
    if (imgIdx <= 1 || /\bloading\s*=/.test(attrs)) return full;
    return `<img${attrs} loading="lazy" decoding="async">`;
  });

  // Self-referencing canonical + true / , /ro/ , /de/ hreflang
  html = html.replace(/\s*<link\s+rel="alternate"\s+hreflang="[^"]+"\s+href="[^"]+"\s*\/?>/gi, "");
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]+"\s*\/?>/i,
    `<link rel="canonical" href="${selfUrl}" />\n${hreflangBlock(enUrl, roUrl, deUrl)}`
  );

  // Self-referencing og:url & og:locale
  html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/i, `$1${selfUrl}$2`);
  html = html.replace(/(<meta\s+property="og:locale"\s+content=")[^"]*(")/i, `$1${locale}$2`);
  let altIdx = 0;
  html = html.replace(/(<meta\s+property="og:locale:alternate"\s+content=")[^"]*(")/gi, (_, p1, p2) => {
    const val = altLocales[altIdx++] || "en_US";
    return `${p1}${val}${p2}`;
  });

  // Ensure legal pages have og:url too
  if (isLegal && !/property="og:url"/i.test(html)) {
    html = html.replace(
      /(<link\s+rel="alternate"\s+hreflang="x-default"[^>]*>)/i,
      `$1\n  <meta property="og:url" content="${selfUrl}" />\n  <meta property="og:locale" content="${locale}" />`
    );
  }
  return html;
}

function preRenderBodyTranslations(html, t, lang) {
  // 1. [data-i18n="key"] (text content)
  html = html.replace(
    /(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/gi,
    (full, open, tag, key, inner, close) => {
      if (t[key] === undefined) return full;
      return `${open}${escHtml(t[key])}${close}`;
    }
  );
  // 2. [data-i18n-html="key"] (HTML content)
  html = html.replace(
    /(<([a-z0-9]+)\b[^>]*\bdata-i18n-html="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/gi,
    (full, open, tag, key, inner, close) => {
      if (t[key] === undefined) return full;
      return `${open}${t[key]}${close}`;
    }
  );
  // 3. [data-i18n-list="key"] (plain list items)
  html = html.replace(
    /(<ul\b[^>]*\bdata-i18n-list="([^"]+)"[^>]*>)([\s\S]*?)(<\/ul>)/gi,
    (full, open, key, inner, close) => {
      if (!Array.isArray(t[key])) return full;
      const items = t[key].map((item) => `<li>${escHtml(item)}</li>`).join("");
      return `${open}${items}${close}`;
    }
  );
  // 4. [data-i18n-html-list="key"] (HTML list items)
  html = html.replace(
    /(<ul\b[^>]*\bdata-i18n-html-list="([^"]+)"[^>]*>)([\s\S]*?)(<\/ul>)/gi,
    (full, open, key, inner, close) => {
      if (!Array.isArray(t[key])) return full;
      const items = t[key].map((item) => `<li>${item}</li>`).join("");
      return `${open}${items}${close}`;
    }
  );
  // 5. Active language button state
  html = html.replace(
    /<button\b([^>]*\bclass="lang-btn[^"]*"[^>]*\bdata-lang="(en|ro|de)"[^>]*)>/gi,
    (_, attrs, code) => {
      const active = code === lang;
      let next = attrs
        .replace(/\bclass="lang-btn(?:\s+active)?"/i, `class="lang-btn${active ? " active" : ""}"`)
        .replace(/\baria-pressed="(?:true|false)"/i, `aria-pressed="${active}"`);
      return `<button${next}>`;
    }
  );
  // 6. Footer disclaimer
  if (t.footDisclaimer) {
    const text = escHtml(t.footDisclaimer.replace("{year}", "2026"));
    html = html.replace(
      /(<p\s+class="disclaimer"\s+id="footDisclaimer">)[\s\S]*?(<\/p>)/i,
      `$1${text}$2`
    );
  }
  return html;
}

function adjustRelativeAssetPathsForSubdir(html, isNestedSubpage) {
  if (isNestedSubpage) {
    html = html.replace(/(href|src)="\.\.\/(site\.css|site\.js|visuals\.css|visuals\.js|favicon\.svg|pastor\.jpg|investors\.html)/g, '$1="../../$2');
    html = html.replace(/href="(confidentialitate\.html|termeni\.html)"/g, 'href="../$1"');
  } else {
    html = html.replace(/(href|src)="\.\/(site\.css|site\.js|legal\.css|visuals\.css|visuals\.js|favicon\.svg)/g, '$1="../$2');
    html = html.replace(/(href|src)="(pastor\.jpg|investors\.html)"/g, '$1="../$2"');
  }
  return html;
}

// ---------- 1. Extract shared legal.css for confidentialitate.html & termeni.html ----------
const termeniRaw = fs.readFileSync(path.join(ROOT, "termeni.html"), "utf8");
const legalStyleMatch = termeniRaw.match(/<style>([\s\S]*?)<\/style>/i);
if (legalStyleMatch) {
  fs.writeFileSync(path.join(ROOT, "legal.css"), legalStyleMatch[1].trim() + "\n", "utf8");
  for (const lf of ["confidentialitate.html", "termeni.html"]) {
    let h = fs.readFileSync(path.join(ROOT, lf), "utf8");
    h = h.replace(/<style>[\s\S]*?<\/style>/i, '<link rel="stylesheet" href="./legal.css?v=20261220" />');
    if (!h.includes("function getPageLang()")) {
      h = h.replace(
        /function detectInitialLanguage\(\) \{/,
        `function getPageLang() {\n    const a = (document.documentElement.dataset.pageLang || "").toLowerCase();\n    if (ALL_LANGS.includes(a)) return a;\n    const p = location.pathname || "";\n    if (/\\/ro(\\/|$)/.test(p)) return "ro";\n    if (/\\/de(\\/|$)/.test(p)) return "de";\n    return null;\n  }\n\n  function detectInitialLanguage() {\n    const pl = getPageLang();\n    if (pl && !new URLSearchParams(window.location.search).get("lang")) { saveLanguage(pl); return pl; }`
      );
    }
    fs.writeFileSync(path.join(ROOT, lf), h, "utf8");
  }
}

// ---------- 2. Keep investors.html out of search index (noindex, nofollow, excluded from sitemap) ----------
{
  const invPath = path.join(ROOT, "investors.html");
  let invHtml = fs.readFileSync(invPath, "utf8");
  invHtml = invHtml.replace(/\s*<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*\/?>/gi, "");
  invHtml = invHtml.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, '<meta name="robots" content="noindex, nofollow" />');
  fs.writeFileSync(invPath, invHtml, "utf8");
}

// ---------- 3. Process all 7 multipage files + 2 legal pages ----------
const siteTranslations = extractTranslationsFromJs(fs.readFileSync(path.join(ROOT, "site.js"), "utf8"));

const MULTI_PAGES = [
    { file: "about/index.html",     slug: "about/",     nested: true,  freq: "weekly", prio: "0.85" },
  { file: "how/index.html",       slug: "how/",       nested: true,  freq: "weekly", prio: "0.85" },
  { file: "daily/index.html",     slug: "daily/",     nested: true,  freq: "daily",  prio: "0.9" },
  { file: "faq/index.html",       slug: "faq/",       nested: true,  freq: "weekly", prio: "0.8" },
  { file: "contact/index.html",   slug: "contact/",   nested: true,  freq: "weekly", prio: "0.85" },
];

const LEGAL_PAGES = [
  { file: "termeni.html",           slug: "termeni.html",           nested: false, freq: "monthly", prio: "0.4" },
  { file: "confidentialitate.html", slug: "confidentialitate.html", nested: false, freq: "monthly", prio: "0.4" },
];

const sitemapEntries = [];

function processPageSet(pages, getTranslations, isLegal) {
  for (const p of pages) {
    const srcPath = path.join(ROOT, p.file);
    const raw = fs.readFileSync(srcPath, "utf8");
    const dict = getTranslations(raw);

    const enUrl = `${BASE_URL}/${p.slug}`;
    const roUrl = `${BASE_URL}/ro/${p.slug}`;
    const deUrl = `${BASE_URL}/de/${p.slug}`;

    // Update EN source page with self-referencing canonical, og:url & true /ro/ /de/ hreflang
    const enHtml = updateHeadSeo(raw, {
      lang: "en",
      selfUrl: enUrl,
      enUrl,
      roUrl,
      deUrl,
      title: dict.en.pageTitle,
      desc: dict.en.pageDesc,
      isLegal,
    });
    fs.writeFileSync(srcPath, enHtml, "utf8");

    // Generate static pre-rendered /ro/ and /de/ pages
    for (const lang of ["ro", "de"]) {
      const selfUrl = lang === "ro" ? roUrl : deUrl;
      let outHtml = updateHeadSeo(enHtml, {
        lang,
        selfUrl,
        enUrl,
        roUrl,
        deUrl,
        title: dict[lang].pageTitle,
        desc: dict[lang].pageDesc,
        isLegal,
      });
      outHtml = preRenderBodyTranslations(outHtml, dict[lang], lang);
      outHtml = adjustRelativeAssetPathsForSubdir(outHtml, p.nested);

      const destPath = path.join(ROOT, lang, p.file);
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.writeFileSync(destPath, outHtml, "utf8");
    }

    for (const [lang, loc] of [["en", enUrl], ["ro", roUrl], ["de", deUrl]]) {
      sitemapEntries.push({ loc, enUrl, roUrl, deUrl, freq: p.freq, prio: p.prio, trilingual: true });
    }
  }
}

processPageSet(MULTI_PAGES, () => siteTranslations, false);
processPageSet(LEGAL_PAGES, (raw) => extractTranslationsFromJs(raw), true);

// English-only launch pages (not part of the legacy translation generator).
sitemapEntries.push({ loc: `${BASE_URL}/`, freq: "weekly", prio: "1.0", trilingual: false });
const ENGLISH_ONLY_PAGES = [
  { file: "privacy.html", freq: "monthly", prio: "0.4" },
  { file: "terms.html", freq: "monthly", prio: "0.4" },
  { file: "spirit-without-borders.html", freq: "weekly", prio: "0.85" },
  { file: "explore.html", freq: "weekly", prio: "0.85" },
  { file: "perspectives.html", freq: "weekly", prio: "0.8" },
  { file: "about.html", freq: "monthly", prio: "0.7" },
  { file: "conversations.html", freq: "monthly", prio: "0.7" },
  { file: "faq.html", freq: "monthly", prio: "0.6" },
  { file: "christianity-bible.html", freq: "weekly", prio: "0.75" },
  { file: "world-religions.html", freq: "weekly", prio: "0.75" },
  { file: "philosophy-meaning.html", freq: "weekly", prio: "0.75" },
  { file: "spirituality-reflection.html", freq: "weekly", prio: "0.75" },
  { file: "nature-humanity.html", freq: "weekly", prio: "0.75" },
  { file: "faith-doubt-beyond-religion.html", freq: "weekly", prio: "0.75" },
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
for (const page of ENGLISH_ONLY_PAGES) {
  sitemapEntries.push({ loc: `${BASE_URL}/${page.file}`, freq: page.freq, prio: page.prio, trilingual: false });
}

// ---------- 4. Write sitemap.xml with all public trilingual URLs (investors.html and 404.html excluded) ----------
const xmlUrls = sitemapEntries.map((u) => {
  const alts = u.trilingual
    ? `\n    <xhtml:link rel="alternate" hreflang="en" href="${u.enUrl}"/>` +
      `\n    <xhtml:link rel="alternate" hreflang="ro" href="${u.roUrl}"/>` +
      `\n    <xhtml:link rel="alternate" hreflang="de" href="${u.deUrl}"/>` +
      `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${u.enUrl}"/>`
    : "";
  return `  <url>\n    <loc>${u.loc}</loc>${alts}\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.prio}</priority>\n  </url>`;
});

const sitemapXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
  `        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
  xmlUrls.join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");

console.log(`Built static /ro/ & /de/ pages and sitemap.xml (${sitemapEntries.length} URLs).`);
