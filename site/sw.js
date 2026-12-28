const version="aec449ac65dbf7c2b968",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CHrJVdZ2.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-CJgJxi6t.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-C7_UDWn0.js","assets/index-B2sY4NoS.css","assets/index-D0Tp8w3x.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-B4mbPP39.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
