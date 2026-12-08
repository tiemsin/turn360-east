/* Brinkley-EAST service worker. Network-first strategy keeps site files current online. */
const CACHE = "brinkley-east-v1";
const CORE = ["./", "index.html", "about.html", "manifest.webmanifest", "favicon.png", "icon-192.png"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.endsWith("/sw.js")) return;
  event.respondWith(fetch(request).then(response => {
    if (response && response.ok && response.type === "basic") caches.open(CACHE).then(cache => cache.put(request, response.clone())).catch(() => {});
    return response;
  }).catch(() => caches.match(request, {ignoreSearch:true}).then(hit => hit || (request.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
