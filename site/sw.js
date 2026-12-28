const version="5f9810a56f58ab4930de",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-8uUC7GFJ.js","assets/Darshan-Cx9ytJGV.css","assets/DipTracker-Bgu7rxlZ.css","assets/DipTracker-BpwnpJor.js","assets/Studio-Bk2vxS76.js","assets/Studio-Bmn5Q6z-.css","assets/index-BOe1PYBz.js","assets/index-DfADkQbH.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CTlsMcej.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
