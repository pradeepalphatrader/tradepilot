const version="60a97fc5c77c414c09ae",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-lXd51tJG.js","assets/DipTracker-CP43e39S.css","assets/DipTracker-DX02d7jm.js","assets/Studio-BZFHCM1P.js","assets/Studio-Bmn5Q6z-.css","assets/index-Bo2DdpM6.css","assets/index-TNc8gZD3.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-DCV56QqH.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
