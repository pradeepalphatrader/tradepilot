const version="19a786cb7208849082c8",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CRGKKwNH.js","assets/Darshan-Cx9ytJGV.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-CRVBj1sP.js","assets/index-Cyc-Fp3W.js","assets/index-W2V83dnI.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-C5N0_iu-.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
