const version="4ae7110aa7c8466d1c64",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-Cxe1tx1I.js","assets/Studio-94K9kfZ8.js","assets/Studio-Bmn5Q6z-.css","assets/index-BIHHh98d.js","assets/index-eXj2C0Vh.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-BnX80W9t.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
