/* Progressive Conversations — service worker
   Strategy (conservative, news-site):
   - Pages (HTML / navigations): network-first, so a reader never gets a
     stale paper served as today's. Cache is only the offline fallback.
   - Static assets (icons, manifest, images, fonts, css/js): stale-while-
     revalidate out of a versioned cache.
   - Anything else: network, cache fallback for GETs we have seen before.
   Bump VERSION on every deliberate cache reset; old caches are deleted on
   activate. */
"use strict";

var VERSION = "pc-v1";
var SHELL_CACHE = "pc-shell-" + VERSION;
var PAGE_CACHE = "pc-pages-" + VERSION;
var ASSET_CACHE = "pc-assets-" + VERSION;

var SHELL_URLS = [
  "/offline.html",
  "/manifest.webmanifest",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-512.png",
  "/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(function (cache) {
      return cache.addAll(SHELL_URLS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== SHELL_CACHE && key !== PAGE_CACHE && key !== ASSET_CACHE) {
          return caches.delete(key);
        }
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isStaticAsset(url) {
  return /\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js|woff2?|ttf|webmanifest)$/i.test(url.pathname);
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // let cross-origin (fonts, beehiiv) go straight to network

  // Pages: network-first. Fresh paper always wins; cache is the offline net.
  if (request.mode === "navigate" || (request.headers.get("accept") || "").indexOf("text/html") !== -1) {
    event.respondWith(
      fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(PAGE_CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () {
        return caches.match(request, { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match("/offline.html");
        });
      })
    );
    return;
  }

  // Static assets: stale-while-revalidate.
  if (isStaticAsset(url)) {
    event.respondWith(
      caches.open(ASSET_CACHE).then(function (cache) {
        return cache.match(request, { ignoreSearch: true }).then(function (cached) {
          var network = fetch(request).then(function (response) {
            if (response && response.ok) cache.put(request, response.clone());
            return response;
          }).catch(function () { return cached; });
          return cached || network;
        });
      })
    );
    return;
  }

  // Everything else same-origin: network, then cache.
  event.respondWith(
    fetch(request).catch(function () {
      return caches.match(request, { ignoreSearch: true });
    })
  );
});
