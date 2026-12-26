/* Service Worker de Mi Cartera (vitrina v0.12.2): offline real del shell y assets. */
var CACHE = 'mi-cartera-v0.12.2';
var SHELL = ['./', './index.html', './manifest.webmanifest',
  './assets/inter_regular.otf', './assets/inter_medium.otf', './assets/inter_semibold.otf',
  './assets/inter_bold.otf', './assets/inter_extrabold.otf', './assets/icono-a.svg'];

/* 'reload': se baja de la red y no de la copia que el navegador guarda 10 minutos; si no, la app
   instalada podía quedarse con la página vieja. */
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(function (hit) {
    if (hit) return hit;
    return fetch(e.request).then(function (res) {
      if (res && res.ok) { var cl = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cl); }); }
      return res;
    }).catch(function () { return caches.match('./index.html'); });
  }));
});
