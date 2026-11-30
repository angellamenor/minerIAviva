/* MinerIA viva: guarda la app para que abra rápido y funcione sin conexión.
   Si cambias la app, sube el número de CACHE para que los dispositivos reciban la actualización. */
const CACHE = "mineriaviva-v2";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png", "./icons/favicon-32.png",
  "./icons/logo-blanco.svg", "./icons/logo-sin-lema-blanco.svg"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // Red primero (para recibir actualizaciones); caché si no hay conexión.
  e.respondWith(
    fetch(e.request).then((r) => {
      if (r && r.ok && (r.type === "basic" || r.type === "cors")) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then((m) => m || (e.request.mode === "navigate" ? caches.match("./index.html") : undefined)))
  );
});
