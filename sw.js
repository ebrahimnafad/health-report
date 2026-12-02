/* Service worker — متابعة الوحدة الصحية */
var VER = 'health-report-v10';

var ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(VER)
      .then(function (c) { return c.addAll(ASSETS) })
      .then(function () { return self.skipWaiting() })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (ks) {
        return Promise.all(ks.filter(function (k) { return k !== VER })
          .map(function (k) { return caches.delete(k) }));
      })
      .then(function () { return self.clients.claim() })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);

  /* Navigations: network-first so updates arrive, cache fallback when offline */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        var cp = res.clone();
        caches.open(VER).then(function (c) { c.put('./index.html', cp) });
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (hit) {
          return hit || Response.error();
        });
      })
    );
    return;
  }

  /* Same-origin assets: stale-while-revalidate */
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        var fresh = fetch(req).then(function (res) {
          if (res && res.ok) {
            var cp = res.clone();
            caches.open(VER).then(function (c) { c.put(req, cp) });
          }
          return res;
        }).catch(function () { return hit });
        return hit || fresh;
      })
    );
    return;
  }

  /* Google Fonts: cache-first (opaque responses are cacheable too) */
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          try {
            var cp = res.clone();
            caches.open(VER).then(function (c) { c.put(req, cp) });
          } catch (err) { /* opaque clone can fail; ignore */ }
          return res;
        }).catch(function () { return Response.error(); });
      })
    );
  }
});
