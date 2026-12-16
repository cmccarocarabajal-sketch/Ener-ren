// sw.js · Service worker: guarda una copia de la app para que ande sin internet.
// IMPORTANTE: cada vez que cambies cualquier archivo, subí la VERSION (v1 → v2 → v3…).
// Si no, los celulares que ya la instalaron van a seguir viendo la copia vieja.
const VERSION = "v3";
const CACHE = "energiar-" + VERSION;

// Todos los archivos que usa la app. Si agregás uno (otro .glb, una imagen), sumalo acá.
const ARCHIVOS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./datos.js",
  "./manifest.json",
  "./icono-192.png",
  "./icono-512.png",
  "./lib/model-viewer.min.js",
  "./modelos/panel-solar.glb",
  "./modelos/aerogenerador.glb",
  "./modelos/represa.glb",
  "./modelos/biodigestor.glb",
  "./modelos/panel-solar-sin-nombres.glb",
  "./modelos/aerogenerador-sin-nombres.glb",
  "./modelos/represa-sin-nombres.glb",
  "./modelos/biodigestor-sin-nombres.glb"
];

// install: la primera vez, guardamos todo en la caché (como llenar la mochila antes de salir)
self.addEventListener("install", (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)));
  self.skipWaiting(); // la versión nueva toma el control sin esperar
});

// activate: borramos las cachés de versiones viejas (tiramos lo que ya no sirve)
self.addEventListener("activate", (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k.startsWith("energiar-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// fetch: primero la caché; si no está, internet. Sin internet y sin copia, devolvemos la página principal.
self.addEventListener("fetch", (ev) => {
  if (ev.request.method !== "GET") return;
  ev.respondWith(
    caches.match(ev.request, { ignoreSearch: true }).then((copia) => {
      if (copia) return copia;
      return fetch(ev.request).catch(() => {
        if (ev.request.mode === "navigate") return caches.match("./index.html");
        return new Response("", { status: 504, statusText: "Sin conexión" });
      });
    })
  );
});
