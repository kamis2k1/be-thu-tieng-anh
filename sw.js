// Keeps the game playable offline: answer from the saved copy, refresh it in the background.
const CACHE = 'be-thu-v2';
const FILES = ['./', 'pics.js', 'words.js', 'audio.js', 'manifest.webmanifest', 'icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('be-thu-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (request.method !== 'GET' || (url.origin !== location.origin && !font)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const saved = await c.match(request, { ignoreSearch: !font });
    const fresh = fetch(request).then(r => { if (r.ok || r.type === 'opaque') c.put(request, r.clone()); return r; });
    if (saved) { e.waitUntil(fresh.catch(() => {})); return saved; }
    return fresh;
  }));
});
