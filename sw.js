// Généré par tools/build_web.py — ne pas modifier à la main.
const CACHE = "esprit-2d4b693697";
const FILES = [
"./app.js?v=2d4b693697",
"./chess-lite.js?v=2d4b693697",
"./config.js?v=2d4b693697",
"./data/bank.json",
"./data/dico.json",
"./fonts/inter-latin-400-normal.woff2",
"./fonts/inter-latin-600-normal.woff2",
"./fonts/noto-sans-symbols-2-symbols-400-normal.woff2",
"./fonts/space-grotesk-latin-500-normal.woff2",
"./fonts/space-grotesk-latin-700-normal.woff2",
"./icons/apple-touch-icon.png",
"./icons/icon-192.png",
"./icons/icon-512.png",
"./icons/icon-maskable-512.png",
"./index.html",
"./manifest.webmanifest",
"./styles.css?v=2d4b693697"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./"].concat(FILES))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  // Page principale : le réseau d'abord (pour recevoir les nouveautés), sinon la copie hors ligne
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(req, c)); return r; })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(req, c)); return r; })));
});
