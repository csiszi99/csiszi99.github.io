// Csak a gyűjtőoldal saját fájljait kezeli; a játékok és más aloldalak kérései érintetlenek.
const V = 'jatszoter-2';
const FILES = ['/', '/index.html', '/style.css', '/app.js', '/jatekok.js', '/manifest.webmanifest', '/kocka-192.png', '/kocka-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !FILES.includes(u.pathname)) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' })
    .then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(u.pathname, c)); } return r; })
    .catch(() => caches.match(u.pathname)));
});
