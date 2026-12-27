const CACHE_NAME = "not-your-church-pwa-v53";
const APP_SHELL = [
  "./",
  "./index.html",
  "./app.html",
  "./site.css",
  "./spirit.css",
  "./editorial-gallery.css",
  "./vivid.css",
  "./spirit.js",
  "./analytics.js",
  "./tiktok-bar.js",
  "./thoughts.js",
  "./vivid.js",
  "./favicon.svg",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  const isLiveContent = url.pathname.endsWith("/content/articles.json") ||
                        url.pathname.endsWith("/article-library.js") ||
                        url.pathname.endsWith("/content/thoughts.json") ||
                        url.pathname.endsWith("/thoughts.js");

  // Always check the network first for CMS content, so newly published articles appear.
  if (isLiveContent) {
    event.respondWith(
      fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match(request))
    );
    return;
  }

  // Network-first for HTML navigations; only cache successful responses (avoid caching 404s).
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match(request).then(cached => cached || caches.match("./index.html")))
    );
    return;
  }

  // Stale-while-revalidate for CSS/JS so updates propagate without forcing manual ?v= bumps.
  const isCodeAsset = url.pathname.endsWith(".css") || url.pathname.endsWith(".js");
  if (isCodeAsset) {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then(cached => {
        const networkFetch = fetch(request).then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        }).catch(() => cached);
        if (cached) {
          event.waitUntil(networkFetch);
          return cached;
        }
        return networkFetch;
      })
    );
    return;
  }

  // Cache-first for static media/icons/manifests.
  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});
