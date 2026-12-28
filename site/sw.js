const version="79d160966bcf301dbe7f",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-smtyeAZN.js","assets/DipTracker-D5Y8YSMe.js","assets/DipTracker-D_HGUc7f.css","assets/Studio-Bmn5Q6z-.css","assets/Studio-Cr2x8-8Q.js","assets/index-BY6JzfSc.js","assets/index-DfADkQbH.css","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-D4LphOX3.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
