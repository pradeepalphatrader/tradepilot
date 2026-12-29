const version="42c74140a6907f5c966d",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CjHjarhX.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-P4e8_xY8.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-rIrt19VW.js","assets/index-BqgIJUpB.css","assets/index-D1dxSRsb.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CGIGzBzy.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
