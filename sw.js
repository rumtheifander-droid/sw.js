const CACHE_NAME = 'inventaris-v1';
const ASSETS = [
  '/inventaris-app/',
  '/inventaris-app/index.html',
  '/inventaris-app/manifest.json',
  '/inventaris-app/icon-192.png',
  '/inventaris-app/icon-512.png'
];

// Install - cache semua aset
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate - hapus cache lama
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch - gunakan cache jika offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
