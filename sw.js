// Offline support: always try the network first (so updates show up right away),
// and fall back to the saved copy when there is no connection.
const CACHE = 'rxnotes-v1';
const FILES = [
  './', 'index.html', 'manifest.json', 'icon.svg', 'css/styles.css',
  'js/app.js', 'js/dom.js', 'js/entries.js', 'js/flashcards.js', 'js/i18n.js', 'js/install.js',
  'js/seed.js', 'js/store.js', 'js/transfer.js',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.reduce((old, key) => (key !== CACHE ? [...old, caches.delete(key)] : old), []))));
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true })));
});
