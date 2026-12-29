const version="42feec78bbda7831f323",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CA7yjDbN.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-d9KSpx3L.css","assets/DipTracker-o5uxcfdZ.js","assets/Studio-Bmn5Q6z-.css","assets/Studio-Djx7-hPj.js","assets/index-BC-GniIG.css","assets/index-CO-kM8w6.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-C1RFWgd8.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
