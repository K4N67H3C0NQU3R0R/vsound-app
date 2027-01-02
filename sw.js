// Offline-Speicher: beim ersten Start wird alles auf das Gerät geladen
const V = 'vsound-3cc00b13e970', DATEIEN = ["./","./app.js","./fonts/inter-tight-latin-700-normal.woff2","./fonts/inter-tight-latin-800-normal.woff2","./icon-180.png","./icon-192.png","./icon-512.png","./icon-maske.png","./manifest.webmanifest","./stil.css"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then(async (c) => { for (let i = 0; i < DATEIEN.length; i += 8) await Promise.all(DATEIEN.slice(i, i + 8).map(async (u) => { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw new Error(u + ' ' + r.status); await c.put(u, r); })); })); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('vsound-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('message', (e) => { if (e.data === 'jetzt') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async (c) => { const h = e.request.mode === 'navigate' ? await c.match('./') : await c.match(e.request, { ignoreSearch: true }); return h || fetch(e.request); }));
});
