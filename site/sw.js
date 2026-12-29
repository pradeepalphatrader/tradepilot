const version="982769b3184e2e692dee",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BIAf7yHT.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-BQ76ilLS.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-D1goUpQr.js","assets/index-BBNRARAA.js","assets/index-Bak-FR5-.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CV3bfJUt.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
