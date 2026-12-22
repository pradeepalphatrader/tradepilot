const version="f8661ce4f7ab3ea43e93",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-Dws2ljAk.js","assets/Studio-Bmn5Q6z-.css","assets/Studio-CD7S7ylm.js","assets/index-BVOMSVpQ.css","assets/index-C0BvYcqr.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-SwD7As7a.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
