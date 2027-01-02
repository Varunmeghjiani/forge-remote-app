const version="remote-app-library-v2-949842adfd2a",files=["./","index.html","style.css","manifest.webmanifest","app.js","forge.svg","apple-touch-icon.png","icon-192.png","icon-512.png","maskable.png","font.woff2"];
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(version)
      // A new shell must not reuse a stale Pages response from the HTTP cache.
      .then((c) => c.addAll(files.map((file) =>
        new Request(new URL(file, self.registration.scope), { cache: 'reload' }),
      )))
      .then(() => self.skipWaiting()),
  )
self.onactivate = (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('remote-app-') && k !== version).map((k) => caches.delete(k)),
        ),
      )
      .then(() => clients.claim()),
  )
self.onfetch = (e) => {
  if (
    e.request.method === 'GET' &&
    files.some((f) => new URL(f, self.registration.scope).href === e.request.url)
  )
    e.respondWith(
      caches
        .open(version)
        .then((c) => c.match(e.request))
        .then((hit) => hit || fetch(e.request)),
    )
}
