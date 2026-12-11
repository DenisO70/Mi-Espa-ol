const scope = self.registration.scope;
const cachePrefix = 'mi-espanol|' + scope + '|';
// При изменении любого файла из списка увеличьте версию кэша.
const cacheName = cachePrefix + 'v2-sync-1';
const assets = [
  'index.html', 'style.css', 'data.js', 'learning.js', 'noun-vocabulary.js',
  'sections.js', 'tickets.js', 'app.js', 'sync.js', 'pwa.js', 'illustrations.png',
  'manifest.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'
].map(path => new URL(path, scope).href);
const assetUrls = new Set(assets);
const entry = new URL('index.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, {cache: 'reload'})));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.hash = '';
  url.search = '';
  const key = request.mode === 'navigate' && url.href === scope ? entry : url.href;
  if (!assetUrls.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(key)) || fetch(request);
  })());
});
