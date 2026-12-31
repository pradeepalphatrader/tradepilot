const version="3c0509a717b71ab27890",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CMsRqXfw.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-BLTG_u2Q.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-CP06siMz.js","assets/hiker-DuRXXfVI.webp","assets/index-Ch58kSDe.css","assets/index-DN7DH0W3.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-Dxr9liFs.js","assets/mountain-DNdyIT-K.webp","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","assets/silver-flag-Bi_COEzM.webp","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
