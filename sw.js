/* Guarda os jogos para funcionarem sem internet. Primeiro tenta a rede (para receber novidades). */
const CACHE = 'jogos-laura-v11';
const FICHEIROS = ['/', '/index.html', '/comum.css', '/comum.js', '/arte.js', '/natal.js', '/icone-180.png',
  '/aventura/', '/aventura/index.html', '/aventura/aventura.js',
  '/atelie/', '/atelie/index.html', '/atelie/atelie.js', '/atelie/desenhos.js', '/atelie/desenhos2.js', '/atelie/desenhos3.js', '/atelie/desenhos4.js', '/atelie/desenhos5.js', '/atelie/musica.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHEIROS)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
