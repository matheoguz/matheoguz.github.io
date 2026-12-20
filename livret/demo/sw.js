// Livret d'accueil : garde la page sur le téléphone pour qu'elle marche sans internet.
const VERSION = 'livret-v1';
const ESSENTIEL = [
  './', 'index.html', 'affiche.html',
  '../lib/pannellum.js', '../lib/pannellum.css',
  'villa/img/villa.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ESSENTIEL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // La page elle-même : d'abord internet (pour avoir la dernière version), sinon la copie gardée.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copie = r.clone(); caches.open(VERSION).then(c => c.put(req, copie)); return r;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }
  // Le reste (photos, polices, visite) : la copie gardée tout de suite, mise à jour en arrière-plan.
  e.respondWith(caches.open(VERSION).then(c => c.match(req).then(gardee => {
    const reseau = fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone());
      return r;
    }).catch(() => gardee);
    return gardee || reseau;
  })));
});
