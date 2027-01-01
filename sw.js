// network first, cached copy when offline
self.addEventListener('install', e => e.waitUntil(caches.open('jbk').then(c => c.add('./')).then(() => self.skipWaiting())));
self.addEventListener('fetch', e => {
 if (e.request.method !== 'GET') return;
 e.respondWith(fetch(e.request).then(r => {
  if (r.ok) { const copy = r.clone(); caches.open('jbk').then(c => c.put(e.request, copy)); }
  return r;
 }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
