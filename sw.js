// Flip 7 scorekeeper: offline support.
// Pages load from the network when online (so updates show up right away)
// and fall back to the saved copy when there is no signal.
const CACHE = 'flip7-v1';
const CORE = ['/', '/manifest.webmanifest', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first, with a short timeout so a weak signal doesn't leave the app hanging.
function networkFirst(req, key) {
  return caches.open(CACHE).then(cache => {
    const net = fetch(req).then(res => {
      if (res && res.ok) cache.put(key || req, res.clone());
      return res;
    });
    net.catch(() => {});
    const timeout = new Promise(resolve => setTimeout(resolve, 3500));
    return Promise.race([net, timeout])
      .then(res => res || cache.match(key || req).then(hit => hit || net))
      .catch(() => cache.match(key || req));
  });
}

// Cached copy right away, refreshed in the background.
function staleWhileRevalidate(req) {
  return caches.open(CACHE).then(cache =>
    cache.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, '/')); return; }
  if (url.origin === location.origin || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(staleWhileRevalidate(req));
  }
});
