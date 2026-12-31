const CACHE_NAME = "amalia-math-v16";
const ASSETS = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/supabase-config.js",
  "/css/kingdom.css",
  "/js/state.js",
  "/js/audio.js",
  "/js/art.js",
  "/js/widgets.js",
  "/js/widgets-extra.js",
  "/js/engine.js",
  "/js/worlds/w1_widgets.js",
  "/js/worlds/w1_regrouping.js",
  "/js/worlds/w2_widgets.js",
  "/js/worlds/w2_number_builder.js",
  "/js/worlds/w3_widgets.js",
  "/js/worlds/w3_logic.js",
  "/js/worlds/w4_widgets.js",
  "/js/worlds/w4_groups.js",
  "/js/worlds/w5_widgets.js",
  "/js/worlds/w5_clock_stories.js",
  "/js/worlds/w6_widgets.js",
  "/js/worlds/w6_colombian_market.js",
  "/js/worlds/w7_widgets.js",
  "/js/worlds/w7_bakery.js",
  "/js/worlds/w8_widgets.js",
  "/js/worlds/w8_shape_garden.js",
  "/js/worlds/w9_widgets.js",
  "/js/worlds/w9_pattern_train.js",
  "/js/worlds/w10_widgets.js",
  "/js/worlds/w10_measure_graph.js",
  "/assets/unicorn-avatar.jpg",
  "/assets/kingdom-hero.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isPageRequest(request) {
  if (request.mode === "navigate") return true;
  const url = new URL(request.url);
  return url.origin === self.location.origin && (url.pathname === "/" || url.pathname === "/index.html" || url.pathname === "/index");
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  if (isPageRequest(request)) {
    event.respondWith(
      fetch(request, { cache: "no-store" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("/index.html", copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match("/index.html")))
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((res) => {
        if (res && (res.ok || res.type === "opaque")) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(request))
  );
});
