const version="519cf22002719ba566f5",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CKq9czI_.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-BSoE5e1U.js","assets/DipTracker-e8RaZb6C.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-D1tiy00S.js","assets/index-Bo2DdpM6.css","assets/index-Ikvfnrvs.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-wYpbVxkc.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
