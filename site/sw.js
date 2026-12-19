const version="541988404d47021dd77d",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-B8ZYzUw0.js","assets/Darshan-Bs6eN2W_.css","assets/Studio-BTKWofaA.js","assets/Studio-B_tGRUjR.css","assets/index-Be6nvvYr.js","assets/index-dOexmUvL.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-eza9UWWu.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Only built assets are allowed. Never persist runtime URLs or user data.
const prefix = "tradepilot-shell-",
  name = prefix + version;
const root = self.registration.scope;
const urls = new Set(files.map((path) => new URL(path, root).href));
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(name)
      .then((cache) =>
        cache.addAll(
          [...urls].map(
            (url) => new Request(url, { cache: "reload", credentials: "omit" }),
          ),
        ),
      ),
  );
});
// The default waiting lifecycle lets existing tabs finish with their own assets.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== name) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const path = request.url.split("#")[0];
  const url = path === root ? root + "index.html" : path;
  if (!urls.has(url)) return;
  event.respondWith(
    caches
      .open(name)
      .then((cache) => cache.match(url))
      .then((response) => response || fetch(request)),
  );
});
