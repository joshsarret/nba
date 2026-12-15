// Service worker : permet d'installer l'appli et de l'ouvrir même sans connexion.
// Stratégie « réseau d'abord » : en ligne, on prend toujours la dernière version publiée sur GitHub (sans passer par le cache du navigateur) ;
// hors ligne, on utilise la dernière version gardée en mémoire.
// Changer VERSION à chaque mise à jour importante pour vider l'ancien cache.
const VERSION = 'courtside-v29';
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'css/pc.css',
  'data/nba.js',
  'data/europe.js',
  'data/joueurs.js',
  'js/backend.js',
  'js/sync.js',
  'js/app.js',
  'js/europe.js',
  'js/navigation.js',
  'js/jeux.js',
  'js/archives.js',
  'js/boutique.js',
  'js/pronos.js',
  'js/defis.js',
  'js/manette.js',
  'js/parametres.js',
  'js/musique.js',
  'js/compte.js',
  'js/installation.js',
  'js/start.js',
  'js/nouveautes.js',
  'js/lancers3d.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Fichiers de l'appli : réseau d'abord (sans le cache du navigateur), cache si hors ligne
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined)))
    );
    return;
  }

  // Polices Google : cache d'abord, mise à jour en arrière-plan
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(VERSION + '-fonts').then(c => c.match(req).then(hit => {
        const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      }))
    );
  }
});
