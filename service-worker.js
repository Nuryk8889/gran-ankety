/**
 * ГРАНЬ // /ankety/ — PWA Service Worker (Network-First App Shell)
 * - Caches static shell for fast mobile launch & offline fallback
 * - Never intercepts or caches Supabase API/Auth/Realtime, YouTube, or media streams
 */
const CACHE_NAME = 'gran-pwa-shell-v7';
const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/style.css?v=7',
  '/api.js?v=6',
  '/features.js?v=6',
  '/rooms.js?v=6',
  '/app.js?v=6',
  '/manifest.json',
  '/assets/logo.jpg',
  '/assets/icon-192.png',
  '/assets/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Only handle same-origin static files (never cache Supabase, YouTube, Radio, etc.)
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') return caches.match('/index.html');
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        })
      )
  );
});
