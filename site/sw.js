const version="f62934b263383c4d712f",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-D_t8CPNw.js","assets/DipTracker-DCoAl6O2.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-D1YLKnRo.js","assets/index-CZqLNEH9.js","assets/index-DvZmfWn-.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CjJIg0F7.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
