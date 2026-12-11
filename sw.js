/* Et Kalınlığı Takip — servis çalışanı
   Panel (index.html): önce ağ (değişmediyse 304 ile ücretsiz doğrulanır), ağ yoksa son kopya.
   Simge ve manifest: önce önbellek, arkada güncelle. Başka sitelere (yazı tipleri vb.) karışmaz. */
const CACHE = 'ekt-v1';
const PANEL = new URL('index.html', self.registration.scope).href;
const STATIC = ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png']
  .map(u => new URL(u, self.registration.scope).href);

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(async c => {
    await Promise.all(STATIC.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await c.add(new Request(PANEL, { cache: 'reload' })).catch(() => {});
  }));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
async function panel(req) {
  const c = await caches.open(CACHE);
  try {
    const r = await fetch(PANEL, { cache: 'no-cache' });
    if (r && r.ok) { c.put(PANEL, r.clone()).catch(() => {}); return r; }
    const old = await c.match(PANEL); return old || r;
  } catch (err) {
    const old = await c.match(PANEL);
    if (old) return old;
    throw err;
  }
}
async function stat(req) {
  const c = await caches.open(CACHE), hit = await c.match(req);
  const net = fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()).catch(() => {}); return r; }).catch(() => null);
  return hit || (await net) || Response.error();
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate' || url.href === PANEL) { e.respondWith(panel(req)); return; }
  if (STATIC.includes(url.href)) e.respondWith(stat(req));
});
