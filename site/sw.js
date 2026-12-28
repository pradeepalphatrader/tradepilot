const version="9b873f034547511a534d",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan--PBFpbLv.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-d9KSpx3L.css","assets/DipTracker-d_tscmPi.js","assets/Studio-2unHthar.js","assets/Studio-Bmn5Q6z-.css","assets/index-BcCixswl.js","assets/index-DfADkQbH.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-omhdqQVb.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
