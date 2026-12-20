const version="59aee8d7dfde7df44ee8",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Bs6eN2W_.css","assets/Darshan-C3diMzFA.js","assets/Studio-CHNzyYJG.css","assets/Studio-DpTHWFZk.js","assets/index-AmjuGFxV.css","assets/index-CGMM9y3V.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-Ch7hh6kb.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
