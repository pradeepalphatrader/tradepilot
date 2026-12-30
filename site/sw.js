const version="3726b7d6a918a26cefce",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CYUdFF33.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-Db5KUjPs.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-Bm6kkt9V.js","assets/Studio-Bmn5Q6z-.css","assets/index-B6RGh-QA.css","assets/index-B6VDeWtb.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-DfIxSvVZ.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
