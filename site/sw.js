const version="2dbfe79bc5c81b81c3e8",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BraeZXLL.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-BpYO-Rb1.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-BqNzs8G0.js","assets/index-DR-AaQv_.css","assets/index-IzAvI3t3.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CJ4Vd7mY.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
