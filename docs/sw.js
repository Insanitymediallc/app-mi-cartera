/* Service Worker de Mi Cartera (vitrina v0.12.4): offline real del shell y assets. */
var CACHE = 'mi-cartera-v0.12.4';
var SHELL = ['./', './index.html', './manifest.webmanifest',
  './assets/inter_regular.otf', './assets/inter_medium.otf', './assets/inter_semibold.otf',
  './assets/inter_bold.otf', './assets/inter_extrabold.otf', './assets/icono-a.svg',
  './assets/icono-a-192.png', './assets/aviso-dolar.png'];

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

/* ---------- Aviso diario (B11, DECISIONES 40) ----------
   index.html deja en la base la clave 'avisos' (qué decir cada día, a qué hora y si suena).
   'avisosHechos' = { dia, nivel }: 1 = salió callado antes de la hora, 2 = ya avisó hoy. */
function abrirBase() {
  return new Promise(function (res, rej) {
    var p = indexedDB.open('mi-cartera');
    p.onupgradeneeded = function () { p.transaction.abort(); }; // sin app todavía: no crear una base vacía
    p.onsuccess = function () { res(p.result); };
    p.onerror = function () { rej(p.error); };
  });
}
function dos(n) { return (n < 10 ? '0' : '') + n; }
async function publicar(tipo, aviso, silencio) {
  if (!aviso) {
    (await self.registration.getNotifications({ tag: tipo })).forEach(function (n) { n.close(); });
    return;
  }
  await self.registration.showNotification(aviso.titulo, { body: aviso.texto, tag: tipo, renotify: true, silent: !!silencio,
    icon: './assets/icono-a-192.png', badge: './assets/aviso-dolar.png', lang: 'es' });
}
async function avisarDelDia() {
  if (Notification.permission !== 'granted') return;
  var db = await abrirBase(), ahora = new Date();
  var dia = ahora.getFullYear() + '-' + dos(ahora.getMonth() + 1) + '-' + dos(ahora.getDate());
  try {
    // Leer y marcar van juntos: con dos ventanas abiertas, solo una publica.
    var agenda = await new Promise(function (res, rej) {
      var toca = null, tx = db.transaction('estado', 'readwrite'), a = tx.objectStore('estado');
      var q = a.get('avisos'), h = a.get('avisosHechos');
      h.onsuccess = function () {
        var ag = q.result, nivel = ag && ahora.getHours() * 60 + ahora.getMinutes() >= ag.minutos ? 2 : 1;
        if (!ag || !ag.activo || !ag.dias[dia] || (h.result && h.result.dia === dia && h.result.nivel >= nivel)) return;
        a.put({ dia: dia, nivel: nivel }, 'avisosHechos');
        toca = { avisos: ag.dias[dia], silencio: ag.silencio || nivel === 1 };
      };
      tx.oncomplete = function () { res(toca); };
      tx.onabort = function () { rej(tx.error); };
    });
    if (!agenda) return;
    await publicar('atrasados', agenda.avisos.atrasados, agenda.silencio);
    await publicar('cobros', agenda.avisos.cobros, agenda.silencio);
  } finally { db.close(); }
}
self.addEventListener('periodicsync', function (e) { if (e.tag === 'avisos') e.waitUntil(avisarDelDia()); });
self.addEventListener('message', function (e) {
  var m = e.data || {}, tarea = null;
  if (m.que === 'avisar') tarea = avisarDelDia();
  if (m.que === 'probar') tarea = publicar('atrasados', m.avisos.atrasados, m.silencio).then(function () { return publicar('cobros', m.avisos.cobros, m.silencio); });
  if (!tarea) return;
  var responder = function (bien) { if (e.ports[0]) e.ports[0].postMessage(bien); };
  e.waitUntil(tarea.then(function () { responder(true); }, function () { responder(false); }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (vs) {
    if (!vs.length) return self.clients.openWindow('./');
    vs[0].postMessage({ que: 'ir-hoy' });
    return vs[0].focus();
  }));
});
