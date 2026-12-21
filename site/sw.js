const version="0b698676a17a1721587d",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-B9FwNxe0.js","assets/Darshan-Cx9ytJGV.css","assets/Studio-BE02gPjy.js","assets/Studio-CHNzyYJG.css","assets/index-C_5ZKEWZ.css","assets/index-g714rOa-.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-DxTr0rA4.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
