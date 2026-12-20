// Not Your Church — Dynamic Thematic Photography & Scroll-Motion Layer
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
    candle:    localPhoto("candle"),
    friends:   localPhoto("friends"),
    field:     localPhoto("field"),
    stars:     localPhoto("stars"),
    books:     localPhoto("books"),
  };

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
        { src: PHOTOS.friends,   alt: "Small circle community",          sel: "#offerings" },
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
      { src: PHOTOS.coffee,  alt: "Start with an honest conversation" },
      { src: PHOTOS.friends, alt: "Small circle gathering" },
      { src: PHOTOS.talk,    alt: "Personal one-on-one conversation" },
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

  /* 4. Offerings 3 cards */
  function enhanceOfferCards() {
    const offers = document.querySelectorAll("#offerings .grid-3 .offer");
    const imgs = [
      { src: PHOTOS.community, alt: "Open community" },
      { src: PHOTOS.forest,    alt: "Walking together in a small circle" },
      { src: PHOTOS.morning,   alt: "Quiet one-on-one clarity" },
    ];
    offers.forEach((card, i) => {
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
      fig.append(makeImg(PHOTOS.candle, "Warm quiet conversation space"));
      fig.addEventListener("click", () => openLightbox(PHOTOS.candle, "Warm quiet conversation space"));
      lead.insertAdjacentElement("afterend", fig);
    }
  }

  /* 10. Staggered Scroll-Reveal Observer */
  let revObs = null;
  function wireReveals() {
    const nodes = document.querySelectorAll(
      "#how .card, #offerings .offer, #about .about-grid, .nyc-wide-banner, .nyc-contact-photo, .belief-list > div, #faq details, #pastor-daily article"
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

  function run() {
    initScrollBar();
    enhanceHero();
    enhanceHowCards();
    enhanceOfferCards();
    enhanceAbout();
    enhanceDaily();
    enhanceBeliefs();
    enhanceFaq();
    enhanceContact();
    wireReveals();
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
