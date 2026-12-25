// “What Remains Sacred” — Dynamic Thematic Photography & Scroll-Motion Layer
// Pure visual/UI layer: adds content-matched photography, scroll reveals, progress bar & lightbox.
// Zero editorial text added or modified.
(() => {
  const scriptBase = document.currentScript?.src || document.baseURI;
  const localPhoto = (name) => new URL(`./img/editorial/${name}.webp`, scriptBase).href;
  const PHOTOS = {
    sunrise:   localPhoto("sunrise"),
    coffee:    localPhoto("coffee"),
    bible:     localPhoto("bible"),
    library:   localPhoto("library"),
    forest:    localPhoto("forest"),
    journal:   localPhoto("journal"),
    community: localPhoto("community"),
    healing:   localPhoto("healing"),
    morning:   localPhoto("morning"),
    ocean:     localPhoto("ocean"),
    talk:      localPhoto("talk"),
    mountain:  localPhoto("mountain"),
    friends:   localPhoto("friends"),
    study:     localPhoto("study"),
    rain:      localPhoto("rain"),
    field:     localPhoto("field"),
    stars:     localPhoto("stars"),
    books:     localPhoto("books"),
  };

  const PAGE_LANG = document.documentElement.dataset.pageLang || "en";
  const tr = (en, ro, de) => ({ en, ro, de })[PAGE_LANG] || en;

  function openLightbox(src, alt) {
    let dlg = document.getElementById("nycPhotoLightbox");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "nycPhotoLightbox";
      dlg.className = "nyc-lightbox";
      const close = document.createElement("button");
      close.type = "button";
      close.className = "nyc-lb-close";
      close.textContent = "×";
      close.setAttribute("aria-label", "Close");
      close.onclick = () => dlg.close();
      const img = document.createElement("img");
      img.id = "nycPhotoLightboxImg";
      dlg.append(close, img);
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg) dlg.close();
      });
      document.body.append(dlg);
    }
    const img = document.getElementById("nycPhotoLightboxImg");
    img.src = src;
    img.alt = alt || "";
    if (!dlg.open) dlg.showModal();
  }

  function makeImg(src, alt, cls = "") {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    if (cls) img.className = cls;
    img.loading = "lazy";
    img.decoding = "async";
    img.onerror = () => {
      const wrap = img.closest("figure, .nyc-card-photo, .nyc-daily-thumb");
      if (wrap) wrap.remove();
      else img.remove();
    };
    return img;
  }

  /* 1. Top reading progress bar */
  function initScrollBar() {
    if (document.getElementById("nycScrollBar")) return;
    const bar = document.createElement("div");
    bar.id = "nycScrollBar";
    bar.className = "nyc-scroll-bar";
    bar.setAttribute("aria-hidden", "true");
    document.body.prepend(bar);
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 20 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* 2. Hero atmospheric backdrop & 3-photo strip */
  function enhanceHero() {
    const hero = document.querySelector("section.hero");
    if (hero && !hero.querySelector(".nyc-hero-bg")) {
      const bg = makeImg(PHOTOS.sunrise, "", "nyc-hero-bg");
      bg.setAttribute("aria-hidden", "true");
      hero.prepend(bg);
    }
    const trust = document.querySelector("section.hero .trust");
    if (trust && !document.getElementById("nycHeroStrip")) {
      const strip = document.createElement("div");
      strip.id = "nycHeroStrip";
      strip.className = "nyc-hero-strip";
      const items = [
        { src: PHOTOS.coffee,    alt: "Honest conversation over coffee", sel: "#how" },
        { src: PHOTOS.friends,   alt: "Small circle community",          sel: "#about" },
        { src: PHOTOS.bible,     alt: "Open Scripture and curiosity",    sel: "#pastor-daily" },
      ];
      items.forEach((it) => {
        const fig = document.createElement("figure");
        fig.className = "nyc-hero-thumb";
        fig.append(makeImg(it.src, it.alt));
        fig.addEventListener("click", () => {
          const target = document.querySelector(it.sel);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          else openLightbox(it.src, it.alt);
        });
        strip.append(fig);
      });
      trust.insertAdjacentElement("afterend", strip);
    }
  }

  /* 3. How-it-works 3 cards */
  function enhanceHowCards() {
    const cards = document.querySelectorAll("#how .grid-3 .card");
    const imgs = [
      { src: PHOTOS.coffee,  alt: tr("Start with an honest conversation", "Începe cu o conversație sinceră", "Mit einem ehrlichen Gespräch beginnen") },
      { src: PHOTOS.friends, alt: tr("A small circle meeting online", "Un cerc restrâns care se întâlnește online", "Ein kleiner Kreis trifft sich online") },
      { src: PHOTOS.healing, alt: tr("A quiet place for private questions", "Un loc liniștit pentru întrebările private", "Ein ruhiger Ort für persönliche Fragen") },
    ];
    cards.forEach((card, i) => {
      if (card.querySelector(".nyc-card-photo")) return;
      const it = imgs[i % imgs.length];
      const box = document.createElement("div");
      box.className = "nyc-card-photo";
      box.append(makeImg(it.src, it.alt));
      box.addEventListener("click", () => openLightbox(it.src, it.alt));
      card.prepend(box);
    });
  }

  /* 5. About 3-photo strip */
  function enhanceAbout() {
    const bq = document.querySelector("#about blockquote");
    if (!bq || document.getElementById("nycAboutStrip")) return;
    const strip = document.createElement("div");
    strip.id = "nycAboutStrip";
    strip.className = "nyc-about-strip";
    const items = [
      { src: PHOTOS.library, alt: "Theology and study library" },
      { src: PHOTOS.bible,   alt: "Honest Scripture reading" },
      { src: PHOTOS.sunrise, alt: "Warm calm morning light" },
    ];
    items.forEach((it) => {
      const fig = document.createElement("figure");
      fig.className = "nyc-about-thumb";
      fig.append(makeImg(it.src, it.alt));
      fig.addEventListener("click", () => openLightbox(it.src, it.alt));
      strip.append(fig);
    });
    bq.insertAdjacentElement("afterend", strip);
  }

  /* 6. Daily reflections banner & dynamic card thumbnails */
  function enhanceDaily() {
    const headRow = document.querySelector("#pastor-daily .daily-head-row");
    if (headRow && !document.getElementById("nycDailyBanner")) {
      const fig = document.createElement("figure");
      fig.id = "nycDailyBanner";
      fig.className = "nyc-wide-banner";
      fig.append(makeImg(PHOTOS.journal, "Daily reflections notebook"));
      fig.addEventListener("click", () => openLightbox(PHOTOS.journal, "Daily reflections notebook"));
      headRow.insertAdjacentElement("afterend", fig);
    }

    const postCards = document.querySelectorAll("#pastor-daily .post-card, #dailyFeed > article, #pastorFeed > article");
    const postImgs = [PHOTOS.sunrise, PHOTOS.coffee, PHOTOS.ocean, PHOTOS.forest, PHOTOS.field, PHOTOS.mountain];
    postCards.forEach((card, i) => {
      if (card.querySelector(".nyc-daily-thumb") || card.querySelector("img")) return;
      const src = postImgs[i % postImgs.length];
      const box = document.createElement("div");
      box.className = "nyc-daily-thumb";
      box.append(makeImg(src, card.querySelector("h3")?.textContent || "Reflection"));
      box.addEventListener("click", () => openLightbox(src, card.querySelector("h3")?.textContent || ""));
      card.prepend(box);
    });
  }

  /* 7. Beliefs section atmospheric stars + subtle row thumbnails */
  function enhanceBeliefs() {
    const sec = document.querySelector("section.beliefs");
    if (!sec) return;
    if (!sec.querySelector(".nyc-beliefs-bg")) {
      const bg = makeImg(PHOTOS.stars, "", "nyc-beliefs-bg");
      bg.setAttribute("aria-hidden", "true");
      sec.prepend(bg);
    }
    const rows = sec.querySelectorAll(".belief-list > div");
    const thumbs = [PHOTOS.sunrise, PHOTOS.healing, PHOTOS.bible, PHOTOS.mountain, PHOTOS.community];
    rows.forEach((row, i) => {
      if (row.querySelector(".nyc-belief-thumb")) return;
      const img = makeImg(thumbs[i % thumbs.length], "", "nyc-belief-thumb");
      img.setAttribute("aria-hidden", "true");
      row.prepend(img);
    });
  }

  /* 8. FAQ editorial banner */
  function enhanceFaq() {
    const head = document.querySelector("#faq .section-head");
    if (head && !document.getElementById("nycFaqBanner")) {
      const fig = document.createElement("figure");
      fig.id = "nycFaqBanner";
      fig.className = "nyc-wide-banner";
      fig.append(makeImg(PHOTOS.books, "Books and thoughtful questions"));
      fig.addEventListener("click", () => openLightbox(PHOTOS.books, "Books and thoughtful questions"));
      head.insertAdjacentElement("afterend", fig);
    }
  }

  /* 9. Contact inviting photo card */
  function enhanceContact() {
    const lead = document.querySelector("#contact .lead");
    if (lead && !document.getElementById("nycContactPhoto")) {
      const fig = document.createElement("figure");
      fig.id = "nycContactPhoto";
      fig.className = "nyc-contact-photo";
      const cAlt = tr("An open conversation over coffee", "O conversație deschisă la o cafea", "Ein offenes Gespräch bei einer Tasse Kaffee");
      fig.append(makeImg(PHOTOS.coffee, cAlt));
      fig.addEventListener("click", () => openLightbox(PHOTOS.coffee, cAlt));
      lead.insertAdjacentElement("afterend", fig);
    }
  }

  /* 10. Content-matched editorial photo gallery (visual-only; no copy is changed) */
  function enhanceEditorialGallery() {
    const main = document.querySelector("main#top");
    if (!main || document.getElementById("nycEditorialGallery")) return;

    const page = main.querySelector("section.hero") ? "home"
      : main.querySelector("#how") ? "how"
      : main.querySelector("#about") ? "about"
      : main.querySelector("#pastor-daily") ? "daily"
      : main.querySelector("#faq") ? "faq"
      : main.querySelector("#contact") ? "contact"
      : null;
    if (!page) return;

    const lang = document.documentElement.dataset.pageLang || "en";
    const alt = (en, ro, de) => ({ en, ro, de })[lang] || en;
    const galleries = {
      home: [
        { src: PHOTOS.ocean, alt: alt("A calm horizon and space to reflect", "Un orizont liniștit și spațiu pentru reflecție", "Ein ruhiger Horizont und Raum zum Nachdenken") },
        { src: PHOTOS.field, alt: alt("An open path through a quiet landscape", "O potecă printr-un peisaj liniștit", "Ein offener Weg durch eine ruhige Landschaft") },
        { src: PHOTOS.mountain, alt: alt("A mountain path, one step at a time", "Un drum de munte, pas cu pas", "Ein Bergpfad, Schritt für Schritt") },
        { src: PHOTOS.stars, alt: alt("A wide night sky for big questions", "Un cer larg pentru întrebări mari", "Ein weiter Nachthimmel für große Fragen") },
        { src: PHOTOS.healing, alt: alt("A quiet moment of rest and renewal", "Un moment de liniște și înnoire", "Ein stiller Moment der Ruhe und Erneuerung") },
      ],
      how: [
        { src: PHOTOS.journal, alt: alt("Writing down the questions that matter", "Așternerea pe hârtie a întrebărilor importante", "Die wichtigen Fragen aufschreiben") },
        { src: PHOTOS.morning, alt: alt("A quiet moment before a conversation", "Un moment de liniște înaintea unei conversații", "Ein ruhiger Moment vor einem Gespräch") },
        { src: PHOTOS.healing, alt: alt("Space to process difficult experiences", "Spațiu pentru a procesa experiențe dificile", "Raum, um schwierige Erfahrungen zu verarbeiten") },
      ],
      about: [
        { src: PHOTOS.books, alt: alt("Books and the ongoing search for meaning", "Cărți și căutarea continuă a sensului", "Bücher und die fortwährende Suche nach Sinn") },
        { src: PHOTOS.mountain, alt: alt("A journey shaped by questions", "Un drum modelat de întrebări", "Ein Weg, der von Fragen geprägt ist") },
        { src: PHOTOS.ocean, alt: alt("Perspective, openness and room to breathe", "Perspectivă, deschidere și spațiu pentru a respira", "Perspektive, Offenheit und Raum zum Atmen") },
      ],
      daily: [
        { src: PHOTOS.morning, alt: alt("A small pause in a busy day", "O mică pauză într-o zi aglomerată", "Eine kleine Pause an einem vollen Tag") },
        { src: PHOTOS.books, alt: alt("A thought to carry into the day", "Un gând de purtat cu tine peste zi", "Ein Gedanke für den Tag") },
        { src: PHOTOS.stars, alt: alt("A moment to look beyond the everyday", "Un moment pentru a privi dincolo de cotidian", "Ein Moment, um über den Alltag hinauszublicken") },
      ],
      faq: [
        { src: PHOTOS.library, alt: alt("Learning, reading and asking better questions", "Învățare, lectură și întrebări mai bune", "Lernen, Lesen und bessere Fragen stellen") },
        { src: PHOTOS.bible, alt: alt("Reading Scripture with curiosity", "Citirea Scripturii cu curiozitate", "Die Bibel mit Neugier lesen") },
        { src: PHOTOS.field, alt: alt("Finding your own way forward", "Găsirea propriului drum înainte", "Den eigenen Weg nach vorn finden") },
      ],
      contact: [
        { src: PHOTOS.coffee, alt: alt("A thoughtful one-to-one conversation over coffee", "O conversație individuală, cu atenție, la o cafea", "Ein aufmerksames Gespräch zu zweit bei einem Kaffee") },
        { src: PHOTOS.friends, alt: alt("A welcoming small-group setting", "Un cadru primitor pentru un grup restrâns", "Eine einladende Atmosphäre für eine kleine Gruppe") },
        { src: PHOTOS.talk, alt: alt("People who belong together", "Oameni care aparțin unii altora", "Menschen, die zusammengehören") },
      ],
    };

    const items = galleries[page];
    if (!items?.length) return;
    const gallery = document.createElement("div");
    gallery.id = "nycEditorialGallery";
    gallery.className = `nyc-editorial-gallery${items.length === 3 ? " nyc-gallery-three" : ""}`;
    gallery.setAttribute("role", "group");
    gallery.setAttribute("aria-label", alt("Editorial photo gallery", "Galerie foto", "Redaktionelle Fotogalerie"));

    items.forEach((item, index) => {
      const figure = document.createElement("figure");
      figure.className = "nyc-gallery-item";
      figure.tabIndex = 0;
      figure.setAttribute("role", "button");
      figure.setAttribute("aria-label", item.alt);
      const img = makeImg(item.src, item.alt);
      img.loading = index === 0 ? "eager" : "lazy";
      figure.append(img);
      const open = () => openLightbox(item.src, item.alt);
      figure.addEventListener("click", open);
      figure.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
      gallery.append(figure);
    });

    main.append(gallery);
  }

  /* 11. Staggered Scroll-Reveal Observer */
  let revObs = null;
  function wireReveals() {
    const nodes = document.querySelectorAll(
      "#how .card, #about .about-grid, .nyc-wide-banner, .nyc-contact-photo, .belief-list > div, #faq details, #pastor-daily article, .nyc-gallery-item"
    );
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("nyc-in"));
      return;
    }
    if (!revObs) {
      revObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("nyc-in");
              revObs.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
      );
    }
    nodes.forEach((n) => {
      if (n.dataset.nycRev) return;
      n.dataset.nycRev = "1";
      n.classList.add("nyc-reveal");
      revObs.observe(n);
    });
  }


  /* 12. Photo interludes between sections (home only, decorative — carries no text) */
  function injectPhotoBands() {
    if (!document.querySelector("section.hero")) return;
    const bands = [
      { after: "#how",   photo: PHOTOS.morning },
      { after: "#faq",   photo: PHOTOS.forest },
    ];
    bands.forEach((b, i) => {
      const sec = document.querySelector(b.after);
      const id = `nycBand${i + 1}`;
      if (!sec || document.getElementById(id)) return;
      const band = document.createElement("div");
      band.id = id;
      band.className = "nyc-band";
      band.setAttribute("aria-hidden", "true");
      band.append(makeImg(b.photo, ""));
      sec.insertAdjacentElement("afterend", band);
    });
  }

  /* 13. Gentle scroll parallax: shifts the visible window of cover-images (no layout shift, no transforms) */
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let parScan = null;
  function initParallax() {
    if (REDUCED || !("IntersectionObserver" in window)) return null;
    const sel = ".nyc-hero-bg, .nyc-beliefs-bg, .nyc-wide-banner img, .nyc-band img";
    const live = new Set();
    let ticking = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? live.add(e.target) : live.delete(e.target)));
      update();
    }, { rootMargin: "15% 0px" });
    const seen = new WeakSet();
    function update() {
      ticking = false;
      const vh = window.innerHeight;
      live.forEach((el) => {
        const box = (el.parentElement || el).getBoundingClientRect();
        const p = Math.max(-1, Math.min(1, (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2)));
        el.style.setProperty("--nyc-par", `${(50 + p * 30).toFixed(1)}%`);
      });
    }
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    return function scan() {
      document.querySelectorAll(sel).forEach((el) => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
    };
  }

  /* 14. Soft 3D tilt on the founder portrait (mouse only) + header shadow once the page scrolls */
  function initTiltAndHeader() {
    const hp = document.querySelector(".hero-photo");
    if (hp && !hp.dataset.nycTilt && !REDUCED && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      hp.dataset.nycTilt = "1";
      hp.addEventListener("pointermove", (e) => {
        const r = hp.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        hp.style.setProperty("--nyc-tx", `${(x * 8).toFixed(2)}deg`);
        hp.style.setProperty("--nyc-ty", `${(-y * 8).toFixed(2)}deg`);
      });
      hp.addEventListener("pointerleave", () => {
        hp.style.setProperty("--nyc-tx", "0deg");
        hp.style.setProperty("--nyc-ty", "0deg");
      });
    }
    const header = document.querySelector("body > header");
    if (header && !header.dataset.nycScroll) {
      header.dataset.nycScroll = "1";
      const upd = () => header.classList.toggle("nyc-scrolled", window.scrollY > 8);
      window.addEventListener("scroll", upd, { passive: true });
      upd();
    }
  }

  function run() {
    initScrollBar();
    enhanceHero();
    enhanceHowCards();
    enhanceAbout();
    enhanceDaily();
    enhanceBeliefs();
    enhanceFaq();
    enhanceContact();
    enhanceEditorialGallery();
    injectPhotoBands();
    wireReveals();
    initTiltAndHeader();
    if (!parScan) parScan = initParallax();
    if (parScan) parScan();
  }

  let raf = false;
  function scheduleRun() {
    if (raf) return;
    raf = true;
    requestAnimationFrame(() => {
      raf = false;
      run();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      run();
      new MutationObserver(scheduleRun).observe(document.body, { childList: true, subtree: true });
    });
  } else {
    run();
    new MutationObserver(scheduleRun).observe(document.body, { childList: true, subtree: true });
  }
})();
