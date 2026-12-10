// Offline support: always try the network first (so updates show up right away),
// and fall back to the saved copy when there is no connection.
const CACHE = 'rxnotes-v4';
const FILES = [
  './', 'index.html', 'manifest.json', 'icon.svg', 'css/styles.css',
  'js/app.js', 'js/dom.js', 'js/kinds.js', 'js/editor.js', 'js/themes.js', 'js/theme-picker.js', 'js/entries.js', 'js/flashcards.js', 'js/i18n.js',
  'js/store.js', 'js/transfer.js', 'js/install.js',
  'js/seed/index.js', 'js/seed/helpers.js', 'js/seed/brand-names.js', 'js/seed/analgesics.js',
  'js/seed/anticoagulants.js', 'js/seed/diabetes.js', 'js/seed/cardiovascular.js', 'js/seed/anti-infectives.js',
  'js/seed/respiratory.js', 'js/seed/hormones.js', 'js/seed/gastrointestinal.js', 'js/seed/nervous-system.js',
  'js/seed/electrolytes.js', 'js/seed/emergency.js', 'js/seed/other.js',
  'fonts/patrick-hand-latin-400-normal.woff2', 'fonts/patrick-hand-latin-ext-400-normal.woff2',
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
