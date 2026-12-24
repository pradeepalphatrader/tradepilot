const version="383e357d5b3bf5482285",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-gXxapIpH.js","assets/DipTracker-D0MnTlaV.js","assets/DipTracker-b6BP7ZBj.css","assets/Studio-BVOk6TO9.js","assets/Studio-Bmn5Q6z-.css","assets/index-Bo2DdpM6.css","assets/index-xKhoUO_A.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-8rqAKN04.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
