// sw.js — Service Worker pour exécution 100% Hors-Ligne sur iPhone (V6.5)
const CACHE_NAME = 'Gym-Tracker-v6.5';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './programData.js',
    './exerciseCatalog.js',
    './app.js',
    './manifest.json',
    './icon.svg'
];

// Installation : mise en cache des fichiers de l'application
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
    );
    self.skipWaiting();
});

// Activation : nettoyage des anciens caches si tu changes de version
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(
            keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
        ))
    );
    self.clients.claim();
});

// Stratégie "Cache First" pour les visuels SVG locaux, "Network First" pour le code
self.addEventListener('fetch', event => {
    const url = event.request.url || '';
    if (url.includes('api.github.com') || url.includes('world.openfoodfacts.org') || url.includes('backup.json')) return;
    if (url.includes('/assets/machines/')) {
        event.respondWith(
            caches.match(event.request).then(cached => cached || fetch(event.request).then(res => {
                if (res && res.ok) {
                    const clone = res.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                }
                return res;
            }).catch(() => Response.error()))
        );
        return;
    }
    event.respondWith(
        fetch(event.request)
            .then(response => {
                if (response && response.ok) {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                }
                return response;
            })
            .catch(() => caches.match(event.request).then(cached => cached || Response.error()))
    );
});
