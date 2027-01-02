const version="bc9a08b5225475f7d73d",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-Hr8J9Lny.js","assets/DipTracker-BpY4l9AI.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-9UPVzV7X.js","assets/Studio-Bmn5Q6z-.css","assets/hiker-DuRXXfVI.webp","assets/index-COHW0zsQ.js","assets/index-DW87Fgwn.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-DpKPQWoD.js","assets/mountain-DNdyIT-K.webp","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","assets/silver-flag-Bi_COEzM.webp","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
