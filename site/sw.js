const version="1c6f9e8ea2fb559043f8",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-Dysyc7z_.js","assets/DipTracker-Di9PJjPo.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-BC9z81JZ.js","assets/Studio-Bmn5Q6z-.css","assets/index-61T2wwPd.css","assets/index-BhbGM2z3.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-CkPOf5P6.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
