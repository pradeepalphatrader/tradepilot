const version="649cd40957da37636427",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BV9oONfU.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-3UTBthRY.js","assets/DipTracker-Bgu7rxlZ.css","assets/Studio-9HQC_nhh.js","assets/Studio-Bmn5Q6z-.css","assets/index-Bo2DdpM6.css","assets/index-COxInKke.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-HpXZdZmx.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
