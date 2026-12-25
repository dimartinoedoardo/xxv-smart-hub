// Service worker di XXV Hub: tiene una copia dei file dell'app (pagina, script, font, icone, orari)
// così si apre anche senza rete. Prima si prova sempre la rete: la copia serve solo se manca o è lentissima,
// quindi gli aggiornamenti arrivano subito. Non salva MAI dati personali: solo file pubblici di questo sito.
// Riceve anche le notifiche push (voti, circolari, promemoria): arrivano pure con l'app chiusa.
// Il pannello /admin e le richieste al server (altro indirizzo) non passano di qui.
const CACHE = "xxvhub-app-5";
const CORE = ["/", "/js/boot.js", "/js/ask.js", "/js/gru.js", "/js/app.js", "/js/discover.js", "/js/native.js", "/js/feste.js", "/native.css", "/fonts/archivo.css", "/fonts/archivo-latin.woff2", "/orari.json", "/changelog.json", "/privacy.html", "/lib/liquid-glass.js", "/icon-192.png", "/favicon-64.png", "/img/lem.webp", "/img/lem-s.webp"];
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
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil((async () => {
    await self.registration.showNotification(d.title || "XXV Hub", { body: d.body || "", tag: d.tag || undefined, renotify: !!d.tag, icon: "/icon-192.png", badge: "/img/badge-96.png", lang: "it", data: { url: d.url || "/" } });
    const all = await self.clients.matchAll({ type: "window" });
    for (const c of all) c.postMessage({ push: d.tag || "" }); // app aperta: aggiorna subito i dati
    if (!all.some((c) => c.visibilityState === "visible") && self.navigator.setAppBadge) await self.navigator.setAppBadge().catch(() => {});
  })());
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const u = new URL((e.notification.data && e.notification.data.url) || "/", self.location.origin);
  if (u.origin !== self.location.origin) return;
  e.waitUntil((async () => {
    for (const c of await self.clients.matchAll({ type: "window" })) if (!new URL(c.url).pathname.startsWith("/admin")) { await c.focus().catch(() => {}); c.postMessage({ go: u.hash.slice(1) }); return; }
    await self.clients.openWindow(u.href);
  })());
});
