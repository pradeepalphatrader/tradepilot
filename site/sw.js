const version="319a1ce72f7645d26665",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Bs6eN2W_.css","assets/Darshan-YpbWDJrO.js","assets/Studio-CHNzyYJG.css","assets/Studio-DPuKdkhY.js","assets/index-CNf4eU31.css","assets/index-DJH3kjtL.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-ESEm5s1B.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
