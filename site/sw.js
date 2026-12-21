const version="715e7490466a4bc6b67d",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-B93Vk05H.js","assets/Darshan-Cx9ytJGV.css","assets/Studio-CHNzyYJG.css","assets/Studio-CQAU_DfH.js","assets/index-Bi_-3iE_.css","assets/index-tlWYR5Yf.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-fobh-X0o.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
