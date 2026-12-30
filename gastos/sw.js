const CACHE = "gastos-v1";
const SHELL = ["./", "index.html", "estilo.css", "datos.js", "app.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("gastos-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { // primero la red, para recibir la última versión; sin conexión, la copia guardada
  if(e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if(r.ok){ const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; })
    .catch(() => caches.open(CACHE).then(k => k.match(e.request, { ignoreSearch:true }).then(r => r || (e.request.mode === "navigate" ? k.match("index.html") : Response.error())))));
});
