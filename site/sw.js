const version="b3cc677d05b5cc875cda",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-D1NGVnJh.js","assets/DipTracker-C7HxEiKz.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-BadWDE_j.js","assets/Studio-Bmn5Q6z-.css","assets/index-JYvHChSh.css","assets/index-bpopb1ht.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-BjpRH2nw.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
