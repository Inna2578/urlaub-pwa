const CACHE_NAME = "urlaub-cache-v2"; // новое имя при каждом обновлении;
const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/manifest.json",
  "/icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE)));
});

self.addEventListener("fetch", (event) => {
  event.respondWith(caches.match(event.request).then(r => r || fetch(event.request)));
});
