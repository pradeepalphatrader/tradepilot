const version="490d7fe1987a407d4806",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-C0Kd19t6.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-BKyEoRW0.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-BjKZOzDB.js","assets/Studio-Bmn5Q6z-.css","assets/hiker-DuRXXfVI.webp","assets/index-DA2cyW-P.css","assets/index-DTCtVE-E.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CZTUGkWn.js","assets/mountain-DNdyIT-K.webp","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","assets/silver-flag-Bi_COEzM.webp","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
