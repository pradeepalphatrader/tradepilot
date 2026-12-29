const version="5e8cfae305ce372c3d7b",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BvFXLKe0.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-CZCynKT_.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-BPHO3bdH.js","assets/Studio-Bmn5Q6z-.css","assets/index-BWEYdTZY.js","assets/index-Bdy7AM0w.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CU58MIzu.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
