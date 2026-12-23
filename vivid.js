// Pointer tilt for cards. Mouse only, and off when the reader asks for less motion.
(() => {
  if (!matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
  document.querySelectorAll(".dilemma-card,.values-row>div,.topic-card").forEach(card => {
    card.classList.add("tilt");
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 7 + "deg");
      card.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 7 + "deg");
    });
    card.addEventListener("pointerleave", () => { card.style.removeProperty("--rx"); card.style.removeProperty("--ry"); });
  });
})();
