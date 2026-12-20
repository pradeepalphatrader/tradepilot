const version="4da3f3325b4e27d101ed",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BGy-IRKh.js","assets/Darshan-Cx9ytJGV.css","assets/Studio-CHNzyYJG.css","assets/Studio-Dwwd5KCO.js","assets/index-Dx-24zMN.css","assets/index-oiXVYtnO.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-C1ZPP-Dy.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
