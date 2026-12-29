// Busca sempre a versão mais nova; sem internet, usa a última guardada.
const CACHE = "agenda-v1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "config.js", "manifest.webmanifest", "icone-192.png"]))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  const lib = u.origin === "https://www.gstatic.com" && u.pathname.startsWith("/firebasejs/");
  if (e.request.method !== "GET" || (u.origin !== location.origin && !lib)) return;
  const guardar = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(e.request, c))); } return r; };
  if (lib) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(guardar)));
  else e.respondWith(fetch(e.request, { cache: "no-cache" }).then(guardar).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
