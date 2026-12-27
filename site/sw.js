const version="3aa2bd93492e19c1ff35",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CtLc6Eut.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-B5jMus18.js","assets/DipTracker-CKoCTDPB.css","assets/Studio-7ONITo-j.js","assets/Studio-Bmn5Q6z-.css","assets/index-BVUePmfT.js","assets/index-Bo2DdpM6.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-DOssXU1q.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
