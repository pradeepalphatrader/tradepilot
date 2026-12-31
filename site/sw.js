const version="e877654818c046d2a484",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CgNrQqFj.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-d9KSpx3L.css","assets/DipTracker-dwI1sxD2.js","assets/Studio-Bmn5Q6z-.css","assets/Studio-CrIJumaO.js","assets/hiker-DuRXXfVI.webp","assets/index-B22lKE8C.js","assets/index-D-e2Ctel.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CjXC-3eb.js","assets/mountain-DNdyIT-K.webp","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","assets/silver-flag-Bi_COEzM.webp","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
