const version="0bc0beb8458cd2ef4291",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BK5m2uiD.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-7mXawwWo.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-VzDW9D76.js","assets/index-U0iON5Wh.css","assets/index-n_WbSOBC.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-BLGy7os9.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
