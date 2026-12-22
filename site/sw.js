const version="98db3af70a0169ba5d8d",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CaReRTmL.js","assets/Darshan-Cx9ytJGV.css","assets/Studio-BQgZ0b-L.js","assets/Studio-Bmn5Q6z-.css","assets/index-Cx42wDe8.js","assets/index-wNacznCn.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-iwANaz3N.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
