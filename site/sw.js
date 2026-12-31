const version="21b699c470e0c5261772",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-C5j3GZ2D.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-Db6K1qfH.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-CbCQxPCL.js","assets/hiker-DuRXXfVI.webp","assets/index-Ce_nJKi4.js","assets/index-Cs7Gj7nE.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CUMpkohI.js","assets/mountain-DNdyIT-K.webp","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","assets/silver-flag-Bi_COEzM.webp","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
