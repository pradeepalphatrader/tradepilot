const version="22d187581ea16b297019",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BtvCSSfE.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-D_SQPFUR.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-D_5Ie_bp.js","assets/hiker-DuRXXfVI.webp","assets/index-4P7HbgKQ.js","assets/index-DGN0i51b.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CouB72ib.js","assets/mountain-DNdyIT-K.webp","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","assets/silver-flag-Bi_COEzM.webp","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
