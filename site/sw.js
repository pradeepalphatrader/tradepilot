const version="2e81d061c0beb7455af8",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-DYiqiB1-.js","assets/DipTracker-C-mJHajD.js","assets/DipTracker-d9KSpx3L.css","assets/Studio-B9aKQSup.js","assets/Studio-Bmn5Q6z-.css","assets/index--CTPkiVD.css","assets/index-C7cHuYAL.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-BtJbdEbs.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
