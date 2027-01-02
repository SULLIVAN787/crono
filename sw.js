/* Crono: o app inteiro fica guardado no aparelho e abre sempre daqui, com ou sem internet.
   Cada versão tem o próprio pacote; a nova só entra quando todos os arquivos dela chegaram. */
const V = '26b21cd804', C = 'crono-' + V, ARQ = ["./", "app.js", "cormorant.woff2", "crono-2027-192.png", "crono-2027-512.png", "crono-2027-apple.png", "crono-2027-cheio.png", "estilo.css", "index.html", "logo-cheia.webp", "logo.png", "manifest.webmanifest", "manrope.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => Promise.all(ARQ.map(async u => { const r = await fetch(u + '?v=' + V, { cache: 'reload' }); if (!r.ok) throw Error(u); await c.put(u, r) }))).then(() => self.skipWaiting())));
/* o endereço é dividido com outros apps da mesma conta: só mexe nas cópias do Crono */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('crono-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(C).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)))
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { const w = l.find(x => x.url.startsWith(self.registration.scope)); return w ? w.focus() : self.clients.openWindow('./') })) });
