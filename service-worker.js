/* =========================================================
   SERVICE-WORKER.JS
   Estrategia sencilla: cache-first para el "app shell" (los
   archivos necesarios para que la app abra sin conexión),
   con actualización del caché en segundo plano.
   ========================================================= */

const CACHE_NAME = 'mi-semana-cache-v1';

const ARCHIVOS_APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/almacenamiento.js',
  './js/horario.js',
  './js/ejercicio.js',
  './js/alimentacion.js',
  './js/agua.js',
  './js/tareas.js',
  './js/app.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/favicon-32.png',
  './assets/icons/favicon-16.png',
];

// Instala el Service Worker y guarda en caché el app shell.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ARCHIVOS_APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

// Limpia cachés antiguos cuando se activa una nueva versión.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((nombres) =>
      Promise.all(
        nombres
          .filter((nombre) => nombre !== CACHE_NAME)
          .map((nombre) => caches.delete(nombre))
      )
    ).then(() => self.clients.claim())
  );
});

// Estrategia: cache-first, con actualización en segundo plano
// y respaldo a la red cuando el recurso no está en caché.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((respuestaCache) => {
      const fetchPromise = fetch(event.request)
        .then((respuestaRed) => {
          if (respuestaRed && respuestaRed.status === 200) {
            const copia = respuestaRed.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copia));
          }
          return respuestaRed;
        })
        .catch(() => respuestaCache); // sin conexión: usa la copia en caché si existe

      return respuestaCache || fetchPromise;
    })
  );
});
