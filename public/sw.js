const VIDEO_CACHE = 'g-tech-videos-v1';
const VIDEO_URLS = [
  '/portfolio/networking/networking-installation-1.mp4',
  '/portfolio/networking/networking-installation-2.mp4',
  '/portfolio/networking/networking-installation-3.mp4',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VIDEO_CACHE).then((cache) => cache.addAll(VIDEO_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('g-tech-videos-') && key !== VIDEO_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);
  if (event.request.method !== 'GET' || !requestUrl.pathname.endsWith('.mp4')) return;

  event.respondWith(
    caches.open(VIDEO_CACHE).then(async (cache) => {
      const cached = await cache.match(event.request);
      if (cached) return cached;

      const fullRequest = new Request(requestUrl.href, {
        method: 'GET',
        headers: new Headers(event.request.headers),
        mode: 'cors',
        credentials: 'same-origin',
        cache: 'default',
      });
      fullRequest.headers.delete('range');

      const response = await fetch(fullRequest);
      if (response.ok) await cache.put(requestUrl.href, response.clone());
      return response;
    })
  );
});
