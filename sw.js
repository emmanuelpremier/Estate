/* IMMO-WORLD Service Worker — frontend demo PWA shell.
   Relative scope so it works inside WampServer subfolders (e.g. /estate/).
   Strategy: network-first (WampServer updates appear immediately on refresh),
   falling back to the cached app shell when offline. */
var CACHE_NAME = 'immo-world-shell-v1';
var SHELL_URLS = [
  './',
  './index.php',
  './assets/css/style.css',
  './assets/js/app.js',
  './manifest.json',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(SHELL_URLS.map(function (url) {
        return cache.add(url).catch(function () { /* best effort per asset */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.filter(function (name) {
        return name.indexOf('immo-world-shell-') === 0 && name !== CACHE_NAME;
      }).map(function (name) { return caches.delete(name); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') { return; }
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) { return; }

  // Network-first for same-origin shell/navigation requests; cache as offline fallback.
  event.respondWith(
    fetch(request).then(function (response) {
      if (response && response.ok && (response.type === 'basic' || response.type === 'default')) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(request, copy).catch(function () {});
        });
      }
      return response;
    }).catch(function () {
      return caches.match(request).then(function (cached) {
        if (cached) { return cached; }
        if (request.mode === 'navigate') {
          return caches.match('./index.php').then(function (fallback) {
            return fallback || caches.match('./');
          });
        }
        return Response.error();
      });
    })
  );
});
