document.documentElement.classList.add("js");

(() => {
  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  const mobileQuery = window.matchMedia("(max-width: 960px)");
  if (menuButton && nav) {
    const setMenu = open => {
      nav.classList.toggle("open", open);
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    };
    const isOpen = () => nav.classList.contains("open");
    menuButton.addEventListener("click", () => setMenu(!isOpen()));
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && isOpen()) {
        setMenu(false);
        menuButton.focus();
      }
    });
    document.addEventListener("click", event => {
      if (isOpen() && !nav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
    });
    const resetOnDesktop = event => { if (!event.matches) setMenu(false); };
    if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", resetOnDesktop);
    else if (mobileQuery.addListener) mobileQuery.addListener(resetOnDesktop);
  }

  const progress = document.getElementById("progressBar");
  let ticking = false;
  const updateProgress = () => {
    ticking = false;
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = Math.min(100, Math.max(0, value)) + "%";
  };
  const requestProgress = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateProgress);
  };
  window.addEventListener("scroll", requestProgress, {passive:true});
  window.addEventListener("resize", requestProgress);
  updateProgress();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("conversationForm");
  const status = document.getElementById("formStatus");
  const submit = document.getElementById("sendMessage");
  if (form && status && submit) {
    const originalLabel = submit.innerHTML;
    const requiredFields = ["visitorName", "visitorMessage"]
      .map(id => document.getElementById(id))
      .filter(Boolean);
    let sending = false;

    const setStatus = (text, state) => {
      status.textContent = text;
      status.classList.remove("success", "error");
      if (state) status.classList.add(state);
    };

    const checkBlank = field => {
      field.setCustomValidity(field.value.trim() ? "" : "Please fill out this field.");
    };
    requiredFields.forEach(field => field.addEventListener("input", () => checkBlank(field)));

    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (sending) return;
      requiredFields.forEach(checkBlank);
      if (!form.reportValidity()) return;
      const trap = form.querySelector('[name="_gotcha"]');
      if (trap && trap.value) return;

      sending = true;
      submit.setAttribute("aria-disabled", "true");
      submit.setAttribute("aria-busy", "true");
      submit.textContent = "Sending…";
      setStatus("Sending your message…");

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: {Accept:"application/json"},
          signal: controller.signal
        });
        if (!response.ok) throw new Error("Form submission failed");
        form.reset();
        setStatus("Thank you. Your message has been sent. I’ll get back to you personally.", "success");
      } catch (error) {
        setStatus("Your message could not be sent right now. Please try again later or use one of the social links in the footer.", "error");
      } finally {
        window.clearTimeout(timeout);
        sending = false;
        submit.removeAttribute("aria-disabled");
        submit.removeAttribute("aria-busy");
        submit.innerHTML = originalLabel;
      }
    });
  }
})();

// Progressive Web App: make the site installable on Android and iPhone.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.warn("“What Remains Sacred” offline support could not be registered:", error);
    });
  });
}

// Motion: header state and gentle reveal on scroll. Content stays visible without JS.
(() => {
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
    window.addEventListener("scroll", onScroll, {passive:true});
    onScroll();
  }

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const items = document.querySelectorAll(
    ".notebook-intro, .notebook-notes article, .fine-list li, .dilemma-card, .values-row > div, .section-heading, .topic-card, .quote-inner, .newsletter-layout, .article-visual figure, .article-full, .related-card, .about-photo-wrap, .about-copy, .about-story-grid > div, .about-principle-grid article, .about-human-inner, .perspective-card, .perspective-editor, .conversation-copy, .conversation-form, .explore-bottom"
  );
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.style.animationDelay = Math.min(order++ * 90, 360) + "ms";
      el.classList.add("reveal-in");
      el.classList.remove("reveal");
      el.addEventListener("animationend", event => {
        if (event.target !== el) return;
        el.classList.remove("reveal-in");
        el.style.animationDelay = "";
      });
      observer.unobserve(el);
    });
  }, {rootMargin: "0px 0px -40px 0px"});
  items.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("reveal");
    observer.observe(el);
  });
})();
