// Service worker: saves the app's files on the phone so it works with no internet.
// Bump VERSION when files change so phones pick up the new copy.
// Security: only same-origin GET requests are handled or cached; nothing from other sites.
const PHOTOS = "norsk-img";   // photos (img/) are kept across updates
const VERSION = "norsk-v134";
const FILES = ["./", "index.html", "words.js", "photos.js", "pics_fix.js", "say.js", "toons.js", "lang.js", "lang/fr.js", "lang/es.js", "lang/de.js", "lang/it.js", "lang/ja.js", "lang/pt.js", "lang/ro.js", "lang/ru.js", "lang/sv.js", "lang/ko.js", "lang/nl.js", "alphabet.js", "grammar.js", "mascot.js", "brand.js", "practice.js", "game.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-512-maskable.png", "icons/share.png", "fonts/fraunces.woff2", "fonts/figtree.woff2", "icons/logo/winter-night.png", "icons/logo/winter-dusk.png", "icons/logo/jul.png", "icons/logo/spring-day.png", "icons/logo/spring-dusk.png", "icons/logo/summer-midnight-sun.png", "icons/logo/summer-day.png", "icons/logo/autumn-dusk.png", "icons/logo/autumn-night.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== PHOTOS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.includes("/img/")) { // photos: saved copy first (fast + offline); photo files never change name
    e.respondWith(caches.open(PHOTOS).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  // App files: network first (so updates show up), saved copy when offline.
  e.respondWith(
    fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
