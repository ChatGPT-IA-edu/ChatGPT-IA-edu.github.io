// SPDX-License-Identifier: AGPL-3.0-or-later
/* Service worker de la Sala de lectura (ADR 15): hace la Sala instalable y deja abrir sin conexión lo que ya se ha
   visto. Siempre va antes a la red, así que nadie se queda con una versión vieja; la copia guardada solo se usa si
   no hay conexión. No guarda los PDF de los almacenes ni nada que no sea de este sitio. */
const CACHE = 'sala-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sala-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  // Solo lo de este sitio, sin los PDF (pesan mucho y el lector los pide a trozos) ni peticiones parciales
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/biblioteca-pdf') || r.headers.has('range')) return;
  e.respondWith(fetch(r).then(resp => {
    if (resp.ok && resp.type === 'basic') { const copia = resp.clone(); caches.open(CACHE).then(c => c.put(r, copia)); }
    return resp;
  }).catch(() => caches.match(r, { ignoreSearch: r.mode === 'navigate' }).then(c => c || (r.mode === 'navigate' ? caches.match('./') : undefined)).then(c => c || Response.error())));
});
