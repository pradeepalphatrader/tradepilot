const version="528830462c57694fab27",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-9t9qZupf.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-DX8wj3HY.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-CTGsZQ40.js","assets/index-03R7j0Dm.js","assets/index-DPsLexpY.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-B8e3OSEd.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
