const version="c7927b9a698593e40366",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-B2_4D-Do.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-CZOcmYmy.js","assets/DipTracker-d9KSpx3L.css","assets/Studio--nL4uKZr.js","assets/Studio-Bmn5Q6z-.css","assets/index-DXuYTv4K.js","assets/index-Dkz79qWt.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-BMfYX6wx.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
