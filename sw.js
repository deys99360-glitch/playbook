self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open("playbook-v2017").then(c => c.addAll(["./", "./index.html"]))
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== "playbook-v201").map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
