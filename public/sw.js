// Service worker: permite instalar la app y abrirla sin conexión.
// Las partidas las sincroniza Firestore por su cuenta; aquí solo se guardan los ficheros de la web.
const CACHE = 'rummikuisa-v2';
const SHELL = [
  '/', '/index.html', '/firebase-config.js', '/manifest.webmanifest',
  '/icons/icon-192.png', '/icons/icon-512.png', '/icons/apple-touch-icon.png',
  '/fonts/abril-fatface-latin-400-normal.woff2',
  '/fonts/old-standard-tt-latin-400-normal.woff2',
  '/fonts/old-standard-tt-latin-700-normal.woff2',
  '/fonts/unifrakturcook-latin-700-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Ficheros propios: primero la red (para ver siempre la última versión), si falla, la copia guardada.
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then(r => r || caches.match('/index.html')))
    );
    return;
  }

  // Librerías de Firebase (versión fija): primero la copia guardada.
  if (url.hostname === 'www.gstatic.com') {
    e.respondWith(
      caches.match(req).then(r => r || fetch(req).then(res => {
        const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
      }))
    );
  }
  // El resto (Firestore) va directo a la red.
});
