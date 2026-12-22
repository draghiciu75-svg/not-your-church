// Thought of the day. Content lives in content/thoughts.json (edited in Pages CMS).
(() => {
  const today = document.getElementById("thoughtToday");
  const list = document.getElementById("thoughtList");
  if (!today && !list) return;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const render = (thought, heading) => {
    const article = el("article", "thought");
    const date = new Date(thought.date.slice(0, 10) + "T12:00:00");
    const time = el("time", "thought-date", date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
    time.dateTime = thought.date.slice(0, 10);
    article.append(time, el(heading, "", thought.title));
    String(thought.text).split(/\n\s*\n/).forEach(p => article.append(el("p", "", p.trim())));
    return article;
  };
  fetch("./content/thoughts.json", { cache: "no-cache" })
    .then(response => response.ok ? response.json() : Promise.reject(response.status))
    .then(all => {
      const now = new Date();
      const iso = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, "0")).join("-");
      // Future dates stay hidden until their day arrives; newest first.
      const shown = all.filter(t => t.date && t.title && t.text && t.date.slice(0, 10) <= iso).reverse()
        .sort((a, b) => b.date.localeCompare(a.date));
      if (!shown.length) return;
      if (today) today.replaceChildren(render(shown[0], "h3"));
      if (list) list.replaceChildren(...shown.map(t => render(t, "h2")));
    })
    .catch(() => {}); // the text already in the page stays
})();
