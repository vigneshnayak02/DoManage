/* Manager.io app service worker — enables "Download App" / install on
   desktop, mobile and tablet, and offline launch of the app shell.
   App data itself lives in IndexedDB (PouchDB) and is not touched. */
const CACHE_NAME = 'manager-io-app-v1';
const APP_FILES = [
  './',
  'index.html',
  'style.css',
  'branched-menu.css',
  'app.js',
  'modern-dropdown.js',
  'branched-menu.js',
  'config.js',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

/* Cache key ignores the ?v= version query used on local assets so updates
   are picked up from the network while offline launches still work. */
function cacheKeyFor(request) {
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  return url.toString();
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isNavigation = request.mode === 'navigate';

  if (isNavigation) {
    // Network-first for the page itself so fresh deploys show immediately;
    // fall back to the cached shell when offline.
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKeyFor(request), copy));
          }
          return response;
        })
        .catch(() => caches.match(cacheKeyFor(request), { ignoreSearch: true })
          .then((cached) => cached || caches.match('index.html', { ignoreSearch: true })))
    );
    return;
  }

  // Static assets (same-origin files and CDN libraries): cache-first,
  // then network, storing successful responses for offline use.
  event.respondWith(
    caches.match(cacheKeyFor(request), { ignoreSearch: true })
      .then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && (response.ok || response.type === 'opaque')) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKeyFor(request), copy));
          }
          return response;
        });
      })
  );
});
