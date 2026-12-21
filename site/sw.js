const version="84583c301521a7588711",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-UPLKJM9_.js","assets/Studio-Bdfq18mc.js","assets/Studio-Bmn5Q6z-.css","assets/index-C3ABcXXT.css","assets/index-Cg8AipSO.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-ORb74BJf.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
