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
      status.textContent = "Sending your message securely…";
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
        status.textContent = "Your message could not be sent right now. Please try again or contact me through the linked newsletter page.";
      } finally {
        submit.disabled = false;
        submit.innerHTML = 'Send your message <span>→</span>';
      }
    });
  }
})();