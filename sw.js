/* Pekerja latar FlowPilot AI. Hanya menyimpan berkas tampilan; data dan API selalu diambil langsung dari server. */
const NAMA = "flowpilot-3dc3e9f985", BERKAS = ["./","assets/Editor-Ch7WYUQR.js","assets/Mesin-jDGNVUug.js","assets/index-Cm7lN4IX.css","assets/index-DpOJdc17.js","assets/inti-wviRY7jN.js","assets/roboto-latin-wght-normal-ccAYIvAh.woff2","assets/roboto-mono-latin-wght-normal-CZtBPCCa.woff2","assets/rolldown-runtime-Dl_DZoUm.js","ikon-192.png","ikon-512.png","ikon-maskable-512.png","ikon.svg","manifest.webmanifest"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(NAMA).then((c) => c.addAll(BERKAS.map((b) => new Request(b, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("flowpilot-") && n !== NAMA).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === "navigate") { e.respondWith(caches.match("./", { cacheName: NAMA }).then((r) => r || fetch(e.request))); return; }
  e.respondWith(caches.match(e.request, { cacheName: NAMA, ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
