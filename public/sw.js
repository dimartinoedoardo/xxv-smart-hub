// Service worker di XXV Hub: tiene una copia dei file dell'app (pagina, script, font, icone, orari)
// così si apre anche senza rete. Prima si prova sempre la rete: la copia serve solo se manca o è lentissima,
// quindi gli aggiornamenti arrivano subito. Non salva MAI dati personali: solo file pubblici di questo sito.
// Il pannello /admin e le richieste al server (altro indirizzo) non passano di qui.
const CACHE = "xxvhub-app-3";
const CORE = ["/", "/js/boot.js", "/js/ask.js", "/js/app.js", "/js/discover.js", "/js/native.js", "/js/feste.js", "/native.css", "/fonts/archivo.css", "/fonts/archivo-latin.woff2", "/orari.json", "/changelog.json", "/privacy.html", "/lib/liquid-glass.js", "/icon-192.png", "/favicon-64.png"];
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(CORE.map((u) => c.add(new Request(u, { cache: "no-cache" })).catch(() => {})))));
});
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET" || u.origin !== self.location.origin || u.pathname.startsWith("/admin")) return;
  const key = q.mode === "navigate" && (u.pathname === "/" || u.pathname === "/index.html") ? "/" : u.pathname;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), old = await c.match(key);
    const net = fetch(q).then((r) => { if (r.ok && r.type === "basic" && !r.redirected) c.put(key, r.clone()).catch(() => {}); return r; });
    if (!old) return net;
    net.catch(() => {});
    // rete lenta: dopo 4 secondi si usa la copia (la rete intanto aggiorna la copia per la prossima volta)
    return Promise.race([net.catch(() => old), new Promise((ok) => setTimeout(() => ok(old), 4000))]).then((r) => (r === old ? old.clone() : r));
  })());
});
