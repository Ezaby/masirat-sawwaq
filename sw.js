/* مسيرة سوّاق — ملك الموقف | Service Worker
   Cache-first for game files, versioned. Bump VERSION on every release
   so old caches are dropped on activate. */
const VERSION = 'v3';
const CACHE = 'masirat-sawwaq-' + VERSION;

const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './assets/three.min.js',
  './assets/hub.webp',
  './assets/garage.webp',
  './assets/tex/asphalt.webp',
  './assets/tex/bridge.webp',
  './assets/tex/bus-front.webp',
  './assets/tex/bus-rear.webp',
  './assets/tex/bus-side.webp',
  './assets/tex/bus2-front.webp',
  './assets/tex/bus2-rear.webp',
  './assets/tex/bus2-side.webp',
  './assets/tex/corniche.webp',
  './assets/tex/facade1.webp',
  './assets/tex/facade2.webp',
  './assets/tex/facade3.webp',
  './assets/tex/facade4.webp',
  './assets/tex/facade5.webp',
  './assets/tex/facade6.webp',
  './assets/tex/moto-side.webp',
  './assets/tex/mountains.webp',
  './assets/tex/palm.webp',
  './assets/tex/pickup-front.webp',
  './assets/tex/pickup-rear.webp',
  './assets/tex/pickup-side.webp',
  './assets/tex/rock.webp',
  './assets/tex/sand.webp',
  './assets/tex/shop1.webp',
  './assets/tex/shop2.webp',
  './assets/tex/shop3.webp',
  './assets/tex/shop4.webp',
  './assets/tex/shop5.webp',
  './assets/tex/shop6.webp',
  './assets/tex/sidewalk.webp',
  './assets/tex/sky-dusk.webp',
  './assets/tex/sky-night.webp',
  './assets/tex/taxi-front.webp',
  './assets/tex/taxi-rear.webp',
  './assets/tex/taxi-side.webp',
  './assets/tex/truck-front.webp',
  './assets/tex/truck-rear.webp',
  './assets/tex/truck-side.webp',
  './assets/tex/tuktuk-front.webp',
  './assets/tex/tuktuk-rear.webp',
  './assets/tex/tuktuk-side.webp',
  './assets/audio/mechanic-garage.mp3',
  './assets/audio/officer-checkpoint.mp3',
  './assets/audio/officer-pass.mp3',
  './assets/audio/passenger-f-complaint.mp3',
  './assets/audio/passenger-f-fare.mp3',
  './assets/audio/passenger-f-greet.mp3',
  './assets/audio/passenger-f-request.mp3',
  './assets/audio/passenger-f-thanks.mp3',
  './assets/audio/passenger-m-greet.mp3',
  './assets/audio/passenger-m-hurry.mp3',
  './assets/audio/passenger-m-request.mp3',
  './assets/audio/radio-host-intro.mp3'
];
/* radio1-3.mp3 loops are runtime-cached on first play (see fetch handler) */

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('masirat-sawwaq-') && k !== CACHE)
            .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Only handle same-origin game files; fonts etc. go straight to network.
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        // Runtime-cache anything else the game asks for (e.g. audio),
        // so it works offline from the second load on.
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => {
        // Offline navigation fallback: serve the game shell.
        if (req.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
