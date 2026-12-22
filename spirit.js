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
