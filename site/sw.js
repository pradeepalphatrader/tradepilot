const version="8d3589a46881e2daab52",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CtmQ7Zp_.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-CDVlC11U.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-CsrZIVcb.js","assets/index-Bdy7AM0w.css","assets/index-D8D_uA3D.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-BW4zzUaj.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
