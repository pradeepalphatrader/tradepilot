const version="c89d8de55ecafa9faa4f",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-C6cHIAax.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-Ck5V_Qsh.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-BAdoGuak.js","assets/Studio-Bmn5Q6z-.css","assets/index-C9yiFXPB.css","assets/index-CgXs1Nw3.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-3v__k496.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
