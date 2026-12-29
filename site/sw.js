const version="2ac04107e4c9eb224c20",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CK4S8K0U.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-Cb1Id7Dr.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-p7B7fYkP.js","assets/index-BCHIwdLz.css","assets/index-C4Ap5Qth.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-BE3WSq5_.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
