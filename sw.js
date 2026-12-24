const CACHE = 'fsxy-v3';
const ORIGIN = 'https://xtgu132.github.io';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([
    ORIGIN + '/fsxy-board/',
    ORIGIN + '/fsxy-board/today/',
    ORIGIN + '/fsxy-board/daily/',
    ORIGIN + '/fsxy-board/kpi/',
    ORIGIN + '/fsxy-board/eval/',
    ORIGIN + '/fsxy-board/sd/',
    ORIGIN + '/fsxy-board/rt/',
    ORIGIN + '/fsxy-board/kg/',
    ORIGIN + '/fsxy-board/scale/',
    ORIGIN + '/fsxy-board/compass/',
    ORIGIN + '/fsxy-board/pb/',
    ORIGIN + '/fsxy-board/dl/',
    ORIGIN + '/fsxy-board/rkpi/',
    ORIGIN + '/fsxy-board/manifest.json'
  ])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== ORIGIN || !url.pathname.startsWith('/fsxy-board/')) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const c = CACHE; caches.open(c).then(cache => cache.put(e.request, r.clone())); }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
