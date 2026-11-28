/* service worker بسيط للوحة التحكم: بيجيب من النت الأول، ولو مفيش نت بيرجع آخر نسخة */
var CACHE = "haramain-admin-v1";
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      if (res && res.ok && e.request.url.indexOf(location.origin) === 0) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () { return caches.match(e.request); })
  );
});
