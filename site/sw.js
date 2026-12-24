const version="c236ca262edd5e6cacfa",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BLyUAohl.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-BIVJwd8q.css","assets/DipTracker-BvyQRIvh.js","assets/Studio-Bmn5Q6z-.css","assets/Studio-DgfCossG.js","assets/index-B0Vl_CFw.js","assets/index-Bo2DdpM6.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-Dfty9HPG.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
