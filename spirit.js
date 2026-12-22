(() => {
  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }));
  }

  const progress = document.getElementById("progressBar");
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = Math.min(100, Math.max(0, value)) + "%";
  };
  window.addEventListener("scroll", updateProgress, {passive:true});
  updateProgress();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("conversationForm");
  const status = document.getElementById("formStatus");
  const submit = document.getElementById("sendMessage");
  if (form && status && submit) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (form.querySelector('[name="_gotcha"]').value) return;
      submit.disabled = true;
      submit.textContent = "Sending…";
      status.textContent = "Sending your message…";
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: {Accept:"application/json"}
        });
        if (!response.ok) throw new Error("Form submission failed");
        form.reset();
        status.textContent = "Thank you. Your message has been sent. I’ll get back to you personally.";
      } catch (error) {
        status.textContent = "Your message could not be sent right now. Please try again later or use one of the social links in the footer.";
      } finally {
        submit.disabled = false;
        submit.innerHTML = 'Send your message <span>→</span>';
      }
    });
  }
})();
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
