const version="dea7bd5cbe4c65386287",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BKkPFTyH.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-Cv8Qyc3B.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-DrI4iRE2.js","assets/index-BLIy0Vnk.js","assets/index-JYvHChSh.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-B6wGAlwx.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
