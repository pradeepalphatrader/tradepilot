const version="872afeb363efa7b89184",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-D4ZVMBAB.js","assets/Studio-Bmn5Q6z-.css","assets/Studio-Ckx5P53H.js","assets/index-CqPorr04.css","assets/index-b8N1nX6P.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-BKN8f_zp.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
