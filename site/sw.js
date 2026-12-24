const version="0004907ee2a8a2c92a5e",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-96QLHdYy.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-IINHC_DS.js","assets/DipTracker-bAI6QqiQ.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-BmvPG6ZT.js","assets/index-Bo2DdpM6.css","assets/index-Cm376SP2.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-Da85uW5f.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
