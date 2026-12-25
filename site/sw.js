const version="52f055d3cf949f263cbd",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-ifLdHw91.js","assets/DipTracker-CQg8toTg.css","assets/DipTracker-D09mqD7l.js","assets/Studio-Bmn5Q6z-.css","assets/Studio-DpIkQHIZ.js","assets/index-Bo2DdpM6.css","assets/index-CjasVBDQ.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CEi3c6_y.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
