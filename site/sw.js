const version="4349567666fe7217e6b1",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-C6mAM46w.js","assets/Darshan-Cx9ytJGV.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-DYZn_9FW.js","assets/index-Cd2iEmDu.js","assets/index-DsPdgaiI.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-DRXKv0dw.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
