const version="3e6e07c9d8a71e4ae5b8",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-BkaZL9Ui.js","assets/Darshan-Cx9ytJGV.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-DiW_JGsn.js","assets/index-Bo2DdpM6.css","assets/index-CyhDVq9t.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-DzhAkrME.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
