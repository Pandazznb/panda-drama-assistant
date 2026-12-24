const CACHE_PREFIX = "panda-drama-assistant-";
const CACHE_NAME = `${CACHE_PREFIX}shell-v89`;
const COVER_CACHE = CACHE_PREFIX + 'covers-v1';
const APP_SHELL = [
  "/",
  "/index.html",
  "/login",
  "/login.html",
  "/login.js",
  "/logs",
  "/logs.html",
  "/calendar",
  "/calendar.html",
  "/rankings",
  "/rankings.html",
  "/filters",
  "/filters.html",
  "/styles.css",
  "/calendar.css",
  "/theme.js",
  "/cover-image.js",
  "/synopsis-dialog.js",
  "/pwa.js",
  "/app.js",
  "/workspace.js",
  "/logs.js",
  "/calendar-events.js",
  "/calendar-filters.js",
  "/calendar-reservations.js",
  "/calendar-schedule.js",
  "/calendar.js",
  "/rankings.js",
  "/filters.js",
  "/scroll-controls.js",
  "/manifest.webmanifest",
  "/assets/panda-drama-assistant-icon.svg",
  "/assets/panda-drama-assistant-icon.png",
  "/assets/pwa-icon-192.png",
  "/assets/pwa-icon-512.png",
  "/assets/pwa-icon-maskable-512.png",
  "/assets/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter(
              (cacheName) =>
                cacheName.startsWith(CACHE_PREFIX) && cacheName !== COVER_CACHE &&
                cacheName !== CACHE_NAME,
            )
            .map((cacheName) => caches.delete(cacheName)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function networkFirst(event) {
  const { request } = event;

  try {
    const response = await fetch(request);
    if (response.ok && response.type === "basic" && !response.redirected) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {}));
    }
    return response;
  } catch {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request, {
      ignoreSearch: request.mode === "navigate",
    });
    if (cachedResponse) {
      return cachedResponse;
    }

    if (request.mode === "navigate") {
      const appShell = await cache.match("/");
      if (appShell) {
        return appShell;
      }
    }

    return new Response("Offline", {
      status: 503,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
}

async function coverFirst(event, url) {
  const refresh = url.searchParams.has('refresh');
  const cache = await caches.open(COVER_CACHE).catch(() => null);
  if (!cache) return fetch(event.request);
  const id = url.searchParams.get('seriesId');
  if (id) url.searchParams.delete('url');
  url.searchParams.delete('refresh');
  url.searchParams.delete('v');
  url.searchParams.sort();
  const key = url.href;
  if (!refresh) {
    const cached = await cache.match(key).catch(() => null);
    if (cached) return cached;
  }
  const response = await fetch(event.request);
  if (response.status === 200 && response.headers.get('content-type') === 'image/webp') {
    const copy = response.clone();
    event.waitUntil(cache.put(key, copy).catch(() => {}));
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  if (url.origin === self.location.origin && url.pathname === '/api/covers' &&
      request.destination === 'image' && url.searchParams.get('thumb') === '1') {
    event.respondWith(coverFirst(event, url));
    return;
  }
  if (
    url.origin !== self.location.origin ||
    url.pathname.startsWith("/api/") || url.pathname.startsWith('/calendar-feed/')
  ) {
    return;
  }

  event.respondWith(networkFirst(event));
});
