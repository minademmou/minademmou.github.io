// Network first, so students always get the newest files; the cache only helps when there is no connection.
const CACHE = 'mina-v17';
const SHELL = ['./', './index.html', './offline.html', './arena/', './assets/badge.png', './assets/logo.png', './manifest.webmanifest', './assets/fonts/fonts.css'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
// A page never opened before gets a clear "no connection" page; <base> makes its home link right at any depth.
const offline = async () => { const r = await caches.match('./offline.html'); if (!r) return Response.error(); const t = await r.text(); return new Response(t.replace('<head>', `<head><base href="${self.registration.scope}">`), {status:503, headers:{'Content-Type':'text/html; charset=utf-8'}}); };
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.status === 200) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy)).catch(() => {})); } return res; })
    .catch(() => caches.match(r, {ignoreSearch: r.mode === 'navigate'}).then(m => m || (r.mode === 'navigate' ? offline() : Response.error()))));
});
