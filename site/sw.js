const version="499f743335fc0dd8fc00",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CYlmojQ1.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-BdAJBj38.js","assets/DipTracker-Bqz-7W0Q.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-S658YYBN.js","assets/index-Bo2DdpM6.css","assets/index-CSNpLxke.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-C7ChNXg2.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
