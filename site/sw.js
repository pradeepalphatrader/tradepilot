const version="d8a3137bf7cc70f82edf",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CmcS8d2w.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-DXssB6GU.js","assets/DipTracker-RKvl6TKv.css","assets/Studio-BiBCmKec.js","assets/Studio-Bmn5Q6z-.css","assets/index-Bo2DdpM6.css","assets/index-iJgGymtj.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CbC2U4Iz.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
