const version="0fdc13e15c26981dba95",files=["THIRD_PARTY_NOTICES.txt","assets/Darshan-Cx9ytJGV.css","assets/Darshan-Dy0Xdo3S.js","assets/DipTracker-Bqz-7W0Q.css","assets/DipTracker-CWbtqITk.js","assets/Studio-Bmn5Q6z-.css","assets/Studio-BpgKRlUM.js","assets/index-Bo2DdpM6.css","assets/index-CB0oLcDG.js","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/minimize-dy1rI-1p.js","assets/noto-serif-telugu-telugu-wght-normal-D5ayclsk.woff2","icon-180.png","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
// Retire the offline shell installed by earlier TradePilot releases.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(name=>name.startsWith("tradepilot-shell-")).map(name=>caches.delete(name)));
 await self.clients.claim();
 await self.registration.unregister();
})()));
