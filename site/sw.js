const version="cd9757a6d539802d98b5",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BivYQrRm.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-bSJdYiED.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-LfSkvDxE.js","assets/index-CYV30pMz.js","assets/index-DR-AaQv_.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-D6wFaq4i.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
