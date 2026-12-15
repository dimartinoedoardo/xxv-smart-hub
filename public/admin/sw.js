// Service worker del pannello admin di XXV Hub: riceve le notifiche push dal server
// (nuovi ticket, crediti AI, problemi, nuovi account) e, toccandole, apre la scheda giusta.
// Non mette in cache niente: il pannello resta sempre aggiornato.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: "XXV Hub", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "XXV Hub", {
    body: d.body || "", tag: d.tag || undefined, renotify: !!d.tag, icon: "/admin/icon-192.png", badge: "/admin/icon-192.png",
    data: { url: d.url || "/admin/" },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/admin/", self.location.origin).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) if (c.url.includes("/admin")) { await c.focus(); try { c.postMessage({ open: url }); } catch (x) {} return; }
    await self.clients.openWindow(url);
  })());
});
