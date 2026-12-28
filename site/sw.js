const version="129c1a95d38414c26d9d",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CmnlW5gs.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-CwZ4Trgc.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-F14CGa1R.js","assets/index-C8DMgtqX.css","assets/index-iLwABqZm.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-DPINwTeS.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
