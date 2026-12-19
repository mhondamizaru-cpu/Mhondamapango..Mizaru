// MIZARUS SW — FIXED: Never blocks page from opening
const CACHE = 'mizarus-v3-FIXED';

self.addEventListener('install', e => {
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))
    )).then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  // NEVER block — if fetch fails, just fail, don't hang
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request)).catch(()=>null)
  );
});
