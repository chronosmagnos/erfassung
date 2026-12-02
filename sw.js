/* Offline-Speicher der Zeiten-App. Version erhoehen, wenn sich die App aendert. */
var V = "zeiten-app-v2";
var DATEIEN = ["./", "./index.html", "./zeiten.html", "./fwlift.html", "./jspdf.umd.min.js", "./jspdf.plugin.autotable.min.js", "./manifest.json", "./icon.svg", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(DATEIEN); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x.indexOf("zeiten-app-") === 0 && x !== V; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (hit) {
    var netz = fetch(r).then(function (res) { if (res && res.ok) { var kopie = res.clone(); caches.open(V).then(function (c) { c.put(r, kopie); }); } return res; }).catch(function () { return hit || caches.match("./index.html"); });
    return hit || netz;
  }));
});
