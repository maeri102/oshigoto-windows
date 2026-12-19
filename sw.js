const CACHE_NAME = 'schedule-pwa-v96';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];
const ALLOWED_SAME_ORIGIN_PATHS = new Set([
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png'
]);
const ALLOWED_CDN_HOST = 'cdn.jsdelivr.net';
const ALLOWED_CDN_PREFIX = '/gh/orioncactus/pretendard@v1.3.9/';

function isCacheableRequest(url) {
  // Block non-HTTPS (except localhost), internal paths, and APIs
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') return false;
  if (url.pathname.startsWith('/__/')) return false;
  if (url.pathname.startsWith('/cdn-cgi/')) return false;
  if (url.pathname.startsWith('/api/')) return false;

  // Same-origin: exact allowlist only
  if (url.origin === self.location.origin) {
    return ALLOWED_SAME_ORIGIN_PATHS.has(url.pathname);
  }

  // External CDN: Pretendard v1.3.9 font/CSS only
  return (
    url.hostname === ALLOWED_CDN_HOST &&
    url.pathname.startsWith(ALLOWED_CDN_PREFIX)
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.pathname.startsWith('/__/auth/')) return;
  if (!isCacheableRequest(url)) return;

  // Network-first for HTML/CSS/JS so updates show right away
  if (
    req.mode === 'navigate' ||
    url.pathname === '/' ||
    url.pathname === '/index.html' ||
    url.pathname === '/style.css' ||
    url.pathname === '/app.js'
  ) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
    );
    return;
  }

  // Cache-first with background refresh for allowlisted icons, manifest, and Pretendard font assets
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.ok && (res.type === 'basic' || res.type === 'cors')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
