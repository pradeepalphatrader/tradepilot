const version="02a393a21c2de9d4edcd",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CCkFabfu.js","assets/Darshan-Cx9ytJGV.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-C5NRahUE.js","assets/index-BCPUFB9C.js","assets/index-Bi5x4KnL.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CjmQuE9e.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
