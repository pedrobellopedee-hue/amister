"use strict";
// Chaves do site sem parâmetros de campanhas. Nunca guardar vídeo, checkout ou scripts externos.
const VERSION = "drama-flix-v4-20261218";
const CORE = [
  "index.html",
  "manifest.webmanifest",
  "data/catalog.json",
  "assets/css/app.css",
  "assets/js/app.js",
  "assets/js/catalog.js",
  "assets/img/logo.svg",
  "assets/img/icon-192.png",
  "assets/img/icon-512.png",
  "assets/img/banners/198004.webp",
  "assets/fonts/DMSans_400Regular.woff2",
  "assets/fonts/DMSans_700Bold.woff2",
  "assets/fonts/PlayfairDisplay_700Bold.woff2",
  "assets/fonts/PlayfairDisplay_700Bold_Italic.woff2",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith("drama-flix-") && k !== VERSION).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request,
    url = new URL(req.url),
    scope = new URL(self.registration.scope);
  if (req.method !== "GET" || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const file = url.pathname.slice(scope.pathname.length) || "index.html";
  if (!CORE.includes(file) && !/^assets\/img\/[a-zA-Z0-9_/-]+\.webp$/.test(file)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(VERSION);
      const saved = await cache.match(file);
      if (saved && file.startsWith("assets/") && !/\.(css|js)$/.test(file)) return saved;
      try {
        const response = await fetch(req);
        if (response.ok) await cache.put(file, response.clone()).catch(() => {});
        return response.ok ? response : saved || response;
      } catch {
        return saved || Response.error();
      }
    })(),
  );
});
