const version="ca5dbb14d5605031015c",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-McHflu24.js","assets/DipTracker-B7vtJsdf.css","assets/DipTracker-C9Aa8-lM.js","assets/Studio-Bmn5Q6z-.css","assets/Studio-DHHv9j6G.js","assets/index-Bo2DdpM6.css","assets/index-DbvAeUkb.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-D1KnUy60.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
