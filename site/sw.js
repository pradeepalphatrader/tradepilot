const version="9e295b3f8fe495310509",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-B3Wx60BX.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-C9zVJOq-.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-BPWTeirH.js","assets/Studio-Bmn5Q6z-.css","assets/index-B4iYxycO.js","assets/index-Bdy7AM0w.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-4oo71tu6.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
