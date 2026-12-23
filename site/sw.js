const version="eec2dae5904726798c1c",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-CvYefIF-.js","assets/Darshan-Cx9ytJGV.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-DoY5sWAt.js","assets/index-D1K3b4av.js","assets/index-DRnG2tNe.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-C-ubYSGv.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
