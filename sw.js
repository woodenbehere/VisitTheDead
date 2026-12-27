// Visit the Dead service worker: works offline after the first visit.
// VERSION is bumped whenever index.html changes so phones pick up the update.
const VERSION = "visitdead-v21";
/* All the Parden Web Apps share one address (woodenbehere.github.io), so they share one set of caches:
   clear only this app's own old caches, never another app's (or a compendium's). */
const OWN_CACHE = k => k.startsWith('visitdead-');
const MAPS = "visitdead-tiles";   // map and satellite pieces you've looked at, kept for poor signal in the cemetery
const CORE = ["./", "index.html", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];
const LEAFLET = ["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css", "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE).then(() => c.addAll(LEAFLET).catch(() => {}))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => OWN_CACHE(k) && k !== VERSION && k !== MAPS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
let tileCount = 0;
async function trimTiles() {
  const c = await caches.open(MAPS), keys = await c.keys();
  if (keys.length > 1500) await Promise.all(keys.slice(0, keys.length - 1200).map(k => c.delete(k)));
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // The Code Compendium next door (compendium/) has its own service worker: leave its requests alone.
  if (url.href.startsWith(new URL("compendium/", self.registration.scope).href)) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put("index.html", copy)); return r; })
      .catch(() => caches.match("index.html")));
    return;
  }
  // map tiles: the saved piece first, otherwise fetch it and keep it
  if (url.hostname === "tile.openstreetmap.org" || url.hostname === "server.arcgisonline.com") {
    e.respondWith(caches.open(MAPS).then(c => c.match(req).then(hit => hit || fetch(req).then(r => {
      if (r && (r.ok || r.type === "opaque")) { c.put(req, r.clone()); if (++tileCount % 50 === 0) trimTiles(); }
      return r;
    }))));
    return;
  }
  if (url.origin === location.origin || url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com") || url.hostname === "cdnjs.cloudflare.com") {
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r && (r.ok || r.type === "opaque")) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
