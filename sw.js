// Range Sim – Offline-Cache. Bei jedem Release CACHE-Version erhöhen.
const CACHE = 'stage-planner-v3.6.3';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './xr-left.glb', './xr-right.glb', './hand-glove.glb', './gun-g19.glb', './gun-2011.glb', './gun-1911.glb', './gun-rev.glb', './gun-pcc.glb', './gun-sg.glb', './gun-dot.glb', './gun-open.glb', './gun-r9.glb', './gun-r45.glb', './gun-r357.glb', './sfx.wav', './barlow-condensed-800.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Netz zuerst (damit Updates ankommen), bei fehlender Verbindung aus dem Cache
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      if (res.ok) caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
