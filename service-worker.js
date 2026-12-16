/* ============================================================
   service-worker.js — Network-first offline support
   Veterinary Microbiology Studio
   ============================================================ */

var VERSION = new URL(self.location.href).searchParams.get("v") || "unversioned";
var CACHE_PREFIX = "vmicro:" + self.registration.scope + ":";
var RELEASE_PREFIX = CACHE_PREFIX + VERSION + ":";
var SHELL_CACHE = RELEASE_PREFIX + "shell";
var IMG_CACHE = RELEASE_PREFIX + "img";
var FONT_CACHE = RELEASE_PREFIX + "font";
var IMG_LIMIT = 220;

var VERSIONED_ASSET = /^(?:assets\/|data\/|js\/|manifest\.json$|images\/(?:apple-touch-icon\.png|favicon(?:-\d+\.png|\.ico))$)/;

var PRECACHE = [
  "./",
  "index.html",
  "offline.html",
  "manifest.json",

  "assets/css/tokens.css",
  "assets/css/main.css",
  "assets/css/sections.css",
  "assets/css/visual-review.css",
  "assets/css/deep-guide.css",
  "assets/css/events.css",
  "assets/css/animations.css",
  "assets/css/pwa.css",

  "data/data-syllabus.JS",
  "data/data-theory-unit1.JS",
  "data/data-theory-unit2.JS",
  "data/data-theory-unit3.JS",
  "data/data-theory-unit4.JS",
  "data/data-theory-unit5.JS",
  "data/data-practical.JS",
  "data/data-images.js",
  "data/data-why.JS",
  "data/data-qa.JS",
  "data/data-quiz.JS",
  "data/events-data.js",

  "js/quiz-shuffle.js",
  "js/sync.js",
  "js/store.js",
  "js/quiz.js",
  "js/dashboard.js",
  "js/glossary.js",
  "js/search.js",
  "js/deep-guide.js",
  "js/events.js",
  "js/app.js",
  "data/visual-reviews.js",
  "js/visual-review.js",
  "js/lesson-explorer.js",
  "data/lesson-explorers.js",
  "data/visual-connections.js",
  "js/pwa.js",

  "revision/rev-enhance.js",
  "revision/unit1-bacteriology.html",
  "revision/unit2-mycology.html",
  "revision/unit3-biotechnology.html",
  "revision/unit4-immunology.html",
  "revision/unit5-virology.html",

  "revision-pdf/Unit-1-Bacteriology.pdf",
  "revision-pdf/Unit-2-Mycology.pdf",
  "revision-pdf/Unit-3-Microbial-Biotechnology.pdf",
  "revision-pdf/Unit-4-Immunology-and-Serology.pdf",
  "revision-pdf/Unit-5-Virology.pdf",

  "images/review/calf.webp",
  "images/review/p2-t01_0.webp",
  "images/review/p2-t04_0.webp",
  "images/review/u1-t03_1.webp",
  "images/review/u1-t03_2.webp",
  "images/review/u1-t04_0.webp",
  "images/review/u1-t09_0.webp",
  "images/review/u1-t13_0.webp",
  "images/review/u1-t16_0.webp",
  "images/review/u2-t02_0.webp",
  "images/review/u2-t04_0.webp",
  "images/review/u2-t05_0.webp",
  "images/review/u3-t04_0.webp",
  "images/review/u4-t10_0.webp",
  "images/review/u4-t18_0.webp",
  "images/review/u5-t20_0.webp",
  "images/review/u5-t25_0.webp",
  "images/icon-192.png",
  "images/icon-512.png",
  "images/icon-maskable-192.png",
  "images/icon-maskable-512.png",
  "images/apple-touch-icon.png",
  "images/favicon.ico",
  "images/favicon-16.png",
  "images/favicon-32.png"
];

/* ---------- install and activate ---------- */

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(SHELL_CACHE).then(function (cache) {
    return Promise.all(PRECACHE.map(function (path) {
      var url = new URL(path, self.registration.scope);
      if (VERSION !== "unversioned" && VERSIONED_ASSET.test(path)) url.searchParams.set("v", VERSION);
      // A missing optional file should not prevent the app from installing.
      return cache.add(new Request(url, { cache: "no-store" })).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.filter(function (name) {
      return (name.startsWith(CACHE_PREFIX) && !name.startsWith(RELEASE_PREFIX)) ||
        /^vmicro-v\d+-(shell|img|font)$/.test(name);
    }).map(function (name) { return caches.delete(name); }));
  }).then(function () {
    // A previous worker may have enabled preload without the no-store request option.
    if (self.registration.navigationPreload) {
      return self.registration.navigationPreload.disable().catch(function () {});
    }
  }).then(function () { return self.clients.claim(); }));
});

/* ---------- cache helpers ---------- */

function shellMatch(path) {
  return caches.match(new URL(path, self.registration.scope), { cacheName: SHELL_CACHE });
}

function offlinePage(req) {
  return caches.match(req, { cacheName: SHELL_CACHE }).then(function (hit) {
    return hit || shellMatch("index.html");
  }).then(function (hit) {
    return hit || shellMatch("./");
  }).then(function (hit) {
    return hit || shellMatch("offline.html");
  }).then(function (hit) {
    return hit || new Response(
      "<!doctype html><meta charset=utf-8><title>Offline</title>" +
      '<p style="font:16px system-ui;padding:24px">You are offline and this page has not been saved yet.',
      { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }
    );
  });
}

function offlineImage(req) {
  return caches.match(req, { cacheName: IMG_CACHE }).then(function (hit) {
    return hit || caches.match(req, { cacheName: SHELL_CACHE });
  }).then(function (hit) {
    // An image that has never been cached gets a transparent placeholder.
    return hit || new Response(
      Uint8Array.from(atob("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"),
        function (ch) { return ch.charCodeAt(0); }),
      { headers: { "Content-Type": "image/gif" } }
    );
  });
}

function networkFirst(event, cacheName, fallback) {
  var req = event.request;
  var network = fetch(req, { cache: "no-store" });
  // Serve the network response immediately and let the cache write finish in the background.
  event.waitUntil(network.then(function (response) {
    if (response.status !== 200) return;
    var copy = response.clone();
    return caches.open(cacheName).then(function (cache) {
      return cache.put(req, copy).then(function () {
        if (cacheName !== IMG_CACHE) return;
        return cache.keys().then(function (keys) {
          return Promise.all(keys.slice(0, Math.max(0, keys.length - IMG_LIMIT)).map(function (key) {
            return cache.delete(key);
          }));
        });
      });
    });
  }).catch(function () {}));
  event.respondWith(network.catch(fallback));
}

function cacheFont(req) {
  return caches.open(FONT_CACHE).then(function (cache) {
    return cache.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (response) {
        if (response.status === 200 || response.type === "opaque") {
          cache.put(req, response.clone()).catch(function () {});
        }
        return response;
      });
    });
  });
}

/* ---------- fetch ---------- */

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  if (!/^https?:$/.test(url.protocol)) return;

  if (url.pathname.endsWith("/version.json") || url.searchParams.has("update_check")) {
    event.respondWith(fetch(req, { cache: "no-store" }));
    return;
  }

  // Keep the existing offline behavior for the fonts used by revision sheets.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(cacheFont(req));
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    networkFirst(event, SHELL_CACHE, function () { return offlinePage(req); });
  } else if (/\.(png|jpg|jpeg|webp|gif|svg|ico|avif)$/i.test(url.pathname)) {
    networkFirst(event, IMG_CACHE, function () { return offlineImage(req); });
  } else {
    networkFirst(event, SHELL_CACHE, function () {
      return caches.match(req, { cacheName: SHELL_CACHE }).then(function (hit) {
        return hit || Response.error();
      });
    });
  }
});
