(() => {
  const root = document.getElementById("managedArticles");
  if (!root) return;
  const source = "./content/articles.json";
  const safe = value => String(value ?? "");
  fetch(source, { cache: "no-store" })
    .then(response => { if (!response.ok) throw new Error("Article library unavailable"); return response.json(); })
    .then(items => {
      const articles = Array.isArray(items) ? items.filter(item => item && item.title && item.slug) : [];
      if (!articles.length) {
        root.innerHTML = '<p class="article-library-empty">The next article is taking shape. Check back soon.</p>';
        return;
      }
      root.replaceChildren();
      articles.sort((a,b) => String(b.date || "").localeCompare(String(a.date || "")));
      articles.forEach(item => {
        const card = document.createElement("a");
        card.className = "related-card";
        card.href = "./article.html?slug=" + encodeURIComponent(item.slug);
        const title = document.createElement("span");
        title.textContent = safe(item.title);
        const meta = document.createElement("small");
        meta.textContent = [item.category, item.date].filter(Boolean).join(" · ") || "From the notebook";
        const excerpt = document.createElement("p");
        excerpt.textContent = safe(item.excerpt);
        card.append(title, meta, excerpt);
        root.append(card);
      });
    })
    .catch(() => { root.textContent = "The article library is temporarily unavailable. Please try again later."; });
})();
