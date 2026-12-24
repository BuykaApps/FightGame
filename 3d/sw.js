/* Апп болгож суулгах, интернэтгүй тоглох. Файл солих бүрд V-г нэмнэ. */
const V = 'tt3d-3';
const OWN = ['./', 'manifest.webmanifest', 'models/human.fbx', 'models/moves.js', 'img/icon-192.png', 'img/icon-512.png', ...['bars', 'shon', 'chon', 'ayan', 'temr', 'sar', 'mogo', 'suud'].map(i => 'img/' + i + '.jpg')];
const LIB = ['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/libs/fflate.min.js', 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/FBXLoader.js', 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/utils/SkeletonUtils.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => Promise.all([c.addAll(OWN.map(u => new Request(u, { cache: 'no-cache' }))), ...LIB.map(u => c.add(u).catch(() => {}))]))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('tt3d-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || !q.url.startsWith('http')) return;
  if (q.mode === 'navigate') { e.respondWith(fetch(q).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(k => k.put('./', c)); } return r; }).catch(() => caches.match('./'))); return; }
  e.respondWith(caches.match(q).then(h => h || fetch(q).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(V).then(k => k.put(q, c)); } return r; })));
});
